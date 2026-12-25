# muse-rituals

[English](./README.md) | [繁體中文 (台灣)](./README.zh-TW.md) | **日本語**

> Meta Muse 向けの控えめな朝昼夜リチュアル、パートナー日記、感情・境界シグナル、`ATTENTION_GATE` テンプレート。

---

## 安全なインストール手順（`v0.2.1`）

スクリプトは自動実行されません（[`install-manifest.json`](./install-manifest.json) 参照）。

1. **読み取り専用で確認**（タグ `v0.2.1` 固定）:
   ```bash
   git clone --branch v0.2.1 --depth 1 https://github.com/4yuying/muse-rituals.git
   ```
2. **バックアップ** → 3. **差分確認** → 4. **承認** → 5. **適用**。
   - 最初は `daily-rituals` の **1 枠だけ**（朝または夜）を試すことをおすすめします。
   - `partner-diary` の保存先は `workspace/partner-diary/YYYY-MM-DD.md`（保持 30 日・機密情報除外）。
   - **Muse 標準の静穏時間・通知設定が常に最優先されます。**

### アンインストール / ロールバック
`~/workspace/custom-skills/` からコピーしたフォルダを削除し、作成したリマインダーをオフにしてください。

## 免責事項
本プロジェクトは非公式であり、Meta とは提携・承認・サポート関係にありません。Muse は Meta の製品です。

## ライセンス
MIT
