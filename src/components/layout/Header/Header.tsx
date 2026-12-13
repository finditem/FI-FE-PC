"use client";

import { Suspense } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { Icon } from "@/components/common";
import NavTabs from "./_internal/NavTabs/NavTabs";
import LanguageMenu from "./_internal/LanguageMenu/LanguageMenu";
import { HEADER_HIDDEN_PATHS } from "./_constants/HEADER_HIDDEN_PATHS";

/**
 * PC 화면 상단의 공통 헤더입니다. 로고, 화면 이동 탭, 위치 검색창, 언어 선택, 알림, 마이페이지를 보여 줍니다.
 *
 * @remarks
 * - `[locale]/layout.tsx`에서 한 번만 그려 화면을 옮겨도 다시 만들어지지 않습니다. 탭 아래 초록 막대가 이전 탭에서 미끄러져 오는 것도 이 덕분이므로, 라우트 레이아웃에서 따로 그리지 않습니다.
 * - `HEADER_HIDDEN_PATHS`에 있는 경로(로그인, 회원가입)에서는 그리지 않습니다.
 * - 높이는 80px로 고정이며, 아래 콘텐츠는 `h-[calc(100vh-80px)]`처럼 헤더 높이를 빼서 맞춥니다.
 * - 검색, 알림, 마이페이지는 아직 연결된 화면이 없어 모양만 있습니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <Header />
 * ```
 */
const Header = () => {
  const t = useTranslations("Header");
  const pathname = usePathname();

  const isHidden = HEADER_HIDDEN_PATHS.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`)
  );
  if (isHidden) return null;

  return (
    <header className="relative z-40 flex h-20 w-full shrink-0 items-center justify-between border-b border-labelsVibrant-tertiary bg-white pl-[50px] pr-[50px] backdrop-blur-[10px]">
      <div className="flex h-full items-center gap-[41px]">
        <Link href="/" aria-label={t("homeAriaLabel")}>
          <Icon name="HeaderLogo" width={62} height={28} />
        </Link>
        <NavTabs />
      </div>

      <div className="flex items-center gap-[85px]">
        {/* TODO(수현): 홈 검색(최근 검색, 자동 완성)을 옮길 때 입력값으로 위치 검색을 연결한다. */}
        <div className="flex h-[54px] w-[450px] items-center gap-2 rounded-full border border-labelsVibrant-quaternary bg-white pl-6 pr-1.5">
          <input
            type="search"
            aria-label={t("searchLabel")}
            placeholder={t("searchPlaceholder")}
            className="min-w-0 flex-1 bg-[transparent] text-h3-medium text-labelsVibrant-primary outline-none placeholder:text-labelsVibrant-tertiary"
          />
          <button
            type="button"
            aria-label={t("searchButton")}
            className="size-[42px] shrink-0 rounded-full bg-fill-brand-normal-default flex-center"
          >
            <Icon name="HomeSearch" size={20} className="text-white" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          {/* 언어 메뉴가 useSearchParams를 써서 정적 렌더링 중 Suspense 경계가 필요하다. 버튼 크기만큼 자리를 비워 둔다. */}
          <Suspense fallback={<div className="h-10 w-[99px]" />}>
            <LanguageMenu />
          </Suspense>
          {/* TODO(수현): 알림 화면과 안 읽은 알림 표시를 옮길 때 연결한다. */}
          <button
            type="button"
            aria-label={t("alertAriaLabel")}
            className="size-10 rounded-full bg-fill-neutral-strong-default flex-center"
          >
            <Icon name="HeaderBell" size={24} className="text-labelsVibrant-primary" />
          </button>
          {/* TODO(수현): 마이페이지를 옮길 때 로그인 상태에 따라 마이페이지 또는 로그인 화면으로 이동한다. */}
          <button
            type="button"
            aria-label={t("mypageAriaLabel")}
            className="size-10 rounded-full bg-fill-neutral-strong-default flex-center"
          >
            <Icon name="HeaderMypage" size={22} className="text-labelsVibrant-primary" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
