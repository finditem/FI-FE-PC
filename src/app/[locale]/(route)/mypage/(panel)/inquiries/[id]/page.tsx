import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { MOCK_MYPAGE_INQUIRIES } from "@/mock/data";
import SupportHistoryDetail from "../../../_components/SupportHistoryDetail/SupportHistoryDetail";
import InquiryMessageForm from "./_components/InquiryMessageForm/InquiryMessageForm";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  // TODO(지권): 문의 상세 API(`useGetUserInquiriesById`)를 옮길 때 mock 대신 응답으로 그린다.
  const inquiry = MOCK_MYPAGE_INQUIRIES.find((item) => String(item.id) === id);

  if (!inquiry) notFound();

  const t = await getTranslations("MyPageInquiries");

  return (
    // 화면 아래에 고정된 입력 줄(80px)이 마지막 카드를 가리지 않게 그만큼 비운다.
    <div className="pb-20">
      <SupportHistoryDetail
        title={t("title")}
        listHref="/mypage/inquiries"
        record={inquiry}
        statusLabel={t(`status.${inquiry.status}`)}
        recordHeading={t("targetHeading")}
        answerHeading={t("answerHeading")}
        answer={inquiry.answer}
      />
      <InquiryMessageForm />
    </div>
  );
}
