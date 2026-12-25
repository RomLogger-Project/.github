# RomLogger

車両の計測データを記録してサーバーに集め、ChatGPT や Claude などの AI から検索・解析するためのソフトウェアです。

*RomLogger records vehicle telemetry (ECU, GPS and motion sensors), stores it on your own server, and lets AI assistants such as ChatGPT and Claude query it over MCP. It never writes to the ECU. Documentation is in Japanese.*

> [!NOTE]
> 開発中です。正式版はまだ公開していません。

## 構成

```mermaid
flowchart LR
  A["Android アプリ"] -->|HTTPS| S["Server"]
  W["Windows Agent<br/>（RomRaider と連携）"] -->|HTTPS| S
  S <-->|MCP| AI["ChatGPT / Claude"]
```

| リポジトリ | 役割 | ライセンス |
| --- | --- | --- |
| [RomLogger_AndroidApp](https://github.com/zawa356/RomLogger_AndroidApp) | 車載 Android アプリ。ECU・GPS・加速度の記録、メーター表示、サーバーへの送信 | MIT |
| [RomRaider_agent](https://github.com/RomLogger-Project/RomRaider_agent) | Windows の RomRaider Logger と連携し、計測を記録してサーバーへ送るアプリ | 未定 |
| [RomRaiderServer](https://github.com/zawa356/RomRaiderServer) | 計測データの受信と保存、AI 向けの MCP サーバー、Web 画面 | MIT |

## 安全方針

- ECU への書き込み、ROM の読み書き、故障コードの消去は実装しません。ECU からは読み取るだけです。
- 運転中の画面操作を前提にしません。
- 公開リポジトリには、位置情報、車両を識別できる情報、認証情報を置きません。

## 参加・連絡

- 不具合の報告や提案は、該当するリポジトリの Issue へお願いします。書き方は[参加の手引き](https://github.com/RomLogger-Project/.github/blob/main/CONTRIBUTING.md)にあります。
- 脆弱性は公開の Issue に書かず、[報告方法](https://github.com/RomLogger-Project/.github/blob/main/SECURITY.md)に従ってください。

RomLogger は RomRaider の公式プロジェクトではありません。
