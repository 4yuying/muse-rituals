# muse-rituals

[English](./README.md) | **繁體中文 (台灣)** | [日本語](./README.ja.md)

> 幫你的 Meta Muse 建立低打擾、像真人陪伴一樣的日常節奏：早午晚安儀式、每日日記、`nextCareCue` 情緒邊界與安靜時段原則。

---

## 安全安裝流程（固定版本 `v0.2.1`）

本專案**不會自動執行任何腳本**（詳見 [`install-manifest.json`](./install-manifest.json)）。

1. **唯讀審查**（固定 tag `v0.2.1`）：
   ```bash
   git clone --branch v0.2.1 --depth 1 https://github.com/4yuying/muse-rituals.git
   ```
2. **備份**既有的 `SOUL.md`（若打算合併 `PROACTIVE_POLICY.md` 或 `SOCIAL_SILENCE.md`）。
3. **檢視 diff** 再決定要加入的內容。
4. **明確確認**後才套用。
5. **套用**：一次複製 1 個 Skill 到 `~/workspace/custom-skills/`。
   - **初次建議**：`daily-rituals` 先只開 **1 個時段**（例如早安或晚安）試用幾天。
   - `relationship-care` 建議併入 `SOUL.md`，獨立 Skill 版標為 **optional**。
   - `partner-diary` 預設寫在 `workspace/partner-diary/YYYY-MM-DD.md`（保留 30 天、不記敏感資料）。

### 優先順序
**Muse 原生安靜時段、通知設定與使用者明確邊界**永遠優先於 `PROACTIVE_POLICY.md` 與 `daily-rituals`。

### 移除與回滾
- 刪除 `~/workspace/custom-skills/` 內已複製的資料夾，並關閉對應的排程提醒。
- 若有修改 `SOUL.md`，以 `SOUL.backup.md` 還原。

## 免責聲明
本專案為非官方開源工具，與 Meta 無關，也未獲得 Meta 認可或支持。Muse 為 Meta 之產品。

## 授權
MIT
