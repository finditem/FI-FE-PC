import { useId } from "react";
import { useTranslations } from "next-intl";
import { Button, Chip, Icon } from "@/components";
import { Link } from "@/i18n/navigation";
import { cn } from "@/utils";
import type { FaqItemConfig } from "../../../../_constants/FAQ_ITEMS";

interface FaqItemProps {
  /** 그릴 질문의 번호, 분류, 바로가기 주소 */
  item: FaqItemConfig;
  /** 답변이 펼쳐져 있는지 여부 */
  isExpanded: boolean;
  /** 질문을 눌렀을 때 펼치거나 접습니다. */
  onToggle: () => void;
}

/**
 * 질문 한 줄과, 누르면 아래에 펼쳐지는 답변입니다. Figma 자주 묻는 질문 드롭다운 시안(22776:237369)을 따릅니다.
 *
 * @remarks
 * - 답변에는 질문 분류 칩과 설명을 두고, `href`가 있는 질문만 바로가기 버튼을 덧붙입니다.
 * - 접힌 답변은 그리지 않아 키보드와 스크린 리더가 닿지 않습니다.
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <FaqItem item={item} isExpanded={expandedId === item.id} onToggle={() => toggle(item.id)} />
 * ```
 */
const FaqItem = ({ item, isExpanded, onToggle }: FaqItemProps) => {
  const t = useTranslations("SupportFaqAccordion");
  const answerId = useId();

  return (
    <li>
      <h2>
        <button
          type="button"
          aria-expanded={isExpanded}
          aria-controls={isExpanded ? answerId : undefined}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-6 border-b border-neutral-normal-default px-5 pb-[25px] pt-[26px] text-left text-body1-semibold text-neutral-normal-default"
        >
          {t(`question${item.id}`)}
          <Icon
            name="ChevronDown"
            size={24}
            className={cn(
              "shrink-0 transition-transform duration-200 motion-reduce:transition-none",
              isExpanded && "rotate-180"
            )}
          />
        </button>
      </h2>

      {isExpanded && (
        <div
          id={answerId}
          className="border-b border-neutral-normal-default px-5 pb-[23px] pt-6 bg-fill-neutral-strong-default"
        >
          <div className="flex">
            <Chip label={t(`category.${item.category}`)} />
          </div>
          <p className="mt-4 whitespace-pre-line text-body2-regular text-layout-body-default">
            {t(`answer${item.id}`)}
          </p>
          {item.href && (
            <Button
              as={Link}
              href={item.href}
              variant="outlined"
              icon={{ name: "ChevronRight" }}
              iconPosition="trailing"
              className="mt-[26px] w-full"
            >
              {t(`linkText${item.id}`)}
            </Button>
          )}
        </div>
      )}
    </li>
  );
};

export default FaqItem;
