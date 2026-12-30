/** 1:1 문의 분류. 값은 문의 API의 `inquiryType`이고, 문구는 `InquiryModal.category`의 같은 키다. 순서는 Figma 카테고리 목록을 따른다. */
export const INQUIRY_CATEGORIES = ["ACCOUNT_LOGIN", "USAGE", "ETC"] as const;

export type InquiryCategory = (typeof INQUIRY_CATEGORIES)[number];

/** 문의 제목 최대 길이. FI-FE 문의 작성 폼과 같다. */
export const INQUIRY_TITLE_MAX_LENGTH = 50;

/** 문의 내용 최대 길이. 시안의 글자 수 표시는 300이지만 FI-FE 문의 작성 폼과 같게 500으로 둔다. */
export const INQUIRY_CONTENT_MAX_LENGTH = 500;

/** 답변 받을 이메일의 형식. FI-FE 문의 작성 폼과 같다. */
export const INQUIRY_EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const INQUIRY_IMAGE_MAX_COUNT = 5;

export const INQUIRY_IMAGE_MAX_BYTES = 10 * 1024 * 1024;

export const INQUIRY_IMAGE_ACCEPT_TYPES = ["image/jpeg", "image/png"];
