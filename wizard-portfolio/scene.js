/* Original pixel artwork, drawn onto a low-resolution canvas. No assets or libraries required. */
(() => {
  const canvas = document.getElementById('scene'), ctx = canvas.getContext('2d');
  const portrait = document.getElementById('portrait'), pc = portrait.getContext('2d');
  const W = 480, H = 300;
  const bg = document.createElement('canvas'); bg.width=W; bg.height=H;
  const b = bg.getContext('2d');
  const rect=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));};
  const poly=(c,pts,col)=>{c.fillStyle=col;c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(Math.round(x),Math.round(y)):c.moveTo(Math.round(x),Math.round(y)));c.closePath();c.fill();};
  let seed=771; const rng=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
  const ri=(a,z)=>Math.floor(a+rng()*(z-a+1));
  const sky=['#101b2c','#152436','#1a2e3e','#1f3543','#253d48','#2b444b'];
  sky.forEach((v,i)=>rect(b,0,i*35,W,35,v));
  const stars=[];for(let i=0;i<118;i++){const x=ri(2,478),y=ri(3,158),size=rng()>.94?2:1;stars.push({x,y,size,phase:rng()*6.28});rect(b,x,y,size,size,['#3d5260','#71858b','#a8aba0','#d3c9a7'][ri(0,3)]);}
  // Moon: stepped disc and crater details.
  const moonX=354, moonY=62;
  for(let r=40;r>=27;r-=3){b.fillStyle=`rgba(166,188,171,${r===40?.018:.025})`;b.beginPath();b.arc(moonX,moonY,r,0,Math.PI*2);b.fill();}
  for(let y=-23;y<=23;y++){let half=Math.floor(Math.sqrt(23*23-y*y));rect(b,moonX-half,moonY+y,2*half+1,1,'#cbd0af');}
  [[-12,-12,7,3],[-15,-9,4,5],[6,-13,8,3],[11,-9,4,4],[-4,3,7,3],[2,6,9,3],[-15,12,8,3],[9,14,7,2],[-2,-20,5,2]].forEach(([x,y,w,h])=>rect(b,moonX+x,moonY+y,w,h,'#b3bfa4'));
  rect(b,moonX-18,moonY-8,2,12,'#d9d9b8');
  // Distant layered mountains, using blocky silhouettes.
  poly(b,[[0,122],[23,113],[52,80],[72,106],[91,99],[117,70],[147,109],[178,123],[211,93],[235,117],[264,80],[289,105],[315,123],[347,102],[370,120],[408,79],[429,99],[457,88],[480,119],[480,209],[0,209]],'#263e4d');
  poly(b,[[0,157],[33,147],[59,122],[84,146],[107,135],[127,149],[155,121],[176,137],[202,166],[235,139],[262,125],[281,141],[311,151],[341,130],[369,148],[394,130],[423,153],[449,119],[480,150],[480,230],[0,230]],'#223843');
  function pine(c,x,y,h,w,col,light){const trunk=Math.max(2,Math.round(w*.11));rect(c,x-trunk/2,y-h*.25,trunk,h*.25+4,col);for(let k=0;k<5;k++){const top=y-h+k*h*.135,bot=top+h*.39,half=w*(.16+k*.09);poly(c,[[x,top],[x+half*.33,top+h*.12],[x+half*.62,top+h*.23],[x+half,bot],[x+half*.42,bot-2],[x,bot+1],[x-half*.5,bot-2],[x-half,bot],[x-half*.55,top+h*.23],[x-half*.3,top+h*.12]],col);if(light)poly(c,[[x-1,top+2],[x-3,top+h*.14],[x-half*.75,bot-3],[x-half*.25,bot-6],[x,top+h*.18]],light);}}
  for(let i=0;i<38;i++){const x=i*13+ri(-6,6),y=ri(187,207),h=ri(28,78);pine(b,x,y,h,h*.49,'#1c3038',null);}
  for(let i=0;i<24;i++){const x=i*22+ri(-8,8),y=ri(202,225),h=ri(44,100);pine(b,x,y,h,h*.48,'#182c32','#20363b');}
  // Clearing and path.
  poly(b,[[0,224],[54,216],[112,222],[162,216],[219,215],[275,218],[327,216],[382,225],[431,217],[480,224],[480,300],[0,300]],'#26372f');
  poly(b,[[0,240],[62,231],[111,236],[154,226],[202,225],[248,222],[299,226],[337,233],[394,227],[480,238],[480,300],[0,300]],'#2a3a32');
  poly(b,[[121,300],[150,274],[175,259],[198,248],[231,237],[252,237],[282,248],[299,265],[337,300]],'#3c4234');
  for(let i=0;i<1050;i++){let x=ri(0,W-1),y=ri(221,H-1);let isPath=x>185-(y-235)*1.1&&x<264+(y-235)*1.15;let col=isPath?['#4a4937','#353d32','#54503b','#404634'][ri(0,3)]:['#34483a','#20312e','#43513b','#2d4035'][ri(0,3)];rect(b,x,y,ri(1,5),ri(1,2),col);}
  // Foreground tree trunks and limbs frame the scene.
  function oldTree(x,y,h,w,flip){const s=flip?-1:1;const p=(a)=>a.map(([dx,dy])=>[x+dx*s,y+dy]);poly(b,p([[0,4],[-w,0],[-w*.35,-h*.16],[-w*.27,-h*.7],[-w*.4,-h], [w*.2,-h],[w*.32,-h*.56],[w*.45,-h*.13],[w,0],[w*.3,-2]]),'#101e24');poly(b,p([[-w*.3,-h*.95],[-w*.1,-h*.84],[-w*.05,-h*.28],[-w*.4,-3],[-w*.12,-h*.12],[w*.06,-h*.46],[w*.05,-h*.9]]),'#213138');poly(b,p([[0,-h*.55],[w*1.1,-h*.72],[w*1.9,-h*.8],[w*2,-h*.85],[w*1.2,-h*.8],[w*.1,-h*.65]]),'#101e24');poly(b,p([[w*.04,-h*.37],[w*.9,-h*.47],[w*1.4,-h*.6],[w*1.5,-h*.63],[w*.7,-h*.53],[-w*.05,-h*.45]]),'#101e24');}
  oldTree(24,266,280,19,false);oldTree(460,263,278,23,true);
  for(let i=0;i<8;i++){const x=i<4?ri(-7,100):ri(383,490),y=ri(235,263),h=ri(85,160);pine(b,x,y,h,h*.53,'#14272a','#1a3030');}
  // Foreground ferns and stones, carefully kept away from the focal point.
  function grass(c,x,y,col){rect(c,x,y-5,1,6,col);rect(c,x-3,y-3,2,1,col);rect(c,x-2,y-2,2,1,col);rect(c,x+1,y-4,2,1,col);rect(c,x+2,y-5,1,1,col);}
  for(let i=0;i<80;i++){let x=ri(0,W),y=ri(237,H);if(x>146&&x<335&&y<282)continue;grass(b,x,y,['#526044','#3b503b','#65704a','#2a3930'][ri(0,3)]);}
  for(const [x,y,w] of [[48,278,22],[96,255,11],[398,267,19],[427,289,27],[135,291,13],[351,284,12]]){poly(b,[[x,y],[x+2,y-5],[x+w*.45,y-8],[x+w-3,y-5],[x+w,y],[x+w-4,y+2],[x+2,y+2]],'#263335');rect(b,x+4,y-5,w*.4,2,'#53605a');}
  // A low-resolution sprite, drawn with explicit pixel blocks and stepped silhouettes.
  function wizard(c,x,y,pose='idle',blink=false,breath=0){
    const p=(a)=>a.map(([dx,dy])=>[x+dx,y+dy]);const q=(a,col)=>poly(c,p(a),col);const r=(dx,dy,w,h,col)=>rect(c,x+dx,y+dy,w,h,col);
    // Seated stump and cloak; anchor is the wizard's head center.
    q([[-9,52],[30,51],[34,56],[32,71],[25,75],[-9,75],[-13,69],[-13,57]],'#302b29');r(-10,54,39,4,'#65503a');r(25,58,4,13,'#4a392d');r(15,61,3,12,'#74563a');r(-6,58,3,13,'#4a392d');
    q([[-6,14],[12,14],[23,20],[28,32],[31,49],[35,58],[27,66],[6,67],[-17,61],[-21,51],[-16,33],[-14,22]],'#25263c');
    q([[-11,22],[1,17],[12,21],[15,39],[8,54],[-5,62],[-20,58],[-16,47],[-14,31]],'#424661');
    q([[15,22],[23,28],[26,47],[31,58],[24,63],[14,63],[18,49]],'#33364e');
    r(-14,38,3,10,'#595777');r(10,49,3,10,'#5b5369');r(-10,59,12,2,'#84736b');r(19,60,8,2,'#5f5970');
    // Boots and knees pointed toward fire.
    q([[-16,47],[-27,51],[-33,62],[-32,68],[-22,69],[-14,59],[-4,58],[-2,51]],'#373b51');
    q([[-34,63],[-27,63],[-24,67],[-25,72],[-39,72],[-42,69],[-40,65]],'#201f28');r(-39,66,8,2,'#655344');
    q([[-8,55],[-14,66],[-13,70],[-22,73],[-31,73],[-32,70],[-29,66],[-21,64],[-17,54]],'#252735');r(-28,69,8,2,'#50443d');
    // Face, warm-lit left side, long beard.
    q([[-13,-7],[7,-9],[16,-1],[15,13],[7,19],[-6,17],[-12,9],[-18,6],[-18,2],[-14,0]],'#a76c56');
    q([[-13,-4],[2,-7],[9,-1],[7,9],[0,15],[-9,10],[-13,5],[-17,4],[-17,1]],'#e3ae79');
    r(-10,-2,7,2,'#5a4944');r(-10,1,3,blink?1:3,'#212b33');if(!blink)r(-10,1,1,1,'#f8e9ba');
    r(-15,5,7,2,'#f1bd86');r(-16,7,5,2,'#a66d54');r(9,3,4,5,'#c28b6b');
    q([[-10,9],[-2,9],[3,12],[12,7],[15,11],[10,23],[6,33],[-2,40],[-8,35],[-9,28],[-17,19],[-17,13]],'#9c9b9e');
    q([[-12,11],[-4,12],[0,17],[5,15],[9,11],[8,22],[3,32],[-3,36],[-6,27],[-13,23],[-15,17]],'#d2d0ba');
    r(-12,15,9,2,'#f0d7b1');r(-8,19,3,10,'#efddc2');r(-3,27,2,7,'#eee0c8');r(7,19,2,6,'#7c828b');r(-8,10,5,1,'#694d49');
    // Hat: exaggerated pointed silhouette, sloped left-facing tip.
    const lift=pose==='cheer'?-2:breath;
    q([[-28,-5+lift],[-26,-10+lift],[-18,-13+lift],[-12,-22+lift],[-5,-38+lift],[5,-48+lift],[17,-49+lift],[24,-44+lift],[14,-43+lift],[9,-36+lift],[13,-24+lift],[18,-13+lift],[29,-10+lift],[32,-5+lift],[25,-1+lift],[8,0+lift],[-7,-1+lift],[-22,0+lift]],'#252a41');
    q([[-18,-13+lift],[-11,-25+lift],[-4,-39+lift],[5,-47+lift],[17,-48+lift],[21,-45+lift],[9,-43+lift],[4,-33+lift],[7,-21+lift],[13,-13+lift]],'#53566e');
    q([[-12,-21+lift],[-6,-35+lift],[2,-44+lift],[11,-46+lift],[5,-40+lift],[-1,-28+lift],[-3,-21+lift]],'#797789');
    q([[-17,-15+lift],[-8,-16+lift],[6,-15+lift],[16,-16+lift],[19,-11+lift],[8,-9+lift],[-8,-10+lift],[-20,-10+lift]],'#8b654b');
    r(-4,-15+lift,7,5,'#cfad74');r(-2,-14+lift,3,3,'#514b4c');
    q([[-25,-9+lift],[-14,-10+lift],[-3,-7+lift],[14,-7+lift],[27,-10+lift],[30,-6+lift],[17,-3+lift],[-1,-4+lift],[-21,-3+lift]],'#656478');r(-24,-8+lift,9,2,'#a48976');
    // Arm changes posture with dialogue.
    if(pose==='cheer'||pose==='point'){
      const dy=pose==='cheer'?-10:0; q([[-10,25],[-19,27],[-25,21+dy],[-32,18+dy],[-37,22+dy],[-34,29+dy],[-22,35],[-12,38],[-6,31]],'#51536d');r(-35,18+dy,4,8,'#7c7181');q([[-36,17+dy],[-40,12+dy],[-44,12+dy],[-45,15+dy],[-48,15+dy],[-48,18+dy],[-41,22+dy],[-36,23+dy]],'#dfaa79');r(-45,12+dy,2,2,'#f3c48e');
    } else if(pose==='think'){
      q([[-10,25],[-21,29],[-23,20],[-17,14],[-12,17],[-14,23],[-14,33],[-7,37],[-4,31]],'#53566e');r(-17,11,5,7,'#e1a675');
    } else {
      q([[-12,25],[-22,28],[-29,39],[-26,45],[-16,45],[-8,37],[-6,30]],'#51546d');r(-27,39,7,5,'#797386');q([[-28,41],[-33,42],[-34,45],[-31,48],[-24,47],[-22,44]],'#d9a475');r(-32,43,5,1,'#f3c18a');
    }
    // Little clasp and robe seam.
    r(4,27,4,4,'#c29b64');r(5,28,2,2,'#f3d09a');
  }
  // Nearby props: book, lantern, staff and stones.
  function props(c){poly(c,[[311,247],[331,243],[341,249],[321,254]],'#171f27');poly(c,[[310,242],[330,238],[340,244],[320,249]],'#8d7357');poly(c,[[311,242],[323,241],[331,239],[338,243],[321,247]],'#b8a47f');rect(c,324,243,8,1,'#695b4e');rect(c,312,246,7,1,'#ccbb90');
    poly(c,[[330,230],[332,230],[342,163],[340,160],[337,163]],'#70543b');rect(c,338,159,5,4,'#bc9b61');rect(c,339,157,3,2,'#dbc380');
    rect(c,131,244,10,3,'#263033');rect(c,133,232,6,12,'#75614b');rect(c,134,234,4,7,'#d5a25e');rect(c,135,235,2,4,'#f0d28b');rect(c,132,230,8,2,'#2c3433');rect(c,135,226,2,4,'#5c5b4b');}
  function shadow(c,x,y,rx,ry,col){c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fill();}
  let mood='idle', reactionUntil=0, paused=matchMedia('(prefers-reduced-motion: reduce)').matches, elapsed=0, last=performance.now(), frame=0;
  function fire(c,t){const cx=207,cy=242;const f=Math.floor(t*9)%5;const drift=[0,-2,1,2,-1][f];
    // Layered stepped ambient illumination and shadow.
    for(let i=5;i>=1;i--)shadow(c,cx+3,cy+4,20+i*15,4+i*5,`rgba(238,143,58,${.018+i*.006})`);
    shadow(c,cx,cy+5,35,6,'#252b27');
    const stones=[[-29,1,12],[-19,6,12],[-6,8,14],[10,7,12],[23,4,13],[-22,-4,10],[15,-4,9]];for(const [x,y,w]of stones){poly(c,[[cx+x,cy+y],[cx+x+2,cy+y-5],[cx+x+w-3,cy+y-6],[cx+x+w,cy+y-2],[cx+x+w-1,cy+y+2],[cx+x+2,cy+y+2]],'#5a5346');rect(c,cx+x+3,cy+y-4,w-6,2,'#8e7758');}
    poly(c,[[cx-20,cy-7],[cx-17,cy-12],[cx+18,cy-2],[cx+21,cy+2],[cx+15,cy+5],[cx-20,cy-3]],'#704b34');poly(c,[[cx-19,cy+1],[cx-18,cy-5],[cx+16,cy-12],[cx+20,cy-8],[cx+18,cy-3],[cx-15,cy+5]],'#946141');rect(c,cx-17,cy-1,8,2,'#ce8b52');rect(c,cx+13,cy-9,5,3,'#4c352d');
    const h=[40,46,42,49,44][f];
    poly(c,[[cx-14,cy-3],[cx-19,cy-12],[cx-15,cy-22],[cx-13,cy-31],[cx-9,cy-22],[cx-5,cy-29],[cx+drift,cy-h],[cx+5+drift,cy-h+12],[cx+8,cy-26],[cx+14,cy-32],[cx+14,cy-18],[cx+19,cy-12],[cx+14,cy-3],[cx+7,cy+1],[cx-5,cy+1]],'#ad4d30');
    poly(c,[[cx-11,cy-3],[cx-14,cy-13],[cx-8,cy-22],[cx-6,cy-14],[cx-2,cy-23],[cx+drift,cy-h+9],[cx+5,cy-25],[cx+8,cy-17],[cx+13,cy-23],[cx+14,cy-10],[cx+8,cy-2]],'#ed8239');
    poly(c,[[cx-8,cy-3],[cx-9,cy-12],[cx-4,cy-19],[cx-2,cy-13],[cx+2,cy-30-(f%2)*3],[cx+5,cy-17],[cx+8,cy-11],[cx+6,cy-3]],'#ffd078');
    poly(c,[[cx-4,cy-3],[cx-5,cy-8],[cx-1,cy-15],[cx+2,cy-21],[cx+4,cy-10],[cx+3,cy-3]],'#fff0ae');
    for(let i=0;i<18;i++){let phase=(t*.24+i*.137)%1, y=cy-16-phase*(47+(i%4)*13), x=cx+Math.sin(phase*6+i*2.7)*(5+phase*19)+(i%3-1)*7;let color=phase<.35?'#ffd18a':phase<.72?'#d97c47':'#845842';rect(c,x,y,i%4===0?2:1,i%4===0?2:1,color);}
    for(let i=0;i<4;i++){let phase=(t*.12+i*.25)%1;rect(c,cx+Math.sin(phase*5+i)*12+phase*14,cy-51-phase*35,2+Math.floor(phase*5),2,`rgba(153,158,148,${.12*(1-phase)})`);}
  }
  function render(t){ctx.clearRect(0,0,W,H);ctx.drawImage(bg,0,0);
    for(let i=0;i<stars.length;i+=7){let s=stars[i];if(Math.sin(t*.8+s.phase)>0.72)rect(ctx,s.x,s.y,s.size,s.size,'#d5cfac');}
    // A few tiny fireflies in the surrounding trees.
    for(let i=0;i<9;i++){let x=82+i*42+Math.sin(t*.53+i*2)*8,y=213+Math.sin(t*.7+i*2)*13;if(Math.sin(t*.9+i)>-.15)rect(ctx,x,y,1,1,'#a7a96f');}
    shadow(ctx,285,253,48,8,'#232a28');props(ctx);fire(ctx,t);
    const active=performance.now()<reactionUntil?mood:'idle';const blink=(t%5.1)>4.92;
    wizard(ctx,293,179,active,blink,Math.sin(t*1.8)>.8?1:0);
    // Rim lighting, animated from the fire.
    const flicker=Math.sin(t*8)>.0?'#ab875e':'#8c7358';rect(ctx,272,210,2,7,flicker);rect(ctx,257,242,3,1,flicker);
    if(active==='cheer'||active==='point') {const a=Math.floor(t*3)%3;rect(ctx,248,134-a*2,2,2,'#e4be79');rect(ctx,246,136-a*2,6,1,'#d9a464');rect(ctx,248,132-a*2,1,6,'#e4be79');}
  }
  function drawPortrait(){pc.clearRect(0,0,40,40);rect(pc,0,0,40,40,'#182b36');pc.save();pc.scale(.53,.53);wizard(pc,39,52,'idle',false,0);pc.restore();}
  drawPortrait();render(0);
  function loop(now){if(!paused){elapsed+=Math.min(now-last,100)/1000;if(now-frame>75){render(elapsed);frame=now;}}last=now;requestAnimationFrame(loop);}
  requestAnimationFrame(loop);
  window.CampScene={react(p){mood=p;reactionUntil=performance.now()+2400;if(paused)render(elapsed);},setPaused(v){paused=v;if(!v)last=performance.now();else render(elapsed);},get paused(){return paused;}};
})();
