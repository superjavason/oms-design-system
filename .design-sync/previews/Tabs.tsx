import { useState } from "react";
import { Tabs } from "oms-design-system";

export const Segment = () => {
  const [v, setV] = useState("today");
  return (
    <Tabs
      value={v}
      onChange={setV}
      items={[
        { key: "today", label: "今日" },
        { key: "week", label: "本周" },
        { key: "month", label: "本月" },
      ]}
    />
  );
};

export const Underline = () => {
  const [v, setV] = useState("all");
  return (
    <Tabs
      variant="underline"
      value={v}
      onChange={setV}
      items={[
        { key: "all", label: "全部", count: 35 },
        { key: "pending", label: "待提货", count: 12 },
        { key: "partial", label: "部分提货", count: 6 },
        { key: "done", label: "已提货", count: 17 },
      ]}
    />
  );
};
