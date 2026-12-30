# 찾길 온도 작업 계획

Figma `FNC-042_후기_찾길온도_PC`(21285:166062), `FNC-042_후기_찾길온도_스켈레톤_PC`(22395:163812)를 기준으로 한다. FI-FE에는 별도 라우트가 없고 `/mypage`의 온도 카드(`MyPageTemperatureCard`)와 안내 시트(`TemperatureInfoSheet`)로 나뉘어 있어, 두 곳의 문구와 온도 구간을 따른다.

## 퍼블리싱

- [x] `layout.tsx`: 메타데이터와 제목. 제목은 불러오는 중에도 보인다
- [x] `_components/TemperatureSummaryCard`: 온도 숫자, 안내 문구, 막대, 첫 온도 표시
- [x] `_components/TemperatureGuide`: 찾길온도 설명과 온도 구성 표
- [x] `_components/TemperatureSkeleton`, `loading.tsx`: 불러오는 중 화면
- [x] `_utils/getTemperatureTier`: FI-FE와 같은 온도 구간
- [x] `_constants/TEMPERATURE.ts`: 첫 온도, 화면과 스켈레톤이 함께 쓰는 상자 모양
- [x] 아이콘: `MypageTemperatureFoundPost`, `MypageTemperatureReturned`, `MypageTemperatureReview`를 Figma 원본으로 등록하고, `AlertCircle`은 색을 바꿔 쓸 수 있게 `currentColor`로 바꾼다
- [x] `public/mypage/temperature-character.webp`: 캐릭터 이미지(Figma 21285:190998, 86x111)를 PNG 2배로 내보내 무손실 WebP로 바꾼다

## 다국어

- [x] 네임스페이스: `MyPageTemperatureLayout`, `MyPageTemperatureSummaryCard`, `MyPageTemperatureGuide`, `MyPageTemperatureSkeleton`
- [x] ko, en에 함께 추가하고 `lint:i18n-literal`, `check:i18n-keys` 통과 확인

## API 연결 때 할 일

- [ ] 찾길 온도 API(`useGetUsersMeTemperature`) 응답으로 교체
- [ ] 첫 온도보다 낮을 때와 최고 온도일 때의 모양은 PC 시안이 없어 만들지 않았다. 시안이 나오면 추가한다
