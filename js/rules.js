// six 666 的判断规则。网页、自动记录器、回测共用这一份，保证三处算出来的完全一样。
// 只用已经收盘的 K 线。一共三种信号，各走各的，互不影响：
//   大突破 v1：参数取自海龟交易员和都铎·琼斯公开过的数字，2026-12-23 起记录，一直没改过
//   小突破 s1、动量 m1：思路来自公开资料，10 根和 28 天这些数字是用 2020 到 2023 年的历史测出来的
export const RULE = {
  id: 'v1',      // 规则改了就换编号，旧信号永远归旧规则
  gate: 200,     // 日线收盘在 200 日均线上方只做多，下方只做空（琼斯）
  breakout: 55,  // 收盘突破前 55 根的最高 / 最低价才开仓（海龟）
  atr: 20,       // 平均波动 N 取 20 根（海龟）
  stopN: 2,      // 止损放在 2 个 N 以外（海龟）
  trail: 20,     // 之后止损跟着最近 20 根的最低 / 最高价走，只往有利方向移（海龟、塞柯塔）
  target: 5,     // 目标位：风险的 5 倍，只作参考，不强制离场（琼斯）
  cost: 0.001,   // 每边 0.1%，手续费加滑点
};
export const PLANS = {
  v1: { ...RULE, name: '大突破', tfs: ['4h', '1d'] },
  s1: { ...RULE, id: 's1', name: '小突破', tfs: ['4h'], breakout: 10, trail: 10, stopN: 3, target: 2 },
  // 动量：每周一的日线收盘时，和 28 天前的收盘价比，涨了做多，跌了做空；方向变了才换，没有目标位
  m1: { ...RULE, id: 'm1', name: '动量', tfs: ['1d'], back: 28, weekday: 1, stopN: 4, trail: 0, target: 0 },
};
export const planOf = (id) => PLANS[id] || PLANS.v1;
export const SIGNAL_SYMS = ['BTC', 'ETH'];
export const SIGNAL_TFS = ['4h', '1d'];
export const TF_MS = { '15m': 9e5, '1h': 36e5, '4h': 144e5, '1d': 864e5 };
/** 每路信号的名字。大突破沿用原来的写法，这样旧存档不用动 */
export const keyOf = (sym, tf, rule = 'v1') => (rule === 'v1' ? `${sym}|${tf}` : `${sym}|${tf}|${rule}`);
export const STREAMS = SIGNAL_SYMS.flatMap((sym) => Object.values(PLANS).flatMap((p) => p.tfs.map((tf) => ({ sym, tf, rule: p.id, key: keyOf(sym, tf, p.id) }))));
const DAY = 864e5;
const round = (v) => Math.round(v * 100) / 100;

/** 海龟的 N：20 根真实波幅的平滑平均 */
export function atrOf(bars) {
  const out = new Float64Array(bars.length).fill(NaN);
  const n = RULE.atr;
  let a = 0;
  for (let i = 1; i < bars.length; i++) {
    const [x, y] = [bars[i], bars[i - 1]];
    const tr = Math.max(x.h - x.l, Math.abs(x.h - y.c), Math.abs(x.l - y.c));
    a = i <= n ? a + tr / n : (a * (n - 1) + tr) / n;
    if (i >= n) out[i] = a;
  }
  return out;
}

/** 日线方向：给出某个时刻最后一根已收盘日线在 200 日均线的哪一侧 */
export function gateOf(daily) {
  const at = new Map();
  let sum = 0;
  daily.forEach((b, i) => {
    sum += b.c;
    if (i >= RULE.gate) sum -= daily[i - RULE.gate].c;
    if (i >= RULE.gate - 1) at.set(b.t, { ma: sum / RULE.gate, close: b.c, dir: b.c > sum / RULE.gate ? 1 : -1 });
  });
  return (closeTime) => at.get(Math.floor(closeTime / DAY) * DAY - DAY) || null;
}

const edge = (bars, i, k, dir) => { // 截至第 i 根（含）的 k 根里，最高价（dir=1）或最低价（dir=-1）
  let v = dir > 0 ? -Infinity : Infinity;
  for (let j = Math.max(0, i - k + 1); j <= i; j++) v = dir > 0 ? Math.max(v, bars[j].h) : Math.min(v, bars[j].l);
  return v;
};

