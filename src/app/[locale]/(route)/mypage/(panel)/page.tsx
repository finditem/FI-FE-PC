import { getTranslations } from "next-intl/server";
import { MOCK_MYPAGE_USER } from "@/mock/data";
import { MyPageProfileForm } from "./_components";

export default async function Page() {
  const t = await getTranslations("MyPageProfilePage");

  // TODO(지권): 내 정보 API(`useGetUserData`)를 옮길 때 mock 대신 응답으로 그린다.
  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-h1-bold text-layout-header-default">{t("title")}</h1>
      <MyPageProfileForm
        nickname={MOCK_MYPAGE_USER.nickname}
        profileImageUrl={MOCK_MYPAGE_USER.profileImageUrl}
      />
    </div>
  );
}
