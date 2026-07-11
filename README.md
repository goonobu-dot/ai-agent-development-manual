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

## この教材で学べること

- AIエージェントに作業を任せる前の準備
- Git / GitHubで「試して、戻れる」状態を作る方法
- Claude Code、Codex、Cursorなどに共通する安全運用
- コードを完全に読めない人でも、差分と危険サインを見る方法
- 要件定義、テスト、デバッグ、データ保護、公開判断
- セキュリティ、クラウド、運用、監査の基礎
- 非エンジニアがプログラマーと会話するための質問集

## 主な資料

- `docs/index.html`: 全体目次
- `docs/ai-agent-common-operations.html`: Claude Code / Codex / Cursor共通のAIエージェント運用
- `docs/non-engineer-minimum-knowledge.html`: 非エンジニア向けの最低限知識
- `docs/ai-agent-practical-learning-map.html`: AIエージェント開発の追加学習ロードマップ
- `docs/ai-agent-beginner-approval-guide.html`: コード承認判断マニュアル
- `docs/git-github-manual.html`: Git / GitHub詳細マニュアル
- `docs/ai-security-claude-code-manual.html`: Claude Code向けセキュリティ手順書
- `docs/ai-cloud-security-learning-plan.html`: クラウド・セキュリティ学習計画
- `docs/publication-checklist.html`: GitHub公開前チェックリスト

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

文章や構成を改変して使う場合は、元資料へのクレジットを残してください。詳しくは `LICENSE` を参照してください。

## 注意

この教材は学習資料です。法務、監査、セキュリティ診断、個人情報保護、業界規制に関わる最終判断は、所属組織のルールや専門家の確認に従ってください。
