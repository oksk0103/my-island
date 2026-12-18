#!/usr/bin/env python3
# 사용: python3 tools/ep-build.py NN [NN ...]
# pieces/src/NN.json(원고·근거) → pieces/ep/NN.js. 63편부터의 틀: 표지 그림 한 장(오려 낸 주인공) + 장면 셋(장면마다 그림 한 장, 3:2) + 정리 + 마무리 그림.
# 그림 파일: pieces/art/NN-cover.webp(투명 바탕), NN-s0.webp, NN-s1.webp, NN-s2.webp, NN-end.webp(1200x800).
# 편 파일 안에서는 줄 중간 // 주석을 쓰지 않는다(NOTES.md).
import json, sys, os, re
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'pieces')
J = lambda x: json.dumps(x, ensure_ascii=False)
def need(d, path, n=None):
    cur = d
    for k in path.split('.'):
        if isinstance(cur, list): cur = cur[int(k)]
        else:
            if k not in cur: raise SystemExit(f"{d.get('ep')}: '{path}' 없음")
            cur = cur[k]
    if n is not None and len(cur) != n: raise SystemExit(f"{d.get('ep')}: '{path}' 는 {n}개여야 함")
    return cur
def build(n):
    d = json.load(open(os.path.join(ROOT, 'src', f'{n}.json'), encoding='utf-8'))
    assert int(d['ep']) == int(n), 'ep 번호가 파일 이름과 다름'
    m = re.match(r'(\d{4})-(\d{2})-(\d{2})$', d['date']); day = f"{int(m.group(2))}월 {int(m.group(3))}일"
    field = d['field']; assert field in ('과학', '국어'), "field 는 '과학' 또는 '국어'"
    sc = need(d, 'scenes', 3); need(d, 'sum.lines', 3); need(d, 'sum.words', 3)
    for f in ['cover', 's0', 's1', 's2', 'end']:
        p = os.path.join(ROOT, 'art', f'{n}-{f}.webp')
        if not os.path.exists(p): raise SystemExit(f'{n}: 그림 없음 {p}')
    head = {"day": day, "topic": d['topic'], "cat": d['cat'], "field": field, "frame": "v2"}
    out = [f"(()=>{{ /* {n}. {d['topic']} — tools/ep-build.py 가 pieces/src/{n}.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */"]
    out.append(f"const F{n}=(S,id,x,y,w,h,b=26)=>{{const d=el('defs',{{}},S),f=el('filter',{{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'}},d);el('feGaussianBlur',{{stdDeviation:b}},f);const m=el('mask',{{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120}},d);el('rect',{{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${{id}}f)`}},m);return `url(#${{id}})`;}};")
    out.append(f"const P{n}=(S,src,x,y,w,h,id,op=1)=>el('image',{{href:src,x,y,width:w,height:h,opacity:op,mask:F{n}(S,id,x,y,w,h)}},S);")
    out.append(f"const U{n}=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);")
    out.append(f"EPX[{n}]={{...{J(head)},")
    out.append(f" cover:{{h:{J(d['cover']['h'])},draw(S){{")
    out.append(f"   const P=el('g',{{}},S);el('image',{{href:'art/{n}-cover.webp',x:800,y:104,width:640,height:560}},P);")
    out.append(f"   tx(S,1120,712,{J(d['cover']['label'])},'v22m','middle');")
    out.append("   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},")
    out.append(" scenes:[")
    rows = []
    for i, s in enumerate(sc):
        meta = {"k": s['k'], "h": s['h'], "b": s['b'], "steps": [s['step']]}
        rows.append(f"  {{...{J(meta)},\n   draw(S){{const W=810,H=540,X=667,Y=112,im=P{n}(S,'art/{n}-s{i}.webp',X,Y,W,H,'m{n}{'abc'[i]}',.3);\n    const g=grp(S,0);tx(g,X+W/2,Y+H+50,{J(s['cap'])},'v28','middle');\n    return ()=>U{n}(im,()=>show(g));}}}}")
    out.append(",\n".join(rows) + "],")
    out.append(f" sum:{J(d['sum'])},")
    e = d['end']; em = {"q": e['q'], "a": e['a'], "h": e['h'], "btn": e['btn']}
    out.append(f" end:{{...{J(em)},\n  draw(S){{const W=780,H=520,X=724,Y=140,im=P{n}(S,'art/{n}-end.webp',X,Y,W,H,'m{n}d',.3);\n   return ()=>U{n}(im);}}}}}};")
    out.append("})();")
    js = "\n".join(out) + "\n"
    assert '//' not in re.sub(r"art/|https?://", "", js), '줄 주석(//)이 들어갔다'
    open(os.path.join(ROOT, 'ep', f'{n}.js'), 'w', encoding='utf-8').write(js)
    print('만듦', n, d['topic'])
for a in sys.argv[1:]: build(int(a))
