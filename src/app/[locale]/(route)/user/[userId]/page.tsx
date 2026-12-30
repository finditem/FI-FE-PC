import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { MOCK_EMPTY_USER_PROFILE, MOCK_MY_USER_ID, MOCK_USER_PROFILE } from "@/mock/data";
import { UserProfileContent, UserProfileHeader } from "./_components";

interface PageProps {
  params: Promise<{ userId: string }>;
  searchParams: Promise<{ mock?: string }>;
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("UserProfilePage");
  const { nickname } = MOCK_USER_PROFILE;

  return {
    title: nickname,
    description: t("metaDescription", { nickname }),
    // 프로필은 게시글 목록과 겹치는 얇은 콘텐츠라 색인하지 않고, 프로필에서 이어지는 게시글 링크만 따라가게 한다.
    robots: { index: false, follow: true },
    other: { "page-type": "user-profile" },
  };
}

export default async function Page({ params, searchParams }: PageProps) {
  const { userId } = await params;
  if (!/^[1-9]\d*$/.test(userId)) notFound();

  // TODO(지권): 사용자 프로필 API(`useGetUserProfileById`)를 옮길 때 mock 대신 응답으로 그리고, 상태(`loading`, `empty`)를 고르는 `mock` 쿼리를 지운다.
  const { mock } = await searchParams;
  const profile = {
    ...(mock ? MOCK_EMPTY_USER_PROFILE : MOCK_USER_PROFILE),
    userId: Number(userId),
  };

  return (
    <div className="mx-auto flex w-[840px] flex-col gap-5 py-20">
      <UserProfileHeader
        userId={profile.userId}
        nickname={profile.nickname}
        profileImageUrl={profile.profileImageUrl}
        canReport={profile.userId !== MOCK_MY_USER_ID}
      />
      <UserProfileContent profile={profile} isLoading={mock === "loading"} />
    </div>
  );
}
