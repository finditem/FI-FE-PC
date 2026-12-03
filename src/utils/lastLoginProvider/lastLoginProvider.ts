const LAST_LOGIN_PROVIDER_KEY = "last-login-provider";

const LOGIN_PROVIDERS = ["kakao", "apple", "email"] as const;

export type LoginProvider = (typeof LOGIN_PROVIDERS)[number];

const isLoginProvider = (value: string | null): value is LoginProvider =>
  LOGIN_PROVIDERS.some((provider) => provider === value);

/**
 * 이 브라우저에서 마지막으로 로그인에 성공한 방식을 읽습니다.
 *
 * @remarks
 * - 로그인 화면에서 같은 방식의 버튼 위에 "최근 로그인" 말풍선을 띄우는 데 씁니다.
 * - 저장소에 접근할 수 없거나 값이 없거나 알 수 없는 값이면 `null`을 반환합니다.
 * - 계정이 아니라 브라우저 기준 기록이라 로그아웃해도 지우지 않습니다.
 *
 * @author suhyeon
 *
 * @example
 * const provider = getLastLoginProvider();
 */
export const getLastLoginProvider = (): LoginProvider | null => {
  try {
    const stored = localStorage.getItem(LAST_LOGIN_PROVIDER_KEY);
    return isLoginProvider(stored) ? stored : null;
  } catch {
    return null;
  }
};

/**
 * 로그인에 성공한 방식을 저장합니다.
 *
 * @remarks 버튼을 누른 시점이 아니라 OAuth 콜백이나 이메일 로그인이 성공한 뒤에 호출합니다. 실패한 시도가 기록되지 않게 하기 위함입니다.
 *
 * @param provider - 로그인에 성공한 방식
 *
 * @author suhyeon
 *
 * @example
 * saveLastLoginProvider("kakao");
 */
export const saveLastLoginProvider = (provider: LoginProvider) => {
  try {
    localStorage.setItem(LAST_LOGIN_PROVIDER_KEY, provider);
  } catch {
    // 저장에 실패하면 다음 로그인 화면에서 말풍선이 보이지 않을 뿐이라 무시한다.
  }
};
