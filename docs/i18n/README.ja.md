<!-- Generated from site/i18n/ja.json by site/build.mjs. Edit that file, not this one. -->

<p align="center"><a href="../../README.md">English</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Indonesia</a> · <a href="README.it.md">Italiano</a> · <b>日本語</b> · <a href="README.ko.md">한국어</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português</a> · <a href="README.ru.md">Русский</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-CN.md">简体中文</a></p>

# Nodrella

**お客様より先に障害に気づく**

Nodrellaは、すべてのサーバーのアプリを、自分でホストする1つのダッシュボードから見守ります。アプリを自動で見つけ、壊れたら知らせ、スマートフォンから再起動できます。

[ライブデモを試す](https://nodrella.bridgeapi.top/demo/) · [ウェブサイト](https://nodrella.bridgeapi.top/ja/) · [リリース](https://github.com/nourddinak/nodrella/releases) · [ドキュメント](../install.md)

[![Nodrellaの概要画面：5台のサーバー、アプリ、対応中のインシデント、リソース使用状況](../../site/img/demo.gif)](https://nodrella.bridgeapi.top/demo/)

## 導入はサーバー1台、VPSごとにコマンド1つ

**1. 中央サーバーをインストール.** 小さなVPSにドメインを向けて、これを実行します。ダッシュボード、HTTPS、毎日のバックアップが設定されます。

```bash
curl -fsSL https://raw.githubusercontent.com/nourddinak/nodrella/main/scripts/install-server.sh | sudo bash -s -- --domain ops.example.com
```

> **実行する前に、ops.example.comを自分のドメインに変更してください。**

**2. サーバーを追加.** ダッシュボードに、使い捨てトークン付きのコマンドが表示されます。各VPSで実行すると自動で接続します。

```bash
curl -fsSL https://ops.example.com/install.sh | sudo bash -s -- <one-time-token>
```

**3. アプリを選ぶ.** PM2、systemd、Docker、Caddyで動くアプリは自動で見つかります。監視するものを選んでください。

個人利用は無料。UbuntuとDebianで動きます。

## サーバーの動きを、すべて1か所に

### 監視

- サーバーとアプリごとのCPU、メモリ、ディスク、ネットワーク
- ライブログと7日分の全文検索
- 複数の自分のサーバーから毎分サイトをチェック
- SSL証明書、ドメイン更新、実行されなかったcronジョブ

### アラート

- プッシュ通知、Telegram、Discord、WhatsApp、ntfy、webhook
- 応答がなければ次の人へ回るオンコール当番
- 自動で開き、自動で閉じるインシデント
- ディスクが満杯になる数日前に警告

### 操作

- アプリの起動、停止、再起動、リロードをワンクリックで
- プッシュのたびにGitHubからサイトとDockerアプリをデプロイ
- データベースとフォルダを、選んだストレージへ毎日バックアップ
- PostgreSQL、MySQL、SQLiteへの読み取り専用クエリ

### セキュリティ

- 開いているポート、未適用の更新、公開状態の.envファイルを1日2回チェック
- SSHログインを国付きで表示し、新しい国からのログインを通知
- アプリのパッケージを既知の脆弱性と毎日照合
- SSHの総当たりを全サーバーでブロック

### 共有

- 独自ドメインで公開できる、稼働履歴付きステータスページ
- アクセスできるサーバーを限定したチームアカウント
- 読み取り専用APIトークンと、Grafana向けのPrometheusメトリクス
- 月次の稼働率レポート

## 監視ツールを侵入口にしない

- サーバーのポートを開ける必要はありません。エージェントは外向きに接続するだけです。
- ブラウザにシェルはありません。実行できるのは、あなたが定義した操作だけです。
- 二要素認証、argon2idによるパスワード保護、監査ログ。
- 機密情報はAES-256で暗号化し、更新は毎回SHA-256で検証します。
- データは自分のサーバーのSQLiteデータベースに残ります。

## よくある質問

**Nodrellaは無料ですか？**

はい。個人利用などの非商用目的なら、サーバー台数の制限なく無料で使えます。企業が事業で使うことはできません。

**オープンソースですか？**

ソースコードは公開されています。非商用目的であれば、読むことも、変更することも、共有することもできますが、商用利用はライセンスで認められていません。

**何が必要ですか？**

Ubuntu 22.04またはDebian 12以降の小さなVPSと、ドメイン名です。監視対象のサーバーにも同じOSが必要で、Intel、AMD、ARMに対応しています。

**どんなアプリを監視できますか？**

PM2、systemd、Dockerで動くものすべて、Caddyが配信する静的サイト、そして任意のWebアドレスです。プログラミング言語は問いません。

**Nodrellaのサーバーが落ちたら？**

アプリは動き続け、エージェントは復旧まで最近のログを保持します。その間アラートは届かないため、アプリとは別のVPSに置いてください。

**更新や削除の方法は？**

更新はダッシュボードでワンクリックです。削除はコマンド1つで、アプリには影響しません。

## 一緒に良くしていきませんか

Nodrellaは使う人とともに成長します。コードを書かなくても協力できます。

- [問題を報告、アイデアを提案](https://github.com/nourddinak/nodrella/issues/new)
- [翻訳を修正、追加](https://github.com/nourddinak/nodrella/tree/main/site/i18n)
- [コードの変更を送る](https://github.com/nourddinak/nodrella/blob/main/CONTRIBUTING.md)

## ドキュメント

詳しいドキュメントは英語です。

- [インストール](../install.md)
- [Docker でインストール](../docker.md)
- [ドキュメント](../operations.md)
- [コマンド](../../COMMANDS.md)
- [ライセンス](../../LICENSE)
