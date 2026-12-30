import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Button, Icon } from "@/components";
import { Link } from "@/i18n/navigation";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("MyPageDeleteAccount");

  return { title: t("title"), other: { "page-type": "mypage-delete-account-complete" } };
}

/**
 * 회원 탈퇴 완료 화면입니다. Figma `FNC-052_마이페이지_회원탈퇴 완료_PC`(21896:207450)를 따릅니다.
 *
 * @remarks
 * - 시안에 헤더와 사이드 패널이 없어 `(panel)` 밖에 두고, 헤더는 `HEADER_HIDDEN_PATHS`로 숨깁니다.
 */
export default async function Page() {
  const t = await getTranslations("MyPageDeleteAccountComplete");

  // TODO(지권): 보호 라우트 접근 제어를 옮길 때 이 주소는 로그인 없이 열리게 뺀다. 탈퇴하면 로그인이 풀려 로그인 화면으로 튕긴다.
  return (
    <div className="min-h-screen gap-4 bg-white flex-col-center">
      <Icon name="CompleteCheck" size={30} />
      <div className="gap-7 flex-col-center">
        <div className="gap-2.5 text-center flex-col-center">
          <h1 className="text-h1-bold text-layout-header-default">{t("title")}</h1>
          <p className="text-body1-regular text-layout-body-default">{t("description")}</p>
        </div>
        <Button as={Link} href="/" replace variant="outlined" size="big">
          {t("homeButton")}
        </Button>
      </div>
    </div>
  );
}
