import { Select } from "oms-design-system";

export const Default = () => (
  <div style={{ maxWidth: 320, display: "flex", flexDirection: "column", gap: 12 }}>
    <Select defaultValue="">
      <option value="" disabled>
        订单状态
      </option>
      <option value="pending">待审核</option>
      <option value="processing">配货中</option>
      <option value="done">已完成</option>
    </Select>
    <Select inputSize="sm" defaultValue="all">
      <option value="all">全部客户</option>
      <option value="1">佛山禅城建材城</option>
      <option value="2">广州天河旗舰店</option>
    </Select>
  </div>
);
