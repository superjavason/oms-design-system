import { Card, CardHeader, CardContent } from "oms-design-system";

const card: React.CSSProperties = { maxWidth: 360 };
const muted: React.CSSProperties = { color: "var(--color-fg-muted)", fontSize: "var(--text-base)" };

export const Default = () => (
  <Card style={card}>
    <CardHeader title="最新订单" />
    <CardContent>
      <span style={muted}>默认右上角统一「全部 ›」入口。</span>
    </CardContent>
  </Card>
);

export const WithCount = () => (
  <Card style={card}>
    <CardHeader title="待办事项" action="共 12 条 · 全部" />
    <CardContent>
      <span style={muted}>携带计数的入口文案，落点仍是「全部」。</span>
    </CardContent>
  </Card>
);

export const NoAction = () => (
  <Card style={card}>
    <CardHeader title="资金账号" action={false} />
    <CardContent>
      <span style={muted}>无右上角入口（action=false）。</span>
    </CardContent>
  </Card>
);
