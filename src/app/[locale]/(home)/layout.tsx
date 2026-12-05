import { ReactNode, Suspense } from "react";
import { Header } from "@/components";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen flex-col">
      {/* 헤더의 언어 메뉴가 useSearchParams를 써서 정적 렌더링 중 Suspense 경계가 필요하다. */}
      <Suspense fallback={<div className="h-20 shrink-0" />}>
        <Header />
      </Suspense>
      {children}
    </div>
  );
}
