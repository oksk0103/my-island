#!/usr/bin/env python3
# 사용: python3 tools/ep-check.py NN [NN ...]  — 원고(pieces/src/NN.json)의 길이·빠진 것·확인 문제를 잰다. 그림 크기도 본다.
import json, sys, os, re
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'pieces')
pl = lambda s: re.sub(r'<[^>]+>', '', s)
bad = 0
for n in sys.argv[1:]:
    E = []; d = json.load(open(f'{ROOT}/src/{n}.json', encoding='utf-8'))
    def L(name, s, k):
        if len(pl(s)) > k: E.append(f'{name} {len(pl(s))}자(한도 {k}): {pl(s)}')
    c = d['cover']['h'].split('<br>')
    if not 2 <= len(c) <= 3: E.append('표지 제목은 2~3줄')
    for x in c: L('표지 줄', x, 7)
    L('표지 그림 이름', d['cover']['label'], 10)
    for i, s in enumerate(d['scenes']):
        L(f's{i}.k', s['k'], 6); L(f's{i}.b', s['b'], 70); L(f's{i}.step', s['step'], 7); L(f's{i}.cap', s['cap'], 20)
        h = s['h'].split('<br>')
        if len(h) != 2: E.append(f's{i}.h 는 2줄')
        for x in h: L(f's{i}.h 줄', x, 11)
        em = re.findall(r'<em>(.*?)</em>', s['b'])
        if not 1 <= len(em) <= 2: E.append(f's{i}.b 강조 {len(em)}개')
        if any(' ' in x for x in em): E.append(f's{i}.b 강조 안에 띄어쓰기')
    for x in d['sum']['lines']:
        for y in x.split('<br>'): L('정리 줄', y, 16)
    for w, m in d['sum']['words']:
        for y in m.split('<br>'): L('낱말 뜻 줄', y, 20)
    L('end.q', d['end']['q'], 25); L('end.a', d['end']['a'], 60); L('end.btn', d['end']['btn'], 7)
    h = d['end']['h'].split('<br>')
    if len(h) != 3: E.append('end.h 는 3줄')
    for x in h: L('end.h 줄', x, 11)
    L('home.f', d['home']['f'], 22)
    if d['home']['q'] != d['end']['q']: E.append('home.q 와 end.q 가 다름')
    q = d.get('quiz')
    if not q: E.append('quiz 없음')
    else:
        if len(q['o']) != 3 or len(set(q['o'])) != 3: E.append('quiz 보기는 서로 다른 셋')
        L('quiz.q', q['q'], 28)
        for x in q['o']: L('quiz 보기', x, 16)
        s = d['scenes'][q['at']]
        if q['k'] not in pl(s['h'].replace('<br>', ' ')) + ' ' + pl(s['b']): E.append(f"quiz.k '{q['k']}' 가 s{q['at']} 글에 없음")
    if not d.get('src'): E.append('src 없음')
    for s in d.get('src', []):
        if not str(s.get('url', '')).startswith('http'): E.append('src url 없음')
    allt = json.dumps({k: v for k, v in d.items() if k not in ('art', 'src')}, ensure_ascii=False)
    for w in ('딸깍', '죽', '피투성'):
        if w in allt: E.append(f"쓰지 않는 말이 있는지 볼 것: '{w}'")
    for f, wh in (('cover', None), ('s0', (1200, 800)), ('s1', (1200, 800)), ('s2', (1200, 800)), ('end', (1200, 800))):
        p = f'{ROOT}/art/{n}-{f}.webp'
        if not os.path.exists(p): E.append(f'그림 없음 {f}'); continue
        from PIL import Image
        im = Image.open(p)
        if wh and im.size != wh: E.append(f'{f} 크기 {im.size}')
        if os.path.getsize(p) > 160000: E.append(f'{f} {os.path.getsize(p)//1000}KB (160KB 아래로)')
    bad += bool(E); print(n, d['topic'], '통과' if not E else ''); [print('  -', e) for e in E]
sys.exit(1 if bad else 0)
