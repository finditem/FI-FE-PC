# mypage/language 작업 계획

## 언어 설정 화면 퍼블리싱 (PC)

Figma `FNC-051_마이페이지_언어설정`(21216:148974 한국어 선택, 21595:161493 영어 선택)을 기준으로 한다. 시안에 사이드 패널이 있어 `(panel)` 아래에 둔다.

- [x] `layout.tsx`, `page.tsx`: 메타데이터와 제목
- [x] `_components/LanguageSettingsForm`: 언어 카드와 변경하기 버튼. 헤더 언어 메뉴와 같은 `reloadWithLocale`로 언어를 바꾼다
- [x] `_internal/LanguageOption`: 라디오(24px), 국기, 언어 이름 한 줄
- [x] 네임스페이스 정하기: `MyPageLanguage` (언어 이름은 기존 `LanguageSwitcher`)
- [x] `src/messages/ko.json`, `en.json`에 키를 동시에 추가
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인
- [x] Figma 시안과 빌드 결과의 위치, 크기, 색 비교

## 후속 작업 (별도 PR)

- [ ] 선호 언어 API 연결: 저장에 성공하면 언어를 바꾼다
- [ ] 국기 그림 교체: 지금은 헤더용 48px 파일을 36px로 쓴다. 고해상도 화면에 맞는 72px 원본을 받으면 바꾼다
