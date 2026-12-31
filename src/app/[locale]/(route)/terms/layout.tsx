import { ReactNode } from "react";
import { MyPagePanelLayout } from "@/components";

/** 약관 네 화면이 함께 쓰는 배치입니다. 약관을 옮겨 다녀도 펼쳐 둔 메뉴가 닫히지 않게 `[termName]`보다 바깥에 사이드 패널을 둡니다. */
export default function Layout({ children }: { children: ReactNode }) {
  return <MyPagePanelLayout>{children}</MyPagePanelLayout>;
}
