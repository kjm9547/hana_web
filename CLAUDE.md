# Hana

## 마케팅

SNS 마케팅 작업은 `marketing/README.md`를 먼저 읽는다. 진행 상태, 세계관·캐릭터, 말투, 금지어, 그림 만드는 법이 모두 거기에 있다.

## 홈페이지

홈페이지(`marketing/site`) 작업은 `marketing/site/CLAUDE.md`를 따른다. 화면은 shadcn/ui 컴포넌트 + Tailwind로만 만든다.

## 디자인

- 디자인 시스템: https://claude.ai/artifact/KnWiJBzG4iTrXPukzzkcbf — 원본은 `app/src/global.css`. 토큰은 코드를 먼저 고치고 디자인 시스템에 반영한다.
- 화면 설계서: https://claude.ai/artifact/H8cGHRGihstA4coA1jEQ22 — 화면 하나 = 아트보드 하나(390×844) + 아래 설계 메모.
  - 메모 색 = 상태: 초록 구현됨 · 파랑 확정(구현 대기) · 주황 검토 중
  - 화면 ID: AUTH · HOME · CHAT · MATCH · BOARD · PROF · VOCAB + 번호
  - 캔버스의 `project/hana-tokens.css`는 디자인 시스템 tokens.json을 옮긴 것 — 토큰이 바뀌면 같이 고친다.

## MR 마무리 시 설계서 동기화

화면(UI)을 바꾼 MR을 마무리할 때:
1. `git diff`로 바뀐/새 화면을 찾는다.
2. 설계서를 최신본으로 읽고(사용자가 웹에서 고쳤을 수 있음) 해당 아트보드와 메모만 고친다. 새 화면은 아트보드 + 메모 추가.
3. 메모 상태를 `구현됨`(초록)으로, 코드 위치를 적는다.
4. 토큰·컴포넌트가 바뀌었으면 디자인 시스템도 같은 방식으로 반영한다.
5. MR 설명에 설계서 링크를 붙인다.

## 기능 정리 동기화

- 기능 정리: https://claude.ai/artifact/EQ36v8EBcpCYjoC7uxygDW — 사용자가 Hana 기능을 관리하는 페이지. 영역별 기능 목록 + 그 영역의 구현 화면 + 변경 기록.
- 앱·서버·관리자 웹·홈페이지에 기능을 추가하거나 바꾼 작업을 마무리할 때마다 고친다 (위 설계서 동기화와 같은 때).
  1. 페이지를 최신본으로 읽는다. 고칠 곳은 `<script>` 맨 위 데이터(`AREAS`·`EARN`·`SPEND`·`PRODUCTS`·`CHANGES`)뿐이다.
  2. 해당 영역 `items`에 항목을 더하거나 고친다. 아직 main 전이면 tag `'n'`(작업 중), main에 들어가면 tag를 뺀다. 앱 화면 없이 서버만이면 `'s'`.
  3. 화면이 생기거나 바뀌었으면 설계서 "구현 화면 (코드)" 페이지의 `Impl<이름>.dc.html` 아트보드를 먼저 만들거나 고치고, 영역 `screens`에 `['<이름>', '칩 이름']`을 넣는다.
  4. `CHANGES` 맨 위에 `['YYYY-MM-DD', '무엇이 바뀌었는지 한 줄']`을 더한다.
  5. 숫자(앱 화면·API 수, 정어리 값)가 바뀌었으면 같이 고친다.
