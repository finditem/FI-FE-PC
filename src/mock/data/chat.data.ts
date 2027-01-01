/** 지금부터 `minutes`분 전 시각. 시안의 'N분 전', 'N일 전' 표기가 화면을 열 때마다 같게 보이도록 상대 시각으로 만든다. */
const minutesAgo = (minutes: number) => new Date(Date.now() - minutes * 60 * 1000).toISOString();

/**
 * 채팅 목록 mock 데이터. 채팅 API를 연결하기 전까지 채팅 목록 화면을 그리는 데 쓴다.
 * 값은 Figma 채팅 리스트 시안(FNC-036)의 6개 채팅방을 따르고, 시안에서 잘린 메시지는 FI-FE mock 문장으로 채웠다.
 */
export const MOCK_CHAT_ROOMS = [
  {
    roomId: 1,
    contactUser: {
      userId: 1,
      nickname: "사용자 닉네임",
      profileImageUrl: null,
      withdrawn: false,
      hasLeft: false,
    },
    postInfo: {
      postId: 1,
      title: "명동에서 검정색 카드 지갑 주웠어요",
      postType: "FOUND" as const,
      category: "WALLET" as const,
      address: "서울시 강남구 신사동",
      thumbnailUrl: "/mock/list-police-wallet.webp",
      isMine: false,
      postStatus: "SEARCHING" as const,
    },
    messageType: "TEXT" as const,
    lastMessage:
      "안녕하세요! 혹시 올리신 검정색 카드 지갑, 명동에서 발견하신 지갑이실까요? 혹시나 해서",
    lastMessageSentAt: minutesAgo(10),
    unreadCount: 1,
  },
  {
    roomId: 2,
    contactUser: {
      userId: 2,
      nickname: "사용자 닉네임",
      profileImageUrl: null,
      withdrawn: false,
      hasLeft: false,
    },
    postInfo: {
      postId: 2,
      title: "합정역 근처에서 신분증 지갑 잃어버렸어요",
      postType: "LOST" as const,
      category: "ID_CARD" as const,
      address: "서울시 마포구 합정동",
      thumbnailUrl: null,
      isMine: true,
      postStatus: "SEARCHING" as const,
    },
    messageType: "TEXT" as const,
    lastMessage: "지갑 안에 신분증이 있어서 연락드려요. 혹시 주인분 맞으실까요?",
    lastMessageSentAt: minutesAgo(25),
    unreadCount: 0,
  },
  {
    roomId: 3,
    contactUser: {
      userId: 3,
      nickname: "사용자 닉네임",
      profileImageUrl: null,
      withdrawn: false,
      hasLeft: true,
    },
    postInfo: {
      postId: 3,
      title: "신사동 카페에서 갈색 반지갑 발견했어요",
      postType: "FOUND" as const,
      category: "WALLET" as const,
      address: "서울시 중구 회현동",
      thumbnailUrl: "/mock/list-police-wallet.webp",
      isMine: false,
      postStatus: "FOUND" as const,
    },
    messageType: "TEXT" as const,
    lastMessage:
      "안녕하세요! 혹시 올리신 검정색 카드 지갑, 명동에서 발견하신 지갑이실까요? 혹시나 해서",
    lastMessageSentAt: minutesAgo(30),
    unreadCount: 3,
  },
  {
    roomId: 4,
    contactUser: {
      userId: 4,
      nickname: "사용자 닉네임",
      profileImageUrl: null,
      withdrawn: true,
      hasLeft: false,
    },
    postInfo: {
      postId: 4,
      title: "회현동 버스 정류장에서 우산 주웠어요",
      postType: "FOUND" as const,
      category: "ETC" as const,
      address: "서울시 서초구 서초동",
      thumbnailUrl: null,
      isMine: false,
      postStatus: "SEARCHING" as const,
    },
    messageType: "TEXT" as const,
    lastMessage: "비 오는 날 버스정류장에 두고 가신 분 계신가요? 우산 보관 중입니다.",
    lastMessageSentAt: minutesAgo(4 * 24 * 60),
    unreadCount: 3,
  },
  {
    roomId: 5,
    contactUser: {
      userId: 5,
      nickname: "사용자 닉네임",
      profileImageUrl: null,
      withdrawn: false,
      hasLeft: false,
    },
    postInfo: {
      postId: 5,
      title: "성수역에서 무선 이어폰 잃어버렸어요",
      postType: "LOST" as const,
      category: "ELECTRONICS" as const,
      address: "서울시 성동구 성수동",
      thumbnailUrl: null,
      isMine: false,
      postStatus: "SEARCHING" as const,
    },
    messageType: "TEXT" as const,
    lastMessage: "카페 테이블 위에 두고 가신 것 같아요. 케이스에 스티커 붙어 있었어요!",
    lastMessageSentAt: "2025-09-02T05:00:00.000Z",
    unreadCount: 3,
  },
  {
    roomId: 6,
    contactUser: {
      userId: 6,
      nickname: "사용자 닉네임",
      profileImageUrl: null,
      withdrawn: false,
      hasLeft: false,
    },
    postInfo: {
      postId: 6,
      title: "한남동 공원에서 열쇠 꾸러미 잃어버렸어요",
      postType: "LOST" as const,
      category: "ETC" as const,
      address: "서울시 중구 회현동",
      thumbnailUrl: null,
      isMine: false,
      postStatus: "SEARCHING" as const,
    },
    messageType: "TEXT" as const,
    lastMessage:
      "안녕하세요! 혹시 올리신 검정색 카드 지갑, 명동에서 발견하신 지갑이실까요? 혹시나 해서",
    lastMessageSentAt: minutesAgo(30),
    unreadCount: 3,
  },
];

