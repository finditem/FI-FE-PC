"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/utils";
import { HEADER_NAV_TABS } from "../../_constants/HEADER_NAV_TABS";

/** 헤더의 화면 이동 탭입니다. 현재 경로와 맞는 탭에 굵은 글씨와 아래 초록 막대를 표시합니다. */
const NavTabs = () => {
  const t = useTranslations("Header");
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <nav aria-label={t("navAriaLabel")} className="flex h-full">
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
            {active && (
              <span
                aria-hidden={true}
                // 헤더 아래 구분선(1px) 위에 겹쳐 Figma처럼 헤더 맨 아래에 붙인다.
                className="absolute inset-x-0 -bottom-px h-[3px] bg-fg-brand-strong-default"
              />
            )}
          </Link>
        );
      })}
    </nav>
  );
};

export default NavTabs;
