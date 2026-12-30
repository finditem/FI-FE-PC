import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { MOCK_LIST_DETAIL_POST } from "@/mock/data";
import { PostEditForm } from "./_components";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("PostEditPage");

  return { title: t("title"), other: { "page-type": "edit-post" } };
}

export default async function Page() {
  // TODO(수현): 게시글 상세 API(`/posts/{id}`)를 옮길 때 `params.id`로 요청하고, 내 게시글이 아니면 `notFound()`로 보낸다.
  const post = MOCK_LIST_DETAIL_POST;
  const t = await getTranslations("PostWritePage");

  // Figma `FNC-026_게시글_수정_PC`대로 제목은 글쓰기 화면과 같은 "분실했어요 글쓰기"를 쓴다.
  return (
    <div className="mx-auto flex w-[800px] flex-col gap-[30px] py-20">
      <h1 className="text-title3-bold text-neutral-normal-enteredSelected">
        {t(`${post.postType}.title`)}
      </h1>
      <PostEditForm post={post} />
    </div>
  );
}
