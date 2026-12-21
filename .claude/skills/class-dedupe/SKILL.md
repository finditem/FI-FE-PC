---
name: class-dedupe
description: 컴포넌트를 퍼블리싱하거나 Tailwind className을 작성·수정할 때 실행한다. 같은 컴포넌트 안에서 반복되는 클래스 문자열을 상수와 `cn`(`@/utils`)으로 묶고, 모양만 다른 형제 요소는 목록 상수와 map으로 그려 중복 코드를 줄인다. 새 컴포넌트를 만들 때뿐 아니라 기존 컴포넌트에 상태·변형을 추가할 때도 적용한다.
---

# class-dedupe

컴포넌트 안에서 같은 Tailwind 클래스 조각을 여러 번 쓰지 않는다. 공통 부분은 한 곳에 두고 `cn`으로 합쳐, 값을 바꿀 때 한 군데만 고치면 되게 한다. (사용자 요청, 2026-12-21)

## 규칙

1. **반복되는 클래스는 상수로 뺀다.** 같은 컴포넌트에서 두 번 이상 나오는 클래스 조각(예: `absolute rounded-full`, `h-6 rounded-full px-3 text-caption1-semibold flex-center`)은 파일 위쪽에 `UPPER_SNAKE_CASE` 상수로 두고 `cn(BASE, 차이)`로 합친다.
   - 기존 예: `HomeItemCard`의 `TAG_STYLE`, `PlaceDetailPanel`의 `EMPTY_STYLE`, `MarkerPostSummarySkeleton`의 `BLOCK`.
2. **모양만 다른 형제 요소는 목록으로 그린다.** 같은 태그·공통 클래스에 크기나 색만 다른 요소를 나란히 여러 개 쓰면, 차이 나는 클래스만 담은 `as const` 배열을 두고 `map`으로 그린다. 공통 클래스는 `cn("공통", item)`으로 붙인다.
   - 예: `PlacePin`의 `SELECTED_RINGS` — 동심원 네 개를 `size-*`, `bg-*`만 다른 목록으로 두고 `cn("absolute rounded-full", ring)`으로 그린다.
3. **조건부 클래스는 `cn`의 조건 인자로 쓴다.** 삼항 연산자 양쪽에 같은 클래스를 반복하지 않는다. 공통 부분은 바깥에 두고 바뀌는 부분만 조건으로 넣는다.
   - 나쁨: `isOpen ? "h-12 rounded-full bg-a" : "h-12 rounded-full bg-b"`
   - 좋음: `cn("h-12 rounded-full", isOpen ? "bg-a" : "bg-b")`
4. **변형·크기별 스타일은 객체 상수로 둔다.** `variant`, `size`, `device` 같은 prop에 따라 바뀌는 클래스는 `Record<변형, string>` 상수(예: `Chip`의 `CHIP_TYPE_STYLE`, `CHIP_SIZE_STYLE`)로 모은다.
5. **위치가 다른 요소의 공통 배치는 부모로 올린다.** 여러 자식이 같은 가운데 정렬·위치를 반복하면 부모에 `flex-center` 등을 두고 자식의 좌표 클래스를 지운다.

## 주의

- 이 프로젝트의 `cn`은 `clsx`만 감싼 함수라 `tailwind-merge`처럼 충돌 클래스를 정리하지 않는다. 공통 상수와 차이 클래스가 같은 속성(예: `bg-*` 두 개)을 겹쳐 지정하지 않게 나눈다.
- 한 번만 쓰는 클래스까지 상수로 빼지 않는다. 반복이 있을 때만 묶는다.
- 여러 파일에서 쓰는 대문자 상수는 루트 CLAUDE.md 코드 컨벤션대로 별도 상수 파일로 분리한다. 한 컴포넌트 안에서만 쓰면 그 파일 위쪽에 둔다.
- Figma 값 주석과 `TODO(담당자): 확인 필요` 주석은 상수 바로 위로 옮겨 함께 둔다.
- 리팩터링 뒤에는 빌드 결과를 띄워 이전과 같은 위치·크기·색으로 그려지는지 확인한다.
