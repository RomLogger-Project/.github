# .github

RomLogger-Project 組織の共通ファイルを置くリポジトリです。

| ファイル | 役割 |
| --- | --- |
| [profile/README.md](profile/README.md) | [組織のトップページ](https://github.com/RomLogger-Project)に表示される紹介文 |
| [profile/images/](profile/images) | 紹介文の画像。図の元データと書き出し用のスクリプトは `src/` |
| [.github/ISSUE_TEMPLATE/](.github/ISSUE_TEMPLATE) | Issue の入力フォーム（不具合の報告、機能の提案） |
| [.github/PULL_REQUEST_TEMPLATE.md](.github/PULL_REQUEST_TEMPLATE.md) | プルリクエストの本文のひな形 |
| [CONTRIBUTING.md](CONTRIBUTING.md) | 参加の手引き |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | 行動規範（Contributor Covenant 3.0） |
| [SECURITY.md](SECURITY.md) | 脆弱性の報告方法 |

`profile/` 以外は、組織内のリポジトリに同じ種類のファイルがない場合の既定として使われます。リポジトリ側に置いたファイルが優先されます。リポジトリに Issue テンプレートの設定が1つでもあると、ここのフォームは使われません。

- フォームが付けるラベル（`bug`、`enhancement`）は、使う側のリポジトリにも必要です。
- ライセンスは既定にできないため、各リポジトリに `LICENSE` を置きます。
- 他のリポジトリの画面にも表示されるため、リンクは絶対URLで書きます（この README を除く）。

仕様: [Creating a default community health file](https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/creating-a-default-community-health-file)
