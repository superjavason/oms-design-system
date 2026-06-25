import { useState } from "react";
import { Pagination } from "oms-design-system";

export const Basic = () => {
  const [page, setPage] = useState(3);
  return <Pagination total={1286} page={page} pageSize={20} onPageChange={setPage} />;
};

export const FewPages = () => {
  const [page, setPage] = useState(1);
  return <Pagination total={86} page={page} pageSize={20} onPageChange={setPage} />;
};
