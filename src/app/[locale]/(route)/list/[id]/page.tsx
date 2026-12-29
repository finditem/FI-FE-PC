import { MOCK_LIST_DETAIL_POST } from "@/mock/data";
import { PostComments, PostImageCarousel, PostInformation } from "./_components";

export default function Page() {
  // TODO(수현): 게시글 상세 API(`/posts/{id}`)를 옮길 때 `params.id`로 요청한다.
  const post = MOCK_LIST_DETAIL_POST;

  return (
    <div className="mx-auto w-[1140px] pb-16 pt-20">
      <section className="flex justify-between">
        <PostImageCarousel imageUrls={post.imageUrls} />
        <PostInformation post={post} />
      </section>

      {/* Figma 시안대로 게시글 정보와 댓글 구역 사이를 64px 띄운다. */}
      <div className="mt-16">
        <PostComments />
      </div>
    </div>
  );
}
