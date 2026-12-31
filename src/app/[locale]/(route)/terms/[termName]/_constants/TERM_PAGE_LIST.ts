/**
 * 약관 화면 목록. `route`는 주소(`/terms/{route}`)이자 `TermsPage` 번역 네임스페이스의 키이고, `termKey`는 `TERM_CONTENTS`에서 본문을 찾는 키다.
 * 주소는 FI-FE와 같다. 선택 약관(`isOptional`)은 본문 위에 동의 체크박스를 둔다.
 */
export const TERM_PAGE_LIST = [
  { route: "privacy", termKey: "privacyPolicyAgreed", isOptional: false },
  { route: "service", termKey: "termsOfServiceAgreed", isOptional: false },
  { route: "marketing", termKey: "marketingConsent", isOptional: true },
  { route: "contentPolicy", termKey: "contentPolicyAgreed", isOptional: true },
] as const;
