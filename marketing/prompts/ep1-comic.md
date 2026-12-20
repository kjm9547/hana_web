# 1화 4컷 만화 — 첫 배달 (여행 기본 세 마디)

한국어판·일본어판이 **같은 이야기, 같은 그림**이다. 한국어 글에서는 펭귄이 일본 가게에, 일본어 글에서는 한국 가게에 들어간다. 그림은 나라를 알 수 없게(간판·글자·국기 없음, 점원 얼굴 없음) 만들고, 대사만 바꿔 두 판을 만든다.

**그림은 GPT가 아니라 코드로 조립한다** (2026-12-20 결정). `../comic/ep1/build.js`가 펭귄·정어리·카운터·말풍선을 SVG로 그려 `bash ../comic/ep1/render.sh`로 `ep1-ko.png`, `ep1-ja.png`를 뽑는다. 캐릭터는 홈페이지 펭귄(site/app/penguin.tsx)과 같은 도형·색이라 모든 컷에서 똑같다. 아래 GPT 프롬프트는 예비로만 남겨 둔다.

세 마디: 죄송합니다 잘 몰라서요 / 이거 하나 주세요 / 계산해 주세요.
마지막 컷은 "잘하시네요" 칭찬을 펭귄이 받고 정어리가 억울해하는 걸로 끝난다. 세 마디밖에 안 했는데 칭찬받는 건 양국 여행객이 다 겪는 일이라 공통으로 쓴다.

## 대사표

### 한국어판 (펭귄은 일본에, 정어리는 일본어로 통역)

| 컷 | 캡션 | 대사 |
| --- | --- | --- |
| 1 | 첫 배달. 걷기 싫어서 제일 가까운 가게에 들어갔다. | 펭귄: 꾸왁. / 정어리: すみません、日本語が あまり わからなくて… (작게: 죄송합니다, 일본어를 잘 몰라서요) |
| 2 | 주문은 귀찮다. 옆 사람 그릇을 가리켰다. | 펭귄: 꾸왁. / 정어리: これ、ひとつ ください。 (작게: 이거 하나 주세요) |
| 3 | 다 먹었다. | 펭귄: 꾸왁. / 정어리: お会計、お願いします。 (작게: 계산해 주세요) |
| 4 | "日本語、お上手ですね！" / 칭찬은 펭귄이 받았다. | 펭귄: 꾸왁~ (턱 들고 눈 내리깔아 깔보는 눈, 날개 흔듦. 웃지 않는다) / 정어리: '뭐, 이 정도는'이래요. …저예요. |

### 일본어판 (펭귄은 한국에, 정어리는 한국어로 통역)

| 컷 | 캡션 | 대사 |
| --- | --- | --- |
| 1 | はじめての配達。歩きたくなくて、いちばん近い店に入った。 | 펭귄: クワッ。 / 정어리: 죄송합니다, 한국어를 잘 몰라서요… (작게: すみません、韓国語があまりわからなくて) |
| 2 | 注文はめんどくさい。となりの人の器を指さした。 | 펭귄: クワッ。 / 정어리: 이거 하나 주세요. (작게: これ、ひとつください) |
| 3 | 完食。 | 펭귄: クワッ。 / 정어리: 계산해 주세요. (작게: お会計、お願いします) |
| 4 | 「한국어 잘하시네요!」 / ほめられたのはペンギンだった。 | 펭귄: クワ〜ッ。 / 정어리: 「まあこれくらい」だそうです。…私です。 |

- 3컷 캡션은 처음엔 0화 "먹는 것도 귀찮았다"를 받는 "먹는 건 안 귀찮았다"였는데, 0화를 안 본 사람에겐 맥락이 없어 "다 먹었다." / 「完食。」로 바꿨다 (12/20).
- 그림 아래 띠에 화 번호(1화 · 첫 배달 / 第1話 · はじめての配達)와 Hana가 들어간다.
- 정어리 말풍선은 현지어가 크게, 독자 언어가 작게(회색) 들어간다. 그래서 정어리 말풍선은 두 줄 자리가 필요하다.
- 4컷은 점원 대사를 캡션 첫 줄로 올렸다(12/21). 말풍선이 펭귄을 가렸고, 펭귄이 "뭐 이 정도는" 하고 너스레 떠는 걸 넣고 싶어서다. 점원은 엄지 척만 보인다. 정어리는 펭귄 너스레를 통역하다가 "…저예요"로 끝난다. 독자 언어로만 쓴다.

## 고치는 법

