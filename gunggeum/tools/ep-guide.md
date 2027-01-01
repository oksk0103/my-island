# 이야기·과학 편 만들기 (63편부터)

초등 2학년 아이 방의 화면에서 하루 한 편씩 보는 6쪽짜리 넘겨 보는 장이다: 표지 → 장면 1·2·3 → 정리 → 마무리.
편 하나 = 원고 `pieces/src/NN.json` + 그림 5장 `pieces/art/NN-{cover,s0,s1,s2,end}.webp`. 화면 파일 `pieces/ep/NN.js`는 `python3 tools/ep-build.py NN`이 원고에서 만든다(직접 고치지 않는다).
맡은 편의 이 파일들만 쓴다. 다른 파일은 고치지 않고, git 명령도 쓰지 않는다.

## 1. 주제와 물음
- 아이가 "어, 왜지?" 하고 스스로 누르고 싶은 물음 하나. 표지 제목이 곧 그 물음이다. 표지에는 답을 쓰지 않는다.
- 장면 셋이 차례로 답을 쌓는다: 한 장면에 한 가지만. 셋째 장면에서 표지 물음의 답이 완성된다.
- 무섭거나 슬픈 것(죽음·다침·잡아먹힘·전쟁·병), 종교, 돈, 사람 사이 다툼은 다루지 않는다. 퀴즈·OX·점수·숙제 같은 말투 금지.

## 2. 사실과 근거 (가장 중요)
- 원고의 모든 사실 문장은 **네가 WebFetch로 직접 연 페이지**에 근거가 있어야 한다. 기억으로 쓰지 않는다. 검색 결과 요약만 보고 쓰지 않는다. (WebFetch는 주소를 지어 넣으면 막힌다 — 먼저 WebSearch로 찾고, 결과에 나온 주소를 연다.)
- 근거는 믿을 만한 곳 우선: 국립국어원(korean.go.kr), 한국민족문화대백과(encykorea.aks.ac.kr), 국립중앙과학관·국립과천과학관, 한국천문연구원, 기상청, 국립생물자원관, NASA·NOAA·USGS·Smithsonian·대학 공개 자료, 브리태니커. 위키백과는 보조로만.
- 학자들 사이에 설이 갈리는 것(말의 유래 등)은 "~라는 이야기가 전해져", "~로 본대"처럼 쓰고, 근거 메모에 그 사실을 적는다. 확실하지 않으면 그 문장을 뺀다.
- 숫자는 근거와 똑같이. 어림은 "쯤"을 붙인다.
- `src` 배열에 문장마다 `{claim, url, note}`: claim은 원고의 사실, note는 그 페이지에서 본 문장(짧게 옮김).

## 3. 글 (화면에 그대로 나온다 — 길이를 지켜야 겹치지 않는다)
- 말투는 아이에게 말하듯 반말("~해", "~야", "~거든"). 한 문장 30자 안팎. 어려운 낱말은 풀어 쓰거나 `<em>낱말</em>`로 한 번 강조하고 바로 풀이.
- `cover.h`: 표지 물음. `<br>`로 2~3줄, 한 줄은 빈칸까지 세어 7자 이내(넘으면 화면에서 한 줄이 더 꺾인다).  `cover.label`: 표지 그림 이름(10자 이내).
- 장면마다 `k`(꼬리표 6자 이내), `h`(제목 2줄, 한 줄 10자 이내, 서술문 "~한다/~이다"), `b`(본문 2문장, 55자 안팎·최대 70자 — 길면 셋째 줄에 한두 낱말만 남는다. `<em>` 1~2개, 강조 안에는 띄어쓰기를 넣지 않는다), `step`(단추 글 7자 이내, "~하기/~보기"), `cap`(그림 설명 20자 이내).
- `sum.lines` 3개: 장면 하나를 한 문장으로("~다."), `<br>`로 2줄, 한 줄 16자 이내.  `sum.words` 3개: `[낱말, 뜻]`, 뜻은 20자 이내(길면 `<br>`).
- `end.q`: 이어지는 물음 하나(25자 이내).  `end.a`: 그 답(2문장 55자 이내, 근거 필요).  `end.h`: 집에서 해 볼 수 있는 안전한 것 한 가지, `<br>`로 3줄, 한 줄 10자 이내("~해 봐.").  `end.btn`: 답을 여는 단추 글(7자 이내).
- `home`: `{f: 대기화면 제목(표지 물음을 한 줄로, 20자 이내), q: end.q 와 같은 글, tag: "갈래 · 주제"}`.
- `field`: 과학 편은 "과학", 이야기 편은 "국어".  `cat`: 갈래 이름(예: "동물", "속담", "우리 문화", "세계 이야기", "맞춤법", "말의 유래").

