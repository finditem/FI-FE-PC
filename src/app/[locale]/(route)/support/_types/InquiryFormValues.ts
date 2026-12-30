import type { InquiryCategory } from "../_constants/INQUIRY_CONST";

/** 1:1 문의 작성 폼의 값입니다. */
export interface InquiryFormValues {
  title: string;
  /** 답변 받을 이메일 */
  email: string;
  /** 문의 분류. 고르기 전에는 `null`입니다. */
  category: InquiryCategory | null;
  /** 문의 내용 */
  content: string;
  images: File[];
}
