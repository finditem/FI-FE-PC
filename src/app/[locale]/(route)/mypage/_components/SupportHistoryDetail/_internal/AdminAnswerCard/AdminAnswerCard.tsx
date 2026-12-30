import { useTranslations } from "next-intl";
import { Icon } from "@/components";
import type { SupportHistoryAnswer } from "../../../../_types/SupportHistoryTypes";

/**
 * 찾길 관리자의 답변 카드입니다. Figma `card`(22758:236724)의 회색 변형을 따릅니다.
 *
 * @param answer - 관리자가 남긴 답변
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <AdminAnswerCard answer={{ content: "확인했습니다.", answeredAt: "2026-12-06T10:00:00" }} />
 * ```
 */
const AdminAnswerCard = ({ answer }: { answer: SupportHistoryAnswer }) => {
  const t = useTranslations("MyPageSupportHistoryDetail");

  return (
    <article className="flex flex-col gap-4 rounded-2xl px-5 py-[30px] bg-fill-neutral-strong-default">
      <div className="flex items-center gap-3.5">
        <span className="size-[46px] shrink-0 rounded-full bg-white flex-center">
          <Icon name="HeaderLogo" width={32} height={14} />
        </span>
        <div className="flex flex-col gap-0.5">
          <div className="flex items-center gap-1.5">
            <span className="rounded-full px-2 py-1 text-caption2-semibold text-brand-normal-default bg-fill-brand-subtle-default">
              {t("admin")}
            </span>
            <h3 className="text-body1-medium text-layout-header-default">{t("adminName")}</h3>
          </div>
          <time
            dateTime={answer.answeredAt}
            className="text-body2-regular text-layout-body-default"
          >
            {answer.answeredAt.slice(0, 10).replaceAll("-", ".")}
          </time>
        </div>
      </div>

      <p className="whitespace-pre-line break-words text-body1-regular text-layout-header-default">
        {answer.content}
      </p>
    </article>
  );
};

export default AdminAnswerCard;