- 대사: `../comic/ep1/build.js`의 `T` (ko/ja). 말풍선 크기는 글자 수로 자동 계산된다.
- 구도: `page()` 안의 네 `panel(...)`. 캐릭터 위치·배율, 말풍선 중심과 꼬리 끝점이 거기 있다.
- 부품: `penguinFront`(눈: bored/squint/closed/smug/disdain, 눈동자 방향, 가리키는 날개 `pointR`, 흔드는 날개 `wave`, 가방), `penguinSide`(옆모습), `sardine`(polite/happy/deflated), 소품(`counter`, `armResting`, `thumbsUp`, `neighbor`, `emptyBowl`).
- 뽑기: `bash ../comic/ep1/render.sh` (Chrome, 폰트 CDN이라 인터넷 필요).

## 예비: GPT로 뽑을 때의 프롬프트 A — 4컷 한 장

```
The attached image is the official character reference. Copy both characters exactly: same shapes, proportions, colors and facial expression. Do not redesign, restyle or "improve" them.

Create a 4-panel comic as ONE image, 1080×1350 px (4:5 portrait), laid out as a 2×2 grid with 24 px white gutters and 16 px rounded panel corners. Reading order: top-left → top-right → bottom-left → bottom-right.

STYLE
- Flat geometric vector illustration built from simple solid shapes, exactly like the reference.
- No outlines or line art at all. No sketchy, hand-drawn, brush or pencil strokes.
- Solid flat fills only. At most one subtle flat shadow shape per object. No gradients, glow, bloom, sparkles, bokeh, lens flare, film grain or texture.
- Not 3D, not clay, not plush, not glossy, not anime, not chibi. No big sparkling eyes.
- Limited palette: navy #2B3456, dark navy #1E2540, cream #FFF6E6, scarf red #E2453C, beak yellow #FFC43D, foot yellow #FFB627, pale ice blue #DFF0FB, warm paper #FFF4E3, light gray #F2F4F6, kraft brown #C8873E, wood #D9A86C, white. Sky blue #0979C5 only for tiny accents.
- Backgrounds are simple: one flat color field and at most 2–3 shapes. Lots of empty space. Nothing decorative that does not tell the story.
- It should look like a clean Korean Instagram webtoon made by a professional designer, not like an AI illustration.

SETTING (all 4 panels)
- A small, plain noodle shop counter. Warm paper-colored wall, a wooden counter, one bowl of noodles with chopsticks. It must NOT look like any specific country: no signs, no menus, no posters, no lanterns, no flags, no writing of any kind, no brand marks.
- The shopkeeper is a human seen only from the neck down: plain apron, two arms. The head is always outside the panel or hidden. Never show a face.
- One other customer appears only in panel 2, seen from behind, hunched over a bowl, simple shape, no face.

CHARACTERS
- Penguin mail carrier: round egg-shaped navy body, cream belly, one small curl of hair on top, big white eyes whose top half is covered by flat navy eyelids, giving a permanently bored, half-closed, unimpressed look. Yellow beak, yellow oval feet, red knit scarf with one hanging end that has two cream stripes. He wears a brown leather mail satchel on a strap across his body in every panel. He is lazy about everything. Never smiling, never energetic. Same face in every panel.
- Sardine: small slim silver-blue fish, darker blue back, pale belly, three dark dots along the side, one big round eye with a white highlight, tiny pink blush, small smile. It peeks out of the penguin's satchel in every panel. Polite, nervous, eager.

TEXT
- Do NOT draw any text, letters, numbers or symbols anywhere: no captions, no writing in bubbles, no signs, no menu, no price tags, no signature, no watermark.
- Where a caption box or speech bubble is listed below, draw it as a clean, empty white shape with plenty of room. I will add the words myself. The sardine's bubbles must be large enough for two lines of text.

PANELS
1 (top-left): The penguin stands at the counter, facing the shopkeeper's apron and arms across the counter. The sardine peeks out of the satchel and looks up toward the shopkeeper. Empty caption box across the top. Small empty speech bubble from the penguin. Large empty speech bubble from the sardine.
2 (top-right): The penguin sits at the counter. Next to him, another customer seen from behind eats from a bowl. The penguin's flipper points flatly at that customer's bowl, face as bored as ever. The sardine looks where he points. Empty caption box across the top. Small empty speech bubble from the penguin. Large empty speech bubble from the sardine.
3 (bottom-left): The penguin alone at the counter with an empty bowl in front of him, chopsticks laid across the bowl. He leans back slightly, same bored face. The sardine looks up at him from the satchel. Empty caption box across the top. Small empty speech bubble from the penguin. Large empty speech bubble from the sardine.
4 (bottom-right): The penguin is already walking away toward the right edge of the panel, seen from the side, bored. The shopkeeper's arm from the left edge gives a thumbs-up over the counter. The sardine in the satchel looks back toward the shopkeeper, deflated: eye half-closed, fins drooping, no smile. Empty caption box across the top. Large empty speech bubble coming from the shopkeeper's side (tail pointing left). Small empty speech bubble from the sardine.

Before drawing, check: both characters match the reference, there is no text anywhere, the shopkeeper has no visible face, there are no outlines and no gradients.
```

