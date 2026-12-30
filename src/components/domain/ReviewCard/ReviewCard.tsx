import Image from "next/image";
import { useTranslations } from "next-intl";
import { Chip, Icon, KebabMenuPopover } from "@/components/common";
import { cn } from "@/utils";
import type { ReviewCardReview } from "./ReviewCardTypes";

/**
 * 찾길 후기 카드입니다. Figma `Review1`(16948:137123)의 받은 후기 Desktop 변형을 따릅니다.
 *
 * @remarks
 * - 작성자 사진, 닉네임, 동네와 작성일, 본문, 도움 종류 칩을 위에서부터 둡니다.
 * - `onHide`를 넘기면 오른쪽 위에 더보기 버튼과 후기 숨기기 메뉴를 그립니다. 내가 받은 후기 화면에서만 넘깁니다.
 * - 본문은 두 줄까지 보여 주고, 한 줄이어도 Figma처럼 두 줄 높이(40px)를 차지합니다.
 * - 카드 여백과 그림자는 화면마다 달라 `className`으로 넘깁니다. 목록 안에서 쓰도록 `li`로 감싸져 있으므로 `ul`의 자식으로 둡니다.
 *
 * @author jikwon
 */

interface ReviewCardProps {
  /** 보여 줄 후기 */
  review: ReviewCardReview;
  /** 후기 숨기기를 눌렀을 때 호출합니다. 없으면 더보기 버튼을 그리지 않습니다. */
  onHide?: () => void;
  /** 카드 안쪽 여백과 그림자 클래스 */
  className?: string;
}

/**
 * @example
 * ```tsx
 * <ul>
 *   <ReviewCard review={review} onHide={() => hideReview(review.reviewId)} className="px-5 py-[30px]" />
 * </ul>
 * ```
 */
const ReviewCard = ({ review, onHide, className }: ReviewCardProps) => {
  const t = useTranslations("ReviewCard");
  const { helpTypes, content, createdAt, location, user } = review;
  const nickname = user.nickname ?? t("withdrawnUser");
  const [mainHelpType, ...otherHelpTypes] = helpTypes;

  return (
    <li
      className={cn(
        "flex flex-col gap-3 rounded-2xl border-[0.5px] border-labelsVibrant-quaternary bg-fill-neutral-normal-default",
        className
      )}
    >
      <div className="flex items-center gap-2">
        <span className="relative size-[60px] shrink-0 overflow-hidden rounded-full">
          {user.profileImageUrl ? (
            <Image
              src={user.profileImageUrl}
              alt={t("profileAlt", { nickname })}
              fill
              sizes="60px"
              className="object-cover"
            />
          ) : (
            <Icon name="UserProfile" size={60} />
          )}
        </span>

        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <div className="flex items-center gap-2">
            <p className="flex-1 text-body1-semibold font-bold text-layout-header-default u-ellipsis">
              {nickname}
            </p>
            {onHide && (
              <KebabMenuPopover
                ariaLabel={t("menuAriaLabel", { nickname })}
                size="small"
                icon="DotHorizontal"
                menuClassName="mt-0.5"
                items={[
                  { text: t("hide"), icon: { name: "Trash" }, danger: true, onClick: onHide },
                ]}
              />
            )}
          </div>
          <p className="text-body2-regular leading-5 text-layout-body-default u-ellipsis">
            {location && <>{location} &middot; </>}
            {/* TODO(지권): 후기 API를 옮길 때 FI-FE의 useFormatDate로 "30분 전" 같은 상대 시간 표기로 바꾼다. */}
            <time dateTime={createdAt}>{createdAt.slice(0, 10).replaceAll("-", ".")}</time>
          </p>
        </div>
      </div>

      {content && (
        <p className="line-clamp-2 min-h-10 text-body2-medium leading-5 text-neutral-normal-default">
          {content}
        </p>
      )}

      {mainHelpType && (
        <div className="flex gap-1">
          <Chip label={t(`helpType.${mainHelpType}`)} type="neutralStrong" />
          {otherHelpTypes.length > 0 && (
            <span className="h-6 rounded-full px-2 text-caption1-semibold text-brand-normal-default bg-fill-brand-subtle-default flex-center">
              <span aria-hidden="true">+{otherHelpTypes.length}</span>
              <span className="sr-only">
                {t("otherHelpCount", { count: otherHelpTypes.length })}
              </span>
            </span>
          )}
        </div>
      )}
    </li>
  );
};

export default ReviewCard;
