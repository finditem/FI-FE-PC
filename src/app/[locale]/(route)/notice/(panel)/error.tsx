"use client";

import { startTransition } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components";
import { Link, useRouter } from "@/i18n/navigation";
import { NoticeStateMessage } from "../_components";

const Error = ({ reset }: { reset: () => void }) => {
  const t = useTranslations("NoticeStateMessage");
  const router = useRouter();

  // reset만 부르면 서버에서 받은 오류 결과를 다시 그린다. 서버에 새로 요청한 뒤 오류 화면을 걷어 낸다.
  const retry = () =>
    startTransition(() => {
      router.refresh();
      reset();
    });

  return (
    <NoticeStateMessage variant="error">
      {/* 시안의 초록 테두리는 outlined의 선택 모양과 같다. 켜고 끄는 버튼이 아니므로 aria-pressed는 뺀다. */}
      <Button variant="outlined" size="big" selected aria-pressed={undefined} onClick={retry}>
        {t("refresh")}
      </Button>
      {/* TODO(지권): 문의 작성 화면(`/inquiry-write`)을 만들기 전까지는 누르면 404가 나온다. */}
      <Button as={Link} href="/inquiry-write" variant="outlined" size="big">
        {t("inquiry")}
      </Button>
    </NoticeStateMessage>
  );
};

export default Error;
