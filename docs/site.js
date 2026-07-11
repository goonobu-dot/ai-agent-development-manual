(function () {
  "use strict";

  const STORAGE_KEY = "ai-agent-manual-progress-v1";
  const COURSE = [
    { path: "learning-path-ai-to-security.html", title: "AI開発からセキュリティまでの統合学習ロードマップ", stage: "導入", keywords: "全体像 学習順" },
    { path: "non-engineer-minimum-knowledge.html", title: "非エンジニアのためのAI開発 最低限知識", stage: "導入", keywords: "用語 データ 権限 テスト" },
    { path: "ai-agent-common-operations.html", title: "AIエージェント共通運用マニュアル", stage: "基礎", keywords: "Claude Code Codex Cursor 指示 権限" },
    { path: "git-github-manual.html", title: "Git / GitHub 詳細マニュアル", stage: "基礎", keywords: "ブランチ コミット 戻す Pull Request" },
    { path: "ai-agent-beginner-approval-guide.html", title: "コード承認判断マニュアル", stage: "実務", keywords: "差分 レビュー 承認 危険サイン" },
    { path: "ai-agent-practical-learning-map.html", title: "AIエージェント実務者の追加学習ロードマップ", stage: "実務", keywords: "要件 テスト デバッグ 運用" },
    { path: "ai-security-claude-code-manual.html", title: "Claude Code AIセキュリティ管理 手順書", stage: "安全運用", keywords: "職場 導入 データ分類 MCP 許可" },
    { path: "ai-security-claude-code-guide.html", title: "Claude Code AIセキュリティ管理 詳細解説書", stage: "安全運用", keywords: "脅威 権限 プロンプトインジェクション" },
    { path: "ai-cloud-security-learning-plan.html", title: "クラウド・セキュリティ学習計画", stage: "専門基礎", keywords: "学習計画 クラウド セキュリティ" },
    { path: "ai-cloud-security-chapter-01-foundations.html", title: "第1章 コンピューター・ネットワーク・Web基礎", stage: "専門基礎", keywords: "通信 HTTP DNS" },
    { path: "ai-cloud-security-chapter-02-linux-server.html", title: "第2章 Linuxとサーバー運用基礎", stage: "専門基礎", keywords: "Linux SSH ログ 権限" },
    { path: "ai-cloud-security-chapter-03-web-mechanics.html", title: "第3章 Webの仕組みと認証基礎", stage: "専門基礎", keywords: "Web Cookie Session 認証" },
    { path: "ai-cloud-security-chapter-04-web-security.html", title: "第4章 Webセキュリティ基礎", stage: "専門基礎", keywords: "OWASP 脆弱性 入力検証" },
    { path: "ai-cloud-security-chapter-05-aws-basics.html", title: "第5章 AWS基礎", stage: "クラウド", keywords: "AWS IAM VPC" },
    { path: "ai-cloud-security-chapter-06-google-cloud-basics.html", title: "第6章 Google Cloud基礎", stage: "クラウド", keywords: "GCP IAM ネットワーク" },
    { path: "ai-cloud-security-chapter-07-cloudflare-basics.html", title: "第7章 Cloudflare基礎", stage: "クラウド", keywords: "DNS CDN WAF" },
    { path: "ai-cloud-security-chapter-08-cloud-security.html", title: "第8章 クラウドセキュリティ実践", stage: "クラウド", keywords: "責任共有 IAM ログ" },
    { path: "ai-cloud-security-chapter-09-cloud-cost.html", title: "第9章 クラウドコスト最適化", stage: "クラウド", keywords: "FinOps 予算 コスト" },
    { path: "ai-cloud-security-chapter-10-iac-config-review.html", title: "第10章 IaCと設定レビュー", stage: "実践", keywords: "Terraform 設定 差分" },
    { path: "ai-cloud-security-chapter-11-reporting-audit.html", title: "第11章 診断・監査・レポート", stage: "実践", keywords: "監査 証拠 報告" },
    { path: "ai-cloud-security-chapter-12-portfolio-simulations.html", title: "第12章 模擬案件とポートフォリオ", stage: "実践", keywords: "演習 成果物 ポートフォリオ" },
    { path: "ai-cloud-security-supplement-practitioner-gaps.html", title: "補講 AI時代の実務者ギャップを埋める知識", stage: "発展", keywords: "SSDF SRE FinOps Secure by Design" },
    { path: "ai-cloud-security-advanced-index.html", title: "上級セキュリティ別冊 目次", stage: "上級", keywords: "上級 専門" },
    { path: "ai-cloud-security-advanced-a1-security-engineering.html", title: "上級A1 セキュリティ工学と脅威モデリング", stage: "上級", keywords: "脅威モデリング リスク" },
    { path: "ai-cloud-security-advanced-a2-identity-crypto-protocols.html", title: "上級A2 暗号・認証・プロトコル", stage: "上級", keywords: "暗号 認証 プロトコル" },
    { path: "ai-cloud-security-advanced-a3-advanced-appsec.html", title: "上級A3 高度なWeb / AppSec", stage: "上級", keywords: "AppSec 設計レビュー" },
    { path: "ai-cloud-security-advanced-a4-advanced-cloud-architecture.html", title: "上級A4 高度なクラウド防御設計", stage: "上級", keywords: "クラウド アーキテクチャ" },
    { path: "ai-cloud-security-advanced-a5-detection-incident-response.html", title: "上級A5 検知工学とインシデント対応", stage: "上級", keywords: "検知 インシデント 対応" },
    { path: "ai-cloud-security-advanced-a6-supply-chain-containers.html", title: "上級A6 サプライチェーン・コンテナ・CI/CD", stage: "上級", keywords: "依存関係 コンテナ CI/CD" },
    { path: "ai-cloud-security-advanced-a7-advanced-ai-security-workflow.html", title: "上級A7 AI支援セキュリティワークフロー", stage: "上級", keywords: "AI セキュリティ ワークフロー" },
    { path: "ai-cloud-security-advanced-a8-research-capstone.html", title: "上級A8 研究読解・模擬監査・総合演習", stage: "上級", keywords: "研究 監査 総合演習" },
    { path: "publication-checklist.html", title: "GitHub公開前チェックリスト", stage: "公開", keywords: "公開 README ライセンス 秘密情報" }
  ];

  function currentPath() {
    const name = window.location.pathname.split("/").pop();
    return name || "index.html";
  }

  function readProgress() {
    try {
      const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
      return {
        completed: saved && Array.isArray(saved.completed) ? saved.completed : [],
        lastOpened: saved && typeof saved.lastOpened === "string" ? saved.lastOpened : ""
      };
    } catch (_error) {
      return { completed: [], lastOpened: "" };
    }
  }

  function writeProgress(state) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (_error) {
      return false;
    }
  }

  function updateLastOpened() {
    const path = currentPath();
    if (path === "index.html" || !COURSE.some((item) => item.path === path)) return;
    const state = readProgress();
    state.lastOpened = path;
    writeProgress(state);
  }

  function renderPageProgress() {
    const path = currentPath();
    const item = COURSE.find((entry) => entry.path === path);
    const actions = document.querySelector(".learning-nav-actions");
    if (!item || !actions) return;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "button progress-toggle";
    const refresh = function () {
      const completed = readProgress().completed.includes(path);
      button.textContent = completed ? "読了済み（取り消す）" : "この資料を読了にする";
      button.setAttribute("aria-pressed", String(completed));
    };
    button.addEventListener("click", function () {
      const state = readProgress();
      state.completed = state.completed.includes(path)
        ? state.completed.filter((entry) => entry !== path)
        : state.completed.concat(path);
      writeProgress(state);
      refresh();
    });
    refresh();
    actions.prepend(button);
  }

  function renderDashboard() {
    const root = document.querySelector("[data-learning-dashboard]");
    if (!root) return;

    const state = readProgress();
    const completed = new Set(state.completed.filter((path) => COURSE.some((item) => item.path === path)));
    const percent = Math.round((completed.size / COURSE.length) * 100);
    const next = COURSE.find((item) => !completed.has(item.path)) || COURSE[0];
    const last = COURSE.find((item) => item.path === state.lastOpened);

    const count = root.querySelector("[data-progress-count]");
    const bar = root.querySelector("[data-progress-bar]");
    const nextLink = root.querySelector("[data-next-learning]");
    const resumeLink = root.querySelector("[data-resume-learning]");
    count.textContent = completed.size + " / " + COURSE.length + "資料（" + percent + "%）";
    bar.value = completed.size;
    bar.max = COURSE.length;
    nextLink.href = next.path;
    nextLink.textContent = completed.size === COURSE.length ? "最初から見直す" : "次の未読: " + next.title;
    if (last) {
      resumeLink.href = last.path;
      resumeLink.textContent = "前回の続き: " + last.title;
    } else {
      resumeLink.href = COURSE[0].path;
      resumeLink.textContent = "最初の資料から始める";
    }

    const reset = root.querySelector("[data-reset-progress]");
    reset.addEventListener("click", function () {
      if (!window.confirm("このブラウザに保存した読了状況をすべて消去しますか？")) return;
      writeProgress({ completed: [], lastOpened: "" });
      renderDashboard();
    }, { once: true });
  }

  function renderSearch() {
    const input = document.querySelector("[data-material-search]");
    const results = document.querySelector("[data-material-results]");
    if (!input || !results) return;

    const draw = function () {
      const query = input.value.trim().toLocaleLowerCase("ja");
      const matches = COURSE.filter((item) => {
        const haystack = (item.title + " " + item.stage + " " + item.keywords).toLocaleLowerCase("ja");
        return !query || haystack.includes(query);
      });
      results.replaceChildren(...matches.map((item) => {
        const entry = document.createElement("li");
        const link = document.createElement("a");
        const stage = document.createElement("span");
        link.href = item.path;
        link.textContent = item.title;
        stage.className = "material-stage";
        stage.textContent = item.stage;
        entry.append(link, stage);
        return entry;
      }));
      const status = document.querySelector("[data-search-status]");
      if (status) status.textContent = matches.length + "件を表示";
    };
    input.addEventListener("input", draw);
    draw();
  }

  updateLastOpened();
  renderPageProgress();
  renderDashboard();
  renderSearch();
}());
