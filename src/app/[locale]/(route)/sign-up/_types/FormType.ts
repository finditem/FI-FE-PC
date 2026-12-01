export interface FormType {
  email: string;
  emailAuth: number;
  password: string;
  passwordConfirm: string;
  nickname: string;
  privacyPolicyAgreed: boolean;
  termsOfServiceAgreed: boolean;
  contentPolicyAgreed: boolean;
  marketingConsent: boolean;
  isEmailAuthVerified?: boolean;
  isNicknameVerified?: boolean;
}

/** 회원가입 API로 보낼 값입니다. 데이터 레이어를 가져오면 FI-FE의 `ApiSignUpType`으로 바꿉니다. */
export type SignUpSubmitType = Pick<
  FormType,
  | "email"
  | "password"
  | "nickname"
  | "privacyPolicyAgreed"
  | "termsOfServiceAgreed"
  | "contentPolicyAgreed"
  | "marketingConsent"
>;
