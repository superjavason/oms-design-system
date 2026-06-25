import { Card, CardHeader, CardContent } from "oms-design-system";

const cardStyle: React.CSSProperties = { maxWidth: 360 };

const Row = ({ k, v }: { k: string; v: string }) => (
  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "var(--text-base)" }}>
    <span style={{ color: "var(--color-fg-muted)" }}>{k}</span>
    <span>{v}</span>
  </div>
);

export const Default = () => (
  <Card style={cardStyle}>
    <CardHeader title="客户信息" />
    <CardContent>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <Row k="客户名称" v="佛山禅城建材城" />
        <Row k="联系电话" v="138 0000 0000" />
        <Row k="信用额度" v="¥500,000" />
      </div>
    </CardContent>
  </Card>
);
