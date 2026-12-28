/** 지금부터 `minutes`분 전 시각. 시안의 'N분 전', 'N일 전' 표기가 화면을 열 때마다 같게 보이도록 상대 시각으로 만든다. */
const minutesAgo = (minutes: number) => new Date(Date.now() - minutes * 60 * 1000).toISOString();

/**
 * 채팅 목록 mock 데이터. 채팅 API를 연결하기 전까지 채팅 목록 화면을 그리는 데 쓴다.
 * 값은 Figma 채팅 리스트 시안(FNC-036)의 6개 채팅방을 따르고, 시안에서 잘린 메시지는 FI-FE mock 문장으로 채웠다.
 */
export const MOCK_CHAT_ROOMS = [
  {
    roomId: 1,
    contactUser: { userId: 1, nickname: "사용자 닉네임", profileImageUrl: null, withdrawn: false },
    postInfo: {
      postId: 1,
      title: "명동에서 검정색 카드 지갑 주웠어요",
      postType: "FOUND" as const,
      category: "WALLET" as const,
      address: "서울시 강남구 신사동",
      thumbnailUrl: "/mock/list-police-wallet.webp",
      isMine: false,
    },
    messageType: "TEXT" as const,
    lastMessage:
      "안녕하세요! 혹시 올리신 검정색 카드 지갑, 명동에서 발견하신 지갑이실까요? 혹시나 해서",
    lastMessageSentAt: minutesAgo(10),
    unreadCount: 1,
  },
  {
    roomId: 2,
    contactUser: { userId: 2, nickname: "사용자 닉네임", profileImageUrl: null, withdrawn: false },
    postInfo: {
      postId: 2,
      title: "합정역 근처에서 신분증 지갑 잃어버렸어요",
      postType: "LOST" as const,
      category: "ID_CARD" as const,
      address: "서울시 마포구 합정동",
      thumbnailUrl: null,
      isMine: true,
    },
    messageType: "TEXT" as const,
    lastMessage: "지갑 안에 신분증이 있어서 연락드려요. 혹시 주인분 맞으실까요?",
    lastMessageSentAt: minutesAgo(25),
    unreadCount: 0,
  },
  {
    roomId: 3,
    contactUser: { userId: 3, nickname: "사용자 닉네임", profileImageUrl: null, withdrawn: false },
    postInfo: {
      postId: 3,
      title: "신사동 카페에서 갈색 반지갑 발견했어요",
      postType: "FOUND" as const,
      category: "WALLET" as const,
      address: "서울시 중구 회현동",
      thumbnailUrl: "/mock/list-police-wallet.webp",
      isMine: false,
    },
    messageType: "TEXT" as const,
    lastMessage:
      "안녕하세요! 혹시 올리신 검정색 카드 지갑, 명동에서 발견하신 지갑이실까요? 혹시나 해서",
    lastMessageSentAt: minutesAgo(30),
    unreadCount: 3,
  },
  {
    roomId: 4,
    contactUser: { userId: 4, nickname: "사용자 닉네임", profileImageUrl: null, withdrawn: false },
    postInfo: {
      postId: 4,
      title: "회현동 버스 정류장에서 우산 주웠어요",
      postType: "FOUND" as const,
      category: "ETC" as const,
      address: "서울시 서초구 서초동",
      thumbnailUrl: null,
      isMine: false,
    },
    messageType: "TEXT" as const,
    lastMessage: "비 오는 날 버스정류장에 두고 가신 분 계신가요? 우산 보관 중입니다.",
    lastMessageSentAt: minutesAgo(4 * 24 * 60),
    unreadCount: 3,
  },
  {
    roomId: 5,
    contactUser: { userId: 5, nickname: "사용자 닉네임", profileImageUrl: null, withdrawn: false },
    postInfo: {
      postId: 5,
      title: "성수역에서 무선 이어폰 잃어버렸어요",
      postType: "LOST" as const,
      category: "ELECTRONICS" as const,
      address: "서울시 성동구 성수동",
      thumbnailUrl: null,
      isMine: false,
    },
    messageType: "TEXT" as const,
    lastMessage: "카페 테이블 위에 두고 가신 것 같아요. 케이스에 스티커 붙어 있었어요!",
    lastMessageSentAt: "2025-09-02T05:00:00.000Z",
    unreadCount: 3,
  },
  {
    roomId: 6,
    contactUser: { userId: 6, nickname: "사용자 닉네임", profileImageUrl: null, withdrawn: false },
    postInfo: {
      postId: 6,
      title: "한남동 공원에서 열쇠 꾸러미 잃어버렸어요",
      postType: "LOST" as const,
      category: "ETC" as const,
      address: "서울시 중구 회현동",
      thumbnailUrl: null,
      isMine: false,
    },
    messageType: "TEXT" as const,
    lastMessage:
      "안녕하세요! 혹시 올리신 검정색 카드 지갑, 명동에서 발견하신 지갑이실까요? 혹시나 해서",
    lastMessageSentAt: minutesAgo(30),
    unreadCount: 3,
  },
];
