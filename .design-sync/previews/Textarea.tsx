import { Textarea } from "oms-design-system";

export const Default = () => (
  <div style={{ maxWidth: 480 }}>
    <Textarea placeholder="请输入备注信息…" rows={4} />
  </div>
);

export const WithValue = () => (
  <div style={{ maxWidth: 480 }}>
    <Textarea
      rows={4}
      defaultValue={"客户要求：\n1. 货物分两批发出\n2. 第一批含瓷砖 200 箱"}
    />
  </div>
);
