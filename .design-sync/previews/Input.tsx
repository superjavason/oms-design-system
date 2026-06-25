import { Input } from "oms-design-system";

export const Default = () => (
  <div style={{ maxWidth: 320, display: "flex", flexDirection: "column", gap: 12 }}>
    <Input placeholder="请输入订单号 / 客户名" />
    <Input inputSize="sm" placeholder="小尺寸输入框（32px）" />
    <Input disabled placeholder="禁用态" />
  </div>
);

export const WithValue = () => (
  <div style={{ maxWidth: 320 }}>
    <Input defaultValue="佛山禅城建材城" />
  </div>
);

export const ErrorState = () => (
  <div style={{ maxWidth: 320 }}>
    <label htmlFor="cust" style={{ display: "block", marginBottom: 6, fontSize: "var(--text-base)" }}>
      客户名称 <span style={{ color: "var(--color-danger)" }}>*</span>
    </label>
    <Input id="cust" error defaultValue="李" aria-invalid />
    <div style={{ color: "var(--color-danger)", fontSize: "var(--text-sm)", marginTop: 6 }}>
      客户名称至少需要 3 个字符
    </div>
  </div>
);
