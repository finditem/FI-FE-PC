import { ReactNode } from "react";
import { MyPagePanelLayout } from "@/components";

/** 왼쪽 사이드 패널이 있는 마이페이지 화면의 배치입니다. 패널이 없는 화면(회원 탈퇴 완료)은 `(panel)` 밖에 둡니다. */
export default function Layout({ children }: { children: ReactNode }) {
  return <MyPagePanelLayout>{children}</MyPagePanelLayout>;
}
