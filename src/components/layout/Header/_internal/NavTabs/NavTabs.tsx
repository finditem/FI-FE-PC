"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/utils";
import { HEADER_NAV_TABS } from "../../_constants/HEADER_NAV_TABS";

interface IndicatorPosition {
  left: number;
  width: number;
}

/**
 * 헤더의 화면 이동 탭입니다. 현재 경로와 맞는 탭에 굵은 글씨와 아래 초록 막대를 표시합니다.
 *
 * @remarks
 * - 초록 막대는 탭마다 그리지 않고 하나만 두어, 탭을 옮기면 이전 탭 위치에서 미끄러져 갑니다.
 *   헤더가 `[locale]/layout.tsx`에서 한 번만 그려져 화면을 옮겨도 다시 만들어지지 않아야 동작합니다.
 * - 막대 위치는 그려진 탭의 위치와 너비를 재서 정하므로, 재기 전(서버 렌더링, 하이드레이션 직후)에는 활성 탭 안에 고정 막대를 그려 깜빡임을 막습니다.
 */
const NavTabs = () => {
  const t = useTranslations("Header");
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const [indicator, setIndicator] = useState<IndicatorPosition | null>(null);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  useLayoutEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const measure = () => {
      const activeTab = nav.querySelector<HTMLElement>('[aria-current="page"]');
      setIndicator(activeTab ? { left: activeTab.offsetLeft, width: activeTab.offsetWidth } : null);
    };

    measure();
    // 웹 폰트가 늦게 적용되면 탭 너비가 바뀌므로 크기 변화를 지켜보며 다시 잰다.
    const observer = new ResizeObserver(measure);
    observer.observe(nav);
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <nav ref={navRef} aria-label={t("navAriaLabel")} className="relative flex h-full">
      {HEADER_NAV_TABS.map(({ key, href, className }) => {
        const active = isActive(href);

        return (
          <Link
            key={key}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "relative flex h-full items-center justify-center whitespace-nowrap",
              className,
              active
                ? "text-h3-semibold font-bold text-black"
                : "text-h3-semibold text-labelsVibrant-secondary"
            )}
          >
            {t(key)}
            {active && !indicator && (
              <span
                aria-hidden={true}
                // 헤더 아래 구분선(1px) 위에 겹쳐 Figma처럼 헤더 맨 아래에 붙인다.
                className="absolute inset-x-0 -bottom-px h-[3px] bg-fg-brand-strong-default"
              />
            )}
          </Link>
        );
      })}

      {indicator && (
        <span
          aria-hidden={true}
          className="pointer-events-none absolute -bottom-px left-0 h-[3px] bg-fg-brand-strong-default transition-[transform,width] duration-300 ease-out motion-reduce:transition-none"
          style={{ width: indicator.width, transform: `translateX(${indicator.left}px)` }}
        />
      )}
    </nav>
  );
};

export default NavTabs;
