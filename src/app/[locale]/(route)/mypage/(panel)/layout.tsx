import { ReactNode } from "react";
import { MOCK_MYPAGE_USER } from "@/mock/data";
import { MyPageSidePanel } from "../_components";

/**
 * 왼쪽 사이드 패널이 있는 마이페이지 화면의 두 칸 배치입니다.
 *
 * @remarks
 * - Figma에서 언어 설정, 비밀번호 변경, 회원 탈퇴 화면에는 패널이 없습니다. 그런 화면은 `(panel)` 밖(`mypage/language` 등)에 둡니다.
 * - 화면을 옮겨도 이 레이아웃은 유지되어, 사용자가 펼쳐 둔 메뉴가 닫히지 않습니다.
 * - 오른쪽 콘텐츠는 패널에서 80px, 위에서 40px 떨어진 최대 840px 영역입니다. 각 화면은 제목부터 그립니다.
 */
export default function Layout({ children }: { children: ReactNode }) {
  // TODO(지권): 내 정보 API(`useGetUserData`)를 옮길 때 mock 대신 응답으로 그린다.
  return (
    <div className="flex min-h-[calc(100vh-80px)]">
      <MyPageSidePanel user={MOCK_MYPAGE_USER} />
      <div className="min-w-0 flex-1 px-20 py-10">
        <div className="w-full max-w-[840px]">{children}</div>
      </div>
    </div>
  );
}
