import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Badge, Chip, Icon, ListItemImage } from "@/components/common";
import { cn } from "@/utils";
import type { PostListItemPost } from "./PostListItemTypes";

/**
 * 게시글 목록의 게시글 한 줄입니다. Figma Information 섹션의 List Container 컴포넌트를 따릅니다.
 *
 * @remarks
 * - 진행 상태와 카테고리 칩, NEW/HOT 뱃지, 제목, 장소·등록일, 요약, 찜·조회 수를 왼쪽에, 썸네일을 오른쪽에 둡니다.
 * - 찾았어요 상태(`postStatus === "FOUND"`)이면 배경을 `[Fill]/Neutral/Subtle`로 바꾸고 칩과 글자를 비활성 색으로 바꿉니다.
 * - 찾는중 상태에서만 마우스를 올리면 배경색이 바뀝니다.
 * - 누르면 게시글 상세(`/list/{postId}`)로 이동합니다.
 * - 목록 안에서 쓰도록 `li`로 감싸져 있으므로 `ul`의 자식으로 둡니다.
 *
 * @param post - 보여 줄 게시글
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <ul>
 *   {posts.map((post) => (
 *     <PostListItem key={post.postId} post={post} />
 *   ))}
 * </ul>
 * ```
 */
const PostListItem = ({ post }: { post: PostListItemPost }) => {
  const t = useTranslations("PostListItem");
  const {
    postId,
    postStatus,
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
  const isFound = postStatus === "FOUND";
  const textColor = isFound ? "text-neutral-strong-disabled" : "text-neutral-strong-default";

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
          "relative flex items-center gap-2 border-b border-divider-default px-5 py-[30px] transition-colors",
          isFound ? "bg-fill-neutral-subtle-default" : "bg-white hover:bg-fill-neutral-strong-hover"
        )}
      >
        <span className="flex min-w-0 flex-1 flex-col gap-2">
          <span className="flex gap-2">
            <Chip label={t(`postStatus.${postStatus}`)} type={isFound ? "toast" : "brandSubtle"} />
            <Chip
              label={t(`category.${category}`)}
              type={isFound ? "neutralDisabled" : "neutralStrong"}
            />
          </span>

          <span className="flex flex-col gap-2">
            <span className="flex flex-col gap-1">
              <span className="flex h-[25px] items-center gap-1">
                {isNew && <Badge variant="new" />}
                {isHot && <Badge variant="hot" />}
                <span className={cn("truncate text-h3-semibold", textColor)}>{title}</span>
              </span>
              <span className={cn("truncate text-body2-regular leading-5", textColor)}>
                {address} &middot;{" "}
                {/* TODO(수현): 게시글 API를 옮길 때 FI-FE의 useFormatDate로 "30분 전" 같은 상대 시간 표기로 바꾼다. */}
                <time dateTime={createdAt}>{createdAt.slice(0, 10).replaceAll("-", ".")}</time>
              </span>
            </span>

            <span className={cn("truncate text-body2-medium leading-5", textColor)}>{summary}</span>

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

        <ListItemImage
          src={thumbnailUrl}
          alt={t("thumbnailAlt", { title })}
          category={category}
          imageCount={imageCount}
        />
      </Link>
    </li>
  );
};

export default PostListItem;
