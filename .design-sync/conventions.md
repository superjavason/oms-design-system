# 东鹏 OMS 设计系统 — 使用约定

OMS 管理后台设计规范 v2.1。参考飞书 admin console + shadcn/ui。所有组件是 `oms-design-system` 的真实上游代码，从 `window.OmsDS.*` 渲染。

## 设置 / Wrapping

**无需任何 Provider。** 组件是普通受控 React 组件 —— 直接 import 渲染即可。唯一前提：`styles.css` 必须在页面加载（它 `@import` 了 `tokens/tokens.css` 与 `_ds_bundle.css`）。没有它，组件渲染为无样式裸 DOM。

- 全部视觉来自 `:root` 上的 CSS 自定义属性（OKLCH 色彩空间）。**不要硬编码颜色/间距/圆角/字号**，一律引用 `var(--token)`。
- **深色模式**：在任意祖先元素加 `class="dark"` 即可，token 自动切换（`tokens.css` 的 `.dark {}` 重定义）。组件本身无需改动。
- `Tabs`、`Pagination` 是受控组件：必须传 `value`/`page` + `onChange`/`onPageChange`，用 `useState` 驱动。
- `Select` 用原生 `<option>` 作为 children。

## 样式语汇（token 系统）

这是一个 **token + 语义类名** 系统：组件内部已套用 DS 类名（`.btn` `.card` `.badge` …，即「类名即规范」）；**你写布局胶水时用下面这些 `var(--*)` token**，不要发明新色值/尺寸。

| 家族 | 真实 token（节选） |
|---|---|
| 品牌/功能色 | `--color-brand` `--color-brand-hover` · `--color-success` `--color-warning` `--color-danger` `--color-info`（各带 `-light` / `-bg`） |
| 中性色 | `--color-bg` `--color-bg-muted` `--color-fg` `--color-fg-muted` `--color-fg-subtle` `--color-border` |
| 间距（4px 栅格） | `--space-1`(4) … `--space-6`(24) `--space-8`(32) |
| 圆角 | `--radius-sm`(4) `--radius-md`(8,默认) `--radius-lg`(12) `--radius-xl`(16) `--radius-full` |
| 字号（14px 基准） | `--text-2xs` `--text-xs` `--text-sm` `--text-base` `--text-md` `--text-lg` `--text-xl` `--text-2xl` `--text-3xl` |
| 字重 | `--font-weight-normal/medium/semibold/bold` · 字体 `--font-sans` `--font-mono`（系统字体栈，不附带 webfont） |
| 阴影/动效 | `--shadow-xs/sm/md/lg` `--shadow-focus` · `--duration-fast/normal/slow` |

辅助类（已随 `_ds_bundle.css` 发布，可直接用）：lucide 图标尺寸 `icon-xs` / `icon-sm` / `icon-md`；表单 `form-label` / `required` / `field-error`。数字列（金额/KPI/页码）请加 `font-variant-numeric: tabular-nums`。图标仅在功能/可交互处出现，不做装饰。

## 真相在哪里

样式真相：`styles.css` → `@import "tokens/tokens.css"`（全部 token 定义）+ `@import "_ds_bundle.css"`（组件类实现）。先读这两个文件再动样式。
每个组件的 props 与用法：`components/general/<Name>/<Name>.d.ts` 和 `<Name>.prompt.md`。

组件清单（12）：Button · Badge · StatusBadge · Card / CardHeader / CardContent / CardFooter · Input / Select / Textarea · Tabs · Pagination。

## 一个惯用片段

```tsx
const { Card, CardHeader, CardContent, Button, StatusBadge } = window.OmsDS;

<Card style={{ maxWidth: 360 }}>
  <CardHeader title="最新订单" action="共 12 条 · 全部" />
  <CardContent>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <span style={{ color: "var(--color-fg-muted)", fontSize: "var(--text-base)" }}>SO-20260625-001</span>
      <StatusBadge status="processing">配货中</StatusBadge>
    </div>
    <div style={{ marginTop: "var(--space-4)", textAlign: "right" }}>
      <Button size="sm">查看详情</Button>
    </div>
  </CardContent>
</Card>
```

库组件负责控件，DS token 负责你自己的布局间距/颜色。卡片右上角入口统一用「全部 ›」（`CardHeader` 的 `action`，特殊场景可「共 N 条 · 全部」）。
