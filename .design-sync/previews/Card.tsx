import { Card, CardHeader, CardContent, CardFooter, Button } from "oms-design-system";

const card: React.CSSProperties = { maxWidth: 360 };
const muted: React.CSSProperties = {
  margin: 0,
  color: "var(--color-fg-muted)",
  fontSize: "var(--text-base)",
};

export const Basic = () => (
  <Card style={card}>
    <CardHeader title="最新订单" />
    <CardContent>
      <p style={muted}>
        卡片内容区。标题字号 14px / 字重 600，标题不加装饰 icon，不挂 badges 或切换控件。
      </p>
    </CardContent>
  </Card>
);

export const WithCountAction = () => (
  <Card style={card}>
    <CardHeader title="待办事项" action="共 12 条 · 全部" />
    <CardContent>
      <p style={muted}>右上角入口可携带计数，文案落点仍是「全部」。</p>
    </CardContent>
  </Card>
);

export const WithFooter = () => (
  <Card style={card}>
    <CardHeader title="资金账号" action={false} />
    <CardContent>
      <p style={{ ...muted, color: "var(--color-fg)", fontSize: "var(--text-xl)", fontWeight: 600 }}>
        ¥1,286,400.00
      </p>
    </CardContent>
    <CardFooter>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
        <span style={{ color: "var(--color-fg-subtle)", fontSize: "var(--text-sm)" }}>更新于 2 分钟前</span>
        <Button variant="ghost" size="sm">明细</Button>
      </div>
    </CardFooter>
  </Card>
);