## 4. 그림 (편의 얼굴 — 그림책 수준이어야 한다)
- 도구: `mcp__Magic_Patterns__generate_image` (osId `4KWjdji9DL3Qb5QgoZUgKG`, conversation `rua-ep-NN`). 한 번에 여러 장을 같이 부른다. 받은 그림은 `/root/.claude/projects/…/tool-results/mcp-Magic_Patterns-blob-….jpg`로 저장되고 그 경로가 도구 결과에 부른 순서대로 나온다.
- 장면·마무리 그림(4장): aspectRatio `3:2`. 프롬프트 앞머리를 고정한다:
  `Rich children's picture-book illustration, gouache with soft digital painting, gentle warm light and real depth, wondrous cozy mood, harmonious limited palette. Borderless vignette, no rectangular frame or border, no fog, no grey cloud or smoke shapes. Deep night-navy background (#172650) that fades to plain flat navy toward all four edges; keep every important element inside the central 80% of the frame. `
  그 뒤에 장면을 구체적으로(무엇이 어디에 어떤 모습으로, 실제 생김새대로). 끝에 고정: ` No text, no letters, no numbers, no labels, no arrows, no people, no hands, no faces, no logos.`
- 표지 그림(1장): aspectRatio `1:1`. `Rich children's picture-book illustration, gouache with soft digital painting. A single [주인공] centered, large, on a perfectly flat solid navy background #16234A with no gradient, no ground, no shadow, nothing else. No text, no letters, no people, no hands, no logos.`
- **사람·손·얼굴은 그리지 않는다**(옛이야기도 동물·사물·풍경으로 보여 준다: 제비와 박, 까치 다리와 은하수처럼). 글자·숫자·화살표도 넣지 않는다(설명은 `cap` 글로).
- 그림이 원고와 맞아야 한다: 동물 다리 수·생김새, 달 모양, 순서 등. 생성된 그림을 Read로 직접 열어 보고, 틀리거나 엉성하면 프롬프트를 고쳐 다시 그린다(그림마다 최대 3번). 세 장면 그림은 서로 구도와 색이 달라야 하지만, 같은 주인공(같은 동물·물건)은 장면마다 같은 색과 생김새로 그린다(프롬프트에 색을 적는다). 주인공은 크게 그린다.
- 저장:
  - 장면·마무리: `python3 -c "from PIL import Image;im=Image.open('<받은 파일>').convert('RGB');w,h=im.size;t=round(w*2/3);im=im.crop((0,(h-t)//2,w,(h-t)//2+t)) if t<=h else im;im.resize((1200,800),Image.LANCZOS).save('pieces/art/NN-s0.webp',quality=84,method=6)"`
  - 주인공이 작게 나왔으면 가운데를 3:2로 더 좁게 잘라(crop) 키운 뒤 1200x800으로 저장해도 된다.
  - 표지: `python3 tools/art-cut.py <받은 파일> pieces/art/NN-cover.webp 900` (남색 바탕을 투명하게 오린다). 오린 결과를 열어 보고 가장자리가 지저분하면 다시 그린다.

