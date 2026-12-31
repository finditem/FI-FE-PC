"use client";

import { ReactNode } from "react";

// 방금 사라진 패널의 스크롤 위치. 화면에 그리는 값이 아니라서 상태로 두지 않는다.
let lastScrollTop = 0;

/** 새로 그린 패널에 방금 사라진 패널의 스크롤 위치를 넘깁니다. */
const keepScrollTop = (panel: HTMLElement | null) => {
  if (!panel) return;

  panel.scrollTop = lastScrollTop;

  return () => {
    lastScrollTop = panel.scrollTop;
    // 새 패널은 이전 패널이 사라지는 순간 함께 그려진다. 그때 쓰이지 않았으면 마이페이지를 떠난 것이라 지운다.
    setTimeout(() => {
      lastScrollTop = 0;
    });
  };
};

/**
 * 마이페이지 사이드 패널의 스크롤 영역입니다. 다른 라우트로 옮겨 패널을 새로 그려도 보던 위치를 이어 갑니다.
 *
 * @remarks
 * - 비밀번호 변경(`/change-password`), 약관, 공지사항처럼 `/mypage` 밖에 있는 화면은 자기 `layout.tsx`에서 패널을 새로 그려, 그대로 두면 스크롤이 맨 위로 돌아갑니다.
 * - 메인홈처럼 패널이 없는 화면에 다녀오면 맨 위에서 시작합니다.
 *
 * @param children - 패널 안에 그릴 내용
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <MyPagePanelScrollArea>
 *   <MyPageMenuSection />
 * </MyPagePanelScrollArea>
 * ```
 */
const MyPagePanelScrollArea = ({ children }: { children: ReactNode }) => (
  <aside
    ref={keepScrollTop}
    className="relative w-[440px] shrink-0 overflow-y-scroll border-r border-[#efefef] bg-white pb-11 pl-10 pr-[25px] pt-10 pc-scrollbar"
  >
    {children}
  </aside>
);

export default MyPagePanelScrollArea;
