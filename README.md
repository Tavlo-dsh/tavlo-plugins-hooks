# Tavlo Hook 与通知插件（`@tavlo-dsh/dsh-plugin-hooks`）

DeepSeek Harness（DSH）`>=0.3.0-rc.1 <0.4.0` 插件：监听 DSH 审批、用户提问、回合生命周期、工具执行、子 Agent、后台任务、工作流、上下文压缩、目标与账号提醒等 **19 个原生 Hook 挂载点**，提供应用内弹窗、跨平台系统通知、Windows 任务栏闪烁、自定义 `.wav` 铃声、本地 Hook 脚本管理与 **11 种三方通知渠道**。

## 安装与构建

需要 Node.js `^24.22.3 || >=26.13.1`、DSH `>=0.3.0-rc.1 <0.4.0` 与 npm/pnpm。

从 npm 安装或更新（将 `web` 换成实际使用的 profile）：

```bash
dsh plugin --profile web add @tavlo-dsh/dsh-plugin-hooks@latest
```

从源码构建：

```bash
npm install
npm run build
npm test
```

本地打包与安装到当前 DSH profile：

```bash
npm pack
dsh plugin --profile web add --prod ./tavlo-dsh-dsh-plugin-hooks-0.1.6.tgz
```

从 `0.1.6` 起，通知 SSE 由 WebServer 精确匹配并复用 Connection 的 owner 校验，避免 DSH 桌面端安装更新时等待常驻连接而报 `desktop update: task inspection timed out`。同时使用 Tavlo 任务看板时，请一并升级到 `0.2.21` 或更高版本。

## 核心能力

- **DSH 设置页一级入口**：在「设置 → Hook」集中管理通知策略、自定义声音、三方通知目标与 19 个 Hook 挂载点。
- **四通道通知调度**：
  1. **DSH 应用内弹窗**：通过 SSE 实时推送，支持自动关闭时间配置与审批消散联动。
  2. **OS 原生系统通知**：Windows WinRT / WSL、macOS `osascript`、Linux `notify-send`，支持窗口聚焦抑制与每挂载点独立铃铛开关。
  3. **Windows 任务栏闪烁**：独立于系统通知开关，支持指定闪烁次数（1–20）或持续到窗口聚焦。
  4. **11 种三方异步通知渠道**：Bark、钉钉、飞书、Telegram、企业微信、PushPlus、WxPusher、Server 酱、ntfy、Gotify、自定义 HTTP，凭证存放在 DSH 本地凭证库（`~/.dsh/.credentials.yaml`），外发仅包含脱敏摘要与项目目录 basename。
- **跨平台 Hook 脚本**：预置 8 个默认 `.mjs` 脚本（含工具审计示例），支持上传 `.mjs`/`.js`/`.cjs`/`.ps1`/`.sh`/`.py`/`.cmd`/`.bat` 脚本、工具正则 matcher、超时限制、源码查看、单脚本测试运行与最近 50 条执行日志。
