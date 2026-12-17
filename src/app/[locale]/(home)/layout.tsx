import { ReactNode } from "react";

export default function Layout({ children }: { children: ReactNode }) {
  // 헤더는 [locale]/layout.tsx에서 그리므로, 헤더 높이(80px)를 뺀 화면 높이 안에서 지도와 목록이 각자 스크롤된다.
  return <div className="flex h-[calc(100vh-80px)] flex-col">{children}</div>;
}
