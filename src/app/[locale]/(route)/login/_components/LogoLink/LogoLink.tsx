import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { Icon } from "@/components";

const LogoLink = () => {
  const t = useTranslations("LogoLink");

  return (
    <Link className="cursor-pointer gap-3 flex-col-center" href={"/"}>
      <span className="sr-only">{t("homeAriaLabel")}</span>
      <span className="gap-4 flex-center">
        <Icon name="LogoChatgil" size={50} title={t("logoIconTitle")} />
        <Icon name="LogoNameChatgil" width={75} height={34} title={t("brandName")} />
      </span>
      <span className="text-body1-medium text-labelsVibrant-secondary">{t("slogan")}</span>
    </Link>
  );
};

export default LogoLink;
