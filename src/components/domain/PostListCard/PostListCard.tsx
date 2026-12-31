import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Badge, Chip, Icon, ListItemImage } from "@/components/common";
import { cn } from "@/utils";
import type { PostListCardPost } from "./PostListCardTypes";

// Figma는 테두리를 카드 안쪽에 그려 높이가 197px이므로, 여백을 테두리 두께만큼 줄인다.
const VARIANT_STYLE = {
  list: "gap-3 border-b px-10 pb-[29px] pt-[30px]",
  raised:
    "gap-3 rounded-2xl border-b-[0.5px] px-10 pb-[29.5px] pt-[30px] shadow-[0_0_12px_rgba(0,0,0,0.04)]",
  outlined: "gap-5 rounded-2xl border-[0.5px] px-[31.5px] py-[29.5px]",
} as const;

/**
 * 썸네일이 왼쪽에 있는 게시글 카드입니다. Figma 메인홈 컴포넌트의 List Container를 따릅니다.
 *
 * @remarks
 * - 메인홈 마커 게시글 요약처럼 분실/발견 게시글을 한 줄씩 보여 주는 목록에서 씁니다. 썸네일이 오른쪽에 있고 진행 상태 칩을 쓰는 게시글 목록은 `PostListItem`을 씁니다.
 * - 너비는 부모를 따르고, 높이는 Figma대로 197px입니다.
 * - `variant`가 `list`이면 아래 구분선만 있는 줄입니다. 카드 사이를 띄우는 목록에서는 마이페이지 게시글처럼 옅은 그림자가 있는 `raised`나, 사용자 프로필처럼 테두리가 있는 `outlined`를 씁니다.
 * - 분실 칩은 빨간색이고, `outlined`에서는 사용자 프로필 시안대로 발견과 같은 초록색입니다.
 * - 왼쪽에 137px 썸네일, 오른쪽에 분실/발견과 카테고리 칩, NEW/HOT 뱃지와 제목, 장소·등록일, 요약, 찜·조회 수를 둡니다.
 * - 마우스를 올리면 배경이 연한 회색으로 바뀌고, 누르면 게시글 상세(`/list/{postId}`)로 이동합니다.
 * - 목록 안에서 쓰도록 `li`로 감싸져 있으므로 `ul`의 자식으로 둡니다.
 *
 * @param post - 보여 줄 게시글
 * @param variant - 바깥 모양 (default: "list")
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <ul>
 *   {posts.map((post) => (
 *     <PostListCard key={post.postId} post={post} />
 *   ))}
 * </ul>
 * ```
 */
const PostListCard = ({
  post,
  variant = "list",
}: {
  post: PostListCardPost;
  variant?: keyof typeof VARIANT_STYLE;
}) => {
  const t = useTranslations("PostListCard");
  const {
    postId,
    postType,
    category,
    title,
    address,
    createdAt,
    summary,
    thumbnailUrl,
    imageCount,
    favoriteCount,
    viewCount,
    isNew,
    isHot,
  } = post;

  const counts = [
    { icon: "ItemStar", label: t("favoriteCount"), count: favoriteCount },
    { icon: "Eye", label: t("viewCount"), count: viewCount },
  ] as const;

  return (
    <li>
      {/* 찜·조회 수의 sr-only 텍스트(absolute)가 목록 밖 문서 높이를 늘리지 않도록 기준 위치를 링크로 둔다. */}
      <Link
        href={`/list/${postId}`}
        className={cn(
          "relative flex border-labelsVibrant-quaternary transition-colors duration-150 bg-fill-neutral-normal-default hover:bg-fill-neutral-subtle-hover",
          VARIANT_STYLE[variant]
        )}
      >
        <ListItemImage
          src={thumbnailUrl}
          alt={t("thumbnailAlt", { title })}
          category={category}
          size={137}
          imageCount={imageCount}
          className="rounded-[15px]"
          // TODO(수현): 확인 필요 - 타일 배경 #efefef와 같은 값은 `fill-neutralInversed-moderate-default`뿐인데, 타일은 글자색으로 칠해 fill 토큰을 쓸 수 없어 값을 그대로 쓴다.
          tileClassName="text-[#efefef]"
        />

        <span className="flex min-w-0 flex-1 flex-col gap-2">
          <span className="flex gap-2">
            <Chip
              label={t(`postType.${postType}`)}
              type={postType === "LOST" && variant !== "outlined" ? "lost" : "brandSubtle"}
            />
            <Chip label={t(`category.${category}`)} type="neutralStrong" />
          </span>

          <span className="flex flex-col gap-2">
            <span className="flex flex-col gap-1">
              <span className="flex h-[25px] items-center gap-1">
                {isNew && <Badge variant="new" />}
                {isHot && <Badge variant="hot" />}
                <span className="truncate text-h3-semibold text-neutral-normal-default">
                  {title}
                </span>
              </span>
              <span className="truncate text-body2-regular leading-5 text-neutral-normal-default">
                {address} &middot;{" "}
                {/* TODO(수현): 게시글 API를 옮길 때 FI-FE의 useFormatDate로 "30분 전" 같은 상대 시간 표기로 바꾼다. */}
                <time dateTime={createdAt}>{createdAt.slice(0, 10).replaceAll("-", ".")}</time>
              </span>
            </span>

            <span className="truncate text-body2-medium leading-5 text-neutral-normal-default">
              {summary}
            </span>

            <span className="flex gap-2">
              {counts.map(({ icon, label, count }) => (
                <span
                  key={icon}
                  className="flex items-center gap-1 text-body2-regular leading-5 text-neutral-strong-placeholder"
                >
                  <Icon name={icon} size={16} className="text-labelsVibrant-quaternary" />
                  <span className="sr-only">{label}</span>
                  {count}
                </span>
              ))}
            </span>
          </span>
        </span>
      </Link>
    </li>
  );
};

export default PostListCard;
