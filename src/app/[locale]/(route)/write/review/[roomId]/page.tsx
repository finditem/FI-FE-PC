import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { MOCK_CHAT_ROOMS, MOCK_MYPAGE_USER } from "@/mock/data";
import { ReviewWriteForm } from "./_components";

interface PageProps {
  params: Promise<{ roomId: string }>;
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("ReviewWritePage");

  return { title: t("title") };
}

export default async function Page({ params }: PageProps) {
  const { roomId } = await params;
  // TODO(수현): 채팅방 API(`useGetChatRoom`)와 내 정보 API(`useGetUsersMe`)를 옮길 때 mock 대신 응답의 닉네임을 쓴다.
  const room = MOCK_CHAT_ROOMS.find((chatRoom) => String(chatRoom.roomId) === roomId);
  if (!room) notFound();

  return (
    <ReviewWriteForm
      myNickname={MOCK_MYPAGE_USER.nickname}
      opponentNickname={room.contactUser.nickname}
    />
  );
}
