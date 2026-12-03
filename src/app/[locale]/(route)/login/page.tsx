"use client";

import { Link } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";
import { cn } from "@/utils";
import { Button, Icon } from "@/components";
import { LogoLink, LanguageDropdown, RecentLoginBadge } from "./_components";
import useLastLoginProvider from "./_hooks/useLastLoginProvider";
import { useSearchParams } from "next/navigation";
import { createOAuthState } from "@/utils";

const ButtonStyle = "w-full h-[50px] flex-center gap-1 rounded-[10px] text-body1-semibold ";

const REST_API_KEY = process.env.NEXT_PUBLIC_KAKAO_REST_API_KEY;
const REDIRECT_URI = process.env.NEXT_PUBLIC_KAKAO_REDIRECT_URI;
const kakaoBaseUrl = `https://kauth.kakao.com/oauth/authorize?client_id=${REST_API_KEY}&redirect_uri=${REDIRECT_URI}&response_type=code`;

const APPLE_CLIENT_ID = process.env.NEXT_PUBLIC_APPLE_CLIENT_ID;
const APPLE_REDIRECT_URI = process.env.NEXT_PUBLIC_APPLE_REDIRECT_URI;
const appleBaseUrl = `https://appleid.apple.com/auth/authorize?client_id=${APPLE_CLIENT_ID}&redirect_uri=${APPLE_REDIRECT_URI}&response_type=code`;

const page = () => {
  const t = useTranslations("Login");
  const locale = useLocale();
  const lastLoginProvider = useLastLoginProvider();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl");
  // TODO(수현): 전역 Toast를 가져올 때 FI-FE의 useSessionNotification으로 세션 만료 안내를 띄운다.
  const reason = searchParams.get("reason");

  const emailLoginHref = (() => {
    const params = new URLSearchParams();
    if (reason === "session-expired") params.set("reason", "session-expired");
    if (callbackUrl) params.set("callbackUrl", callbackUrl);
    const query = params.toString();
    return query ? `/login/email?${query}` : "/login/email";
  })();

  // TODO(수현): 모니터링 단계에서 FI-FE의 로그인, 회원가입 클릭 분석 이벤트를 추가한다.
  const handleSocialLogin = (provider: "kakao" | "apple") => {
    if (callbackUrl) sessionStorage.setItem("callbackUrl", callbackUrl);
    else sessionStorage.removeItem("callbackUrl");
    // OAuth 콜백 주소에는 로케일이 없어, 돌아왔을 때 원래 언어로 옮기기 위해 저장한다.
    sessionStorage.setItem("oauthLocale", locale);

    const state = createOAuthState();
    const baseUrl = provider === "kakao" ? kakaoBaseUrl : appleBaseUrl;
    window.location.replace(`${baseUrl}&state=${state}`);
  };

  return (
    <div className="flex min-h-screen w-full flex-col items-center px-4 pb-20 pt-[177px]">
      <h1 className="sr-only">{t("heading")}</h1>
      <div className="flex w-full max-w-[468px] flex-col items-center gap-10">
        <LogoLink />

        <div className="flex w-full flex-col gap-6">
          {/* button */}
          <div className="relative flex w-full flex-col gap-4">
            <Button
              type="submit"
              ignoreBase
              ariaLabel={t("kakaoAriaLabel")}
              onClick={() => handleSocialLogin("kakao")}
              className={cn(ButtonStyle, "text-flatGray-900 bg-fill-accent-kakao")}
            >
              <Icon name="KakaoLogin" size={20} />
              {t("kakaoButton")}
            </Button>
            <Button
              type="submit"
              ignoreBase
              ariaLabel={t("appleAriaLabel")}
              onClick={() => handleSocialLogin("apple")}
              className={cn(ButtonStyle, "bg-flatGray-1000 text-white")}
            >
              <Icon name="AppleLogin" size={20} />
              {t("appleButton")}
            </Button>
            {lastLoginProvider === "kakao" && <RecentLoginBadge className="-top-5 right-[30px]" />}
            {lastLoginProvider === "apple" && (
              <RecentLoginBadge className="right-[30px] top-[46px]" />
            )}
          </div>

          <div className="flex w-full flex-col items-center gap-2">
            {/* divider 구분선 */}
            <div className="flex h-4 w-full items-center gap-4">
              <span className="flex-1 border-t border-divider-default" aria-hidden={true} />
              <span className="text-caption1-medium text-layout-body-default">{t("divider")}</span>
              <span className="flex-1 border-t border-divider-default" aria-hidden={true} />
            </div>

            {/* 이메일 로그인 및 회원가입 */}
            <div className="flex h-11 w-[358px] items-center gap-1.5">
              {/* TODO(수현): 이메일로 마지막 로그인했을 때의 말풍선 위치를 디자인에서 받으면 추가한다. 링크 위에 띄우면 구분선 문구를 가린다. */}
              <div className="flex h-full flex-1 justify-end">
                <Link
                  href={emailLoginHref}
                  replace
                  aria-label={t("emailAriaLabel")}
                  className="flex h-full items-center rounded-[10px] px-3 text-body2-semibold text-neutral-normal-default"
                >
                  {t("emailButton")}
                </Link>
              </div>

              <div className="h-4 w-px bg-flatGray-50" aria-hidden={true} />

              <div className="flex h-full flex-1 justify-start">
                <Link
                  href="/sign-up"
                  className="flex h-full items-center rounded-[10px] px-3 text-body2-semibold text-brand-normal-default"
                >
                  {t("createAccount")}
                </Link>
              </div>
            </div>
          </div>
        </div>

        <LanguageDropdown />
      </div>
    </div>
  );
};

export default page;
