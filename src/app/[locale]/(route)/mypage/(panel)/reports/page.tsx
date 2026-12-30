import { getTranslations } from "next-intl/server";
import { MOCK_MYPAGE_REPORTS } from "@/mock/data";
import SupportHistoryList from "../../_components/SupportHistoryList/SupportHistoryList";
import { REPORT_STATUSES } from "./_constants/REPORT_STATUSES";

export default async function Page() {
  const t = await getTranslations("MyPageReports");
  const tReason = await getTranslations("ReportReasons");

  // TODO(지권): 내 신고 목록 API(`useGetUserReports`)를 옮길 때 mock 대신 응답으로 그린다.
  const reports = MOCK_MYPAGE_REPORTS.map((report) => ({
    ...report,
    title: tReason(report.reason),
  }));

  return (
    <div className="flex flex-col gap-[22px]">
      <h1 className="text-h1-bold text-layout-header-default">{t("title")}</h1>
      <div>
        <SupportHistoryList
          records={reports}
          statusOptions={REPORT_STATUSES.map((value) => ({ value, label: t(`status.${value}`) }))}
          basePath="/mypage/reports"
          emptyIcon="EmptyReport"
          emptyTitle={t("emptyTitle")}
          emptyDescription={t("emptyDescription")}
        />
      </div>
    </div>
  );
}
