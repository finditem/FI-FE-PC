import { useTranslations } from "next-intl";
import { Icon } from "@/components";
import type { UserProfileTab } from "../../../../_types/UserProfile";

const TITLE_STYLE = "text-h2-bold text-layout-header-default";

// SVG에는 그림자가 넘치는 여백이 함께 들어 있어, 음수 여백으로 Figma 아이콘 틀(70px)만큼만 자리를 차지하게 한다.
const EMPTY_ICON = {
  posts: { name: "NoPosts", width: 81, size: 80, className: "-mb-2.5 -ml-2 -mr-[3px]" },
  comments: { name: "NoComments", width: 88, size: 83, className: "-mb-3 -ml-2.5 -mr-2 -mt-px" },
  favorites: { name: "EmptyFavorite", width: 79, size: 80, className: "-mb-2.5 -ml-2 -mr-px" },
  reviews: { name: "EmptyReceivedReview", width: 88, size: 88, className: "" },
} as const;

/**
 * 사용자 프로필의 목록 자리에 카드 대신 그리는 안내입니다. 탭별 빈 화면과 로딩 중이 있습니다.
 *
 * @remarks
 * - Figma 사용자 프로필의 빈 화면은 높이 400px, 요소 사이 20px로 공통 `EmptyState`(마이페이지)와 간격과 글자색이 달라 따로 그립니다.
 * - `loading`은 회전하는 로딩 아이콘과 문구를 그리고, `role="status"`로 읽힙니다.
 *
 * @param variant - 보여 줄 안내 종류. 탭 값을 넘기면 그 탭의 빈 화면입니다.
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <UserProfileState variant="posts" />
 * <UserProfileState variant="loading" />
 * ```
 */
const UserProfileState = ({ variant }: { variant: UserProfileTab | "loading" }) => {
  const t = useTranslations("UserProfilePage");

  if (variant === "loading") {
    return (
      <div role="status" className="gap-5 py-20 flex-col-center">
        <Icon name="Loading" size={30} className="animate-spin" />
        <p className={TITLE_STYLE}>{t("loading")}</p>
      </div>
    );
  }

  return (
    <div className="h-[400px] gap-5 text-center flex-col-center">
      <Icon {...EMPTY_ICON[variant]} />
      <p className={TITLE_STYLE}>{t(`empty.${variant}.title`)}</p>
      <p className="text-body2-regular leading-5 text-layout-body-default">
        {t(`empty.${variant}.description`)}
      </p>
    </div>
  );
};

export default UserProfileState;
