import { Download, Plus, Trash2, Settings } from "lucide-react";
import { Button } from "oms-design-system";

const row: React.CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  gap: 12,
  alignItems: "center",
};

export const Variants = () => (
  <div style={row}>
    <Button>主按钮</Button>
    <Button variant="outline">线框按钮</Button>
    <Button variant="ghost">幽灵按钮</Button>
    <Button variant="secondary">次要按钮</Button>
    <Button variant="destructive">危险按钮</Button>
  </div>
);

export const Sizes = () => (
  <div style={row}>
    <Button size="default">默认 36px</Button>
    <Button size="sm">小号 32px</Button>
    <Button size="xs">超小 26px</Button>
  </div>
);

export const WithIcons = () => (
  <div style={row}>
    <Button>
      <Download className="icon-sm" aria-hidden /> 导出
    </Button>
    <Button variant="outline">
      <Plus className="icon-sm" aria-hidden /> 新建订单
    </Button>
    <Button variant="destructive" size="sm">
      <Trash2 className="icon-sm" aria-hidden /> 删除
    </Button>
    <Button variant="outline" iconOnly aria-label="设置">
      <Settings className="icon-sm" aria-hidden />
    </Button>
  </div>
);

export const Disabled = () => (
  <div style={row}>
    <Button disabled>禁用主按钮</Button>
    <Button variant="outline" disabled>
      禁用线框
    </Button>
  </div>
);
