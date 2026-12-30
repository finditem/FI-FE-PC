import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { MOCK_MYPAGE_BLOCKED_USERS } from "@/mock/data";
import { BlockedUserList } from "./_components";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("MyPageBlockedUsersPage");

  return {
    title: t("title"),
    other: { "page-type": "mypage-blocked-users" },
  };
}

export default async function Page() {
  const t = await getTranslations("MyPageBlockedUsersPage");

  return (
    <>
      <h1 className="text-h1-bold text-layout-header-default">{t("title")}</h1>
      <BlockedUserList users={MOCK_MYPAGE_BLOCKED_USERS} />
    </>
  );
}
