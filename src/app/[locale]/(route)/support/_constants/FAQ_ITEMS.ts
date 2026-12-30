/** 질문 분류 탭. 문구는 `SupportFaqAccordion.category`의 같은 키다. */
export const FAQ_CATEGORIES = ["all", "account", "usage", "etc"] as const;

export type FaqCategory = (typeof FAQ_CATEGORIES)[number];

export interface FaqItemConfig {
  /** 문구 키의 번호. `question{id}`, `answer{id}`, `linkText{id}`를 쓴다. */
  id: number;
  /** 질문 분류. `all`은 어느 분류에도 들지 않는 서비스 소개 질문이다. */
  category: FaqCategory;
  /** 답변 아래 바로가기 버튼의 주소. 없으면 버튼을 그리지 않는다. */
  href?: string;
}

/** 자주 묻는 질문. 번호, 분류, 주소는 FI-FE `FAQ_ITEMS`와 같다. */
export const FAQ_ITEMS: FaqItemConfig[] = [
  { id: 1, category: "all" },
  { id: 2, category: "all", href: "/list" },
  { id: 3, category: "all" },
  { id: 4, category: "all" },
  { id: 5, category: "all" },
  { id: 6, category: "all" },
  { id: 7, category: "account", href: "/sign-up" },
  { id: 8, category: "account" },
  { id: 9, category: "account", href: "/login" },
  { id: 10, category: "account", href: "/login" },
  { id: 11, category: "account" },
  { id: 12, category: "account" },
  { id: 13, category: "account" },
  { id: 14, category: "usage", href: "/write/post?type=lost" },
  { id: 15, category: "usage" },
  { id: 16, category: "usage" },
  { id: 17, category: "usage" },
  { id: 18, category: "usage" },
  { id: 19, category: "usage" },
  { id: 20, category: "usage" },
  { id: 21, category: "usage" },
  { id: 22, category: "usage" },
  { id: 23, category: "etc" },
  { id: 24, category: "etc" },
  { id: 25, category: "etc" },
  { id: 26, category: "etc" },
  { id: 27, category: "etc" },
  { id: 28, category: "etc", href: "/notice" },
  { id: 29, category: "etc", href: "/mypage/blocked-users" },
];
