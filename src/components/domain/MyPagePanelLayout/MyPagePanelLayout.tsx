import { ReactNode } from "react";
import { MOCK_MYPAGE_USER } from "@/mock/data";
import MyPageSidePanel from "../MyPageSidePanel/MyPageSidePanel";

/**
 * 왼쪽에 마이페이지 사이드 패널, 오른쪽에 콘텐츠를 두는 두 칸 배치입니다.
 *
 * @remarks
 * - 패널이 있는 화면은 마이페이지 밖에도 있습니다(자주 묻는 질문 `/support`, 공지사항 목록 `/notice`, 비밀번호 변경 `/change-password`). 이런 라우트는 자기 `layout.tsx`에서 이 컴포넌트로 감쌉니다.
 * - 라우트의 `layout.tsx`에 두면 그 라우트 안에서 화면을 옮겨도 사용자가 펼쳐 둔 메뉴가 닫히지 않습니다. 다른 라우트로 옮기면 패널을 새로 그리고, 현재 화면이 속한 메뉴만 펼칩니다.
 * - 오른쪽 콘텐츠는 패널에서 80px, 위에서 40px 떨어진 최대 840px 영역입니다. 각 화면은 제목부터 그립니다.
 * - 메인홈, 채팅처럼 높이를 창에 맞추고 오른쪽 콘텐츠만 스크롤합니다. 헤더와 패널은 제자리에 있습니다. 페이지 자체는 스크롤되지 않으므로 `window`의 스크롤 위치를 쓰지 않습니다.
 *
 * @param children - 오른쪽에 그릴 화면
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * export default function Layout({ children }: { children: ReactNode }) {
 *   return <MyPagePanelLayout>{children}</MyPagePanelLayout>;
 * }
 * ```
 */
const MyPagePanelLayout = ({ children }: { children: ReactNode }) => (
  <div className="flex h-[calc(100vh-80px)]">
    {/* TODO(지권): 내 정보 API(`useGetUserData`)를 옮길 때 mock 대신 응답으로 그린다. */}
    <MyPageSidePanel user={MOCK_MYPAGE_USER} />
    {/* 오른쪽 80px 여백은 스크롤바 14px과 나머지 66px로 나뉜다. 화면을 옮기면 Next.js가 새 화면의 첫 줄로 스크롤하므로, 위 여백 40px만큼 덜 내려가게 한다. */}
    <div className="relative min-w-0 flex-1 scroll-pt-10 overflow-y-auto py-10 pl-20 pr-[66px] pc-scrollbar">
      <div className="w-full max-w-[840px]">{children}</div>
    </div>
  </div>
);

export default MyPagePanelLayout;
