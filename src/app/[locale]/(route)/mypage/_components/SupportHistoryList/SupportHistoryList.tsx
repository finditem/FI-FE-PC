"use client";
"use no memo";

import { useState } from "react";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { useTranslations } from "next-intl";
import { EmptyState, InputSearch } from "@/components";
import type { IconName } from "@/components/common/Icon/Icon";
import type { SupportHistoryRecord, SupportStatusOption } from "../../_types/SupportHistoryTypes";
import StatusFilterMenu from "./_internal/StatusFilterMenu/StatusFilterMenu";
import SupportHistoryListItem from "./_internal/SupportHistoryListItem/SupportHistoryListItem";

interface SupportHistoryListProps {
  /** 최근 것부터 정렬한 신고나 문의 목록 */
  records: SupportHistoryRecord[];
  /** 상태 필터에 그릴 처리 상태. 목록의 상태 칩 문구도 여기서 찾습니다. */
  statusOptions: SupportStatusOption[];
  /** 상세 화면 주소의 앞부분. 뒤에 `/{id}`를 붙입니다. */
  basePath: string;
  /** 보여 줄 내역이 없을 때의 아이콘 */
  emptyIcon: IconName;
  /** 보여 줄 내역이 없을 때의 제목 */
  emptyTitle: string;
  /** 보여 줄 내역이 없을 때의 설명 */
  emptyDescription: string;
}

/**
 * 검색칸, 상태 필터, 목록으로 이루어진 내역 화면입니다. 내 신고 내역과 내 문의 내역이 함께 씁니다.
 *
 * @remarks
 * - 검색은 제목과 내용에서 찾으며, 입력하는 대로 목록을 거릅니다. 상태 필터와 함께 걸 수 있습니다.
 * - 내역이 없을 때와 조건에 맞는 내역이 없을 때 모두 같은 빈 화면을 그립니다. 시안에 검색 결과 없음 화면이 따로 없습니다.
 * - 입력값을 `useWatch`로 읽어 React Compiler를 끕니다(`"use no memo"`).
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <SupportHistoryList
 *   records={reports}
 *   statusOptions={[{ value: "PENDING", label: t("status.PENDING") }]}
 *   basePath="/mypage/reports"
 *   emptyIcon="EmptyReport"
 *   emptyTitle={t("emptyTitle")}
 *   emptyDescription={t("emptyDescription")}
 * />
 * ```
 */
const SupportHistoryList = ({
  records,
  statusOptions,
  basePath,
  emptyIcon,
  emptyTitle,
  emptyDescription,
}: SupportHistoryListProps) => {
  const t = useTranslations("MyPageSupportHistoryList");
  const methods = useForm({ defaultValues: { historyKeyword: "" } });
  const keyword = useWatch({ control: methods.control, name: "historyKeyword" })
    .trim()
    .toLowerCase();
  const [status, setStatus] = useState<string | null>(null);

  const statusLabels = new Map(statusOptions.map(({ value, label }) => [value, label]));
  const visibleRecords = records.filter(
    (record) =>
      (status === null || record.status === status) &&
      `${record.title}\n${record.content}`.toLowerCase().includes(keyword)
  );

  return (
    <>
      <div className="py-2.5">
        <FormProvider {...methods}>
          <InputSearch
            name="historyKeyword"
            mode="RHF"
            placeholder={t("searchPlaceholder")}
            aria-label={t("searchLabel")}
          />
        </FormProvider>
      </div>

      <div className="py-2">
        <StatusFilterMenu options={statusOptions} value={status} onChange={setStatus} />
      </div>

      {visibleRecords.length > 0 ? (
        <ul>
          {visibleRecords.map((record) => (
            <li key={record.id}>
              <SupportHistoryListItem
                record={record}
                statusLabel={statusLabels.get(record.status) ?? record.status}
                href={`${basePath}/${record.id}`}
              />
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState icon={emptyIcon} title={emptyTitle} description={emptyDescription} />
      )}
    </>
  );
};

export default SupportHistoryList;
