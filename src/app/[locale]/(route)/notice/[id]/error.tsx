"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { useToast } from "@/context/ToastContext";
import { useRouter } from "@/i18n/navigation";
import { NoticeDetailSkeleton } from "./_components";

const Error = () => {
  const t = useTranslations("NoticeDetailError");
  const { addToast } = useToast();
  const router = useRouter();

  // FI-FE처럼 실패를 토스트로 알리고 목록으로 돌려보낸다. 옮겨 가는 동안에는 시안대로 스켈레톤을 보여 준다.
  useEffect(() => {
    addToast(t("loadError"), "error");
    router.replace("/notice");
  }, [addToast, router, t]);

  return <NoticeDetailSkeleton />;
};

export default Error;
