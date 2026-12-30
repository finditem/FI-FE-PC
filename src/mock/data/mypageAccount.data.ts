/**
 * 비밀번호 변경과 회원 탈퇴 화면의 mock 데이터. API를 연결하기 전까지 실패 상태를 보는 데 쓴다.
 * 아래 두 값이 아닌 비밀번호는 모두 맞는 것으로 본다.
 */
export const MOCK_MYPAGE_ACCOUNT = {
  /** 현재 비밀번호 칸에 적으면 불일치로 처리한다. */
  wrongPassword: "Mock-wrong-1",
  /** 새 비밀번호 칸에 적으면 변경 실패로 처리한다. */
  failingPassword: "Mock-fail-1",
};
