<p align="center">
  <img src="https://raw.githubusercontent.com/RomLogger-Project/.github/main/profile/images/banner.png" alt="RomLogger：車のECUを読み取り、自分のサーバーに記録して、AIで解析する" width="100%">
</p>

<p align="center">
  <a href="https://romlogger-project.github.io/"><b>紹介サイト</b></a> ・
  <a href="https://romlogger-project.github.io/en/"><b>English</b></a> ・
  <a href="https://romlogger-project.github.io/android/"><b>Android</b></a> ・
  <a href="https://romlogger-project.github.io/windows/"><b>Windows</b></a> ・
  <a href="https://romlogger-project.github.io/server/"><b>Server</b></a> ・
  <a href="https://romlogger-project.github.io/ai/"><b>AI連携</b></a>
</p>

RomLogger は、車の ECU から回転数、水温、ブースト圧などを読み取り、GPS や加速度と一緒に自分のサーバーへ記録するソフトウェアです。記録はブラウザのグラフや地図で確認でき、ChatGPT や Claude に「最後の走行で水温はどこまで上がった？」と聞いて調べることもできます。

スバル車（SSM / K-Line）と OpenPort 2.0 の組み合わせで開発しています。実車で確認しているのは、開発者の車両1台だけです。

> [!NOTE]
> 試験段階のソフトウェアです。正式版はまだ公開していません。以下の画面と機能は開発中の版のもので、公開中の試験版（Android v0.1.0-rc.1）とは異なります。各アプリの状況は[開発状況](#開発状況)をご覧ください。

## 画面

<p align="center">
  <img src="https://raw.githubusercontent.com/RomLogger-Project/.github/main/profile/images/screens/android-meter.png" alt="Android アプリのメーター画面。ブースト圧と空燃比の丸メーター、ノック補正、IAM、点火時期、吸気温の数値が並ぶ。" width="100%">
</p>
<p align="center"><b>Android アプリのメーター</b>：記録しながら、現在の値と最小・最大を表示します</p>

<table>
  <tr>
    <td width="50%"><img src="https://raw.githubusercontent.com/RomLogger-Project/.github/main/profile/images/screens/web-analysis.png" alt="Web Console の解析画面。回転数、ブースト圧、スロットル開度のグラフが時刻をそろえて縦に並ぶ。"></td>
    <td width="50%"><img src="https://raw.githubusercontent.com/RomLogger-Project/.github/main/profile/images/screens/web-trips.png" alt="Web Console の走行履歴。走行の軌跡、速度のグラフ、距離や平均速度の集計を表示する。"></td>
  </tr>
  <tr>
    <td><b>Web Console の解析</b>：複数の項目を同じ時間軸で比べます</td>
    <td><b>Web Console の走行履歴</b>：軌跡と速度を照らし合わせます</td>
  </tr>
  <tr>
    <td><img src="https://raw.githubusercontent.com/RomLogger-Project/.github/main/profile/images/screens/android-meter-engine.png" alt="Android アプリで10項目を同時に表示したメーター画面。下限を下回った項目は黄色の枠で示される。"></td>
    <td><img src="https://raw.githubusercontent.com/RomLogger-Project/.github/main/profile/images/screens/android-settings.png" alt="Android アプリの設定画面。画面に出す項目のプリセットと、記録する項目を別々に選ぶ。"></td>
  </tr>
  <tr>
    <td><b>多項目の表示</b>：項目の数に合わせて並べ方が変わります</td>
    <td><b>項目の選択</b>：記録する項目と画面に出す項目を別々に選びます</td>
  </tr>
</table>

<sub>画面の値と車両は、すべて架空のデータです。</sub>

## できること

| 機能 | 内容 |
| --- | --- |
| **計測する** | Android の車載端末だけで、ECU、GPS、加速度を記録し、メーターに表示します。Windows では RomRaider Logger の計測を記録します。 |
| **途切れても残す** | 計測値は先に端末へ保存します。通信が切れている間も記録を続け、つながると未送信の分を送ります。 |
| **ブラウザで見る** | 複数の項目をグラフで比べ、走行の軌跡を地図で確認し、CSV に出力できます。 |
| **AI に聞く** | ChatGPT や Claude から記録を検索し、統計を取れます。端末で許可すれば、計測項目やメーター表示の変更も頼めます。 |

## 仕組み

<p align="center">
  <img src="https://raw.githubusercontent.com/RomLogger-Project/.github/main/profile/images/architecture.png" alt="構成図。車内の Android または Windows アプリが ECU を読み取り、端末に保存してから HTTPS で自分のサーバーへ送る。サーバーは PostgreSQL に保存し、Web Console からブラウザへ、MCP から ChatGPT と Claude へ渡す。AI からの計測項目や表示の変更の依頼は、MCP とサーバーを通り、許可した端末にだけ届く。" width="100%">
</p>

設計では、次の3点を大切にしています。

- **届いたことを確かめる**: サーバーは、データベースへの保存が確定してから受領を返します。端末は受領を確認するまで送り直し、サーバーは重複を取り除きます。
- **値をごまかさない**: 値には単位と取得時刻が付きます。取れなかった値は 0 や直前の値で埋めず、欠測として残します。実測と合成（試験用）のデータも区別します。
- **データは自分で持つ**: 共用のサービスはありません。サーバーは各自で用意し、AI に見せる車両も自分で選びます。AI に質問したときは、回答に使う値がその AI のサービスへ送られます。

## AI への頼み方の例

| 頼み方 | 動作 |
| --- | --- |
| 「最後の走行で、水温はどこまで上がった？」 | 記録の検索と統計 |
| 「ノック補正とブースト圧を計測して」 | 計測項目の変更 |
| 「メーターの表示を切り替えて」 | 車載端末の表示の変更 |

変更の依頼は、端末の設定で許可しているときだけ届きます。初期設定ではオフです。

## はじめる

サーバーは Docker があれば、次のコマンドで起動できます。

```bash
git clone https://github.com/RomLogger-Project/RomLogger-Server.git
cd RomLogger-Server
docker compose up -d --build
docker compose logs web   # 初期設定に使う確認コードが表示されます
```

`http://localhost:8080` を開いて確認コードを入力し、車両を登録します。スマートフォンや AI とつなぐには HTTPS の入口が必要です。続きは[1台で動かす手順](https://github.com/RomLogger-Project/RomLogger-Server/blob/main/docs/ops/standalone.md)にあります。

## 開発状況

| リポジトリ | 役割 | 状況 | ライセンス |
| --- | --- | --- | --- |
| [**RomLogger-Android**](https://github.com/RomLogger-Project/RomLogger-Android) | 車載端末で計測する Android アプリ | 試験版。公開中の rc.1 には実車で ECU の値を読めない不具合があり、修正版を準備中 | MIT |
| [**RomLogger-Windows**](https://romlogger-project.github.io/windows/) | RomRaider Logger と連携する Windows アプリ | 正式な配布は未開始。合成データで確認済み、実車では未確認 | 未定 |
| [**RomLogger-Server**](https://github.com/RomLogger-Project/RomLogger-Server) | 受信、保存、Web Console、AI 連携 | 試験段階。Docker で起動できます。スマートフォンや AI を含めた1台構成での通し確認はこれから | MIT |

## 安全とプライバシー

- ECU からは読み取るだけです。ECU への書き込み、ROM の読み書き、故障コードの消去は実装しません。
- 設定は停車中に行い、走行中は操作しないでください。
- Android アプリの位置の送信は、初期設定でオフです。

詳しくは[安全とプライバシー](https://romlogger-project.github.io/safety/)をご覧ください。

## 参加・連絡

不具合の報告や提案は、該当するリポジトリの Issue へお願いします。英語でも構いません。

[参加の手引き](https://github.com/RomLogger-Project/.github/blob/main/CONTRIBUTING.md) ・ [行動規範](https://github.com/RomLogger-Project/.github/blob/main/CODE_OF_CONDUCT.md) ・ [脆弱性の報告](https://github.com/RomLogger-Project/.github/blob/main/SECURITY.md)

---

<sub>RomLogger は個人が開発しているプロジェクトです。SUBARU、RomRaider、Tactrix の公式製品ではありません。</sub>
