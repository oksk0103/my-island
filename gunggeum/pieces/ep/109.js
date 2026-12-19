(()=>{ /* 109. 견우와 직녀 — tools/ep-build.py 가 pieces/src/109.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F109=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P109=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F109(S,id,x,y,w,h)},S);
const U109=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[109]={...{"day": "1월 6일", "topic": "견우와 직녀", "cat": "옛이야기", "field": "국어", "frame": "v2"},
 cover:{h:"까막까치는<br>왜 다리를<br>놓았을까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/109-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"하늘을 나는 까치",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "은하수", "h": "견우와 직녀는<br>떨어져 산다", "b": "베 짜기를 잘하는 <em>직녀</em>는 목동 견우와 부부가 됐어. 둘이 맡은 일을 게을리하자 은하수 양쪽에 떨어져 살게 됐지.", "steps": ["떨어져 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P109(S,'art/109-s0.webp',X,Y,W,H,'m109a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"은하수 양쪽의 두 별",'v28','middle');
    return ()=>U109(im,()=>show(g));}},
  {...{"k": "칠석", "h": "한 해에 한 번<br>만날 수 있다", "b": "둘은 한 해에 딱 하루, <em>칠석</em>에만 같이 지낼 수 있었어. 그런데 그날도 은하수에 막혀 만나지 못했지.", "steps": ["올려다보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P109(S,'art/109-s1.webp',X,Y,W,H,'m109b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"은하수를 올려다보는 새들",'v28','middle');
    return ()=>U109(im,()=>show(g));}},
  {...{"k": "오작교", "h": "새들이 머리를<br>이어 다리를 놓는다", "b": "그러자 까치와 까마귀가 하늘로 올라가 머리를 이어 다리를 놓아 줬어. 이 다리가 <em>오작교</em>야.", "steps": ["다리 놓기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P109(S,'art/109-s2.webp',X,Y,W,H,'m109c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"까막까치가 놓은 오작교",'v28','middle');
    return ()=>U109(im,()=>show(g));}}],
 sum:{"lines": ["견우와 직녀는 은하수<br>양쪽에 떨어져 살았다.", "칠석날에도 은하수에<br>막혀 만나지 못했다.", "까막까치가 머리를 이어<br>오작교를 놓아 주었다."], "words": [["칠석", "음력 7월 7일"], ["까막까치", "까마귀와 까치를<br>함께 이르는 말"], ["오작교", "까막까치가 놓은<br>하늘의 다리"]]},
 end:{...{"q": "칠석날 내리는 비는 뭐라고 할까?", "a": "칠석우라고 해. 견우와 직녀가 너무 기뻐서 흘리는 눈물이라고 전해져.", "h": "창밖에서<br>까치를 찾아<br>세어 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P109(S,'art/109-end.webp',X,Y,W,H,'m109d',.3);
   return ()=>U109(im);}}};
})();