## 프롬프트 B — 한 컷씩 (캐릭터가 흔들릴 때)

같은 채팅에서 이어서 보낸다. `N`과 설명만 바꾼다.

```
Keep the same reference, STYLE, SETTING, CHARACTERS and TEXT rules. Draw only panel N as a single 1080×1080 square image, with no frame or gutter:
[위 PANELS에서 해당 컷 설명을 그대로 붙여 넣기]
```

## 게시글 초안

마케팅 보드 5·6·7번과 같은 내용이다. 확인은 보드에서 한다.

### 인스타그램 · 한국어 (5번)

```
1화. 첫 배달

펭귄: 꾸왁.
정어리: 죄송합니다, 일본어를 잘 몰라서요… 라고 했어요.
점원: 일본어 잘하시네요!
펭귄: 꾸왁~
정어리: '뭐, 이 정도는'이래요. …저예요.

오늘의 일본어
すみません、日本語があまりわからなくて (스미마셍, 니홍고가 아마리 와카라나쿠테) = 죄송해요, 일본어를 잘 몰라서요
これ、ひとつください (코레 히토츠 쿠다사이) = 이거 하나 주세요
お会計お願いします (오카이케- 오네가이시마스) = 계산해 주세요
日本語、お上手ですね (니홍고 오죠-즈데스네) = 일본어 잘하시네요. 세 마디만 해도 듣는 말

정어리: 일본에서 제일 먼저 쓴 말, 뭐였어요?

#인스타툰 #일본여행 #일본어공부 #여행일본어
```

### X · 일본어 (6번)

```
第1話　はじめての配達
ペンギン「クワッ。」
イワシ「죄송합니다, 한국어를 잘 몰라서요（すみません、韓国語があまりわからなくて）」
店員「한국어 잘하시네요！」
ペンギン「クワ〜ッ。」
イワシ「『まあこれくらい』だそうです。…私です。」
#韓国旅行 #漫画が読めるハッシュタグ
```

답글 1:
```
今日の韓国語
죄송합니다, 한국어를 잘 몰라서요＝すみません、韓国語があまりわからなくて
이거 하나 주세요＝これ、ひとつください
계산해 주세요＝お会計お願いします
```

답글 2:
```
韓国・日本が好きな人と話せるアプリ「Hana」、2027.1.1オープン。事前登録はこちら
https://hanameets.com/ja/prereg
```

### X · 한국어 (7번)

```
1화. 첫 배달
펭귄: 꾸왁.
점원: 일본어 잘하시네요!
펭귄: 꾸왁~
정어리: '뭐, 이 정도는'이래요. …저예요.

오늘의 일본어
すみません、日本語があまりわからなくて = 죄송해요, 일본어를 잘 몰라서요
これ、ひとつください = 이거 하나 주세요
お会計お願いします = 계산해 주세요
```

답글:
```
한국·일본을 좋아하는 사람과 이야기하는 앱 Hana, 2027년 1월 1일 오픈. 사전예약은 여기
https://hanameets.com/prereg
```

- "이거 하나 주세요"의 '하나'가 앱 이름과 같다. 쓰고 싶으면 답글에 한 줄 넣는다: 「하나(ハナ)」は「ひとつ」。アプリの名前と同じです。 / "'하나 주세요'의 하나가 저희 앱 이름이에요."

## 일본어 원어민 검수 대상

- 캡션 4줄 (はじめての配達… / 注文はめんどくさい… / 完食 / ほめられたのはペンギンだった) 와 4컷 정어리 「まあこれくらい」だそうです。
- 정어리 1컷 「すみません、日本語が あまり わからなくて…」 — 여행 회화책의 「日本語がよくわかりません」보다 부드러운 표현을 골랐다. 더 흔한 쪽이 있으면 바꾼다.
- X 본문과 답글

## AI 티 나는지 볼 곳

- 외곽선이나 손그림 선이 생겼으면 다시 뽑는다.
- 그라데이션, 반짝이, 빛 번짐이 있으면 다시 뽑는다.
- 펭귄 눈이 반짝이는 귀여운 눈으로 바뀌었으면 다시 뽑는다. 반쯤 감긴 심드렁한 눈이 핵심이다.
- 점원 얼굴이 나왔거나, 간판·메뉴·글자가 생겼으면 그 컷만 다시 뽑는다. 나라를 알 수 있는 소품(젓가락 받침, 등불, 국기)도 지운다.
- 정어리가 가방에서 빠져 있으면 다시 뽑는다.
