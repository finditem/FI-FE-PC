import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { Icon } from "@/components";

/**
 * 홈으로 이동하는 찾길 로고입니다. 로그인 화면들에서 함께 씁니다.
 *
 * @param showSlogan - 로고 아래 슬로건 표시 여부. 이메일 로그인 디자인에는 슬로건이 없다. (default: true)
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <LogoLink />
 * <LogoLink showSlogan={false} />
 * ```
 */
const LogoLink = ({ showSlogan = true }: { showSlogan?: boolean }) => {
  const t = useTranslations("LogoLink");

  return (
    <Link className="cursor-pointer gap-3 flex-col-center" href={"/"}>
      <span className="sr-only">{t("homeAriaLabel")}</span>
      <span className="gap-4 flex-center">
        <Icon name="LogoChatgil" size={50} title={t("logoIconTitle")} />
        <Icon name="LogoNameChatgil" width={75} height={34} title={t("brandName")} />
      </span>
      {showSlogan && (
        <span className="text-body1-medium text-labelsVibrant-secondary">{t("slogan")}</span>
      )}
    </Link>
  );
};

export default LogoLink;
