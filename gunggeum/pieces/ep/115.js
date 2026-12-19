(()=>{ /* 115. 흥부전 — tools/ep-build.py 가 pieces/src/115.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F115=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P115=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F115(S,id,x,y,w,h)},S);
const U115=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[115]={...{"day": "1월 12일", "topic": "흥부전", "cat": "옛이야기", "field": "국어", "frame": "v2"},
 cover:{h:"제비는<br>흥부에게<br>무얼 줬을까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/115-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"흥부네 제비",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "다친 제비", "h": "흥부가 제비<br>다리를 매어 준다", "b": "흥부는 다리를 다친 새끼 제비를 불쌍히 여겼어. 다리를 살살 <em>매어</em> 주자 제비는 고마워하며 날아갔지.", "steps": ["다리 매기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P115(S,'art/115-s0.webp',X,Y,W,H,'m115a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"다리를 감싸 맨 새끼 제비",'v28','middle');
    return ()=>U115(im,()=>show(g));}},
  {...{"k": "박씨", "h": "이듬해 봄<br>박씨를 물어 온다", "b": "<em>이듬해</em> 봄, 그 제비가 흥부에게 박씨를 물어다 줬어. 흥부는 고마운 마음으로 그 씨를 심었지.", "steps": ["따라가 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P115(S,'art/115-s1.webp',X,Y,W,H,'m115b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"박씨를 물고 날아온 제비",'v28','middle');
    return ()=>U115(im,()=>show(g));}},
  {...{"k": "박 속", "h": "박을 가르자<br>보물이 나온다", "b": "박씨는 자라서 커다란 박이 되었어. 그 박을 갈라 보니 속에서 반짝이는 <em>보물</em>이 쏟아졌대.", "steps": ["박 갈라 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P115(S,'art/115-s2.webp',X,Y,W,H,'m115c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"반으로 갈라진 박과 보물",'v28','middle');
    return ()=>U115(im,()=>show(g));}}],
 sum:{"lines": ["흥부는 다친 제비의<br>다리를 매어 주었다.", "이듬해 봄 제비가<br>박씨를 물어 왔다.", "박을 가르자 속에서<br>보물이 쏟아졌다."], "words": [["박씨", "박을 심는 씨"], ["이듬해", "바로 다음 해"], ["보물", "아주 귀하고<br>값진 물건"]]},
 end:{...{"q": "진짜 박은 어디에 썼을까?", "a": "반으로 쪼개고 말려서 바가지로 썼어. 박꽃은 저녁에 피고 아침에 시들어.", "h": "부엌에서<br>둥근 바가지를<br>찾아 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P115(S,'art/115-end.webp',X,Y,W,H,'m115d',.3);
   return ()=>U115(im);}}};
})();