/** bars 与 daily 的最后一根可以是没收盘的，由调用方保证只推进到已收盘的那根 */
export function prepare(bars, daily, tf, rule = 'v1') {
  return { bars, tf, plan: planOf(rule), ms: TF_MS[tf], atr: atrOf(bars), gate: gateOf(daily) };
}

const due = (plan, bar) => new Date(bar.t).getUTCDay() === plan.weekday;

/** 第 i 根收盘时该不该开仓 */
export function judge(ctx, i) {
  const { bars, ms, atr, gate, plan } = ctx;
  if (!Number.isFinite(atr[i])) return null;
  if (plan.back) {
    if (i < plan.back || !due(plan, bars[i])) return null;
    const was = bars[i - plan.back].c;
    return { dir: bars[i].c > was ? 1 : -1, level: was, close: bars[i].c, n: atr[i], ma: null };
  }
  if (i < plan.breakout + 1) return null;
  const g = gate(bars[i].t + ms);
  if (!g) return null;
  const level = edge(bars, i - 1, plan.breakout, g.dir);
  if (g.dir * (bars[i].c - level) <= 0) return null;
  return { dir: g.dir, level: round(level), close: bars[i].c, n: atr[i], ma: round(g.ma) };
}

/** 现在离开仓还差多少：下一根收盘越过 level 才会触发。动量给出下次判断的时间和要比的价格 */
export function waiting(ctx, i) {
  const { bars, ms, atr, gate, plan } = ctx;
  if (plan.back) {
    let j = i + 1;
    while (!due(plan, { t: bars[i].t + (j - i) * ms })) j++;
    return j < plan.back ? null : { level: bars[j - plan.back].c, at: bars[i].t + (j - i + 1) * ms };
  }
  const g = gate(bars[i].t + ms);
  if (!g || i < plan.breakout) return null;
  const level = edge(bars, i, plan.breakout, g.dir);
  const risk = plan.stopN * atr[i];
  return { dir: g.dir, level: round(level), stop: round(level - g.dir * risk), target: round(level + g.dir * plan.target * risk), ma: round(g.ma) };
}

/**
 * 推进一根已收盘的 K 线。pos 是当前持有的信号（没有就是 null）。
 * 返回 { pos, closed, opened }。同一根里止损和有利价都碰到时，算止损。
 */
export function advance(ctx, i, pos) {
  const { bars, plan } = ctx;
  const x = bars[i];
  const v = bars[i + 1] ? judge(ctx, i) : null;
  let closed = null;
  if (pos && x.t >= pos.t) {
    const s = pos.dir;
    if (s > 0 ? x.l <= pos.stop : x.h >= pos.stop) {
      closed = settle(pos, s > 0 ? Math.min(x.o, pos.stop) : Math.max(x.o, pos.stop), x.t);
      pos = null;
    } else {
      const best = s > 0 ? x.h : x.l;
      const lv = plan.trail ? edge(bars, i, plan.trail, -s) : pos.stop;
      pos = { ...pos, right: pos.right || s * (best - pos.entry) >= pos.risk, stop: round(s > 0 ? Math.max(pos.stop, lv) : Math.min(pos.stop, lv)) };
      if (plan.back && v && v.dir !== s) { // 动量的方向变了：下一根开盘平掉，反过来开
        closed = settle(pos, bars[i + 1].o, bars[i + 1].t);
        pos = null;
      }
    }
  }
  let opened = null;
  if (!pos && v) {
    const entry = bars[i + 1].o;
    const stop = round(v.close - v.dir * plan.stopN * v.n);
    const risk = v.dir * (entry - stop);
    if (risk > entry * 0.001) {
      opened = { dir: v.dir, bar: x.t, t: bars[i + 1].t, entry, stop0: stop, target: plan.target ? round(entry + v.dir * plan.target * risk) : null, level: v.level, close: v.close, ma: v.ma };
      pos = { ...opened, stop, risk, right: false };
    }
  }
  return { pos, closed, opened };
}

function settle(pos, price, bar) {
  const gross = pos.dir * (price - pos.entry);
  const fee = RULE.cost * (price + pos.entry);
  return { t: pos.t, bar, price: round(price), r: Math.round(((gross - fee) / pos.risk) * 1000) / 1000, right: pos.right };
}

