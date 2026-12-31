import { getTranslations } from "next-intl/server";
import { Icon } from "@/components";
import { Link } from "@/i18n/navigation";
import { ChangePasswordForm } from "./_components";

export default async function Page() {
  const t = await getTranslations("MyPageChangePassword");

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col items-start gap-3">
        <Link
          href="/mypage/account"
          className="flex h-6 items-center gap-1.5 text-body1-medium text-neutral-normal-default"
        >
          <Icon name="ArrowLeft" size={18} />
          {t("back")}
        </Link>
        <h1 className="text-h1-bold text-neutral-strong-default2">{t("title")}</h1>
      </div>
      <ChangePasswordForm />
    </div>
  );
}
