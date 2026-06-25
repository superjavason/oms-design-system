import { StatusBadge } from "oms-design-system";

export const States = () => (
  <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
    <StatusBadge status="pending">待提货</StatusBadge>
    <StatusBadge status="done">已完成</StatusBadge>
    <StatusBadge status="processing">配货中</StatusBadge>
  </div>
);
