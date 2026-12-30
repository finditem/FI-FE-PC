import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MOCK_NOTICES } from "@/mock/data";
import { NoticeDetailContent, NoticeDetailHeader } from "./_components";

interface PageProps {
  params: Promise<{ id: string }>;
}

// TODO(지권): 공지사항 상세 API(`/notices/{id}`)를 옮길 때 mock 대신 응답으로 찾는다.
const findNotice = (id: string) => MOCK_NOTICES.find(({ noticeId }) => String(noticeId) === id);

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const notice = findNotice((await params).id);

  return notice ? { title: notice.title, description: notice.content.slice(0, 120) } : {};
}

export default async function Page({ params }: PageProps) {
  const notice = findNotice((await params).id);

  if (!notice) notFound();

  return (
    <div className="mx-auto w-[1140px] py-10">
      <NoticeDetailHeader notice={notice} />
      <NoticeDetailContent notice={notice} />
      {/* TODO(지권): 댓글 PR(#159, #165, #168, #169)이 머지되면 공통 `CommentList`와 댓글 입력창을 24px 아래에 붙인다. */}
    </div>
  );
}