- 지난달 검수에서 자주 걸린 것: 앞발·지느러미가 손처럼 보임, 배경에 글자처럼 읽히는 낙서나 서명, 간판·현판·책등의 가짜 글자, 무엇인지 알 수 없는 잘린 물체, 동물이 사람처럼 웃는 입, 셀 수 있는 것(다리·줄·점)의 개수 틀림, 둘레의 흰 종이 여백이나 네모 테두리. 그리기 전에 프롬프트로 막고, 받은 뒤에는 2배로 키워 본다.
- 이름 있는 캐릭터·상표·실제 미술 작품은 그리지 않는다.

## 4-2. 확인 문제 (v226부터, 원고의 `quiz`)
- 편마다 하나: `"quiz":{"q":"물음(28자 이내)","o":["바른 답","그럴듯한 다른 답","그럴듯한 다른 답"],"at":답이 나오는 장면 번호 0~2,"k":"그 장면의 h 나 b 에 글자 그대로 있는 낱말"}`. 첫째가 바른 답이고 화면에서 섞인다.
- 그 편 본문에 적힌 사실에서만 낸다. 세 보기의 길이를 비슷하게(16자 이내), 다른 두 보기는 분명히 틀린 것으로. 표지 물음과 똑같이 묻지 않는다.

## 5. 만들고 확인하기
1. `pieces/src/NN.json`을 쓴다(아래 예). 2. `python3 tools/ep-check.py NN` 이 통과할 때까지 길이를 맞추고 `python3 tools/ep-build.py NN` 3. `node tools/ep-shot.js NN <네 작업 폴더>` — 여섯 쪽을 단계까지 눌러 가며 1600×820으로 찍고 오류를 알려 준다. 4. 찍힌 그림을 **모두 Read로 열어** 본다: 글자가 겹치거나 잘리지 않는지, 그림이 글과 맞는지, 한눈에 예쁜지. 5. 고치고 2~4를 되풀이(두 번 이상).
- `errors`가 비어 있지 않으면 끝난 것이 아니다. 화면 머리의 날짜는 찍는 날 날짜로 나온다(정상).
- 새 틀의 실제 예: `pieces/src/108.json`(이야기), `pieces/src/63.json`(과학).

## 6. 원고 예 (pieces/src/NN.json)
```json
{"ep": 63, "date": "2026-12-21", "topic": "고양이 눈", "field": "과학", "cat": "동물",
 "home": {"f": "고양이 눈은 왜 밤에 빛날까?", "q": "사람 눈은 왜 밤에 안 빛날까?", "tag": "동물 · 고양이 눈"},
 "cover": {"h": "고양이 눈은<br>왜 밤에<br>빛날까?", "label": "밤의 고양이"},
 "scenes": [{"k": "꼬리표", "h": "제목 첫 줄<br>제목 둘째 줄", "b": "본문 두 문장. <em>낱말</em> 풀이.", "step": "비춰 보기", "cap": "그림 설명"}, {"...": "둘째"}, {"...": "셋째"}],
 "sum": {"lines": ["첫 장면을 한 문장으로<br>줄여 쓴다.", "둘째.", "셋째."], "words": [["낱말", "뜻"], ["낱말", "뜻"], ["낱말", "뜻"]]},
 "end": {"q": "이어지는 물음?", "a": "그 답 두 문장.", "h": "집에서<br>해 볼 것<br>한 가지.", "btn": "답 보기"},
 "art": {"cover": "쓴 프롬프트", "s0": "…", "s1": "…", "s2": "…", "end": "…"},
 "src": [{"claim": "원고의 사실", "url": "https://…", "note": "그 페이지에서 본 문장"}]}
```

## 7. 보고
편마다 3줄: 표지 물음 / 근거가 약하거나 망설여지는 문장(없으면 "없음") / 그림에서 아쉬운 점(없으면 "없음").
