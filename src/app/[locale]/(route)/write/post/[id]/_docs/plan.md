# write/post/[id] 작업 계획

## 게시글 수정 (Figma `FNC-026_게시글_수정_PC`, `수정 완료`, `수정 실패`, `수정 횟수 제한`)

- [x] `WriteForm`에 처음 값, 버튼 문구, 버튼 잠금, 등록 대신 부를 함수를 받는 props 추가
- [x] `PostEditForm`: 게시글 mock 값으로 카테고리·제목·내용·날짜·위치를 채우고 버튼을 "수정 완료"로 바꾸기
- [x] `useEditPost`: mock 수정 요청, 성공하면 성공 토스트와 함께 게시글 상세로 옮기고 실패하면 실패 토스트
- [x] `usePostEditRateLimit`: 수정 횟수 제한에 걸리면 경고 토스트를 띄우고 버튼을 "N초 후 다시 시도"로 끄기, 카운트다운은 sessionStorage에 두기
- [x] 게시글 상세의 게시글 수정하기 메뉴에서 이 화면으로 옮기기
- [x] 번역: `PostEditPage` 네임스페이스를 ko, en 동시 추가
- [x] 번역: `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인

## 후속 작업

- [ ] 게시글의 기존 이미지를 이미지 칸에 채우기 (지금 폼은 새로 고른 파일만 다룬다)
- [ ] 게시글 상세·수정 API 연동, 내 게시글이 아니면 404