/** 채팅방 mock에서 나로 보는 사용자 id. 이 id가 보낸 메시지는 오른쪽 초록 말풍선으로 그린다. */
export const MOCK_MY_USER_ID = 100;

/**
 * 채팅방별 메시지 mock 데이터. 메시지 API를 연결하기 전까지 채팅방 화면을 그리는 데 쓴다.
 * 1번 채팅방은 Figma `FNC-036_채팅_입력_PC` 시안의 메시지 7개와 보낸 사진 묶음을 따른다. 5번은 사진 전송 실패와 전송 중(`FNC-036_채팅_사진 전송 (전송실패)_PC`)이다. 3번은 상대가 나간 채팅방, 4번은 상대가 탈퇴한 채팅방(`FNC-036_채팅_상대방이 나간 채팅방_PC`)이고,
 * 나머지 채팅방은 메시지가 없을 때의 안내를 보여 주도록 비워 둔다.
 * 시각은 시간대 표기 없이 적어 서버와 브라우저 모두 같은 현지 시각으로 읽는다.
 */
/** 사진 메시지 mock에 쓰는 사진 5장. Figma 사진 전송 시안처럼 5장 묶음을 그리도록 리포에 있는 mock 사진을 돌려 쓴다. */
const MOCK_CHAT_IMAGE_URLS = [
  "/mock/list-police-wallet.webp",
  "/mock/home-feed-iphone.webp",
  "/mock/list-detail-avatar.webp",
  "/mock/list-police-wallet.webp",
  "/mock/home-feed-iphone.webp",
];

export const MOCK_CHAT_MESSAGES: Record<
  number,
  {
    messageId: number;
    messageType: "TEXT" | "IMAGE";
    senderId: number;
    content: string;
    imageUrls?: string[];
    createdAt: string;
    status?: "SENDING" | "FAILED";
  }[]
