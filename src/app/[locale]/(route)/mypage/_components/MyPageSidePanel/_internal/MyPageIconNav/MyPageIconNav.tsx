import { useTranslations } from "next-intl";
import { Icon } from "@/components";
import { Link } from "@/i18n/navigation";
import { MYPAGE_TAP_CONFIG } from "../../../../_constants/MYPAGE_ROUTE_CONFIG";

/**
 * 프로필 카드 아래의 바로가기 세 칸(찾길 후기, 찜한 장소, 채팅 목록)입니다.
 *
 * @remarks
 * - 마우스를 올린 배경색 `#eceeed`는 Figma에서도 변수에 연결되지 않은 값이라 그대로 씁니다.
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <MyPageIconNav />
 * ```
 */
const MyPageIconNav = () => {
  const t = useTranslations("MyPageMenu");

  return (
    <nav aria-label={t("shortcutNavLabel")}>
      <ul className="grid grid-cols-3 gap-1.5">
        {MYPAGE_TAP_CONFIG.map(({ key, iconName, pageLink }) => (
          <li key={key}>
            <Link
              href={pageLink}
              className="h-[76px] gap-2 rounded-2xl text-body2-medium text-neutral-strong-default transition-colors duration-150 ease-out bg-fill-neutral-strong-default flex-col-center hover:bg-[#eceeed]"
            >
              <Icon name={iconName} size={24} className="text-neutral-strong-placeholder" />
              {t(key)}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default MyPageIconNav;
