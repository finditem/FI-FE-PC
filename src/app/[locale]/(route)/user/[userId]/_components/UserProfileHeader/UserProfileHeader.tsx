"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Icon, KebabMenuPopover, ReportModal } from "@/components";
import type { UserProfile } from "../../_types/UserProfile";

/**
 * 사용자 프로필 맨 위의 프로필 사진, 닉네임, 더보기 메뉴입니다. Figma `FNC-062_공통_사용자프로필_신고_PC`(21819:76679)를 따릅니다.
 *
 * @remarks
 * - 더보기 메뉴의 신고하기를 누르면 이 사용자를 신고하는 `ReportModal`을 엽니다.
 * - 내 프로필은 신고할 수 없으므로 FI-FE처럼 더보기 버튼을 그리지 않습니다.
 *
 * @author jikwon
 */

interface UserProfileHeaderProps extends Pick<
  UserProfile,
  "userId" | "nickname" | "profileImageUrl"
> {
  /** 신고 메뉴를 보여 줄지 여부. 내 프로필이면 `false`입니다. */
  canReport: boolean;
}

/**
 * @example
 * ```tsx
 * <UserProfileHeader userId={1} nickname="우주강아지" profileImageUrl={null} canReport />
 * ```
 */
const UserProfileHeader = ({
  userId,
  nickname,
  profileImageUrl,
  canReport,
}: UserProfileHeaderProps) => {
  const t = useTranslations("UserProfilePage");
  const [isReportOpen, setIsReportOpen] = useState(false);

  return (
    <section className="flex items-center gap-4">
      <span className="relative size-20 shrink-0 overflow-hidden rounded-full">
        {profileImageUrl ? (
          <Image
            src={profileImageUrl}
            alt={t("profileAlt", { nickname })}
            fill
            sizes="80px"
            className="object-cover"
          />
        ) : (
          <Icon name="UserProfile" size={80} />
        )}
      </span>
      <h1 className="min-w-0 flex-1 text-h1-bold text-layout-header-default u-ellipsis">
        {nickname}
      </h1>

      {canReport && (
        <>
          {/* Figma 글자색은 `Accents/Red`(#ff383c)이고, 대응하는 글자색 토큰이 없어 값을 그대로 쓴다. */}
          <KebabMenuPopover
            menuClassName="mt-3 min-w-[113px]"
            items={[
              {
                text: t("report"),
                textColor: "text-[#ff383c]",
                onClick: () => setIsReportOpen(true),
              },
            ]}
          />
          <ReportModal
            isOpen={isReportOpen}
            onClose={() => setIsReportOpen(false)}
            targetType="USER"
            targetId={userId}
          />
        </>
      )}
    </section>
  );
};

export default UserProfileHeader;
