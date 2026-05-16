# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev      # 開発サーバー起動 (http://localhost:3000)
npm run build    # プロダクションビルド
npm run lint     # ESLint
npx tsc --noEmit # 型チェックのみ
```

## Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4** — `tailwind.config.ts` は存在しない。カスタムテーマは `src/app/globals.css` の `@theme` ブロックで定義
- **localStorage のみ**（バックエンド・DB なし）

## Architecture

シングルページアプリ（`/`）。`page.tsx` が Orchestrator として `useProjectStore` の state とアクションを各コンポーネントに配る。

```
src/
├── app/page.tsx              # Orchestrator（ロジックなし、配線のみ）
├── hooks/useProjectStore.ts  # useReducer + localStorage 自動同期
├── lib/localStorage.ts       # load / save ユーティリティ（キー: projectflow-mini:state）
├── types/index.ts            # Phase / FeatureItem / ProjectInfo / ProjectState / ProjectAction
└── components/
    ├── layout/               # Header（リセット）・TwoColumnLayout（PC2列/スマホ1列）
    ├── input/                # ProjectInfoForm（F-01）・FeatureInputForm（F-02/F-03）
    ├── display/              # TreeView・TreeNode・PhaseSection（F-04）
    └── ui/                   # Card・Button・TextInput・Textarea・PhaseBadge
```

## Key Patterns

- `useProjectStore` の `useReducer` init 関数で localStorage を読み込む（SSR 安全）
- `FeatureInputForm` は内部に draft state を持ち、「追加する」押下時のみ dispatch する
- フェーズカラー: MVP=green / v1.0=blue / v2.0=purple（`PhaseBadge.tsx` の `phaseStyles` で一元管理）
- `dispatch` は外部に露出せず、`setProjectInfo` / `addFeature` / `resetAll` にラップして公開

## MVP Scope (implemented)

F-01〜F-06 が実装済み。F-07（編集）・F-08（削除）は v1.0 スコープ。
