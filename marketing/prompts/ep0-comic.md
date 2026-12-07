# 0화 4컷 만화 — GPT 이미지 프롬프트

## 쓰는 순서

1. ChatGPT 새 채팅을 열고 `ref-characters.png`를 첨부한다.
2. 아래 "프롬프트 A"를 붙여 넣는다. 4컷이 한 장으로 나온다.
3. 캐릭터가 컷마다 달라지면 "프롬프트 B"로 한 컷씩 따로 뽑는다.
4. 대사와 캡션은 GPT에게 쓰게 하지 않는다. 빈 말풍선으로 받아서 Canva나 Figma에서 직접 넣는다. 폰트는 Pretendard JP Bold.

## 프롬프트 A — 4컷 한 장

```
The attached image is the official character reference. Copy both characters exactly: same shapes, proportions, colors and facial expression. Do not redesign, restyle or "improve" them.

Create a 4-panel comic as ONE image, 1080×1350 px (4:5 portrait), laid out as a 2×2 grid with 24 px white gutters and 16 px rounded panel corners. Reading order: top-left → top-right → bottom-left → bottom-right.

STYLE
- Flat geometric vector illustration built from simple solid shapes, exactly like the reference.
- No outlines or line art at all. No sketchy, hand-drawn, brush or pencil strokes.
- Solid flat fills only. At most one subtle flat shadow shape per object. No gradients, glow, bloom, sparkles, bokeh, lens flare, film grain or texture.
- Not 3D, not clay, not plush, not glossy, not anime, not chibi. No big sparkling eyes.
- Limited palette: navy #2B3456, dark navy #1E2540, cream #FFF6E6, scarf red #E2453C, beak yellow #FFC43D, foot yellow #FFB627, pale ice blue #DFF0FB, warm paper #FFF4E3, light gray #F2F4F6, kraft brown #C8873E, white. Sky blue #0979C5 only for tiny accents.
- Backgrounds are simple: one flat color field and at most 2–3 shapes. Lots of empty space. Nothing decorative that does not tell the story.
- It should look like a clean Korean Instagram webtoon made by a professional designer, not like an AI illustration.

CHARACTERS
- Penguin mail carrier: round egg-shaped navy body, cream belly, one small curl of hair on top, big white eyes whose top half is covered by flat navy eyelids, giving a permanently bored, half-closed, unimpressed look. Yellow beak, yellow oval feet, red knit scarf with one hanging end that has two cream stripes. He is lazy about everything, even about having fun. Never smiling, never energetic. Same face in every panel.
- Sardine: small slim silver-blue fish, darker blue back, pale belly, three dark dots along the side, one big round eye with a white highlight, tiny pink blush, small smile. About 1/4 of the penguin's height. Polite, nervous, eager.

TEXT
- Do NOT draw any text, letters, numbers or symbols anywhere: no captions, no writing in bubbles, no letters on envelopes, no signs, no signature, no watermark.
- Where a speech bubble or caption box is listed below, draw it as a clean, empty white shape with plenty of room. I will add the words myself.

PANELS
1 (top-left): Antarctic post office. Pale ice-blue wall, white snowy floor. A simple framed map on the wall shows two landmasses separated by sea, with a red dashed route line between them. The penguin stands in front of it and looks at the map with his bored half-closed eyes. Empty caption box across the top. Small empty speech bubble from the penguin.
2 (top-right): A huge pile of blank white envelopes, some with a small red stamp square, piled taller than the penguin, a few envelopes falling. The penguin stands small at the bottom right, looking up at the pile, completely unmotivated. Empty caption box at the top. Small empty speech bubble from the penguin.
3 (bottom-left): Close-up, first-person view through the penguin's eyes, looking down at his own two navy flippers. The flippers come in from the bottom-left and bottom-right corners and hold one sardine in the center, filling about half the panel. The sardine looks straight up at the viewer: big eyes welling with tears (flat white tear shapes, one flat tear drop on its cheek), mouth open, pleading, fins trembling. A sliver of the red scarf shows at the bottom edge. Plain flat background. A large empty speech bubble from the sardine fills the top third of the panel. No caption box, no other sardines.
4 (bottom-right): The penguin wears a brown leather mail satchel on a strap across his body, and the sardine peeks out of the satchel, relieved and hopeful. The penguin's face is exactly as bored as always: he simply could not be bothered to eat. Empty caption box at the top. Small empty thought bubble from the sardine.

Before drawing, check: both characters match the reference, there is no text anywhere, there are no outlines and no gradients.
```

## 프롬프트 B — 한 컷씩 (캐릭터가 흔들릴 때)

같은 채팅에서 이어서 보낸다. `N`과 설명만 바꾼다.