/** 从头推到尾，得到每一次信号和结果 */
export function simulate(ctx, { from = 0, to = Infinity } = {}) {
  const trades = [];
  let pos = null;
  let open = null;
  for (let i = 0; i < ctx.bars.length - 1; i++) {
    if (ctx.bars[i].t < from || ctx.bars[i].t >= to) continue;
    const step = advance(ctx, i, pos);
    if (step.closed) { trades.push({ ...open, end: step.closed.bar, exit: step.closed.price, r: step.closed.r, right: step.closed.right }); open = null; }
    if (step.opened) open = step.opened;
    pos = step.pos;
  }
  return { trades, pos };
}

/** 成绩单。risk 是每次最多亏掉本金的比例 */
export function score(trades, risk = 0.01) {
  const n = trades.length;
  if (!n) return { n: 0 };
  let [eq, peak, dd, wins, right, sum, streak, worst] = [1, 1, 0, 0, 0, 0, 0, 0];
  const curve = [1];
  [...trades].sort((a, b) => a.end - b.end).forEach((x) => {
    eq *= 1 + risk * x.r;
    peak = Math.max(peak, eq);
    dd = Math.max(dd, 1 - eq / peak);
    sum += x.r;
    if (x.right) right++;
    if (x.r > 0) { wins++; streak = 0; } else worst = Math.max(worst, ++streak);
    curve.push(eq);
  });
  const avg = sum / n;
  const sd = Math.sqrt(trades.reduce((s, x) => s + (x.r - avg) ** 2, 0) / n);
  return { n, win: wins / n, right: right / n, avg, sum, sd, dd, now: 1 - eq / peak, ret: eq - 1, streak, worst, curve };
}

/* ---------- 不可更改的存档：每条记录都带着上一条的指纹，改动任何一条，后面全部对不上 ---------- */
const FIELDS = ['no', 'rule', 'type', 'sym', 'tf', 'dir', 'bar', 't', 'entry', 'stop', 'target', 'level', 'close', 'ma', 'price', 'r', 'right', 'at', 'late', 'prev'];
export async function fingerprint(e) {
  const text = JSON.stringify(FIELDS.map((k) => e[k] ?? null));
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, '0')).join('').slice(0, 32);
}
export async function verify(events) {
  let prev = '';
  for (const [i, e] of events.entries()) {
    if (e.no !== i + 1 || e.prev !== prev || e.hash !== await fingerprint(e)) return i + 1; // 第几条对不上
    prev = e.hash;
  }
  return 0;
}

/** 把存档还原成一次次信号；open 是还没结束的 */
export function readLog(events) {
  const list = [];
  const open = new Map();
  events.forEach((e) => {
    const k = keyOf(e.sym, e.tf, e.rule);
    if (e.type === 'open') { const s = { ...e, stop0: e.stop }; list.push(s); open.set(k, s); }
    else if (open.has(k)) { Object.assign(open.get(k), { end: e.bar, exit: e.price, r: e.r, right: e.right }); open.delete(k); }
  });
  return { list, open };
}

/**
 * 从存档接着推。rec 是还没结束的开仓记录，done 是存档已经判断到的那根，last 是最新一根已收盘的。
 * 返回当前持仓，以及 done 之后发生的每一次开仓和离场。自动记录器和网页都走这里。
 */
export function follow(ctx, rec, done, last) {
  let pos = rec ? { dir: rec.dir, bar: rec.bar, t: rec.t, entry: rec.entry, stop0: rec.stop0, stop: rec.stop0, target: rec.target, level: rec.level, close: rec.close, ma: rec.ma, risk: rec.dir * (rec.entry - rec.stop0), right: false } : null;
  const steps = [];
  for (let i = 0; i <= last; i++) {
    const { t } = ctx.bars[i];
    if (t <= done) { if (pos && t >= pos.t) pos = advance(ctx, i, pos).pos || pos; continue; }
    const s = advance(ctx, i, pos);
    pos = s.pos;
    if (s.closed || s.opened) steps.push({ i, closed: s.closed, opened: s.opened });
  }
  return { pos, steps };
}

/** 一路信号头一次开始记录：从头推到最新一根，只要当时手里拿着的那一单 */
export function begin(ctx, last) {
  let pos = null;
  for (let i = 0; i <= last; i++) pos = advance(ctx, i, pos).pos;
  return pos;
}

/** 最新一根已经收盘、并且下一根已经开盘的 K 线 */
export const lastClosed = (bars, ms, now) => bars.findLastIndex((b, i) => b.t + ms <= now && bars[i + 1]);
