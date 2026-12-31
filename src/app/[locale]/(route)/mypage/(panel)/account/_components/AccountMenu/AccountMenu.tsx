import { useTranslations } from "next-intl";
import { Icon } from "@/components";
import { Link } from "@/i18n/navigation";
import { cn } from "@/utils";
import { ACCOUNT_ROUTE } from "../../_constants/ACCOUNT_ROUTE";

const ROW_STYLE =
  "flex h-[52px] w-full items-center rounded-[10px] pl-4 text-body1-semibold text-neutral-normal-default transition-colors duration-150 ease-out hover:bg-fill-neutral-strong-default";
const LABEL_STYLE = "flex items-center gap-2";

/**
 * 계정 설정 화면의 메뉴입니다. 비밀번호 변경과 회원탈퇴 화면으로 가는 링크, 로그아웃 버튼을 그립니다. Figma 계정 설정(23534:186458)을 따릅니다.
 *
 * @remarks
 * - 다른 화면으로 옮겨 가는 항목에만 오른쪽 화살표를 둡니다.
 * - 로그아웃은 사이드 패널의 로그아웃처럼 아직 버튼만 있습니다.
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <AccountMenu />
 * ```
 */
const AccountMenu = () => {
  const t = useTranslations("MyPageAccount");

  return (
    <div className="flex w-[600px] flex-col gap-5">
      <ul className="flex flex-col gap-3">
        {ACCOUNT_ROUTE.map(({ key, iconName, pageLink }) => (
          <li key={key}>
            <Link href={pageLink} className={cn(ROW_STYLE, "justify-between")}>
              <span className={LABEL_STYLE}>
                <Icon name={iconName} size={20} />
                {t(key)}
              </span>
              <Icon name="ChevronRight" size={24} />
            </Link>
          </li>
        ))}
      </ul>

      {/* TODO(지권): 로그아웃 확인 모달 시안이 나오고 로그인을 옮길 때 사이드 패널의 로그아웃과 함께 연결한다. */}
      <button type="button" className={ROW_STYLE}>
        <span className={LABEL_STYLE}>
          <Icon name="MypageLogout" size={20} />
          {t("logout")}
        </span>
      </button>
    </div>
  );
};

export default AccountMenu;
