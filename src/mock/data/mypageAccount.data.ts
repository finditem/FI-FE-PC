/**
 * 비밀번호 변경과 회원 탈퇴 화면의 mock 데이터. API를 연결하기 전까지 실패 상태를 보는 데 쓴다.
 * `wrongPassword`와 `failingPassword`가 아닌 비밀번호는 모두 맞는 것으로 본다.
 */
export const MOCK_MYPAGE_ACCOUNT = {
  /** 카카오, 애플처럼 비밀번호가 없는 소셜 로그인 회원인지 여부. true로 바꾸면 회원 탈퇴에서 비밀번호 입력을 건너뛴다. */
  isSocialUser: false,
  /** 현재 비밀번호 칸에 적으면 불일치로 처리한다. */
  wrongPassword: "Mock-wrong-1",
  /** 새 비밀번호 칸에 적으면 변경 실패로 처리한다. */
  failingPassword: "Mock-fail-1",
};
