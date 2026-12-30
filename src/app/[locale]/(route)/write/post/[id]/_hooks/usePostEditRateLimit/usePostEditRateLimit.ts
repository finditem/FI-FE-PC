import { useEffect, useState } from "react";

const STORAGE_KEY_PREFIX = "post-edit-limit:";

const getRemainingSeconds = (unlockAt: number) =>
  Math.max(Math.ceil((unlockAt - Date.now()) / 1000), 0);

const readStoredUnlockAt = (postId: number) => {
  try {
    const stored = Number(window.sessionStorage.getItem(`${STORAGE_KEY_PREFIX}${postId}`));
    return getRemainingSeconds(stored) > 0 ? stored : null;
  } catch {
    return null;
  }
};

const writeStoredUnlockAt = (postId: number, unlockAt: number | null) => {
  try {
    const key = `${STORAGE_KEY_PREFIX}${postId}`;
    if (unlockAt) window.sessionStorage.setItem(key, String(unlockAt));
    else window.sessionStorage.removeItem(key);
  } catch {
    // 저장소를 쓸 수 없으면 이 화면에서만 카운트다운을 유지한다.
  }
};

/**
 * 게시글 수정 횟수 제한(1분 내 5회, 넘으면 잠시 잠금)의 카운트다운을 관리하는 훅입니다. FI-FE `usePostEditRateLimit`을 따릅니다.
 *
 * @remarks
 * - 횟수 집계와 잠금 판단은 서버가 하고, 이 훅은 수정 요청이 제한에 걸렸을 때 받은 남은 초로 카운트다운만 셉니다.
 * - FI-FE처럼 같은 탭에서 화면을 나갔다 들어와도 카운트다운이 이어지도록 해제 시각을 sessionStorage에 둡니다. 서버 렌더링 결과와 어긋나지 않게 화면이 뜬 뒤에 읽습니다.
 * - 남은 시간이 0초가 되면 잠금을 풉니다.
 *
 * @param postId - 수정하는 게시글 ID. 게시글마다 따로 잠급니다.
 *
 * @returns 잠금 여부 `isRateLimited`, 남은 초 `remainingSeconds`, 남은 초를 받아 잠그는 `activateLimit`
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * const { isRateLimited, remainingSeconds, activateLimit } = usePostEditRateLimit(post.postId);
 * ```
 */
export const usePostEditRateLimit = (postId: number) => {
  const [unlockAt, setUnlockAt] = useState<number | null>(null);
  const [remainingSeconds, setRemainingSeconds] = useState(0);

  const lockUntil = (nextUnlockAt: number | null) => {
    setUnlockAt(nextUnlockAt);
    setRemainingSeconds(nextUnlockAt ? getRemainingSeconds(nextUnlockAt) : 0);
    writeStoredUnlockAt(postId, nextUnlockAt);
  };

  useEffect(() => {
    const stored = readStoredUnlockAt(postId);
    if (!stored) return;
    setUnlockAt(stored);
    setRemainingSeconds(getRemainingSeconds(stored));
  }, [postId]);

  useEffect(() => {
    if (!unlockAt) return;

    const interval = setInterval(() => {
      const seconds = getRemainingSeconds(unlockAt);
      setRemainingSeconds(seconds);
      if (seconds <= 0) {
        setUnlockAt(null);
        writeStoredUnlockAt(postId, null);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [postId, unlockAt]);

  const activateLimit = (retryAfterSeconds: number) =>
    lockUntil(Date.now() + retryAfterSeconds * 1000);

  return { isRateLimited: !!unlockAt, remainingSeconds, activateLimit };
};
