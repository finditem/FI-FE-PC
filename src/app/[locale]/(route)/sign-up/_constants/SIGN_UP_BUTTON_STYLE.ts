/**
 * 회원가입 단계의 다음, 가입 완료, 약관 동의 버튼(Figma `Brand - Solid`, 높이 48px)에 쓰는 클래스입니다.
 *
 * @remarks
 * - Figma의 `shadow2` 효과는 대응하는 그림자 토큰이 없어 값을 그대로 씁니다.
 * - `Button`의 `ignoreBase`와 함께 써서 기본 크기(44px) 클래스와 충돌하지 않게 합니다.
 */
export const SIGN_UP_SUBMIT_BUTTON_STYLE =
  "h-12 w-full gap-2 rounded-[10px] border border-white px-5 text-body1-semibold text-brand-subtle-default shadow-[0_4px_8px_rgba(0,0,0,0.08),0_0_2px_rgba(0,0,0,0.05)] bg-fill-brand-strong-default flex-center disabled:text-brand-subtle-disabled disabled:bg-fill-brand-strong-disabled";
