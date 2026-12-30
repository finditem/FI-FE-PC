"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Button, EmptyState, Icon } from "@/components";
import type { BlockedUser } from "../../_types/BlockedUser";

/**
 * 내가 차단한 계정 목록입니다. 오른쪽 버튼으로 차단을 풀거나 다시 차단합니다.
 *
 * @remarks
 * - 차단을 풀어도 목록에서 바로 사라지지 않고, 시안처럼 버튼이 초록색 차단하기로 바뀌어 다시 차단할 수 있습니다.
 * - 확인 모달과 토스트는 PC 시안에 없어 넣지 않았습니다.
 *
 * @param users - 차단한 사용자 목록. 비어 있으면 안내를 보여 줍니다.
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <BlockedUserList users={users} />
 * ```
 */
const BlockedUserList = ({ users }: { users: BlockedUser[] }) => {
  const t = useTranslations("MyPageBlockedUserList");
  const [unblockedIds, setUnblockedIds] = useState<number[]>([]);

  // TODO(지권): 차단과 차단 해제 API를 옮길 때 화면 상태만 바꾸지 않고 요청을 보낸다.
  const toggleBlock = (userId: number) =>
    setUnblockedIds((prev) =>
      prev.includes(userId) ? prev.filter((id) => id !== userId) : [...prev, userId]
    );

  if (users.length === 0) {
    return (
      <div className="mt-8">
        <EmptyState icon="NoComments" title={t("emptyTitle")} description={t("emptyDescription")} />
      </div>
    );
  }

  return (
    <ul className="mt-12 flex flex-col gap-3">
      {users.map(({ userId, nickname, profileImageUrl }) => {
        const isUnblocked = unblockedIds.includes(userId);
        const action = isUnblocked ? "block" : "unblock";

        return (
          <li
            key={userId}
            className="flex items-center gap-3 border-b border-flatGray-50 px-5 pb-[15px] pt-4"
          >
            <span className="relative size-9 shrink-0 overflow-hidden rounded-full">
              {profileImageUrl ? (
                <Image src={profileImageUrl} alt="" fill sizes="36px" className="object-cover" />
              ) : (
                <Icon name="UserProfile" size={36} />
              )}
            </span>
            <span className="min-w-0 flex-1 truncate text-body1-medium text-layout-header-default">
              {nickname}
            </span>
            {/* 누르면 버튼 이름이 바뀌어 상태를 알리므로, 선택 모양에 붙는 aria-pressed는 뺀다. */}
            <Button
              variant="outlined"
              size="small"
              selected={isUnblocked}
              aria-pressed={undefined}
              ariaLabel={t(`${action}AriaLabel`, { nickname })}
              onClick={() => toggleBlock(userId)}
              className="min-w-[70px]"
            >
              {t(action)}
            </Button>
          </li>
        );
      })}
    </ul>
  );
};

export default BlockedUserList;
