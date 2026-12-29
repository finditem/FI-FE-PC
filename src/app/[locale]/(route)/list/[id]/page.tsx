import { MOCK_LIST_DETAIL_POST, MOCK_LIST_DETAIL_VIEWER } from "@/mock/data";
import { PostComments, PostImageCarousel, PostInformation } from "./_components";

export default function Page() {
  // TODO(수현): 게시글 상세 API(`/posts/{id}`)를 옮길 때 `params.id`로 요청한다.
  const post = MOCK_LIST_DETAIL_POST;
  // 불러오기 실패 화면(`error.tsx`)을 확인하려면 mock의 `shouldLoadFail`을 `true`로 바꾼다.
  if (MOCK_LIST_DETAIL_VIEWER.shouldLoadFail) throw new Error("mock list detail load failure");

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
