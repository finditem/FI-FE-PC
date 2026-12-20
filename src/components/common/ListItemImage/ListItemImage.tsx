import Image from "next/image";
import { useTranslations } from "next-intl";
import { cn } from "@/utils";
import { CATEGORY_TILE_ICON } from "@/constants/CATEGORY_TILE_ICON";
import type { CategoryType } from "@/types/CategoryTypes";
import Icon from "../Icon/Icon";

/**
 * 게시글 목록 아이템의 썸네일입니다. Figma Information 섹션의 카테고리 이미지 컴포넌트를 따릅니다.
 *
 * @remarks
 * - `src`가 없으면 `category`에 맞는 회색 카테고리 타일(흰색 아이콘)을 그립니다.
 *   스프라이트가 타일 배경(#d9d9d9)을 `currentColor`로 바꾸므로 글자색으로 배경색을 지정합니다.
 * - `imageCount`가 2 이상일 때만 오른쪽 아래에 사진 수를 표시합니다.
 * - 정사각형이며 모서리는 Figma대로 10px 둥글게 자릅니다.
 *
 * @author suhyeon
 */

interface ListItemImageProps {
  /** 이미지 URL. 비어 있으면 카테고리 타일로 대체합니다. */
  src?: string | null;
  /** 이미지 대체 텍스트 */
  alt: string;
  /** 게시글 카테고리. 사진이 없을 때 그릴 타일을 정합니다. */
  category: CategoryType;
  /** 한 변의 크기(px) (default: 90) */
  size?: number;
  /** 게시글 사진 수. 2장 이상일 때만 표시합니다. */
  imageCount?: number;
  /** LCP 대상 여부. 화면 맨 위 아이템에서만 `true`로 둡니다. (default: false) */
  priority?: boolean;
  /** 추가 클래스 */
  className?: string;
  /** 카테고리 타일 배경색 클래스. 타일 배경이 `currentColor`라 글자색 클래스로 지정합니다. (default: "text-labelsVibrant-quaternary") */
  tileClassName?: string;
}

/**
 * @example
 * ```tsx
 * <ListItemImage src={post.thumbnailUrl} alt="게시글 썸네일" category="WALLET" />
 * <ListItemImage src={null} alt="게시글 썸네일" category="ELECTRONICS" imageCount={5} />
 * ```
 */

const ListItemImage = ({
  src,
  alt,
  category,
  size = 90,
  imageCount,
  priority = false,
  className,
  tileClassName = "text-labelsVibrant-quaternary",
}: ListItemImageProps) => {
  const t = useTranslations("ListItemImage");

  return (
    <span
      className={cn("relative block shrink-0 overflow-hidden rounded-[10px]", className)}
      style={{ width: size, height: size }}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={`${size}px`}
          priority={priority}
          draggable={false}
          className="object-cover"
        />
      ) : (
        <Icon
          name={CATEGORY_TILE_ICON[category]}
          size={size}
          title={t("categoryFallbackAlt", { category: t(`category.${category}`) })}
          className={tileClassName}
        />
      )}

      {imageCount !== undefined && imageCount > 1 && (
        <span className="absolute bottom-0 right-0 bg-dimTransparent px-2 py-1 text-caption2-medium text-white">
          <span className="sr-only">{t("imageCount")}</span>
          {imageCount}
        </span>
      )}
    </span>
  );
};

export default ListItemImage;
