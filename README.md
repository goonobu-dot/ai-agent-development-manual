# AIエージェント開発マニュアル

AIエージェントを使ってシステム開発を始める人のための、日本語学習資料集です。

この教材は、Claude Code、Codex、Cursor などのAI開発エージェントを使うときに、非エンジニアや初学者が最低限知っておきたい実務知識をまとめています。コードを一人で書けるようになることだけを目的にせず、AIが出した変更を読み、質問し、止め、確認し、公開判断できる状態を目指します。

## 読む入口

公開版はこちらです。

https://goonobu-dot.github.io/ai-agent-development-manual/

ローカルで読む場合は、ブラウザで以下を開いてください。

```text
docs/index.html
```

GitHub Pagesでは、`docs/index.html` を公開トップとして使っています。

トップページには、全教材の検索、読了状況、前回の続き、次の未読を表示する学習ダッシュボードがあります。進捗は利用者のブラウザの`localStorage`だけに保存され、この教材の管理者へ送信されません。HTML本文はJavaScriptを無効にしても読めます。

## この教材で学べること

- AIエージェントに作業を任せる前の準備
- Git / GitHubで「試して、戻れる」状態を作る方法
- Claude Code、Codex、Cursorなどに共通する安全運用
- コードを完全に読めない人でも、差分と危険サインを見る方法
- 要件定義、テスト、デバッグ、データ保護、公開判断
- セキュリティ、クラウド、運用、監査の基礎
- 非エンジニアがプログラマーと会話するための質問集

## 主な資料

GitHub Pagesで直接HTMLとして開けるリンクです。

- [全体目次](https://goonobu-dot.github.io/ai-agent-development-manual/)
- [AI開発からセキュリティまでの統合学習ロードマップ](https://goonobu-dot.github.io/ai-agent-development-manual/learning-path-ai-to-security.html)
- [非エンジニア向けの最低限知識](https://goonobu-dot.github.io/ai-agent-development-manual/non-engineer-minimum-knowledge.html)
- [Claude Code / Codex / Cursor共通のAIエージェント運用](https://goonobu-dot.github.io/ai-agent-development-manual/ai-agent-common-operations.html)
- [Git / GitHub詳細マニュアル](https://goonobu-dot.github.io/ai-agent-development-manual/git-github-manual.html)
- [コード承認判断マニュアル](https://goonobu-dot.github.io/ai-agent-development-manual/ai-agent-beginner-approval-guide.html)
- [AIエージェント開発の実務学習ロードマップ](https://goonobu-dot.github.io/ai-agent-development-manual/ai-agent-practical-learning-map.html)
- [Claude Code向けセキュリティ手順書](https://goonobu-dot.github.io/ai-agent-development-manual/ai-security-claude-code-manual.html)
- [クラウド・セキュリティ学習計画](https://goonobu-dot.github.io/ai-agent-development-manual/ai-cloud-security-learning-plan.html)
- [上級セキュリティ別冊](https://goonobu-dot.github.io/ai-agent-development-manual/ai-cloud-security-advanced-index.html)
- [GitHub公開前チェックリスト](https://goonobu-dot.github.io/ai-agent-development-manual/publication-checklist.html)

リポジトリ内のファイルとしては、すべて `docs/` 以下にあります。

## 想定読者

- AIでアプリや業務システムを作りたい非エンジニア
- Claude Code、Codex、Cursorなどを使い始めた初学者
- 社内でAI開発のルールや教育資料を整えたい人
- エンジニアと会話しながら開発を進めたい企画、業務、管理側の人

## 教材の考え方

AIエージェントは、コードを読み、編集し、コマンドを実行し、外部ツールと連携できます。便利な一方で、権限を広げすぎると、秘密情報の漏えい、誤った削除、本番環境の破壊、意図しない外部送信につながります。

そのため、この教材では次の順番を重視します。

1. 目的を決める
2. Gitで戻れる状態を作る
3. AIに作業範囲を限定する
4. 差分を見る
5. テストと確認結果を見る
6. 危険な変更は人間が止める
7. 公開後に戻せる状態を作る

## 公開・再利用

この教材は、社内研修、個人学習、勉強会、GitHub Pagesでの公開に使えるように構成しています。

文章、図、教材構成は[Creative Commons Attribution 4.0 International](LICENSE)です。改変、再配布、社内研修での利用ができますが、出典表示と変更内容の明示が必要です。

HTML、CSS、JavaScriptのコード部分は[MIT License](LICENSE-CODE)です。

## 誤りの報告と改善への参加

- 誤字、リンク切れ、古い仕様、分かりにくい説明は、[教材の訂正・改善](https://github.com/goonobu-dot/ai-agent-development-manual/issues/new/choose)から報告できます。
- Pull Requestを送る前に[CONTRIBUTING.md](CONTRIBUTING.md)を確認してください。
- 秘密情報や悪用可能な問題は公開Issueへ書かず、[SECURITY.md](SECURITY.md)に従ってください。

## 注意

この教材は学習資料です。法務、監査、セキュリティ診断、個人情報保護、業界規制に関わる最終判断は、所属組織のルールや専門家の確認に従ってください。

## GitHub Pagesでの公開について

この教材はHTML、CSS、JavaScriptだけで構成された静的サイトです。GitHub Pagesは、GitHubリポジトリ内のHTML、CSS、JavaScriptを公開できる静的サイトホスティング機能として提供されています。そのため、このような公開教材やプロジェクトドキュメントの入口として使う構成は適しています。

ただし、GitHub Pagesは公開サイトです。秘密情報、個人情報、社内URL、未公開の顧客情報、商用SaaSの本体機能、サーバー側処理やデータベースが必要な機能は置かないでください。

このサイト自体はフォーム、広告、アクセス解析を設置しておらず、教材の進捗も外部へ送信しません。ただし、GitHub PagesへのアクセスはGitHubのサービス上で処理されます。詳細はGitHubのPrivacy StatementとPagesの公式説明を確認してください。

## 保守方針

製品固有の画面、設定名、料金、規約は変わる可能性があります。本教材では原則と判断方法を中心にし、製品仕様を扱う箇所では公式資料を参照します。各ページのフッターに構成・リンクの確認日を表示しています。

Pull Requestと`main`へのpushでは、GitHub Actionsが内部リンク、見出し、メタ情報、学習ナビゲーション、教材カタログ、サイトマップを自動確認します。ローカルでも同じ検査を実行できます。

```bash
node scripts/check-site.mjs
```
