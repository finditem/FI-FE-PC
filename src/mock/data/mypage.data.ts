/** 마이페이지 사이드 패널 mock 데이터. 내 정보 API를 연결하기 전까지 쓰며, 값은 Figma 마이페이지 홈(FNC-048) 시안을 따른다. */
export const MOCK_MYPAGE_USER = {
  nickname: "우주강아지",
  email: "asdf@gmail.com",
  profileImageUrl: null,
  temperature: 36.5,
};

/**
 * 닉네임 중복 확인 결과를 흉내 내는 mock 데이터입니다. 중복 확인 API를 연결하기 전까지 씁니다.
 * `invalid`는 금칙어가 든 닉네임, `duplicated`는 다른 회원이 쓰는 닉네임이고, 나머지는 쓸 수 있는 닉네임으로 봅니다.
 */
export const MOCK_NICKNAME_CHECK = {
  invalid: ["금칙어"],
  duplicated: ["찾길이"],
};
