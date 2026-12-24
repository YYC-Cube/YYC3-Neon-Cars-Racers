# Neon Cars Racers — YYC3-Neon-Cars-Racers

![YYC³ Family Banner](public/yyc3-family.png)

> **_YYC³_**（YanYuCloudCube™ · 注册商标）
> _言启象限 | 语枢未来_
> **_Words Initiate Quadrants, Language Serves as Core for Future_**
> _万象归元于云枢 | 深栈智启新纪元_
> **_All things converge in cloud pivot; Deep stacks ignite a new era of intelligence_**

**中文** | [English](#english)

[![CI](https://github.com/YYC-Cube/YYC3-Neon-Cars-Racers/actions/workflows/ci.yml/badge.svg)](https://github.com/YYC-Cube/YYC3-Neon-Cars-Racers/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-1.0.0-green.svg)](package.json)
[![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)](https://vite.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tested with Vitest](https://img.shields.io/badge/tested_with-Vitest_5-729b1b?logo=vitest&logoColor=white)](tests/smoke.test.ts)
[![Contributing](https://img.shields.io/badge/contributions-welcome-orange)](CONTRIBUTING.md)
[![Code of Conduct](https://img.shields.io/badge/code_of_conduct-required-red)](CODE_OF_CONDUCT.md)
[![Security Policy](https://img.shields.io/badge/security-policy-blueviolet)](SECURITY.md)
[![Coverage](https://img.shields.io/badge/coverage-65%25-green)](./vitest.config.ts) <!-- yyc3:coverage-badge -->

Neon Cars Racers 是一款西班牙语界面的霓虹夜山道竞速浏览器游戏：SVG 伪 3D 视角下与三位 AI 车手（Ghost/Viper/Phantom）比拼 2400m 冲线，含加速/刹车/转向/跳跃/氮气五键操控、车道障碍躲避、车库选车（Tesla/Porsche/Lamborghini/Bugatti）与积分解锁经济。React 19 + Vite 8 + Tailwind CSS 4，无游戏引擎。Developed by **YYC³ Team** · YYC³ (YanYuCloudCube™).

## 🌍 设计语言 · Design Language

**双语全局全维度覆盖 / Bilingual global coverage in all dimensions**

- 当前语种 / Current language：**中文 / Chinese**（默认显示 / default display）
- 副语种 / Secondary language：English
- 可安装 YYC³ 自研语言包 / Installable YYC³ self-developed i18n package：

```bash
npm i @yyc3/i18n-core
```

> @yyc3/i18n-core 是 YYC³（YanYuCloudCube）智能应用链中的国际化基础设施层，为整个生态提供多语言、AI翻译、MCP协议集成能力。它不仅是一个独立的 i18n 框架，更是 YYC³ 生态「五高五标五化五维」核心理念在国际化领域的具体落地。
>
> @yyc3/i18n-core is the i18n infrastructure layer of the YYC³ (YanYuCloudCube) intelligent application chain, providing multilingual support, AI translation and MCP protocol integration. It is not only an independent i18n framework, but also a concrete implementation of the YYC³ "Five-High, Five-Standard, Five-Transformation, Five-Dimension" core philosophy in the internationalization domain.

## 特性

- **伪 3D SVG 赛道**（`src/App.tsx` Track）：透视缩放与动态条纹/护栏渲染，`RearCar` 组件按变体绘制车辆（含 `tesla-plaid.webp` 精灵图与矢量回退）。
- **竞速物理**：速度上限（极速 + 氮气 boost）、加速度衰减、侧向平滑、`airTime` 跳跃弧线、9 个固定车道障碍与碰撞判定。
- **AI 车手**：三辆 bot 各有车道与巡航速度，正弦漂移并预判避障。
- **氮气系统**：Shift 触发（消耗 25/s），空中滞留奖励回充；HUD 实时显示距离/速度/名次。
- **车库与经济**：四辆车（免费起，最高 1800 CR）按 `speed/boost/pull` 三维数据区分；完赛名次发放 0–420 CR 积分。
- **双语切换视图**：race/garage 平滑滚动导航，比赛可暂停/继续，键盘映射支持 WASD/方向键/空格/Shift。

## 快速开始

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

## 架构

```mermaid
flowchart LR
    A["index.html #root → src/main.tsx"] --> B["src/App.tsx 游戏状态机"]
    B --> C["Track：SVG 伪 3D 渲染"]
    B --> D["RearCar 车辆精灵/矢量"]
    B --> E["车库选车与积分"]
    F["keydown/keyup 键盘输入"] --> B
```

| 模块 | 职责 |
| --- | --- |
| `index.html` | 挂载点（`#root`） |
| `src/main.tsx` | React 19 StrictMode 入口 |
| `src/App.tsx` | 车辆/赛道/AI 数据、竞速循环（rAF）、HUD、车库与结果页 |
| `public/` | `tesla-plaid.webp` 车辆精灵、`neon-ridge.webp` 背景、favicon |
| `tests/smoke.test.ts` | 基线冒烟测试（挂载点与包名校验） |

## 安全与隐私

- 完全离线：无账号、无真实支付、无网络请求、无追踪；积分与解锁仅存组件状态。
- 游戏"价格"为虚构演示数值，非真实货币。
- 无本地存储写入，刷新即重置。

## 文档

<!-- yyc3:dev-docs -->
> 📘 开发者文档：[目录索引](./docs/yyc3-neon-cars-racers/README.md) · [架构说明](./docs/yyc3-neon-cars-racers/yyc3-neon-cars-racers-架构说明.md) · [快速开始与构建测试](./docs/yyc3-neon-cars-racers/yyc3-neon-cars-racers-快速开始-构建测试.md) · [发布运维与 FAQ](./docs/yyc3-neon-cars-racers/yyc3-neon-cars-racers-发布运维-FAQ.md) · [文档总索引](./docs/README.md)


| 文档 | 说明 |
| --- | --- |
| [English](#english) | English README |
| [CONTRIBUTING.md](CONTRIBUTING.md) | 贡献指南 |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | 社区行为准则 |
| [SECURITY.md](SECURITY.md) | 安全政策 |
| [docs/logs](docs/logs) | 会话日志 |

## 许可证

MIT — 见 [LICENSE](LICENSE)。

---

## English

Neon Cars Racers is a Spanish-language neon night-mountain racing browser game: an SVG pseudo-3D view where you race three AI drivers (Ghost/Viper/Phantom) to the 2400m finish line, with five-key controls (throttle/brake/steer/jump/nitro), lane obstacle dodging, a garage of four cars (Tesla/Porsche/Lamborghini/Bugatti), and a credit-unlock economy. React 19 + Vite 8 + Tailwind CSS 4, no game engine. Developed by **YYC³ Team** · YYC³ (YanYuCloudCube™).

### Features

- **Pseudo-3D SVG track** (`src/App.tsx` Track): perspective scaling with dynamic stripes/guardrails; the `RearCar` component draws cars per variant (with a `tesla-plaid.webp` sprite and vector fallback).
- **Racing physics**: speed cap (top speed + nitro boost), thrust decay, smoothed lateral movement, an `airTime` jump arc, 9 fixed lane obstacles and collision detection.
- **AI drivers**: three bots with their own lanes and cruise speeds, sine drift and anticipatory obstacle avoidance.
- **Nitro system**: Shift to trigger (drains 25/s) with airtime refill bonus; the HUD shows distance/speed/rank live.
- **Garage & economy**: four cars (free starter up to 1800 CR) differentiated by `speed/boost/pull` stats; finish positions pay 0–420 CR.
- **View switching**: smooth race/garage navigation, pausable races, and a key map supporting WASD/arrows/Space/Shift.

### Quick Start

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

### Architecture

```mermaid
flowchart LR
    A["index.html #root → src/main.tsx"] --> B["src/App.tsx game state machine"]
    B --> C["Track: SVG pseudo-3D rendering"]
    B --> D["RearCar sprite/vector cars"]
    B --> E["Garage selection & credits"]
    F["keydown/keyup input"] --> B
```

### Security / Privacy

- Fully offline: no accounts, no real payments, no network requests, no tracking; credits and unlocks live in component state.
- In-game "prices" are fictional demo values, not real currency.
- No localStorage writes; refreshing resets everything.

### License

MIT — see [LICENSE](LICENSE).

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  万象归元于云枢 | 深栈智启新纪元<br>
  <i>All things converge in cloud pivot; Deep stacks ignite a new era of intelligence</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
