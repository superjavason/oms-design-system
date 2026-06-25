import { Card, CardHeader, CardContent, CardFooter, Button } from "oms-design-system";

export const Default = () => (
  <Card style={{ maxWidth: 360 }}>
    <CardHeader title="订单确认" action={false} />
    <CardContent>
      <span style={{ color: "var(--color-fg-muted)", fontSize: "var(--text-base)" }}>
        请确认订单信息无误后提交。
      </span>
    </CardContent>
    <CardFooter>
      <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", width: "100%" }}>
        <Button variant="outline" size="sm">取消</Button>
        <Button size="sm">提交</Button>
      </div>
    </CardFooter>
  </Card>
);
