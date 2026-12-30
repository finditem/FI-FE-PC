import type { CategoryType } from "@/types/CategoryTypes";

/** 게시글 작성 폼 값입니다. 게시글 작성 API를 연결할 때 FI-FE `PostWriteFormValues`처럼 좌표를 더합니다. */
export interface PostWriteFormValues {
  /** 첨부한 이미지 파일. 첫 장이 대표 이미지다. */
  images: File[];
  /** 고르기 전에는 빈 문자열 */
  category: CategoryType | "";
  title: string;
  content: string;
  /** 분실·발견 날짜(`YYYY-MM-DD`). 고르기 전에는 빈 문자열 */
  date: string;
  /** 위치 등록 창에서 고른 주소. 고르기 전에는 빈 문자열 */
  address: string;
}
