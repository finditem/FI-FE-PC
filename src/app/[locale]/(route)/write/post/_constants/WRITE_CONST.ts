import type { PostType } from "@/components";
import type { PostWriteFormValues } from "../_types/PostWriteFormValues";

/**
 * 글쓰기 주소의 `type` 쿼리와 게시글 종류. FI-FE 글쓰기 화면(`/write/post?type=lost|find`)을 따른다.
 */
export const WRITE_POST_TYPE = {
  lost: "LOST",
  find: "FOUND",
} as const satisfies Record<string, PostType>;

export type WritePostTypeParam = keyof typeof WRITE_POST_TYPE;

/** 이미지는 최대 5장까지 첨부할 수 있다. */
export const WRITE_IMAGE_MAX_COUNT = 5;

/** 제목·내용 최대 글자 수. FI-FE `postWriteFormSchema`와 같다. */
export const WRITE_TITLE_MAX_LENGTH = 50;
export const WRITE_CONTENT_MAX_LENGTH = 500;

export const WRITE_FORM_DEFAULT_VALUES: PostWriteFormValues = {
  category: "",
  title: "",
  content: "",
  date: "",
  address: "",
};

/** 카테고리·제목·날짜·위치 입력칸이 함께 쓰는 흰 바탕 테두리 칸. 글꼴은 칸마다 달라 따로 붙인다. */
export const WRITE_FIELD_BOX_STYLE =
  "flex h-[58px] w-full items-center gap-1 rounded-[10px] border border-labelsVibrant-quaternary px-5 bg-fill-neutral-normal-default";

/** 입력칸 글자색. 값이 있으면 검정, 없으면 안내 문구 회색이다. */
export const WRITE_VALUE_TEXT_STYLE = "text-neutral-normal-enteredSelected";
export const WRITE_PLACEHOLDER_TEXT_STYLE = "text-labelsVibrant-secondary";
