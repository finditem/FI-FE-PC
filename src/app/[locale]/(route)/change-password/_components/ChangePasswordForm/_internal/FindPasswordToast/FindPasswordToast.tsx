import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

/**
 * 현재 비밀번호가 틀렸을 때 비밀번호 찾기로 안내하는 토스트입니다. Figma `Toast`(21885:164657)를 따릅니다.
 *
 * @remarks
 * - 공통 `Toast`는 3초 뒤 사라지고 링크를 넣을 수 없어 따로 그립니다. 위치와 등장 효과는 공통 토스트와 같습니다.
 * - 스스로 사라지지 않으므로, 쓰는 쪽에서 오류가 풀리면 그리지 않습니다.
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * {isMismatched && <FindPasswordToast />}
 * ```
 */
const FindPasswordToast = () => {
  const t = useTranslations("MyPageChangePassword");

  return (
    <div className="pointer-events-none fixed inset-x-0 top-[100px] z-50 flex justify-center">
      <div
        role="status"
        className="animate-toast-in pointer-events-auto flex w-[358px] items-center justify-between gap-5 rounded-lg bg-toast px-5 py-[12.5px]"
      >
        <p className="text-body1-medium text-white">{t("forgotPassword")}</p>
        <Link href="/find-pw" className="shrink-0 text-body1-semibold text-system-toastSuccess">
          {t("findPassword")}
        </Link>
      </div>
    </div>
  );
};

export default FindPasswordToast;
