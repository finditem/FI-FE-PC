import { DELETE_REASON_LIST } from "../_constants/DELETE_REASON_LIST";

/** 회원 탈퇴 API로 보낼 탈퇴 사유 값 */
export type DeleteReason = (typeof DELETE_REASON_LIST)[number]["value"];

/** 회원 탈퇴 화면의 입력값. 단계를 오가도 유지됩니다. */
export interface DeleteAccountFormType {
  reasons: DeleteReason[];
  otherReason: string;
  password: string;
}
