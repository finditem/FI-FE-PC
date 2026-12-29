import type { PostType } from "@/components";
import type { CategoryType } from "@/types/CategoryTypes";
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

/** 이미지 한 장의 최대 용량(10MB). 첨부 안내 문구와 같다. */
export const WRITE_IMAGE_MAX_BYTES = 10 * 1024 * 1024;

/** 첨부할 수 있는 이미지 형식. 파일 선택 창의 `accept`와 고른 파일 검사에 함께 쓴다. */
export const WRITE_IMAGE_ACCEPT_TYPES = ["image/jpeg", "image/png"];

/** 제목·내용 최대 글자 수. FI-FE `postWriteFormSchema`와 같다. */
export const WRITE_TITLE_MAX_LENGTH = 50;
export const WRITE_CONTENT_MAX_LENGTH = 500;

export const WRITE_FORM_DEFAULT_VALUES: PostWriteFormValues = {
  images: [],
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

/**
 * 카테고리 펼침 목록의 항목 순서와 아이콘. Figma `카테고리 선택` 목록을 따른다.
 * 아이콘 크기가 Figma에서 32px과 30px로 섞여 있어 항목마다 함께 적는다.
 */
export const WRITE_CATEGORY_OPTIONS = [
  { value: "ELECTRONICS", icon: "CategoryElectronics", iconSize: 32 },
  { value: "WALLET", icon: "CategoryWallet", iconSize: 30 },
  { value: "ID_CARD", icon: "CategoryIdCard", iconSize: 32 },
  { value: "JEWELRY", icon: "CategoryJewelry", iconSize: 30 },
  { value: "BAG", icon: "CategoryBag", iconSize: 30 },
  { value: "CARD", icon: "CategoryCard", iconSize: 32 },
  { value: "ETC", icon: "CategoryEtc", iconSize: 32 },
] as const satisfies readonly { value: CategoryType; icon: string; iconSize: number }[];

/** 달력에서 고를 수 있는 첫 연도. FI-FE `DatePickerModal`의 `MIN_YEAR`(서비스 오픈 연도)와 같다. */
export const WRITE_DATE_MIN_YEAR = 2025;
