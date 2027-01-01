"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { useToast } from "@/context/ToastContext";
import { ListDetailSkeleton } from "./_components";

// Figma `FNC-029_게시글_상세조회 로딩 실패_PC`대로 스켈레톤을 그대로 두고 실패 토스트를 띄운다.
export default function Error() {
  const t = useTranslations("ListDetailSkeleton");
  const { addToast } = useToast();
  // 개발 모드에서 effect가 두 번 실행돼도 토스트를 한 번만 띄운다.
  const hasNotified = useRef(false);

  useEffect(() => {
    if (hasNotified.current) return;
    hasNotified.current = true;
    addToast(t("loadError"), "error");
  }, [addToast, t]);

  return <ListDetailSkeleton />;
}
