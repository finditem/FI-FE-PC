import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { useFormContext, useWatch } from "react-hook-form";
import { Icon } from "@/components";
import { cn } from "@/utils";
import {
  WRITE_FIELD_BOX_STYLE,
  WRITE_PLACEHOLDER_TEXT_STYLE,
  WRITE_VALUE_TEXT_STYLE,
} from "../../../../_constants/WRITE_CONST";
import type { PostWriteFormValues } from "../../../../_types/PostWriteFormValues";
import formatDateToYmd from "../../../../_utils/formatDateToYmd/formatDateToYmd";
import WriteField from "../WriteField/WriteField";

/**
 * 글쓰기 폼의 날짜 선택칸입니다. Figma `Lost Date Picker`를 따릅니다.
 *
 * @remarks
 * - 고른 날짜가 있으면 검정 글자로, 없으면 오늘 날짜를 회색 안내로 보여 줍니다. 안내만 보일 때 폼 값은 비어 있어 작성 완료 버튼이 꺼져 있습니다.
 * - 오늘 날짜는 마운트 뒤 브라우저에서 계산합니다. 서버(UTC)와 브라우저의 날짜가 달라 하이드레이션이 어긋나는 것을 막기 위해서입니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <WriteDateSection />
 * ```
 */
const WriteDateSection = () => {
  const t = useTranslations("WriteForm");
  const { control } = useFormContext<PostWriteFormValues>();
  const date = useWatch({ control, name: "date" });
  const [today, setToday] = useState("");

  useEffect(() => {
    setToday(formatDateToYmd(new Date()));
  }, []);

  return (
    <WriteField label={t("dateLabel")} labelId="write-date-label">
      {/* TODO(수현): 날짜 선택 달력을 퍼블리싱할 때 누르면 달력을 열고 고른 날짜를 `date`에 넣는다. */}
      <button
        type="button"
        aria-labelledby="write-date-label write-date-value"
        aria-required="true"
        className={cn(WRITE_FIELD_BOX_STYLE, "justify-between text-h3-regular")}
      >
        {date ? (
          <time id="write-date-value" dateTime={date} className={WRITE_VALUE_TEXT_STYLE}>
            {date}
          </time>
        ) : (
          <span id="write-date-value" className={WRITE_PLACEHOLDER_TEXT_STYLE}>
            {today}
          </span>
        )}
        <Icon name="WriteCalendar" size={24} className="text-layout-body-default" />
      </button>
    </WriteField>
  );
};

export default WriteDateSection;
