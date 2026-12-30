import { getTranslations } from "next-intl/server";
import { ChangePasswordForm } from "./_components";

export default async function Page() {
  const t = await getTranslations("MyPageChangePassword");

  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-h1-bold text-neutral-strong-default2">{t("title")}</h1>
      <ChangePasswordForm />
    </div>
  );
}
