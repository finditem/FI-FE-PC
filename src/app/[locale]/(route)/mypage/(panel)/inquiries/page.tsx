import { getTranslations } from "next-intl/server";
import { MOCK_MYPAGE_INQUIRIES } from "@/mock/data";
import SupportHistoryList from "../../_components/SupportHistoryList/SupportHistoryList";
import { INQUIRY_STATUSES } from "./_constants/INQUIRY_STATUSES";

export default async function Page() {
  const t = await getTranslations("MyPageInquiries");

  return (
    <div className="flex flex-col gap-[22px]">
      <h1 className="text-h1-bold text-layout-header-default">{t("title")}</h1>
      <div>
        {/* TODO(지권): 내 문의 목록 API(`useGetUserInquiries`)를 옮길 때 mock 대신 응답으로 그린다. */}
        <SupportHistoryList
          records={[...MOCK_MYPAGE_INQUIRIES]}
          statusOptions={INQUIRY_STATUSES.map((value) => ({ value, label: t(`status.${value}`) }))}
          basePath="/mypage/inquiries"
          emptyIcon="EmptyInquiry"
          emptyTitle={t("emptyTitle")}
          emptyDescription={t("emptyDescription")}
        />
      </div>
    </div>
  );
}
