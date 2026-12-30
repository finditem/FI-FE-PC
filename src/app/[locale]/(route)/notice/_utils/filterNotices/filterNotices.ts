import type { Notice } from "../../_types/Notice";
import type { NoticeQuery } from "../parseNoticeQuery/parseNoticeQuery";

/**
 * 공지사항에서 검색어가 제목이나 내용에 들어간 것만 골라 정렬합니다.
 *
 * @remarks
 * - 영문은 대소문자를 가리지 않습니다. 등록 시각이 같으면 받은 순서를 지킵니다.
 * - mock 데이터를 위한 함수입니다. 공지사항 API를 연결하면 검색과 정렬을 서버가 맡으므로 지웁니다.
 *
 * @param notices - 전체 공지사항
 * @param query - 검색어와 정렬
 * @returns 화면에 그릴 순서대로 놓은 공지사항
 *
 * @author jikwon
 *
 * @example
 * ```ts
 * filterNotices(notices, { keyword: "점검", sortType: "latest" });
 * ```
 */
const filterNotices = (notices: Notice[], { keyword, sortType }: NoticeQuery) =>
  notices
    .filter(({ title, content }) =>
      `${title}\n${content}`.toLowerCase().includes(keyword.toLowerCase())
    )
    .sort((a, b) => {
      if (sortType === "most_viewed") return b.viewCount - a.viewCount;

      const byLatest = b.createdAt.localeCompare(a.createdAt);
      return sortType === "oldest" ? -byLatest : byLatest;
    });

export default filterNotices;
