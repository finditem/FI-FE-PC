import { getTranslations } from "next-intl/server";

export default async function Page() {
  const t = await getTranslations("MyPageProfilePage");

  // TODO(지권): 프로필 설정 화면(사진, 닉네임 입력, 설정 완료 버튼)을 퍼블리싱할 때 제목 아래를 채운다.
  return <h1 className="text-h1-bold text-layout-header-default">{t("title")}</h1>;
}
