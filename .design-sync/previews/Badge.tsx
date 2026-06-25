import { Badge } from "oms-design-system";

const row: React.CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  gap: 8,
  alignItems: "center",
};

export const Variants = () => (
  <div style={row}>
    <Badge>主标签</Badge>
    <Badge variant="secondary">128</Badge>
    <Badge variant="outline">线框</Badge>
    <Badge variant="destructive">未读 5</Badge>
    <Badge variant="success">已完成</Badge>
    <Badge variant="warning">待处理</Badge>
    <Badge variant="info">处理中</Badge>
  </div>
);

export const CountUsage = () => (
  <div style={{ ...row, gap: 16 }}>
    <span style={{ display: "inline-flex", gap: 8, alignItems: "center" }}>
      全部 <Badge variant="secondary">35</Badge>
    </span>
    <span style={{ display: "inline-flex", gap: 8, alignItems: "center" }}>
      待提货 <Badge variant="secondary">12</Badge>
    </span>
    <span style={{ display: "inline-flex", gap: 8, alignItems: "center" }}>
      消息 <Badge variant="destructive">9</Badge>
    </span>
  </div>
);
