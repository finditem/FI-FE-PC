"use client";

import { cn } from "@/utils";
import Icon, { Props } from "../../Icon/Icon";
import {
  MENU_RADIUS,
  ITEM_SIZE_STYLES,
  ICON_SIZE,
  DEFAULT_TEXT_COLOR,
  DANGER_TEXT_COLOR,
} from "./constantKebabMenu";

/**
 * 케밥 메뉴에서 한 행(버튼)에 해당하는 설정입니다.
 *
 * @remarks
 * - `loading`이면 회색 스피너만 보이고 텍스트·아이콘은 렌더하지 않습니다.
 * - `icon`이 있으면 `iconPosition`으로 텍스트 기준 앞·뒤에 둡니다. 아이콘 크기는 메뉴 `size`에 맞춰 정해집니다.
 * - 삭제처럼 주의가 필요한 행은 `danger`를 켜면 Figma의 빨간 글자로 그립니다.
 */
export interface KebabMenuItem {
  /** 행에 표시할 라벨 텍스트 */
  text: string;
  /** 함께 표시할 아이콘에 넘길 `Icon` 설정 */
  icon?: Props;
  /** 아이콘을 텍스트 기준 앞·뒤 배치 (`icon`이 있을 때만, default: 'leading') */
  iconPosition?: "leading" | "trailing";
  /** 빨간 글자로 표시할지 여부 (default: false) */
  danger?: boolean;
  /** 로딩 시 스피너 표시 및 비활성 */
  loading?: boolean;
  /** 비활성 여부 */
  disabled?: boolean;
  /** 클릭 핸들러 */
  onClick?: () => void;
  /** 접근성용 라벨 */
  ariaLabel?: string;
  /** 텍스트 색·호버 등 Tailwind 텍스트 유틸 클래스. 지정하면 기본 색과 `danger`보다 우선합니다. */
  textColor?: string;
  /** 행 버튼의 HTML `type` (default: 'button') */
  type?: "submit" | "button" | "reset";
}

/**
 * 카드형으로 세로 나열한 케밥(⋯) 메뉴입니다. FI-FE `KebabMenu`를 PC Figma 크기에 맞춰 옮겼습니다.
 *
 * @remarks
 * - Figma Medium은 행 높이 57px·글자 18px, Small은 52px·16px입니다.
 * - 메뉴 배경은 반투명 회색에 배경 블러와 그림자를 주고, 테두리는 흰 그라데이션(`gradient-stroke`), 행 사이는 흰 선으로 나눕니다.
 * - 행 하나를 누르거나 비활성화하면 그 행의 배경만 바뀝니다.
 * - FI-FE와 달리 행 `type` 기본값을 `button`으로 두어 폼 안에서 의도치 않게 제출되지 않게 했습니다.
 *
 * @author suhyeon
 */
interface KebabMenuProps {
  /** 위에서 아래 순으로 렌더할 메뉴 행 설정 */
  items: KebabMenuItem[];
  /** 메뉴 크기 (default: 'medium') */
  size?: "medium" | "small";
  /** 행 안에서 글자를 놓을 자리. Figma 댓글 정렬 메뉴처럼 왼쪽에 맞추는 시안은 'start'를 씁니다. (default: 'center') */
  align?: "center" | "start";
  /** 메뉴 컨테이너에 더할 클래스 (위치 지정 등) */
  className?: string;
}

/**
 * @example
 * ```tsx
 * <KebabMenu
 *   size="small"
 *   items={[
 *     { text: "수정", icon: { name: "Edit" }, iconPosition: "trailing", onClick: handleEdit },
 *     { text: "삭제", icon: { name: "Trash" }, iconPosition: "trailing", danger: true, onClick: handleDelete },
 *     { text: "상태 변경", icon: { name: "ArrowSwitchHorizontal" }, iconPosition: "trailing", loading: true },
 *   ]}
 * />
 * ```
 */
const KebabMenu = ({ items, size = "medium", align = "center", className }: KebabMenuProps) => {
  return (
    // TODO(수현): Figma 그림자는 값을 읽을 수 없어 내보낸 이미지에서 잰 값이다. 시안 값을 받으면 바꾼다.
    <div
      role="menu"
      className={cn(
        "gradient-stroke grid w-max grid-flow-row overflow-hidden shadow-[0_4px_12px_rgba(0,0,0,0.12)] backdrop-blur-[4px] bg-fill-neutral-subtle-default",
        MENU_RADIUS[size],
        className
      )}
    >
      {items.map((item, index) => {
        const iconPosition = item.icon && (item.iconPosition ?? "leading");
        const icon = item.icon && <Icon size={ICON_SIZE[size]} {...item.icon} />;

        return (
          <button
            key={index}
            role="menuitem"
            type={item.type ?? "button"}
            disabled={item.disabled || item.loading}
            onClick={item.onClick}
            aria-label={item.ariaLabel}
            aria-busy={item.loading || undefined}
            className={cn(
              "flex items-center gap-2 transition-colors duration-150 active:bg-fill-neutral-subtle-pressed disabled:bg-fill-neutral-subtle-disabled",
              align === "center" && "justify-center",
              ITEM_SIZE_STYLES[size],
              index < items.length - 1 && "border-b border-white",
              item.textColor ?? (item.danger ? DANGER_TEXT_COLOR : DEFAULT_TEXT_COLOR)
            )}
          >
            {item.loading ? (
              <Icon name="LoadingGray" size={20} className="animate-spin" />
            ) : (
              <>
                {iconPosition === "leading" && icon}
                {item.text}
                {iconPosition === "trailing" && icon}
              </>
            )}
          </button>
        );
      })}
    </div>
  );
};

export default KebabMenu;
