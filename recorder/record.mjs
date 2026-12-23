// 自动记录器：每根 4 小时 / 日线收盘后由 GitHub 定时运行。只往后追加，不改旧记录。
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { RULE, prepare, follow, lastClosed, waiting, readLog, fingerprint, verify, SIGNAL_SYMS, SIGNAL_TFS, TF_MS } from '../js/rules.js';

const DIR = process.env.RECORD_DIR || 'record';
const HOSTS = ['https://data-api.binance.vision', 'https://api.binance.com'];
const LATE = 3_600_000; // 收盘一小时后才记上的，标为补记，不计入成绩
const read = async (f) => JSON.parse(await readFile(`${DIR}/${f}`, 'utf8'));

async function candles(sym, tf) {
  let err;
  for (let k = 0; k < 6; k++) {
    try {
      const r = await fetch(`${HOSTS[k % 2]}/api/v3/klines?symbol=${sym}USDT&interval=${tf}&limit=1000`, { signal: AbortSignal.timeout(15_000) });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return (await r.json()).map((x) => ({ t: x[0], o: +x[1], h: +x[2], l: +x[3], c: +x[4] }));
    } catch (e) { err = e; await new Promise((r) => setTimeout(r, 1500)); }
  }
  throw new Error(`取不到 ${sym} ${tf} 的行情：${err.message}`);
}

// 定时任务会提前十几分钟启动，在这里等到收盘，这样收盘后几十秒内就能判断和提醒，不怕 GitHub 晚点
const left = TF_MS['4h'] - (Date.now() % TF_MS['4h']);
if (process.env.WAIT === 'true' && left < 20 * 60_000) {
  console.log(`离收盘还有 ${Math.round(left / 1000)} 秒，等着`);
  await new Promise((r) => setTimeout(r, left + 15_000));
}

const now = Date.now();
const log = await read('log.json');
const status = await read('status.json');
if (!log?.events || !status?.done) throw new Error('没有找到存档，停止记录');
const bad = await verify(log.events);
if (bad) throw new Error(`第 ${bad} 条存档的指纹对不上，停止记录`);
const { open } = readLog(log.events);

async function add(e) {
  const rec = { no: log.events.length + 1, rule: RULE.id, ...e, at: now, prev: log.events.at(-1)?.hash || '' };
  rec.hash = await fingerprint(rec);
  log.events.push(rec);
  console.log('新增', JSON.stringify(rec));
}

let changed = false;
for (const sym of SIGNAL_SYMS) {
  const daily = await candles(sym, '1d');
  for (const tf of SIGNAL_TFS) {
    const key = `${sym}|${tf}`;
    const ms = TF_MS[tf];
    const ctx = prepare(tf === '1d' ? daily : await candles(sym, tf), daily, tf);
    const last = lastClosed(ctx.bars, ms, now);
    const done = status.done[key]; // 上次判断到哪一根，从下一根接着来
    if (last < 0 || ctx.bars[last].t <= done) continue;
    if (ctx.bars[0].t > done) throw new Error(`${key} 停得太久，行情接不上了`);
    const { pos, steps } = follow(ctx, open.get(key), done, last);
    for (const { i, closed: x, opened: o } of steps) {
      const late = now - (ctx.bars[i].t + ms) > LATE;
      if (x) await add({ type: 'close', sym, tf, bar: x.bar, t: x.t, price: x.price, r: x.r, right: x.right });
      if (o) await add({ type: 'open', sym, tf, dir: o.dir, bar: o.bar, t: o.t, entry: o.entry, stop: o.stop0, target: o.target, level: o.level, close: o.close, ma: o.ma, late });
    }
    status.done[key] = ctx.bars[last].t;
    status.view[key] = pos ? { call: pos.dir > 0 ? '开多' : '开空', stop: pos.stop } : { call: '观望', next: waiting(ctx, last) };
    console.log(key, new Date(ctx.bars[last].t + ms).toISOString(), '收盘', ctx.bars[last].c, status.view[key].call);
    changed = true;
  }
}
if (changed) {
  status.at = now;
  status.n = log.events.length;
  await mkdir(DIR, { recursive: true });
  await writeFile(`${DIR}/log.json`, `${JSON.stringify(log, null, 1)}\n`);
  await writeFile(`${DIR}/status.json`, `${JSON.stringify(status, null, 1)}\n`);
} else console.log('没有新收盘的 K 线');
