(()=>{ /* 122. 이글루 — tools/ep-build.py 가 pieces/src/122.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F122=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P122=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F122(S,id,x,y,w,h)},S);
const U122=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[122]={...{"day": "1월 19일", "topic": "이글루", "cat": "세계 이야기", "field": "국어", "frame": "v2"},
 cover:{h:"이글루<br>안은 왜<br>안 추울까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/122-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"눈으로 지은 집",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "눈 집", "h": "이글루는<br>눈으로 지은 집이다", "b": "북극의 <em>이누이트</em>는 옛날 겨울이면 단단한 눈으로 이글루를 지어 지냈어. 이글루는 이누이트 말로 '집'이야.", "steps": ["가 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P122(S,'art/122-s0.webp',X,Y,W,H,'m122a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"오로라 아래 이글루와 썰매개",'v28','middle');
    return ()=>U122(im,()=>show(g));}},
  {...{"k": "눈 속 공기", "h": "눈 속에 갇힌<br>공기가 열을 막는다", "b": "갓 내린 눈은 열에 아홉이 넘게 <em>공기</em>야. 갇힌 공기는 잘 안 움직여 따뜻함이 잘 안 빠져나가.", "steps": ["들여다보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P122(S,'art/122-s1.webp',X,Y,W,H,'m122b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"얼음 알갱이 사이 작은 공기 방",'v28','middle');
    return ()=>U122(im,()=>show(g));}},
  {...{"k": "따뜻한 안", "h": "따뜻한 공기는<br>위에 머문다", "b": "몸의 열과 작은 <em>기름등잔</em>이 안을 데워. 입구는 바닥보다 낮아서 찬 공기는 아래로, 따뜻한 공기는 위로 모여.", "steps": ["불 켜기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P122(S,'art/122-s2.webp',X,Y,W,H,'m122c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"높은 잠자리, 낮은 입구",'v28','middle');
    return ()=>U122(im,()=>show(g));}}],
 sum:{"lines": ["이글루는 이누이트가<br>눈으로 지은 집이다.", "눈 속에 갇힌 공기가<br>따뜻함을 지킨다.", "따뜻한 공기는 위에,<br>찬 공기는 아래에 있다."], "words": [["이누이트", "북극 가까이 대대로<br>살아온 사람들"], ["이글루", "이누이트 말로 '집'"], ["기름등잔", "기름을 태워 불을<br>밝히는 그릇"]]},
 end:{...{"q": "지금도 이글루에서 살까?", "a": "아니, 요즘 이누이트는 보통 집에 살아. 이글루는 소중한 문화로 이어 가.", "h": "얼음 두 개 중<br>하나만 수건에 싸서<br>녹는 걸 견줘 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P122(S,'art/122-end.webp',X,Y,W,H,'m122d',.3);
   return ()=>U122(im);}}};
})();
