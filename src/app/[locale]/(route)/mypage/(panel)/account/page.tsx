import { getTranslations } from "next-intl/server";
import { AccountMenu } from "./_components";

export default async function Page() {
  const t = await getTranslations("MyPageAccount");

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-h1-bold text-layout-header-default">{t("title")}</h1>
      <AccountMenu />
    </div>
  );
}
