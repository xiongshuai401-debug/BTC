# six 666

BTC、ETH 与美股代币的实时行情网页。纯静态，不需要密钥，不连接交易账户。

行情来自 Binance、OKX、Gate、Bybit 的公开接口。数字字体为 IBM Plex Sans（SIL OFL 1.1，见 `fonts/OFL.txt`）。

每根 4 小时和日线收盘后，`recorder/` 会自动判断 BTC 和 ETH 该开多、开空还是观望，并写进 `record/`。`log.json` 只追加，不修改，每条都带着上一条的指纹；每次写入的时间可以在提交记录里核对。

出现新的开仓信号时，`recorder/notify.mjs` 会提醒仓库主人。

仅供参考，不构成投资建议。