```
Keep the same reference, STYLE, CHARACTERS and TEXT rules. Draw only panel N as a single 1080×1080 square image, with no frame or gutter:
[위 PANELS에서 해당 컷 설명을 그대로 붙여 넣기]
```

## 프롬프트 C — 인스타 6컷용 새 컷 2개

인스타 한국어판은 6컷으로 늘린다. 일본 X판은 4컷 그대로 쓴다. 새로 필요한 컷 두 개를 한 장에 뽑아 한도를 한 번만 쓴다. `ref-characters.png`와 지난번 4컷 그림(`../comic/ep0-base.png`)을 같이 첨부한다.

```
Attached: (1) the official character reference, (2) a 4-panel comic you already made. Copy the characters exactly from (1) and match the drawing style, colors, caption boxes and speech bubbles of (2) exactly, so the new panels fit into the same comic.

Create ONE image, 1536×1024 px, with TWO portrait panels side by side (left and right), 24 px white gutter, 16 px rounded panel corners, the same pale blue backgrounds as (2).

Same rules as before: flat geometric vector shapes, no outlines, no gradients, no glow, no glossy highlights, no 3D, no anime eyes. The penguin always has the same bored, half-closed eyes. No text, letters, numbers or symbols anywhere (no "zzz", no "?", no writing on signs or envelopes). Caption boxes and speech bubbles are empty white shapes.

LEFT panel: inside the Antarctic post office. A wooden counter, a wall of mail cubbyholes behind it. The penguin with the red scarf is slumped over the counter, one cheek pressed flat on it, flippers hanging limp, eyes half-closed, doing nothing. In the background, one small plain penguin coworker without a scarf hurries past carrying a stack of envelopes. Empty caption box across the top. No speech bubble.

RIGHT panel: a closer shot of the penguin holding one envelope up near his face with both flippers, staring at it blankly. On the envelope, the address is shown only as three wavy dark-gray squiggle lines, clearly not letters. The envelope pile from (2) is visible softly behind him. Empty caption box across the top. Small empty speech bubble from the penguin.
```

## 직접 넣을 대사

### 인스타 한국어판 6컷

| 컷 | 그림 | 캡션 | 대사 |
| --- | --- | --- | --- |
| 1 | 프롬프트 C 왼쪽 | 남극 우체국에서 제일 게으른 우체부. | 없음 |
| 2 | 4컷의 1컷 | 제일 편해 보이는 노선을 골랐다. | 펭귄: 꾸왁. |
| 3 | 4컷의 2컷 | 와 보니 편지는 산더미. | 펭귄: 꾸…왁. |
| 4 | 프롬프트 C 오른쪽 | 주소는 하나도 못 읽었다. | 펭귄: 꾸…왁? |
| 5 | 4컷의 3컷 | 첫 월급은 정어리 한 통. | 정어리: 잠깐만요…! 주소 제가 읽어 드릴게요…! 한국어랑 일본어 다 해요…! |
| 6 | 4컷의 4컷 | 먹는 것도 귀찮았다. | 정어리 속마음: 계약 성립…! |

### X 일본어판 4컷

| 컷 | 자리 | 한국어 | 일본어 |
| --- | --- | --- | --- |
| 1 | 캡션 | 제일 게으른 펭귄 우체부, 제일 편해 보이는 노선을 골랐다. | いちばん面倒くさがりのペンギン配達員、いちばん楽そうなルートを選んだ。 |
| 1 | 펭귄 | 꾸왁. | クワッ。 |
| 2 | 캡션 | 와 보니 편지는 산더미. 주소는 하나도 못 읽었다. | 来てみたら手紙は山ほど。住所はひとつも読めなかった。 |
| 2 | 펭귄 | 꾸…왁? | クワ…ッ？ |
| 3 | 캡션 | 첫 월급은 정어리 한 통. | 初任給はイワシひと箱。 |
| 3 | 정어리 | 잠깐만요…! 주소 제가 읽어 드릴게요…! 한국어랑 일본어 다 해요…! | 待ってください…！住所、わたしが読みます…！韓国語も日本語もできます…！ |
| 4 | 캡션 | 먹는 것도 귀찮았다. | 食べるのも めんどくさかった。 |
| 4 | 정어리 속마음 | 계약 성립…! | 契約成立…！ |

## AI 티 나는지 볼 곳

- 외곽선이나 손그림 선이 생겼으면 다시 뽑는다.
- 그라데이션, 반짝이, 빛 번짐이 있으면 다시 뽑는다.
- 펭귄 눈이 반짝이는 귀여운 눈으로 바뀌었으면 다시 뽑는다. 반쯤 감긴 심드렁한 눈이 핵심이다.
- 봉투나 배경에 알 수 없는 글자가 생겼으면 그 부분만 지우거나 다시 뽑는다.
- 이야기와 상관없는 소품이 많으면 "remove everything that does not tell the story"라고 다시 요청한다.
