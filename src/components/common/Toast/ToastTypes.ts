export const TOAST_CONFIG = {
  // Success 아이콘은 체크가 회색으로 그려져 있어, Figma의 흰 체크와 같은 Check 아이콘을 쓴다.
  success: { bg: "bg-system-toastSuccess", icon: "Check", size: 10 },
  error: { bg: "bg-system-warning", icon: "Error", size: 20 },
  warning: { bg: "bg-system-toastWarning", icon: "Warning", size: 10 },
} as const;

export const TOAST_A11Y_CONFIG = {
  success: { role: "status", ariaLive: "polite" },
  error: { role: "alert", ariaLive: "assertive" },
  warning: { role: "status", ariaLive: "polite" },
} as const;