> = {
  1: [
    {
      messageId: 1,
      messageType: "TEXT",
      senderId: MOCK_MY_USER_ID,
      content:
        "안녕하세요! 혹시 올리신 검정색 카드지갑이 오늘 서울 회현동 근처에서 주우신 거 맞을까요?",
      createdAt: "2025-10-07T10:10:00",
    },
    {
      messageId: 2,
      messageType: "TEXT",
      senderId: 1,
      content: "안녕하세요!",
      createdAt: "2025-10-07T10:11:00",
    },
    {
      messageId: 3,
      messageType: "TEXT",
      senderId: 1,
      content:
        "명동 거리 쪽에서 주웠어요. 안에 카드 여러 장 들어 있고, 앞면에 로고 음각된 거 맞나요?",
      createdAt: "2025-10-07T10:11:00",
    },
    {
      messageId: 4,
      messageType: "TEXT",
      senderId: 1,
      content: "브랜드는 모르겠어요.",
      createdAt: "2025-10-07T10:11:00",
    },
    {
      messageId: 5,
      messageType: "TEXT",
      senderId: MOCK_MY_USER_ID,
      content: "헐 맞아요…! 저는 회현동에서 잃어버린 줄 알고 계속 거기서 찾고 있었어요",
      createdAt: "2025-10-07T10:10:00",
    },
    {
      messageId: 6,
      messageType: "TEXT",
      senderId: 1,
      content:
        "다행이에요 ㅎㅎ 지갑 안에 신분증이 있어서 경찰서 분실물센터에 맡겨놨어요. 명동파출소로 가시면 찾으실 수 있을 거예요!",
      createdAt: "2025-10-07T10:11:00",
    },
    {
      messageId: 7,
      messageType: "TEXT",
      senderId: MOCK_MY_USER_ID,
      content: "정말 감사드려요.\n덕분에 큰 걱정 덜었어요! 추석 잘 보내시고 복 많이 받으세요 :)",
      createdAt: "2025-10-07T10:10:00",
    },
    {
      messageId: 8,
      messageType: "IMAGE",
      senderId: MOCK_MY_USER_ID,
      content: "",
      imageUrls: MOCK_CHAT_IMAGE_URLS,
      createdAt: "2025-10-07T10:13:00",
    },
  ],
  3: [
    {
      messageId: 11,
      messageType: "TEXT",
      senderId: MOCK_MY_USER_ID,
      content: "안녕하세요! 신사동 카페에서 주우신 지갑 제 것 같아요.",
      createdAt: "2025-10-07T10:12:00",
    },
    {
      messageId: 12,
      messageType: "TEXT",
      senderId: MOCK_MY_USER_ID,
      content: "사진 한 장만 더 보내 주실 수 있을까요?",
      createdAt: "2025-10-07T10:13:00",
    },
  ],
  4: [
    {
      messageId: 21,
      messageType: "TEXT",
      senderId: MOCK_MY_USER_ID,
      content: "혹시 아직 우산 가지고 계신가요?",
      createdAt: "2025-10-07T10:12:00",
    },
    {
      messageId: 22,
      messageType: "TEXT",
      senderId: MOCK_MY_USER_ID,
      content: "사진 한 장만 더 보내 주실 수 있을까요?",
      createdAt: "2025-10-07T10:13:00",
    },
  ],
  5: [
    {
      messageId: 31,
      messageType: "TEXT",
      senderId: MOCK_MY_USER_ID,
      content: "찾으신 이어폰 사진 보내 드릴게요.",
      createdAt: "2025-10-07T10:13:00",
    },
    {
      messageId: 32,
      messageType: "IMAGE",
      senderId: MOCK_MY_USER_ID,
      content: "",
      imageUrls: MOCK_CHAT_IMAGE_URLS,
      createdAt: "2025-10-07T10:13:00",
      status: "FAILED",
    },
    {
      messageId: 33,
      messageType: "IMAGE",
      senderId: MOCK_MY_USER_ID,
      content: "",
      imageUrls: MOCK_CHAT_IMAGE_URLS,
      createdAt: "2025-10-07T10:14:00",
      status: "SENDING",
    },
  ],
};
