import Image from "next/image";
import { useTranslations } from "next-intl";
import { Button, Icon } from "@/components";
import { Link } from "@/i18n/navigation";
import type { MyPageUser } from "../../../../_types/MyPageUser";

/**
 * 사이드 패널 맨 위의 프로필 카드입니다. 프로필 사진, 닉네임, 이메일과 프로필 수정 버튼을 보여 줍니다.
 *
 * @remarks
 * - 닉네임과 이메일이 길면 버튼을 밀지 않고 말줄임합니다.
 * - 프로필 수정 버튼은 마이페이지 첫 화면(프로필 설정)으로 이동합니다.
 *
 * @author jikwon
 */

/** 각 필드의 설명은 `MyPageUser`에 있습니다. */
type MyPageProfileProps = Pick<MyPageUser, "nickname" | "email" | "profileImageUrl">;

/**
 * @example
 * ```tsx
 * <MyPageProfile nickname="우주강아지" email="user@example.com" profileImageUrl={null} />
 * ```
 */
const MyPageProfile = ({ nickname, email, profileImageUrl }: MyPageProfileProps) => {
  const t = useTranslations("MyPageProfile");

  return (
    <section className="flex h-[100px] items-center rounded-2xl px-4 bg-fill-neutral-strong-default">
      <span className="relative size-[60px] shrink-0 overflow-hidden rounded-full">
        {profileImageUrl ? (
          <Image
            src={profileImageUrl}
            alt={t("profileAlt", { nickname })}
            fill
            sizes="60px"
            className="object-cover"
          />
        ) : (
          <Icon name="UserProfile" size={60} />
        )}
      </span>
      <div className="ml-6 mr-2 flex min-w-0 flex-1 flex-col gap-1">
        <p className="text-body1-semibold text-layout-header-default u-ellipsis">{nickname}</p>
        <p className="text-body2-regular text-layout-body-default u-ellipsis">{email}</p>
      </div>
      <Button as={Link} href="/mypage" variant="outlined" size="small">
        {t("editProfile")}
      </Button>
    </section>
  );
};

export default MyPageProfile;
