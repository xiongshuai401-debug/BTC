// 手机提醒：存档里每多一条开仓信号，就提醒一次。
// 两条路互不影响：一条是在仓库里建一个 Issue 并点名主人（GitHub 会发邮件和手机通知），
// 另一条是推送 App（Bark 或 ntfy，地址放在仓库的 Secret「PUSH」里，不会写进日志）。
// 哪些提醒过，以仓库里机器人自己建的 Issue 为准，所以重复运行不会重复提醒，漏掉的下次会补上。
import { readFile } from 'node:fs/promises';
import { RULE, readLog } from '../js/rules.js';

export const SINCE = Date.UTC(2026, 11, 23, 12); // 从这次收盘起的信号才提醒，之前补记的不提醒
export const SITE = 'https://xiongshuai401-debug.github.io/BTC/';
const LABEL = '提醒';
const BOT = 'github-actions[bot]';
const HOUR = 3_600_000;
const NAME = { '4h': '4 小时', '1d': '1 天' };

const money = (v) => v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const clock = (t) => new Intl.DateTimeFormat('zh-CN', { timeZone: 'Asia/Shanghai', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(t);
const span = (ms) => (ms < HOUR ? `${Math.max(1, Math.round(ms / 60_000))} 分钟` : ms < 48 * HOUR ? `${Math.round(ms / HOUR)} 小时` : `${Math.round(ms / HOUR / 24)} 天`);
export const idOf = (x) => `open ${x.sym} ${x.tf} ${x.t}`;

/** 一条开仓信号要说的话 */
export function words(x, now) {
  const act = x.dir > 0 ? '开多' : '开空';
  const who = `${x.sym} ${NAME[x.tf]}`;
  const age = now - x.t;
  const late = age > HOUR;
  const size = Math.floor((100 / (Math.abs(x.entry - x.stop0) + RULE.cost * (x.entry + x.stop0))) * 1e4) / 1e4;
  const head = x.end ? '错过了：' : late ? '晚到：' : '';
  const note = x.end ? '这次信号在提醒发出前就已经结束，不用管它。' : late ? `这条提醒晚了 ${span(age)}，价格可能已经走远，别追。` : '';
  const levels = `开仓价 ${money(x.entry)}，止损 ${money(x.stop0)}，目标 ${money(x.target)}`;
  const amount = `本金每 1 万 USDT 最多开 ${size} ${x.sym}，碰到止损约亏 100 USDT（1%）。`;
  return {
    title: `${head}${who} ${act}`,
    short: [note, `${levels}。`, x.end || late ? '' : amount, `${clock(x.t)} 收盘触发。`].filter(Boolean).join('\n'),
    long: [
      note && `**${note}**`,
      `${who} K 线在北京时间 ${clock(x.t)} 收盘，${x.dir > 0 ? '突破前 55 根最高价' : '跌破前 55 根最低价'} ${money(x.level)}，规则判断**${act}**。`,
      `| 开仓价 | 止损 | 目标 |\n| --- | --- | --- |\n| ${money(x.entry)} | ${money(x.stop0)} | ${money(x.target)} |`,
      x.end || late ? '' : `${amount}${x.dir < 0 ? '做空要用合约，资金费没有算进去。' : ''}`,
      `[打开网页看图](${SITE}#${x.sym}-${x.tf})。止损之后会跟着行情移动，以网页上的为准。`,
      '这里不连接交易账户，也不会替你下单。仅供参考，不构成投资建议。',
    ].filter(Boolean).join('\n\n'),
    link: `${SITE}#${x.sym}-${x.tf}`,
  };
}

/** 推送地址 → 要发的请求。ntfy 用它自己的格式，其余按 Bark 的格式 */
export function request(address, { title, short, link }) {
  const u = new URL(address);
  const key = decodeURIComponent(u.pathname.split('/').filter(Boolean)[0] || '');
  if (!key) throw new Error('推送地址不完整');
  const ntfy = u.hostname.startsWith('ntfy');
  return {
    url: `${u.origin}${ntfy ? '/' : '/push'}`,
    body: ntfy
      ? { topic: key, title, message: short, priority: 5, click: link }
      : { device_key: key, title, body: short, url: link, level: 'critical', volume: 6, call: '1', group: 'six 666', isArchive: '1' },
  };
}

export async function run({ log, now, env, fetch, say = console.log, wait = (ms) => new Promise((r) => setTimeout(r, ms)) }) {
  const repo = env.GITHUB_REPOSITORY;
  const owner = repo.split('/')[0];
  const failed = [];
  const send = async (url, options) => {
    let why;
    for (let k = 0; k < 4; k++) {
      if (k) await wait(3000 * k);
      try {
        const r = await fetch(url, { ...options, signal: AbortSignal.timeout(15_000) });
        const data = await r.json().catch(() => null);
        if (r.ok && !(data?.code >= 400)) return data; // Bark 出错时会把 code 写在内容里
        why = `HTTP ${r.status}`;
      } catch (e) { why = e.name; }
    }
    throw new Error(why);
  };
  const github = (path, body) => send(`${env.GITHUB_API_URL || 'https://api.github.com'}/repos/${repo}/${path}`, {
    method: body ? 'POST' : 'GET',
    headers: { authorization: `Bearer ${env.GH_TOKEN}`, accept: 'application/vnd.github+json', 'content-type': 'application/json', 'user-agent': 'six-666' },
    ...(body && { body: JSON.stringify(body) }),
  });
  const places = (env.PUSH || '').split(/[\s,，]+/).filter(Boolean);

  // 查不到旧记录时，刚触发的宁可多提醒一次，也不漏；更早的等下次查到了再说
  let told = null;
  try {
    const list = await github(`issues?labels=${encodeURIComponent(LABEL)}&state=all&per_page=100`);
    told = new Set(list.filter((i) => i.user?.login === BOT).flatMap((i) => [...(i.body || '').matchAll(/<!-- six666 (.+?) -->/g)].map((m) => m[1])));
  } catch (e) { failed.push(`查提醒记录 ${e.message}`); }
  const reach = told ? 14 * 24 * HOUR : 2 * HOUR;

  async function tell(id, w, { push = true, issue = true } = {}) {
    let sent = 0;
    if (push) {
      for (const [i, place] of places.entries()) {
        try {
          const { url, body } = request(place, w);
          await send(url, { method: 'POST', headers: { 'content-type': 'application/json; charset=utf-8' }, body: JSON.stringify(body) });
          sent++;
          say(`推送 ${i + 1} 已发：${w.title}`);
        } catch (e) { failed.push(`推送 ${i + 1} ${e.message}`); } // 不写出地址，那里面有钥匙
      }
    }
    if (!issue) return sent;
    try {
      await github('issues', { title: w.title, body: `@${owner} ${w.long}\n\n<!-- six666 ${id} -->`, labels: [LABEL], assignees: [owner] });
      say(`GitHub 已通知：${w.title}`);
    } catch (e) { failed.push(`GitHub 通知 ${e.message}`); }
    return sent;
  }

  const { list } = readLog(log.events);
  for (const x of list.filter((e) => e.t >= SINCE && now - e.t < reach)) if (!told?.has(idOf(x))) await tell(idOf(x), words(x, now));

  // 新接上一条路时，自动发一次测试；也可以手动再测
  if (!told) return failed;
  const again = env.TEST === 'true';
  const trial = (path) => ({
    title: '提醒测试，不是信号',
    short: `收到这条，说明${path}通了。以后 BTC、ETH 一出开仓信号，就会这样提醒你。`,
    long: `这是一条测试，**不是开仓信号**。收到它，说明${path}通了。\n\n以后 BTC、ETH 的 4 小时和 1 天一出开仓信号，就会这样提醒你，并写明开仓价、止损和目标。\n\n[打开网页](${SITE})`,
    link: SITE,
  });
  if (again || !told.has('test github')) await tell(again ? `test again ${now}` : 'test github', trial('GitHub 通知这条路'), { push: false });
  if (places.length && (again || !told.has('test push'))) {
    // 每个推送地址都真的发出去了，才记成接通；没发成功的话下次接着试
    const sent = await tell('', trial('推送 App 这条路'), { issue: false });
    if (sent === places.length && !again) await tell('test push', { title: '推送 App 已接通', long: '刚才往你的推送 App 发了一条测试，这一条只是留个记录，**不是开仓信号**。如果 App 上没有看到那条测试，请告诉我。' }, { push: false });
  }
  return failed;
}

if (process.argv[1] === new URL(import.meta.url).pathname) {
  const log = JSON.parse(await readFile(`${process.env.RECORD_DIR || 'record'}/log.json`, 'utf8'));
  const failed = await run({ log, now: Date.now(), env: process.env, fetch });
  // 有一条路没发出去就让这次运行显示失败，GitHub 会另外发邮件说明
  if (failed.length) { console.error(`没发成功：${failed.join('；')}`); process.exitCode = 1; }
}
