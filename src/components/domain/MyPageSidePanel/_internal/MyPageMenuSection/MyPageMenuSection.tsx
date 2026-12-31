"use client";

import { useId, useState } from "react";
import { useTranslations } from "next-intl";
import { Icon } from "@/components";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/utils";
import { MYPAGE_MENU_LIST } from "../../_constants/MYPAGE_ROUTE_CONFIG";

type MyPageMenuKey = (typeof MYPAGE_MENU_LIST)[number]["key"];

const ITEM_STYLE =
  "flex h-11 w-full items-center justify-between rounded-[10px] pl-4 text-body1-medium text-neutral-normal-default transition-colors duration-150 ease-out";

/**
 * 사이드 패널의 펼침 메뉴입니다. 다섯 묶음의 제목을 누르면 하위 메뉴가 펼쳐집니다.
 *
 * @remarks
 * - 처음에는 지금 보고 있는 화면이 속한 묶음만 펼쳐집니다. 메뉴 항목이 없는 화면은 설정의 `relatedPaths`로 묶음을 정합니다. 사용자가 직접 펼치거나 접은 묶음은 화면을 옮겨도 그 상태를 지킵니다.
 * - 여러 묶음을 동시에 펼칠 수 있습니다(Figma `SidePanel`의 전체 변형).
 * - 지금 보고 있는 화면의 하위 메뉴는 회색 바탕(Figma `Div` Selected)으로 표시하고 `aria-current`를 붙입니다.
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <MyPageMenuSection />
 * ```
 */
const MyPageMenuSection = () => {
  const t = useTranslations("MyPageMenu");
  const pathname = usePathname();
  const baseId = useId();
  const [toggledMenus, setToggledMenus] = useState<Partial<Record<MyPageMenuKey, boolean>>>({});

  const isCurrentPage = (pageLink: string) =>
    pathname === pageLink || pathname.startsWith(`${pageLink}/`);

  return (
    <nav aria-label={t("menuNavLabel")} className="mt-8">
      <ul className="flex flex-col gap-8">
        {MYPAGE_MENU_LIST.map((menu) => {
          const { key, pages } = menu;
          const hasCurrentPage =
            pages.some((page) => "pageLink" in page && isCurrentPage(page.pageLink)) ||
            ("relatedPaths" in menu && menu.relatedPaths.some(isCurrentPage));
          const isOpen = toggledMenus[key] ?? hasCurrentPage;
          const listId = `${baseId}-${key}`;

          return (
            <li key={key}>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={isOpen ? listId : undefined}
                onClick={() => setToggledMenus((prev) => ({ ...prev, [key]: !isOpen }))}
                className={cn(
                  "flex w-full items-start justify-between text-h3-semibold transition-colors duration-150 ease-out",
                  isOpen
                    ? "text-brand-strongUseThis-default"
                    : "text-neutral-strong-default hover:text-glassGreen-500"
                )}
              >
                {t(key)}
                <Icon
                  name="ChevronRight"
                  size={24}
                  className={cn(
                    "transition-transform duration-150 ease-out motion-reduce:transition-none",
                    isOpen && "rotate-90"
                  )}
                />
              </button>

              {isOpen && (
                <ul id={listId} className="mt-4 flex flex-col gap-0.5">
                  {pages.map((page) => {
                    const content = (
                      <>
                        <span className="flex items-center gap-2">
                          <Icon name={page.iconName} size={20} />
                          {t(page.key)}
                        </span>
                        <Icon name="ChevronRight" size={24} />
                      </>
                    );

                    if (!("pageLink" in page)) {
                      return (
                        <li key={page.key}>
                          {/* TODO(지권): 로그아웃 확인 모달 시안이 나오고 로그인을 옮길 때 로그아웃을 연결한다. */}
                          <button
                            type="button"
                            className={cn(ITEM_STYLE, "hover:bg-fill-neutral-strong-default")}
                          >
                            {content}
                          </button>
                        </li>
                      );
                    }

                    const isCurrent = isCurrentPage(page.pageLink);

                    return (
                      <li key={page.key}>
                        <Link
                          href={page.pageLink}
                          aria-current={isCurrent ? "page" : undefined}
                          className={cn(
                            ITEM_STYLE,
                            isCurrent
                              ? "bg-fill-neutral-strong-default"
                              : "hover:bg-fill-neutral-strong-default"
                          )}
                        >
                          {content}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default MyPageMenuSection;
