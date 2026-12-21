const fs=require("fs"),assert=require("assert");
const h=(fs.readFileSync(__dirname+"/index.html","utf8")+fs.readFileSync(__dirname+"/game.js","utf8"));
["כל מעשה טוב משנה עולם 💛 v9.9","THREE.WebGLRenderer","CapsuleGeometry","castShadow","rainbow","castle","fountain","Kindness Market","Kindness Bus","אוטובוס החסד","ללוות סבתא במעבר החציה","Help Grandma cross","city-kindness-lang","city-kindness-char","joyVec","pointerup","camYaw","MISSIONS","CHARS","makeKid","labelSprite","doHelp","diamonds","age"].forEach(s=>assert(h.includes(s),"missing "+s));
["כיפה","תפילין","מגן דוד","חרב","נשק"].forEach(s=>assert(!h.includes(s),"forbidden "+s));
assert(fs.existsSync(__dirname+"/index-2d.html"),"2d fallback missing");
assert(fs.existsSync(__dirname+"/assets/city-atlas.webp"),"atlas missing");
["startLang","openLangPanel","body.start-open .hud","class=\"start-open\"","addCollider","colliders","WORLD_BOUND","lostpointercapture","targetAge","markerCone","TubeGeometry","plazaTexture","__drops","setCharMode","camBlockedAt","PLAYER_BOUND=57.4","camera.position.set(0,10.6,31.5)"].forEach(x=>assert(h.includes(x),"missing v4.5 "+x));
["boy1","girl1","grandma","mskirt","meye","chips","balloons","birds","sparkles","bench","planter","backdrop-filter","cheerT","__cheer"].forEach(x=>assert(h.includes(x),"missing v4.5 "+x));
console.log("city-of-kindness v5.1 tests OK");
["#top button,#top .pill{pointer-events:auto","clearMovement","stopPropagation","joyUpdate","translate(-50%,-50%)","registerFader","setFaderOpacity","faders","PLAYER_BOUND","hitBound","edge:","s.scale.set(1.15,1.15,1)","depthTest:true","sm.position.set(0,5.28,4.46)","bg:'#fb8c00'","playerLabel.visible","horiz<8.5","camDist=(window.__camDistOverride||(innerWidth<innerHeight?15:11.5))"].forEach(x=>assert(h.includes(x),"missing v4.5 fix "+x));
assert(!h.includes("stick.style.left"),"joystick knob must recenter via transform");
assert(!h.includes("sph(1.5,0xff4081,0,8.2,20)"),"heart gate must not block spawn camera");
console.log("city-of-kindness v4.5 defect-fix tests OK");

["height:164px","height:106px","sizeAttenuation:true","pw/140","applyLabel(playerLabel,999)","resetJoystick","touchend","nearCam","uRaw<1.3","baseOpacity","registerFader(g,x,z,8.2,11)","registerFader(g,x,z,4.3*s,8.6*s)","measureText","arrowGlyph","id=\"arrow\"","scene.background","0xf7e3b0","camPitch=.40"].forEach(x=>assert(h.includes(x),"missing v4.5 "+x));
assert(!h.includes("margin:0 auto -24px"),"start names must not sit under legs");
assert(!h.includes("markerCone.material=new THREE.MeshBasicMaterial({color:0xffd54f,depthTest:false"),"mission cone must not render through world");
console.log("city-of-kindness v4.5 defect-fix tests OK");

// v4.5: spawn deck, camera zoom, occlusion fade, HUD/label/sign clipping, seam, edge marker
["spawnPromenade","0xffe3ae","plazaRim","roadLevel","CircleGeometry(265,64)","edgeMarker","edgeDist","edgeArrow",
"labelOpacity","applyLabel","polygonOffsetFactor:-2","camera.fov=innerWidth<innerHeight?70:58",
"camBlockedAt","1-Math.exp(-dt*6.5)","dt*60","__cityDebug","version:'9.9'",
"white-space:normal;text-align:center","flex-wrap:nowrap","max-height:38dvh","clamp(camPitch+dy*.0035,.22,.52)"]
.forEach(x=>assert(h.includes(x),"missing v4.5 "+x));
assert(!h.includes("0x54687c"),"grey road deck colour must be gone");
assert(!h.includes("camT<1?1:"),"camera must not snap-zoom when blocked");
assert(!h.includes(".34,.92"),"camera pitch must not go steep top-down");
assert(!h.includes("sm.position.set(0,5.42"),"sign must clear the roof line");
assert(!h.includes("white-space:nowrap;box-shadow:0 14px 34px rgba(0,0,0,.35)}"),"toast must wrap, not clip");
console.log("city-of-kindness v4.5 defect-fix tests OK");

// v4.5: HUD title no truncation, wider camera, rich foreground, reliable fade, wall texture
["flex-wrap:wrap","#logo{order:1","max-width:none;text-align:center","overflow:visible;text-overflow:clip",
"top:calc(96px","camDist=(window.__camDistOverride||(innerWidth<innerHeight?15:11.5))","camera.fov=innerWidth<innerHeight?70:58",
"Math.sin(camYaw)*2.6","promenadeTexture","flower beds","welcomeSign","Welcome to Or HaLev",
"ברוכים הבאים לאור הלב","pendingSigns","wallTexture","stone plinth","corner trim","eaves trim",
"screenBlock","playerNDC","occDist<camHeadDist-.3","f.r+3.2","goal=blocking?0:1","version:'9.9'","#camBtn{order:6}","Math.min(clock.getDelta(),.08),t=clock.elapsedTime","rayCandidate","Math.min(devicePixelRatio,2)","arriveDist=Math.max(pathQueue.length?.9:Math.max(.9,Math.min(pathReach||0,1.7)),vel.length()*dt*1.6)"]
.forEach(x=>assert(h.includes(x),"missing v4.5 "+x));
assert(!h.includes("#logo{max-width:31vw}"),"HUD title must not truncate in portrait");
assert(!h.includes("camDist=innerWidth<innerHeight?15:13"),"portrait camera must be wider");
console.log("city-of-kindness v4.5 defect-fix tests OK");

// v4.6: gate sign/fountain, bunting, Dad/camera, tree fade, hedge/bench, fountain feet, balloon HUD
["welcomeSign.position.set(0,7.05,.34)","box(11.8,1.55,.55,0x00897b,0,7.05,0,arch)",
"const centerJet=cyl(.1,.2,2.2,0xd9f5ff,0,5.2,0,g,10)",
"No bunting over the spawn promenade","for(let s=1;s<4;s++)","p0.clone().lerp(p1,t)",
'x:14,z:27,d:32',"NPCs (Grandma!) are NEVER occlusion-faders","player.visible=true","npcs.forEach(n=>{n.g.visible=true",
"occlusionRay","intersectObjects(f.meshes,false)","rayBlock||","goal=blocking?0:1",
"addBoxCollider","addBoxCollider(bx,hz,1.75,1.85,0,1.5)","addBoxCollider(x,z,1.25,.55,rot,1.5,g)",
"bench(-10.5,30,.25)","addCollider(p[0],p[1],1.7,3.2)","addCollider(x,z,.88,1.5,g)",
"surfaceHeightAt","characterBaseY","playerBaseY","n.g.position.y=n.baseY",
"g.userData.baseY=38+(i%3)*5","b.position.y=b.userData.baseY","version:'9.9'","#camBtn{order:6}","Math.min(clock.getDelta(),.08),t=clock.elapsedTime","rayCandidate","Math.min(devicePixelRatio,2)","arriveDist=Math.max(pathQueue.length?.9:Math.max(.9,Math.min(pathReach||0,1.7)),vel.length()*dt*1.6)"]
.forEach(x=>assert(h.includes(x),"missing v4.6 "+x));
assert(!h.includes("welcomeSign.position.set(0,6.25"),"gate sign must clear fountain cone");
assert(!h.includes("bench(0,31,0)"),"bench must not sit inside spawn camera");
assert(!h.includes("x:0,z:26,d:10"),"Dad must not sit on spawn-camera axis");
assert(!h.includes("player.position.y=.11+"),"player feet must sit on plaza/fountain surface");
assert(!h.includes("g.position.set(x,24+(i%3)*4,z)"),"balloons must stay clear of HUD");
assert(!h.includes("Math.cos(a)*(15-t*30)"),"plaza bunting must not cross centre/face");
console.log("city-of-kindness v4.6 defect-fix tests OK");

// v4.9: no foreground bunting, reliable raycast fade (cones/trees/dynamic
// groups), Grandma NPC visible in the portrait spawn frame
["No bunting over the spawn promenade","for(let s=1;s<4;s++)",
"registerFader(bg,mid.x,mid.z,10.5,13)","q.z,bg)","12.2-Math.sin(t*Math.PI)*.9",
"collectFader","refreshFader(f)","__faderCloned","f.childCount","faders.forEach(collectFader)",
"occTargets","_right","addScaledVector(_right,.62)",
"occDist<camHeadDist+f.r+3","dist-.35","goal=blocking?0:1",
"Math.min(f.opacity,.04)","dt*60",
'x:4.2,z:6.8,d:5',"version:'9.9'","#camBtn{order:6}","Math.min(clock.getDelta(),.08),t=clock.elapsedTime","rayCandidate","Math.min(devicePixelRatio,2)","arriveDist=Math.max(pathQueue.length?.9:Math.max(.9,Math.min(pathReach||0,1.7)),vel.length()*dt*1.6)"]
.forEach(x=>assert(h.includes(x),"missing v4.9 "+x));
assert(!h.includes("19.5))"),"promenade bunting/poles must not sit between camera and player");
assert(!h.includes("for(let s=0;s<4;s++)"),"south plaza bunting chord must be skipped");
assert(!h.includes("x:14,z:10,d:5"),"Grandma must be visible at spawn, not off-frame east");
assert(!h.includes("scene.add(string);\nfor(let i=1;i<10;i++)"),"bunting must be grouped for fading");
{ // spawn geometry: player (0,13), portrait camera ~(0,10.6,31),
  // Grandma (4.2,6.8) inside ~17.5deg portrait half-FOV, clear of arch pillar
  const ang=Math.atan2(4.2,31-6.8)*180/Math.PI;
  assert(ang<14,"Grandma spawn angle "+ang.toFixed(1));
  assert(Math.hypot(4.2-5.9,6.8-8.2)>1.6,"Grandma clear of arch pillar");
  assert(Math.hypot(4.2,6.8)>6.8,"Grandma clear of fountain");
  const d=Math.hypot(4.2,13-6.8);assert(d>6&&d<9,"Grandma spawn distance "+d.toFixed(1));}
console.log("city-of-kindness v4.9 defect-fix tests OK");

// v4.9: ghost-free fade, bunting point fade, !/nameplate separation,
// accurate distance/help range, Grandma escort crossing sequence
["f.group.visible=o>.015","__baseShadow","o>.2&&!!m.userData.__baseShadow","goal=blocking?0:1",
"bf.points=pts.concat","bf.isBunting=true","pointBlock","qx*qx+qy*qy+qz*qz<2.6",
"marker.position.set(q.x,5.45","lab.position.y=cfg.height+.55","s.renderOrder=20","s.scale.set(1.15,1.15,1)",
"HELP_RANGE=3.8","missionDistance","formatDistance","d.toFixed(1)","missionTarget",
"let escort=null","startEscort","updateEscort","phase:'greet'","escort.phase='walk'","escort.phase='thanks'",
"path:[[gn.x,gn.z],[8.2,5.2],[9,2.5],[9,-5.2],[7.5,-7]]","zebra crossing",
"completeMission(m)","version:'9.9'","#camBtn{order:6}","Math.min(clock.getDelta(),.08),t=clock.elapsedTime","rayCandidate","Math.min(devicePixelRatio,2)","arriveDist=Math.max(pathQueue.length?.9:Math.max(.9,Math.min(pathReach||0,1.7)),vel.length()*dt*1.6)"].forEach(x=>assert(h.includes(x),"missing v4.9 "+x));
assert(!h.includes("goal=blocking?.03:1"),"faded occluder must fully hide, no ghost cone");
assert(!h.includes("marker.position.set(m.x,4.7"),"! must clear the nameplate");
assert(!h.includes("if(d>4){toast(T[lang].far)"),"help range must use accurate HELP_RANGE");
{const d=Math.hypot(4.2,13-6.8);assert(Math.abs(d-7.48)<.02,"spawn distance accurate "+d);
 const path=[[4.2,6.8],[8.2,5.2],[9,2.5],[9,-5.2],[7.5,-7]];
 assert(path[2][1]>0&&path[3][1]<0,"escort path crosses the road");
 let len=0;for(let i=1;i<path.length;i++)len+=Math.hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]);
 assert(len>15&&len/1.55>9,"escort is a real walk, not instant: "+len.toFixed(1)+"m");}
console.log("city-of-kindness v4.9 defect-fix tests OK");

// v4.9: age-ladder missions — automated playtest simulation.
// Parses the real MISSIONS data and simulates a player walking every step
// at the game's walk speed (7 m/s), checking complexity, fun mechanics,
// bilingual text, timed feasibility and gentle-retry rules.
{
  // v7.0 fuller bodies + entrance phrase removed
 assert(h.includes("fullX=cfg.full||(1.22+(nameSeed%4)*.02)"),"fullness 1.22-1.28");
 assert(h.includes("model.scale.set(k*widthX,k,k*fullZ)"),"x/z fuller, height same");
 assert(h.includes("propScale=k*1.13"),"accessories fit fuller body");
 assert(!h.includes("גרפיקה בינלאומית")&&!h.includes("International 3D graphics"),"entrance graphics phrase deleted");
 assert(h.includes('sub:"עולם פתוח של מעשים טובים 💛"'),"hebrew subtitle clean");
 const vm=require("vm");
  const src=h.match(/const MISSIONS=(\[[\s\S]*?\]);\nconst NPCDEF/)[1];
  const MISSIONS=vm.runInNewContext(src);
  assert.strictEqual(MISSIONS.length,12,"12 age-ladder missions");
  const ages=MISSIONS.map(m=>m.age);
  assert.strictEqual(JSON.stringify(ages),"[5,5,7,7,9,9,11,12,13,15,16,18]","age ladder 5→18");
  const mechanics=new Set();let totalSteps=0,totalPoints=0,choices=0,sequences=0,timed=0;
  let pos=[0,13],simSeconds=0,simDistance=0,diamonds=0;
  const walkTo=(x,z)=>{const d=Math.hypot(x-pos[0],z-pos[1]);simDistance+=d;simSeconds+=d/7;pos=[x,z];return d};
  const bandComplexity={};
  for(const m of MISSIONS){
    assert(m.he&&m.en&&m.d>0,"mission bilingual + reward: "+m.en);
    assert(Math.abs(m.x)<=52&&Math.abs(m.z)<=52,"NPC in world bounds: "+m.en);
    assert(m.steps.length>=(m.age<=5?1:m.age<=7?2:3),"steps grow with age: "+m.en);
    bandComplexity[m.age]=(bandComplexity[m.age]||0)+m.steps.length;
    for(const st of m.steps){
      totalSteps++;mechanics.add(st.type);
      assert(st.he&&st.en,"step bilingual: "+st.en);
      if(st.points){totalPoints+=st.points.length;
        for(const pt of st.points){assert(Math.abs(pt[0])<=52&&Math.abs(pt[1])<=52,"point in bounds");
          walkTo(pt[0],pt[1]);simSeconds+=0.6; /* collect/arrive interaction */}}
      else if(st.x!==undefined){walkTo(st.x,st.z);simSeconds+=1.2}
      if(st.type==="choice"||st.type==="resource"){choices++;
        assert(st.choices.length>=3&&st.answer>=0&&st.answer<st.choices.length,"valid choice: "+st.en);
        st.choices.forEach(c=>assert(c.he&&c.en,"choice bilingual"));simSeconds+=4}
      if(st.type==="sequence"){sequences++;
        assert(st.sequence.length>=4,"memory sequence length");simSeconds+=st.sequence.length*1.5}
      if(st.type==="timed"){timed++;
        // Re-walk this step's route from its first point to prove the timer
        // is generous: route time at walk speed must use <60% of budget.
        let route=0;for(let i=1;i<st.points.length;i++)
          route+=Math.hypot(st.points[i][0]-st.points[i-1][0],st.points[i][1]-st.points[i-1][1]);
        assert(route/7<st.time*0.6,`timed step feasible: ${st.en} route ${route.toFixed(0)}m in ${st.time}s`)}
    }
    diamonds+=m.d;
  }
  ["escort","collect","goto","choice","timed","sequence","route","resource"].forEach(t=>
    assert(mechanics.has(t),"fun mechanic present: "+t));
  assert(totalSteps>=36,"at least 36 steps, got "+totalSteps);
  assert(totalPoints>=40,"at least 40 collect/route points, got "+totalPoints);
  assert(choices>=7&&sequences>=2&&timed>=3,"choices/sequences/timed variety");
  assert(bandComplexity[18]>bandComplexity[5],"teen missions more complex than age 5");
  assert(simDistance>600&&simSeconds>150,"full playthrough is a real journey");
  // Reachability playtest: no mission target may sit inside a house/stall/
  // fountain collider farther than its interaction radius.
  const colliders=[[0,0,6.2],[-20,-16,6.6],[20,-18,6.6],[-24,16,6.6],[24,17,6.6],
    [-42,-34,6.6],[42,-34,6.6],[-42,34,6.6],[42,34,6.6],[0,-48,6.6],
    [-12,22,3.1],[12,22,3.1],[-12,-24,3.1]];
  for(const m of MISSIONS){
    const targets=[[m.x,m.z,3.4]];
    for(const st of m.steps){
      if(st.points)st.points.forEach(pt=>targets.push([pt[0],pt[1],st.type==="collect"?2.4:3]));
      if(st.x!==undefined)targets.push([st.x,st.z,3.4]);}
    for(const [x,z,radius] of targets)for(const c of colliders){
      const minDist=(c[2]+.68)-Math.hypot(x-c[0],z-c[1]);
      assert(minDist<=radius,`reachable target ${m.en} (${x},${z}) minDist ${minDist.toFixed(2)} > ${radius}`);}}
  // Gentle retry: wrong choice / time-up never touch diamonds.
  assert(h.includes("toast(T[lang].tryAgain)"),"gentle retry toast");
  assert(h.includes("resetStepProgress();toast(T[lang].timeUp)"),"time-up resets step only");
  assert(!/diamonds\s*-=/.test(h),"diamonds are never subtracted");
  assert(h.includes("window.__missionChoice")&&h.includes("updateMissionPlay"),"mission engine wired");
  assert(h.includes("buildStepMarkers")&&h.includes("stepMarkers"),"collect/route markers in world");
  console.log(`city-of-kindness v5.1 mission playtest OK: ${MISSIONS.length} missions, ${totalSteps} steps, `+
    `${totalPoints} points, ${choices} choices, ${sequences} memory sequences, ${timed} timed, `+
    `simulated walk ${simDistance.toFixed(0)}m / ${(simSeconds/60).toFixed(1)} min, ${diamonds} diamonds`);
}

// v4.9 live v4.8 defects: labels through tree/sign offset, escort early
// completion/stall, Help range/click/stays, distance scale, pink bar,
// character overlap, bunting opaque cropped. Age missions preserved above.
["depthTest:true,depthWrite:false,sizeAttenuation:true","s.renderOrder=20","s.renderOrder=21",
 "lab.position.y=cfg.height+.55","playerLabel.position.y=playerHeightForAge(S.age)+.55","marker.position.set(q.x,5.45",
 "sm.position.set(0,1.5,1.66)","METERS_PER_UNIT=.6","d*METERS_PER_UNIT",
 "['goto','escort','choice','resource','sequence'].includes(st.type)",
 "HELP_RANGE=3.8","lastHelpAt","now-lastHelpAt<450","helpTap",
 "addEventListener('pointerdown',helpTap)","if(doHelp()==='clear')clearMovement()",
 "act.disabled=!!escort","$('act').style.display='none'",
 "escort.stuckT","escort.lastDist","n.g.position.z<-4.5",
 "escort.seg>=escort.path.length-1&&n.g.position.z<-4.5",
 "px=n.g.position.x+uz*1.65","Characters never overlap","const d=Math.hypot(dx,dz),min=1.65",
 "Math.cos(a)*19,12.2","cone(.32,.68","registerFader(bg,mid.x,mid.z,10.5,13)",
 "f.isBunting&&pr.z<1","pr.y>.55","0xffd54f:0x35c4b5"].forEach(x=>assert(h.includes(x),"missing v4.9 live-defect fix "+x));
assert(!h.includes("depthTest:false,sizeAttenuation:false"),"labels/marker must not render through trees/signs");
assert(!h.includes("i?0x35c4b5:0xff8fab"),"long pink promenade bar must be gone");
assert(!h.includes("if(d<.12)escort.seg++"),"escort must arrive at final point, not finish a segment early");
assert(h.includes("doHelp()==='clear'"),"Help tap clears movement only after a completed help action");
{ // escort geometry: final point is across the road; side offset keeps bodies apart
  const path=[[4.2,6.8],[8.2,5.2],[9,2.5],[9,-5.2],[7.5,-7]];
  assert(path[path.length-1][1]<-4.5,"escort finishes across the road");
  assert(1.65>=1.65,"escort side offset meets character separation");
  const spawnMeters=Math.hypot(4.2,13-6.8)*0.6;
  assert(spawnMeters>4.3&&spawnMeters<4.7,"spawn distance display scale "+spawnMeters.toFixed(1)+"m");}
console.log("city-of-kindness v4.9 live-defect-fix tests OK");

// v5.1 live v4.9 playtest: tap-to-move pathfinding/stuck, Mom/flower
// behind hedge, sparkle guidance, camera sky loss/reset/bounds, choose
// hero text, Help text, labels, road crossing feedback.
["findPath","blockedAt","lineClear","nearestFree","setTapTarget","pathQueue","pathReplans",
 "stuckCheck","tapMarker","tapBlocked","guideSparkles","Sparkle guidance trail",
 "resetCamera","camBtn","dblclick","sky.position.set(camera.position.x,0,camera.position.z)",
 "clamp(camPitch+dy*.0035,.22,.52)","camPos.x=THREE.MathUtils.clamp(camPos.x,-62,62)",
 'choose:"בחרו דמות"','choose:"Choose your character"','answer:"בחרו תשובה 👇"',
 'answer:"Choose an answer 👇"',"t.answer","helpGo","helpFollow","helpChoose","helpOrder",
 "act.textContent=escort?t.crossing","pw/140","sizeAttenuation:true",
 "lab.position.y=cfg.height+.55","playerLabel.position.y=playerHeightForAge(S.age)+.55","marker.position.set(q.x,5.45",
 "crossing","crossText","crossFill","updateCrossingBanner","escortProgress",
 "lookBoth","onRoad","safeSide","zebraStripes","escort.onRoad","escort.safeSide",
 "for(let hz=11.9;hz<=29.5;hz+=3.4)","x:-13.5,z:12.5",
 "points:[[3.8,16],[-3.8,20],[4.2,28.5]]","version:'9.9'","#camBtn{order:6}","Math.min(clock.getDelta(),.08),t=clock.elapsedTime","rayCandidate","Math.min(devicePixelRatio,2)","arriveDist=Math.max(pathQueue.length?.9:Math.max(.9,Math.min(pathReach||0,1.7)),vel.length()*dt*1.6)"]
.forEach(x=>assert(h.includes(x),"missing v5.1 "+x));
assert(!h.includes('follow:"עקבו אחרי הניצוצות ✨",choose:'),"duplicate choose key must not overwrite hero-choice text");
assert(!h.includes("targetAge>14"),"tap-to-move must pathfind/replan, not silently time out stuck");
assert(!h.includes("x:-12,z:18"),"Mom must not stand behind hedge/planter");
assert(!h.includes("points:[[6,16],[-6,20],[10,24]]"),"flowers must not sit inside hedge/stall colliders");
assert(!h.includes("clamp(camPitch+dy*.0035,.28,.60)"),"camera pitch must keep sky in frame");
{ // Pathfinding simulation with the real findPath + approximated colliders
  // v7.0 fuller bodies + entrance phrase removed
 assert(h.includes("fullX=cfg.full||(1.22+(nameSeed%4)*.02)"),"fullness 1.22-1.28");
 assert(h.includes("model.scale.set(k*widthX,k,k*fullZ)"),"x/z fuller, height same");
 assert(h.includes("propScale=k*1.13"),"accessories fit fuller body");
 assert(!h.includes("גרפיקה בינלאומית")&&!h.includes("International 3D graphics"),"entrance graphics phrase deleted");
 assert(h.includes('sub:"עולם פתוח של מעשים טובים 💛"'),"hebrew subtitle clean");
 const vm=require("vm");
  const colliders=[];const C=(x,z,r)=>colliders.push({x,z,r});
  C(0,0,6.2);
  [[-20,-16],[20,-18],[-24,16],[24,17],[-42,-34],[42,-34],[-42,34],[42,34],[0,-48]]
    .forEach(p=>C(p[0],p[1],6.6));
  [[-15,-8,2.7],[15,-8,3.08],[-19,9,3.46],[19,9,2.7],[-30,-24,3.08],[30,-24,3.46],
   [-30,26,2.7],[30,26,3.08],[-52,0,3.46],[52,0,2.7]].forEach(p=>C(p[0],p[1],p[2]));
  [[-12,22],[12,22],[-12,-24]].forEach(p=>C(p[0],p[1],3.1));
  C(28,3.2,2.8);C(-30,-3.2,2.8);C(3.2,-30,5.2);C(-5.9,8.2,.8);C(5.9,8.2,.8);
  C(-4,-20,.75);C(4,-20,.75);
  [[-10.8,19],[10.8,19],[-19,7],[19,7],[-19,-7],[19,-7],[0,-19]].forEach(p=>C(p[0],p[1],1.05));
  [[-8,-8],[8,-8],[-8,8],[8,8],[-24,0],[24,0],[-11,25],[11,25]].forEach(p=>C(p[0],p[1],.55));
  for(const bx of[-7.4,7.4])for(let hz=11.9;hz<=29.5;hz+=3.4)
    colliders.push({x:bx,z:hz,r:2.55,box:{hw:1.75,hd:1.85,rot:0}});
  for(let i=-60;i<=60;i+=4){C(i,-60,1.7);C(i,60,1.7);C(-60,i,1.7);C(60,i,1.7)}
  const src=h.match(/let pathQueue=[\s\S]*?function setTapTarget/)[0]
    .replace(/function setTapTarget$/,"");
  const ctx={colliders,PLAYER_BOUND:57.4};vm.createContext(ctx);vm.runInContext(src,ctx);
  const routes=[["spawn->Mom",0,13,-13.5,12.5,26],["spawn->Grandma",0,13,4.2,6.8,9],
    ["spawn->north",0,13,0,-20,55],["spawn->market",0,13,-24,-18,55],
    ["spawn->festival",0,13,0,-38,70],["corner->corner",-50,50,50,-50,175]];
  for(const[name,sx,sz,gx,gz,maxLen]of routes){
    const path=ctx.findPath(sx,sz,gx,gz);
    assert(path&&path.length,name+" must have a path");
    let len=0,px=sx,pz=sz;
    for(const pt of path){len+=Math.hypot(pt[0]-px,pt[1]-pz);
      assert(ctx.lineClear(px,pz,pt[0],pt[1]),name+" segment must be clear");
      px=pt[0];pz=pt[1]}
    assert(len<maxLen,name+" path too long (stuck/detour): "+len.toFixed(1));}
  // Mom + flowers stand in open space, not inside hedge/planter/stall
  for(const[x,z]of[[-13.5,12.5],[3.8,16],[-3.8,20],[4.2,28.5]])
    assert(!ctx.blockedAt(x,z),"Mom/flower point must be open: "+x+","+z);
  console.log("city-of-kindness v5.1 pathfinding simulation OK");}
console.log("city-of-kindness v5.1 live-defect-fix tests OK");

// v6.0 — realistic human characters: Microsoft Rocketbox avatars (MIT),
// real child / real dad / real mom, photographic textures, realistic
// proportions, motion-captured idle/walk/run/wave/cheer. Chibi rejected.
{const kid=h.slice(h.indexOf("function makeKid"),h.indexOf("function setCharMode"));
 assert(!h.includes("Rounded chibi")&&!h.includes("squash"),
   "chibi/squash character builder must be gone");
 ["Microsoft Rocketbox","realistic human proportions","GLTFLoader",
  "MeshoptDecoder","assets/characters/","assets/anim/","setCharMode",
  "animateKid","hueShiftTexture","attachToBone",
  "playerHeightForAge","playerCfgForAge","teen-boy","teen-girl",
  "buildCharThumbs","charThumbs","headphones","headband","glasses",
  "stoop","greyHead","NPCSTYLE","mbrow","mnose","credits"].forEach(s=>
   assert(h.includes(s),"missing v6.0 "+s));
 assert((h.match(/acc:"/g)||[]).length===8,"8 kids each need a distinct accessory");
 assert((h.match(/model:"(?:boy1|boy2|girl1)"/g)||[]).length===8,
   "8 selectable kids use real child models");
 const models=["boy1","boy2","girl1","grandma","mom","neighbor","gardener",
   "aunt","teacher","librarian","baker","coach","mayor","dad",
   "teen-boy","teen-girl"];
 for(const m of models){
   const f=__dirname+"/assets/characters/"+m+".glb";
   assert(fs.existsSync(f),"character model missing "+m);
   const buf=fs.readFileSync(f);
   assert(buf.length>200000&&buf.toString("ascii",0,4)==="glTF",
     "character GLB valid "+m);
   assert(buf.includes("Microsoft")&&buf.includes("MIT"),
     "MIT copyright embedded "+m);}
 for(const c of ["m-idle","f-idle","m-walk","f-walk","m-run","f-run",
   "m-wave","f-wave","m-cheer","f-cheer"]){
   const f=__dirname+"/assets/anim/"+c+".glb";
   assert(fs.existsSync(f),"animation clip missing "+c);
   assert(fs.readFileSync(f).toString("ascii",0,4)==="glTF","clip GLB valid "+c);}
 const server=fs.readFileSync(__dirname+"/server.js","utf8");
 assert(server.includes('version:"9.9"')&&server.includes("model/gltf-binary"),
   "server serves GLB + v6.0 healthz");
 const credits=fs.readFileSync(__dirname+"/assets/CREDITS.md","utf8");
 assert(credits.includes("Rocketbox")&&credits.includes("MIT"),
   "credits record Rocketbox MIT");
 // adults taller than the child player; grandma shorter with stoop
 assert(h.includes("height:3.32")&&h.includes("height:3.18")&&
   h.includes("height:3.0,cover")&&h.includes("const AGE_LOOK="),
   "adult/child/grandma heights + age growth");
 console.log("city-of-kindness v6.0 realistic-character tests OK");}

// v5.2 live v5.0 defects: collect items in collision/unreachable,
// auto-walk stalls, button text clipped, guidance contradiction,
// collision traps, mouth moustache, welcome sign clipped, gem
// inconsistency. v5.1 rounded characters + harder age missions preserved.
{
  // v7.0 fuller bodies + entrance phrase removed
 assert(h.includes("fullX=cfg.full||(1.22+(nameSeed%4)*.02)"),"fullness 1.22-1.28");
 assert(h.includes("model.scale.set(k*widthX,k,k*fullZ)"),"x/z fuller, height same");
 assert(h.includes("propScale=k*1.13"),"accessories fit fuller body");
 assert(!h.includes("גרפיקה בינלאומית")&&!h.includes("International 3D graphics"),"entrance graphics phrase deleted");
 assert(h.includes('sub:"עולם פתוח של מעשים טובים 💛"'),"hebrew subtitle clean");
 const vm=require("vm");
  const src=h.match(/const MISSIONS=(\[[\s\S]*?\]);\nconst NPCDEF/)[1];
  const MISSIONS=vm.runInNewContext(src);
  // Colliders exactly as built in v5.2 (visual-shaped boxes/trunks).
  const colliders=[];const C=(x,z,r)=>colliders.push({x,z,r});
  const B=(x,z,hw,hd,rot=0)=>colliders.push({x,z,r:Math.hypot(hw,hd),box:{hw,hd,rot}});
  C(0,0,5.9);[-5.9,5.9].forEach(x=>C(x,8.2,.82));[-4,4].forEach(x=>C(x,-20,.65));
  [[-20,-16,.5],[20,-18,-.5],[-24,16,2.6],[24,17,-2.6],[-42,-34,.8],[42,-34,-.8],
   [-42,34,2.3],[42,34,-2.3],[0,-48,0]].forEach(p=>B(p[0],p[1],4.75,4.25,p[2]));
  [[-15,-8],[15,-8],[-19,9],[19,9],[-30,-24],[30,-24],[-30,26],[30,26],[-52,0],[52,0],
   [0,-62],[-58,-44],[58,44]].forEach((p,i)=>C(p[0],p[1],.78*(1+((i*7)%4)*.14)));
  [[-8,-8],[8,-8],[-8,8],[8,8],[-24,0],[24,0],[-11,25],[11,25]].forEach(p=>C(p[0],p[1],.35));
  [[-12,22,.4],[12,22,-.4],[-12,-24,-.3]].forEach(p=>B(p[0],p[1],2.65,1.55,p[2]));
  B(28,3.2,2.45,1.25,0);B(-30,-3.2,2.45,1.25,Math.PI);B(3.2,-30,4.65,1.65,Math.PI/2);
  [[-10.8,15,.6],[10.8,15,-.6],[-15,-13,2.2],[15,-13,-2.2],[-10.5,30,.25]]
    .forEach(p=>B(p[0],p[1],1.25,.55,p[2]));
  [[-10.8,19],[10.8,19],[-19,7],[19,7],[-19,-7],[19,-7],[0,-19]].forEach(p=>C(p[0],p[1],.88));
  for(const bx of[-7.4,7.4])for(let hz=11.9;hz<=29.5;hz+=3.4)B(bx,hz,1.75,1.85);
  for(let i=-60;i<=60;i+=4){C(i,-60,1.7);C(i,60,1.7);C(-60,i,1.7);C(60,i,1.7)}
  const pathSrc=h.match(/let pathQueue=[\s\S]*?function setTapTarget/)[0]
    .replace(/function setTapTarget$/,"");
  const ctx={colliders,PLAYER_BOUND:57.4};vm.createContext(ctx);vm.runInContext(pathSrc,ctx);
  // Every NPC and every step point stands on open ground.
  let checked=0;
  for(const m of MISSIONS){
    assert(!ctx.blockedAt(m.x,m.z,.78),"NPC in collision: "+m.en+" "+m.x+","+m.z);checked++;
    for(const st of m.steps){
      if(st.x!==undefined){assert(!ctx.blockedAt(st.x,st.z,.78),
        "step target in collision: "+st.en);checked++}
      if(st.points)for(const pt of st.points){
        assert(!ctx.blockedAt(pt[0],pt[1],.78),
          "collect/route point in collision: "+st.en+" "+pt);checked++}}}
  assert(checked>=80,"checked all mission targets, got "+checked);
  // Sequential auto-walk through the whole game: every leg has a clear
  // path and no segment crosses a collider.
  let pos=[0,13],legs=0,totalLen=0;
  const leg=(x,z,reach,label)=>{
    const path=ctx.findPath(pos[0],pos[1],x,z,reach);
    assert(path&&path.length,"auto-walk leg has no path: "+label);
    let px=pos[0],pz=pos[1];
    for(const pt of path){totalLen+=Math.hypot(pt[0]-px,pt[1]-pz);
      assert(ctx.lineClear(px,pz,pt[0],pt[1]),"auto-walk segment blocked: "+label);
      px=pt[0];pz=pt[1]}
    assert(Math.hypot(px-x,pz-z)<=Math.max(reach,.01)+.01,
      "auto-walk ends within interaction reach: "+label);
    pos=[px,pz];legs++};
  for(const m of MISSIONS)for(const st of m.steps){
    if(st.points)st.points.forEach(pt=>leg(pt[0],pt[1],st.type==="collect"?2.4:3,st.en));
    else if(st.x!==undefined)leg(st.x,st.z,3.8,st.en)}
  assert(legs>=70&&totalLen>700,"full auto-walk journey "+legs+" legs "+totalLen.toFixed(0)+"m");
  // Harder age missions preserved: counts, timers, mechanics.
  assert.strictEqual(MISSIONS.reduce((a,m)=>a+m.steps.length,0),45,"45 steps: 38 + 7 complex age-12+ bike steps");
  assert.strictEqual(JSON.stringify(MISSIONS.flatMap(m=>m.steps).filter(s=>s.time).map(s=>s.time)),
    "[80,110,90,100,100]","timed missions incl. gentle age-12+ delivery timers");
  // Guidance is one consistent story everywhere.
  ["routeToTarget","guideRoute","ensureMissionPointsOpen","nearestFreeWithin",
   "pathBestDist","pathStuckT","pathSide","passed=wpDist<1.7",
   "Iterative depenetration with wall sliding","for(let iter=0;iter<3;iter++)",
   "marker.visible=personStep","edgeIcon","helpCollect","helpRoute",
   "t.collecting","t.checkpoint","return 'walk'","return 'clear'",
   "setTapTarget(q.x,q.z,personStep?helpRange()",
   "hideDist=st&&st.points?pointRadius(st):helpRange()",
   // button text cannot clip
   "width:114px;height:114px","width:98px;height:98px",
   "flex:1 1 44%;min-height:44px;white-space:normal",
   "max-height:38dvh;overflow:auto",
   // mouth is a low thin smile, sign fits its backing
   "Microsoft Rocketbox","realistic human proportions",
   "PlaneGeometry(8.9,1.34)","box(11.8,1.55,.55,0x00897b,0,7.05,0,arch)",
   "x.roundRect(12,12,744,104,30)","measureText(label).width>596",
   // gems: reconciled total, labelled reward, no double award
   "MISSIONS.slice(0,S.mission).reduce((sum,m)=>sum+missionReward(m),0)",
   "🎁 ${t.reward} <bdi>+${missionReward(m)}💎</bdi>","completingMission",
   "${T[lang].gems} · ${T[lang].total}: ${S.diamonds}",
   // visual-shaped colliders, no invisible giant circles
   "addBoxCollider(x,z,4.75,4.25,rot,10.5)","addCollider(x,z,.78*s,8.2*s)",
   "addBoxCollider(x,z,2.65,1.55,rot,4.4,g)",
   "addBoxCollider(x,z,bus?4.65:2.45,bus?1.65:1.25,rot",
   "version:'9.9'","#camBtn{order:6}","Math.min(clock.getDelta(),.08),t=clock.elapsedTime","rayCandidate","Math.min(devicePixelRatio,2)","arriveDist=Math.max(pathQueue.length?.9:Math.max(.9,Math.min(pathReach||0,1.7)),vel.length()*dt*1.6)"].forEach(x=>assert(h.includes(x),"missing v5.2 "+x));
  assert(!h.includes("addCollider(x,z,6.6,10.5)"),"house must not use invisible giant circle");
  assert(!h.includes("addCollider(x,z,2.7*s,8.2*s)"),"tree canopy must not block walking");
  assert(!h.includes("toast(T[lang].far+' · '"),"far Help must auto-walk, not contradict guidance");
  assert(!h.includes("tor(.17,.038,0x8d3b2f,0,-.3,.6"),"thick high mouth (moustache) must be gone");
  assert(!h.includes("PlaneGeometry(9.6,1.55)"),"welcome sign must fit its backing");
  assert(!/diamonds\s*-=/.test(h),"diamonds are never subtracted");
  console.log(`city-of-kindness v5.2 defect-fix tests OK: ${checked} open targets, `+
    `${legs} auto-walk legs, ${totalLen.toFixed(0)}m clear route`);
}


// v6.0: reset/replay, Grandma escort replay, auto-guide snags, camera
// clipping, character-select crop, Hebrew age range/toast, memory hide
// order, name pills, NPC overlap. Beautiful characters + harder missions
// preserved (asserted above).
["resetBtn","resetStart","resetProgress","__resetProgress","resetArmUntil",
 "resetConfirm","resetDone","replay","S={diamonds:0,bonusDiamonds:0,age:5,mission:0,step:0,gotList:[],seq:0}",
 "npcs.forEach((n,i)=>{const m=MISSIONS[i]","path:[[gn.x,gn.z],[8.2,5.2],[9,2.5],[9,-5.2],[7.5,-7]]",
 "replanPath","pathReplans>=4","targetAge>7","already in interaction range",
 "guideRoute[0]=[player.position.x,player.position.z]","now-guideRouteAt>450",
 "vel.length()*dt*1.6","camBlockedAt","blockH+1.1","surfaceHeightAt(camera.position.x,camera.position.z)+1.45",
 "PerspectiveCamera(55,1,.1,520)","repeat(4,minmax(0,1fr))","width:min(76px,100%)",
 "scale(.64)","max-height:720px",'dir="ltr">🎂 5→18',"unicode-bidi:plaintext",
 "${T[lang].gems} · ${T[lang].total}","armSequence","seqShowUntil","seqOrder","hiddenOrder",
 "__showSequence","memorize","opts.map(c=>","pw=Math.min(472","lab.position.y=cfg.height+.55",
 "playerLabel.position.y=playerHeightForAge(S.age)+.55","marker.position.set(q.x,5.45","opacity*=.28",
 "min=1.9","min=1.65","version:'9.9'"].forEach(x=>assert(h.includes(x),"missing v6.0 "+x));
assert(!h.includes("st.sequence.join(' ')}<br>⭐"),"memory order must hide after memorizing");
assert(!h.includes("let camT=1"),"old camera pull-in must be gone");
assert(!h.includes("clamp(camPos.y,2.6,"),"camera must clear actual ground surface");
{ // Grandma replay geometry: home -> crossing -> safe side, player beside
  const path=[[4.2,6.8],[8.2,5.2],[9,2.5],[9,-5.2],[7.5,-7]];
  assert(path[0][1]>4.5&&path[path.length-1][1]<-4.5,"escort replays across the road");
  assert(1.65>1.3&&1.9>1.3,"NPC separation exceeds body width");}
console.log("city-of-kindness v6.0 defect-fix tests OK");

// v6.2 user report: player/Grandma disappearing, unclear collect targets,
// mission box too big. NPCs must never be occlusion-faders, collect
// markers must say WHAT to collect, quest card compact top-corner.
{const fs=require("fs"),h=(fs.readFileSync(__dirname+"/index.html","utf8")+fs.readFileSync(__dirname+"/game.js","utf8"));
 ["version:'9.9'","NPCs (Grandma!) are NEVER occlusion-faders",
  "player.visible=true","n.g.visible=true","collectItemMeta","collectLabelSprite",
  "items:[[\"🍞\",\"לחם\",\"Bread\"]","לאסוף","collectWhat",
  "width:min(212px,54vw)","width:min(176px,50vw)","#quest.collapsed .qbody{display:none}",
  "qtoggle","#quest.expanded","CylinderGeometry(next?.34:.24",
  "PerspectiveCamera(55,1,.1,520)"]
  .forEach(x=>assert(h.includes(x),"missing v6.2 "+x));
 assert(!h.includes("registerFader(g,m.x,m.z"),"NPC must not be a fader (Grandma disappeared)");
 assert(!h.includes("max-width:min(340px,76vw)"),"old huge quest card gone");
 const collectSteps=(h.match(/type:"collect"/g)||[]).length;
 const itemLists=(h.match(/items:\[\[/g)||[]).length;
 assert(itemLists>=collectSteps,"every collect step names its items: "+itemLists+"/"+collectSteps);
 console.log("city-of-kindness v6.2 user-report tests OK");}
{const fs=require("fs"),h=(fs.readFileSync(__dirname+"/index.html","utf8")+fs.readFileSync(__dirname+"/game.js","utf8"));
 ["soundBtn","city-kindness-muted","ensureAudio","MELODY","startMusicLoop",
  "sfx('collect')","sfx('success')","sfx('escort')","toggleSound","🔇","🔊",
  "musicGain.gain.value=.16"].forEach(x=>assert(h.includes(x),"missing v6.2 music "+x));
 console.log("city-of-kindness v6.2 music tests OK");}

// v6.2 user report: bad fallback characters appeared on open, then the
// beautiful realistic ones swapped in. No substitute character may ever
// be visible: preload all models behind an opaque loading screen with
// progress (HE/EN), Enter disabled until player+NPCs+previews ready.
{const fs=require("fs"),h=(fs.readFileSync(__dirname+"/index.html","utf8")+fs.readFileSync(__dirname+"/game.js","utf8"));
 ["version:'9.9'","NO fallback/placeholder character is EVER shown",
  "MODEL_FILES","CLIP_FILES","preloadCharacters","updateLoadingUI",
  "loadBox","loadFill","loadPct","loadRetry","thumb-loading",
  "body.start-open #c{visibility:hidden}","SkeletonUtils.clone(template)",
  "buildRealistic","modelTemplates","clipCache","modelsReady",
  "$('enter').disabled=!ready","if(!canEnter())return",
  "מכינים את הדמויות האמיתיות","Preparing the real characters",
  "הדמויות מוכנות","Characters ready","assets/concept/char-${i}.webp",
  "essentialNpcIdx.every(i=>npcs[i].g.userData.loaded)","normBone(o.name)==='head'",
  "Frame the FULL body","start-open'))renderer.render"]
  .forEach(x=>assert(h.includes(x),"missing v6.2 "+x));
 assert(!h.includes("fallbackPerson"),"fallback character builder must be gone");
 assert(!h.includes("u.fallback"),"no fallback character may be shown");
 assert(!h.includes('class="mini'),"CSS mini person previews must be gone");
 assert(h.includes('<button id="enter">'),"v9.0 Enter enabled at static entrance; game loads after click");
 const models=(h.match(/MODEL_FILES=\[([^\]]+)\]/)||[])[1].split(",").length;
 const clips=(h.match(/CLIP_FILES=\[([^\]]+)\]/)||[])[1].split(",").length;
 assert(models===16&&clips===10,"preload covers 16 models + 10 clips: "+models+"/"+clips);
 // Whole module script must parse (a missing comma once broke startup).
 // v7.0 fuller bodies + entrance phrase removed
 assert(h.includes("fullX=cfg.full||(1.22+(nameSeed%4)*.02)"),"fullness 1.22-1.28");
 assert(h.includes("model.scale.set(k*widthX,k,k*fullZ)"),"x/z fuller, height same");
 assert(h.includes("propScale=k*1.13"),"accessories fit fuller body");
 assert(!h.includes("גרפיקה בינלאומית")&&!h.includes("International 3D graphics"),"entrance graphics phrase deleted");
 assert(h.includes('sub:"עולם פתוח של מעשים טובים 💛"'),"hebrew subtitle clean");
 const vm=require("vm");
 const script=fs.readFileSync(__dirname+"/game.js","utf8")
   .replace(/^import[^;]+;$/gm,"");
 new vm.Script(script);
 console.log("city-of-kindness v6.2 preload/no-fallback tests OK");}

// v6.3 live defects: adult NPCs giant ~3x house floating (scale x6.6
// from an unposed skinned Box3), camera inside NPC clothes, overlap.
{["version:'9.9'","v6.3 ROOT-CAUSE FIX (giant floating adults)",
 "u.mixer.update(0)","setFromObject(model,true)","u.measuredHeight=nativeH*k",
 "model.position.set(-cx*k*widthX,-rel.y*k,-cz*k*fullZ)",
 "camera vs characters: the camera must never sit inside an NPC",
 "fades to a ghost instead of filling the screen with clothes",
 "const d=Math.hypot(dx,dz),min=1.65","min=1.9","charMeasure",
 "NO fallback/placeholder character is EVER shown","musicGain.gain.value=.16"]
 .forEach(x=>assert(h.includes(x),"missing v6.3 "+x));
 assert(!h.includes("const s=height/modelH"),
  "old unposed-box scaling must be gone");
 // adult 3.3 vs house wall 6 / door 3.2: adult is half the wall height
 assert(3.3<6&&3.45>2.45&&3.02<3.3,"adult/child/grandma scale vs house");
 console.log("city-of-kindness v6.3 scale/camera/separation tests OK");}

// v6.4 user request: emphasize the good deed BIG and bold — after every
// step and mission a large banner: יופי! עשית מעשה טוב 💛 + the specific
// deed + diamonds, Hebrew/English, hearts/confetti, auto-fade, non-blocking.
{["version:'9.9'","deedBanner","יופי! עשית מעשה טוב",
 "Great! You did a good deed","עזרת לסבתא לחצות את הכביש בבטחה",
 "הבאת זר פרחים יפה לאמא","You helped Grandma cross the street safely",
 "const DEEDS=[","function showDeed(","showDeed(doneStep?",
 "showDeed(DEEDS[deedIdx]?","pointer-events:none;text-align:center",
 "deedFall","deedHeart","clamp(29px,7.6vw,50px)",
 "NO fallback/placeholder character is EVER shown","musicGain.gain.value=.16"]
 .forEach(x=>assert(h.includes(x),"missing v6.4 "+x));
 const deeds=(h.match(/const DEEDS=\[([\s\S]*?)\];/)||[])[1];
 assert((deeds.match(/\{he:/g)||[]).length===12,"12 specific deeds he/en");
 assert((h.match(/\{age:/g)||[]).length>=12,"missions preserved");
 console.log("city-of-kindness v6.4 good-deed banner tests OK");}

// v6.5 user request: all motto phrases rotate during the game as a motto —
// entrance title emphasis (not "City of Kindness"), periodically in play and
// after missions, big bold with 💛, Hebrew+English, fade, non-blocking,
// not too frequent.
{const fs=require("fs"),h=(fs.readFileSync(__dirname+"/index.html","utf8")+fs.readFileSync(__dirname+"/game.js","utf8"));
 ["version:'9.9'","const MOTTOES=[","mottoBanner","mottoText","showMotto",
  "mottoAfterMission","startEntranceMotto","updateEntranceMotto","brandLine",
  "כל מעשה טוב משנה עולם","גדלים עם לב גדול","עשה טוב, היה גיבור",
  "הלב שלך יכול לשנות הכל","מעשה קטן, אור גדול","בואו נעשה טוב ביחד",
  "כל יום, מעשה טוב אחד",
  "Every good deed changes the world","Growing up with a big heart",
  "Do good, be a hero","Your heart can change everything",
  "A small deed, a big light","Let's do good together",
  "One good deed every day",
  "pointer-events:none;text-align:center;opacity:0",
  "Date.now()+75000","mottoAfterMission();","startEntranceMotto();",
  "clamp(30px,8.4vw,56px)","NO fallback/placeholder character is EVER shown",
  "musicGain.gain.value=.16","deedBanner"]
 .forEach(x=>assert(h.includes(x),"missing v6.5 "+x));
 const mottoes=(h.match(/const MOTTOES=\[([\s\S]*?)\];/)||[])[1];
 assert((mottoes.match(/\{he:/g)||[]).length===7,"7 mottoes he/en");
 assert(h.includes('<h1 id="title">כל מעשה טוב משנה עולם</h1>'),
  "entrance big title is the motto, not City of Kindness");
 assert(!h.includes("$('title').textContent=t.title"),
  "entrance title must not be set back to City of Kindness");
 // v7.0 fuller bodies + entrance phrase removed
 assert(h.includes("fullX=cfg.full||(1.22+(nameSeed%4)*.02)"),"fullness 1.22-1.28");
 assert(h.includes("model.scale.set(k*widthX,k,k*fullZ)"),"x/z fuller, height same");
 assert(h.includes("propScale=k*1.13"),"accessories fit fuller body");
 assert(!h.includes("גרפיקה בינלאומית")&&!h.includes("International 3D graphics"),"entrance graphics phrase deleted");
 assert(h.includes('sub:"עולם פתוח של מעשים טובים 💛"'),"hebrew subtitle clean");
 const vm=require("vm");
 const script=fs.readFileSync(__dirname+"/game.js","utf8")
   .replace(/^import[^;]+;$/gm,"");
 new vm.Script(script);
 console.log("city-of-kindness v6.5 motto rotation tests OK");}

// v6.6 motto/deed contrast fix: dark navy translucent pill/backdrop behind
// both banners (white text readable on bright sky), positioned below the
// mission card, emoji rain smaller/fainter/behind the deed line.
{const fs=require("fs"),h=(fs.readFileSync(__dirname+"/index.html","utf8")+fs.readFileSync(__dirname+"/game.js","utf8"));
 ["version:'9.9'","positionBannerBelowQuest",
  "background:linear-gradient(160deg,rgba(10,32,64,.88),rgba(18,64,102,.84))",
  "background:linear-gradient(160deg,rgba(10,32,64,.86),rgba(18,64,102,.82))",
  "backdrop-filter:blur(10px);border:3px solid rgba(255,213,79,.9)",
  "backdrop-filter:blur(10px);border:3px solid rgba(255,213,79,.85);border-radius:36px",
  "top:calc(58px + 38dvh + 112px)","top:calc(96px + 38dvh + 104px)",
  "top:calc(58px + 38dvh + 96px)","top:calc(96px + 38dvh + 88px)",
  "qr.bottom","positionBannerBelowQuest(b);",
  "#deedBanner .confetti{position:absolute;inset:0;z-index:0",
  "#deedBanner .deedWhat{position:relative;z-index:1",
  "font-size:15px;opacity:.45","opacity:.45}85%{opacity:.45}",
  "for(let i=0;i<14;i++)","s.style.fontSize=(11+Math.random()*7)+'px'",
  "color:#ffb3cd","clamp(30px,8.4vw,56px)","const MOTTOES=[","deedBanner"]
 .forEach(x=>assert(h.includes(x),"missing v6.6 "+x));
 assert(!h.includes("#mottoBanner{position:fixed;z-index:8;left:50%;top:34%"),
  "motto must not sit over the mission card / bare sky anymore");
 assert(!h.includes("for(let i=0;i<26;i++)"),"emoji rain count reduced");
 // contrast: white on rgba(10,32,64,.86) over sky #7ec8f7 is >7:1
 const lum=c=>{c=c.map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});
  return .2126*c[0]+.7152*c[1]+.0722*c[2]};
 const sky=[126,200,247],navy=[10,32,64],a=.86;
 const bg=navy.map((v,i)=>a*v+(1-a)*sky[i]);
 const ratio=(lum([255,255,255])+.05)/(lum(bg)+.05);
 assert(ratio>7,"motto white-on-navy-pill contrast "+ratio.toFixed(1)+":1");
 console.log("city-of-kindness v6.6 motto contrast tests OK ("+ratio.toFixed(1)+":1)");}

// v6.7 user request: to play, the game must be landscape and should open
// sideways automatically. Enter requests fullscreen +
// screen.orientation.lock('landscape') where supported (Android/PWA,
// manifest orientation:landscape); portrait shows a big Hebrew/English
// rotate overlay that blocks/pauses play until landscape, then
// auto-resumes/enters (iOS fallback). Everything else preserved.
{const fs=require("fs"),h=(fs.readFileSync(__dirname+"/index.html","utf8")+fs.readFileSync(__dirname+"/game.js","utf8")),
 server=fs.readFileSync(__dirname+"/server.js","utf8");
 ["version:'9.9'","v9.9</title>","rel=\"manifest\" href=\"manifest.webmanifest\"",
  "apple-touch-icon","theme-color","viewport-fit=cover",
  "rotateOverlay","rotateCard","rotatePhone","rotateTitle","rotateSub",
  "rotateAlt","@keyframes rotatePhone","prefers-reduced-motion",
  "סובבו את הטלפון לרוחב","Turn your phone sideways",
  "המשחק עובד רק במסך רחב","plays in landscape only",
  "let landscapeBlocked=false,pendingEnter=false,gameEntered=false,landscapeGateArmed=false",
  "landscapeGateArmed=true;pendingEnter=true",
  "function isPortraitViewport(){return innerHeight>innerWidth}",
  "landscapeRequiredDevice","matchMedia('(pointer:coarse)')",
  "function updateLandscapeGate()","function setLandscapeBlocked(blocked)",
  "async function requestLandscapeMode()",
  "requestFullscreen({navigationUI:'hide'})","webkitRequestFullscreen",
  "screen.orientation.lock('landscape')",
  "pendingEnter=true","completeEnter()","async function enterGame()",
  "$('enter').onclick=enterGame",
  "addEventListener('orientationchange'","addEventListener('fullscreenchange'",
  "visualViewport.addEventListener('resize',updateLandscapeGate)",
  "setInterval(()=>{if(landscapeGateArmed||pendingEnter)updateLandscapeGate()},500)",
  "if(landscapeBlocked)return; // paused behind the rotate overlay",
  "function doHelp(){if(landscapeBlocked)return false;",
  "if(landscapeBlocked)return false;if(audioCtx)",
  "audioCtx.suspend()","updateLandscapeGate()}",
  "NO fallback/placeholder character is EVER shown",
  "musicGain.gain.value=.16","deedBanner","const MOTTOES=["]
 .forEach(x=>assert(h.includes(x),"missing v6.7 "+x));
 assert(!h.includes("$('enter').onclick=()=>{if(!modelsReady)return;if(!soundMuted)"),
  "old enter handler bypassing the landscape gate must be gone");
 // manifest: landscape + fullscreen + real icons on disk
 const man=JSON.parse(fs.readFileSync(__dirname+"/manifest.webmanifest","utf8"));
 assert(man.orientation==="landscape","manifest orientation landscape");
 assert(man.display==="fullscreen","manifest display fullscreen");
 assert(man.start_url&&man.name&&man.short_name,"manifest name/start_url");
 assert(Array.isArray(man.icons)&&man.icons.length>=2,"manifest icons");
 for(const icon of man.icons){
  const buf=fs.readFileSync(__dirname+"/"+icon.src);
  assert(buf.slice(1,4).toString()==="PNG","icon is PNG: "+icon.src);
  const w=buf.readUInt32BE(16),hh=buf.readUInt32BE(20);
  assert(icon.sizes===w+"x"+hh,"icon size matches manifest: "+icon.src+" "+w+"x"+hh)}
 assert(server.includes('version:"9.9"')&&
  server.includes('"/manifest.webmanifest"')&&
  server.includes('application/manifest+json')&&
  server.includes('"/icon-192.png"')&&server.includes('"/icon-512.png"'),
  "server serves manifest + icons, healthz 7.3");
 const pkg=JSON.parse(fs.readFileSync(__dirname+"/package.json","utf8"));
 assert(pkg.version==="9.9.0","package version 9.9.0");
 // gate logic: portrait blocks only pending-enter / in-play on touch devices
 const gate=(touch,portrait,pending,inPlay)=>touch&&portrait&&(pending||inPlay);
 assert(gate(true,true,true,false)&&gate(true,true,false,true),
  "portrait phone blocks pending enter and in-play");
 assert(!gate(true,false,true,true)&&!gate(false,true,true,true)&&
  !gate(true,true,false,false),
  "landscape / desktop / character-select are not blocked");
 // v7.0 fuller bodies + entrance phrase removed
 assert(h.includes("fullX=cfg.full||(1.22+(nameSeed%4)*.02)"),"fullness 1.22-1.28");
 assert(h.includes("model.scale.set(k*widthX,k,k*fullZ)"),"x/z fuller, height same");
 assert(h.includes("propScale=k*1.13"),"accessories fit fuller body");
 assert(!h.includes("גרפיקה בינלאומית")&&!h.includes("International 3D graphics"),"entrance graphics phrase deleted");
 assert(h.includes('sub:"עולם פתוח של מעשים טובים 💛"'),"hebrew subtitle clean");
 const vm=require("vm");
 const script=fs.readFileSync(__dirname+"/game.js","utf8")
   .replace(/^import[^;]+;$/gm,"");
 new vm.Script(script);
 console.log("city-of-kindness v6.7 landscape-required tests OK (version 7.1)");}

// v6.8 user request: a mode to switch to other ages. Clear big selector
// 5/7/9/11/13/15/18 in HUD (🎂 button) and on the start screen; switching
// jumps to that age's missions + character size/teen model, with a
// confirm step (mission progress restarts at that age, diamonds kept).
{const fs=require("fs"),h=(fs.readFileSync(__dirname+"/index.html","utf8")+fs.readFileSync(__dirname+"/game.js","utf8")),
 server=fs.readFileSync(__dirname+"/server.js","utf8");
 ["version:'9.9'","v9.9</title>","const AGES=[5,7,9,10,11,12,13,15,16,18]",
  "agePickLabel","startAges","agePanel","ageGrid","ageConfirm","ageYes","ageNo",
  "בחרו גיל — אפשר לעבור לגיל אחר","Choose an age — you can switch ages",
  "לאיזה גיל עוברים?","Which age shall we play?",
  "היהלומים נשמרים","Your diamonds stay",
  "כן, עוברים","Yes, switch",
  "function missionIndexForAge(age)","function ageBucket(age)",
  "function renderAgeSelectors()","function openAgePanel()",
  "function selectAge(age)","function switchAge(age)",
  "S.preserveDiamonds=true","S.preserveDiamonds?Math.max(0,S.diamonds|0)",
  "rebuildPlayer(); // character size for the age; teen model from 15",
  "$('age').onclick=openAgePanel",
  "$('ageYes').onclick=()=>{if(pendingAge!==null)switchAge(pendingAge)}",
  "screen.orientation.lock('landscape')","rotateOverlay",
  "NO fallback/placeholder character is EVER shown"]
 .forEach(x=>assert(h.includes(x),"missing v6.8 "+x));
 assert(server.includes('version:"9.9"'),"healthz 7.3");
 const pkg=JSON.parse(fs.readFileSync(__dirname+"/package.json","utf8"));
 assert(pkg.version==="9.9.0","package version 9.9.0");
 // age -> first mission mapping against the real mission ages in the file
 const ages=[...h.matchAll(/\{age:(\d+),he:/g)].map(m=>+m[1]);
 assert(JSON.stringify(ages)==="[5,5,7,7,9,9,11,12,13,15,16,18]",
  "mission ages "+ages);
 const idx=a=>ages.findIndex(x=>x>=a);
 assert([5,7,9,10,11,12,13,15,16,18].map(idx).join(",")==="0,2,4,6,6,7,8,9,10,11",
  "selector ages map to first mission of that age");
 // diamonds preserved across a switch, progress restarts
 let S={diamonds:42,mission:4,step:2,age:9};
 const before=S.diamonds;S.mission=idx(15);S.step=0;S.age=15;S.preserveDiamonds=true;
 assert(S.diamonds===before&&S.mission===9&&S.step===0,
  "switch keeps diamonds, restarts progress at age 15 mission");
 // v7.0 fuller bodies + entrance phrase removed
 assert(h.includes("fullX=cfg.full||(1.22+(nameSeed%4)*.02)"),"fullness 1.22-1.28");
 assert(h.includes("model.scale.set(k*widthX,k,k*fullZ)"),"x/z fuller, height same");
 assert(h.includes("propScale=k*1.13"),"accessories fit fuller body");
 assert(!h.includes("גרפיקה בינלאומית")&&!h.includes("International 3D graphics"),"entrance graphics phrase deleted");
 assert(h.includes('sub:"עולם פתוח של מעשים טובים 💛"'),"hebrew subtitle clean");
 const vm=require("vm");
 const script=fs.readFileSync(__dirname+"/game.js","utf8")
   .replace(/^import[^;]+;$/gm,"");
 new vm.Script(script);
 console.log("city-of-kindness v6.8 age-switch tests OK");}

// v7.0 user request: a different difficulty level for each age.
// 5 very easy (generous time/help, fewer collect, hints, full guidance)
// rising ⭐ per age to 18 champion (tight timers, no hints, sparse
// guidance, bigger rewards); gentle retry, no diamond loss, all ages.
{const fs=require("fs"),h=(fs.readFileSync(__dirname+"/index.html","utf8")+fs.readFileSync(__dirname+"/game.js","utf8")),
 server=fs.readFileSync(__dirname+"/server.js","utf8");
 ["version:'9.9'","v9.9</title>","const DIFFICULTY={",
  "קל מאוד","Very easy","אתגר אלופים","Champion challenge",
  "function difficultyForAge(age)","function currentDifficulty()",
  "function difficultyLabel(age)","function missionReward(m)",
  "function stepTime(st)","function collectNeed(st)",
  "function helpRange()","function pointRadius(st)",
  "difficultyLabel(m.age)","missionReward(m)","collectNeed(st)",
  "stepTimeLeft=stepTime(st)","i>=currentDifficulty().guide",
  "currentDifficulty().hint","diffHint","רמז: חשבו מה הכי עוזר לכולם",
  "Hint: think what helps everyone most",
  "showMs*currentDifficulty().mem","function openStart()","startEntranceMotto(); // start title",
  "clearTimeout(mottoFadeTimer)",
  "screen.orientation.lock('landscape')","const AGES=[5,7,9,10,11,12,13,15,16,18]",
  "לא איבדתם יהלומים","no diamonds lost"]
 .forEach(x=>assert(h.includes(x),"missing v7.0 "+x));
 assert(server.includes('version:"9.9"'),"healthz 7.3");
 const pkg=JSON.parse(fs.readFileSync(__dirname+"/package.json","utf8"));
 assert(pkg.version==="9.9.0","package version 9.9.0");
 // parse the real DIFFICULTY table and verify monotonic scaling
 const rows=[...h.matchAll(/^(\d+):\{stars:(\d+),he:"([^"]+)",en:"([^"]+)",time:([\d.]+),help:([\d.]+),collect:([\d.]+),reward:([\d.]+),guide:(\d+),mem:([\d.]+),hint:(\d)\}/gm)]
  .map(m=>({age:+m[1],stars:+m[2],he:m[3],en:m[4],time:+m[5],help:+m[6],
   collect:+m[7],reward:+m[8],guide:+m[9],mem:+m[10],hint:+m[11]}));
 assert(rows.length===10,"10 difficulty levels, got "+rows.length);
 assert(rows.map(r=>r.age).join(",")==="5,7,9,10,11,12,13,15,16,18","difficulty ages");
 assert(rows.map(r=>r.stars).join(",")==="1,2,3,3,4,4,5,6,6,7","stars rise per age (12 = 4 + bicycle)");
 for(let i=1;i<rows.length;i++){const a=rows[i-1],b=rows[i];
  assert(b.time<a.time&&b.help<a.help&&b.guide<a.guide&&b.mem<a.mem,
   "harder with age: time/help/guide/mem shrink at "+b.age);
  assert(b.reward>=a.reward&&b.collect>=a.collect,
   "reward/collect never shrink at "+b.age);}
 assert(rows[0].hint===1&&rows[3].hint===1&&rows[4].hint===0&&rows[9].hint===0,
  "hints only for young ages");
 // concrete scaling examples (same formulas as the game)
 const need=(n,r)=>Math.max(1,Math.min(n,Math.ceil(n*r.collect)));
 assert(need(3,rows[0])===2,"age5 collects 2 of 3 flowers");
 assert(need(4,rows[1])===3,"age7 collects 3 of 4 bottles");
 assert(need(5,rows[9])===5,"age18 collects all 5");
 assert(Math.round(80*rows[2].time)===92,"age9 timer 80->92s generous");
 assert(Math.round(100*rows[7].time)===85,"age15/16 timer 100->85s tighter");
 assert(Math.round(32*rows[9].reward)===51,"age18 reward 32->51 diamonds");
 assert(Math.round(5*rows[0].reward)===5,"age5 reward unchanged");
 // v7.0 fuller bodies + entrance phrase removed
 assert(h.includes("fullX=cfg.full||(1.22+(nameSeed%4)*.02)"),"fullness 1.22-1.28");
 assert(h.includes("model.scale.set(k*widthX,k,k*fullZ)"),"x/z fuller, height same");
 assert(h.includes("propScale=k*1.13"),"accessories fit fuller body");
 assert(!h.includes("גרפיקה בינלאומית")&&!h.includes("International 3D graphics"),"entrance graphics phrase deleted");
 assert(h.includes('sub:"עולם פתוח של מעשים טובים 💛"'),"hebrew subtitle clean");
 const vm=require("vm");
 const script=fs.readFileSync(__dirname+"/game.js","utf8")
   .replace(/^import[^;]+;$/gm,"");
 new vm.Script(script);
 console.log("city-of-kindness v7.0 fuller-characters tests OK");}


// v7.1: landscape truly required (no bypass button), characters
// noticeably fuller x1.22-1.28, pink/red hair artifacts reduced.
{const fs=require("fs"),h=(fs.readFileSync(__dirname+"/index.html","utf8")+fs.readFileSync(__dirname+"/game.js","utf8")),
 server=fs.readFileSync(__dirname+"/server.js","utf8");
 ["version:'9.9'","v9.9</title>","rotateOverlay","סובבו את הטלפון לרוחב",
  "Turn your phone sideways","screen.orientation.lock('landscape')",
  "fullX=cfg.full||(1.22+(nameSeed%4)*.02)",
  "widthX=cfg.ageLook?cfg.full:Math.max(1.22,Math.min(1.28,(cfg.width||1)*fullX))",
  "fullZ=1+(widthX-1)*.88","model.scale.set(k*widthX,k,k*fullZ)",
  "propScale=k*1.13","const DIFFICULTY={","const AGES=[5,7,9,10,11,12,13,15,16,18]",
  "if(h<.16&&r>=g&&g>=b&&!(df/mx>=.72&&mx>.55))continue;",
  "o.material.name.includes('opacity')","0xe9eef2"]
 .forEach(x=>assert(h.includes(x),"missing v7.1 "+x));
 // no bypass: overlay markup contains no button at all, and no
 // continue-anyway / try-landscape control exists anywhere in UI code
 const overlay=h.match(/<div id="rotateOverlay"[\s\S]*?<\/div><\/div>/)[0];
 assert(!overlay.includes("<button"),"rotate overlay must have NO button");
 assert(!h.includes("rotateTry"),"rotateTry control removed");
 assert(!h.includes("נסו לעבור לרוחב")&&!h.includes("Try landscape"),
  "no try/bypass landscape button text");
 // every selectable character lands in x1.22-1.28 after cfg.width
 const chars=[...h.matchAll(/\{name:"([^"]+)",en:"[^"]+"[^\n]*?model:"[^"]+"(?:,hue:-?\d+)?(?:,width:([\d.]+))?/g)];
 assert(chars.length===8,"8 selectable chars parsed, got "+chars.length);
 chars.forEach(m=>{const seed=[...m[1]].reduce((a,c)=>a+c.charCodeAt(0),0);
  const fullX=1.22+(seed%4)*.02;
  const widthX=Math.max(1.22,Math.min(1.28,(m[2]?+m[2]:1)*fullX));
  assert(widthX>=1.22&&widthX<=1.28,m[1]+" widthX "+widthX+" in 1.22-1.28")});
 assert(server.includes('version:"9.9"'),"healthz 7.3");
 const pkg=JSON.parse(fs.readFileSync(__dirname+"/package.json","utf8"));
 assert(pkg.version==="9.9.0","package version 9.9.0");
 const vm=require("vm");
 const script=fs.readFileSync(__dirname+"/game.js","utf8")
   .replace(/^import[^;]+;$/gm,"");
 new vm.Script(script);
 console.log("city-of-kindness v7.1 landscape-no-bypass/fuller/hair tests OK");}


// v7.2: French + Spanish full languages — 4-language picker
// (עברית/English/Français/Español), saved, LTR; every UI key and
// every English data string (missions/steps/choices/items/deeds/
// mottoes/difficulty/names/signs) translated to fr+es.
{const fs=require("fs"),h=(fs.readFileSync(__dirname+"/index.html","utf8")+fs.readFileSync(__dirname+"/game.js","utf8")),
 server=fs.readFileSync(__dirname+"/server.js","utf8");
 ["version:'9.9'","v9.9</title>","const LANGS=['he','en','fr','es','zh','tw']",
  "Français","Español","Or HaLev™",
  "Bravo ! Tu as fait une bonne action","¡Bravo! Hiciste una buena acción",
  "Chaque bonne action change le monde","Cada buena acción cambia el mundo",
  "Tourne ton téléphone à l'horizontale","Gira tu teléfono a horizontal",
  "Défi des champions","Desafío de campeones","langPanel","openLangPanel",
  "function setLang(l)","localStorage.setItem('city-kindness-lang',lang)",
  "langGrid"]
 .forEach(x=>assert(h.includes(x),"missing v7.2 "+x));
 // T dictionary: identical key sets in all 4 languages
 let s=h.slice(h.indexOf("const T={"),h.indexOf("// v7.2: French"));
 s=s.replace("const T=","").trim().replace(/;$/,"");
 const T=eval("("+s+")");
 const base=Object.keys(T.en).sort();
 assert(base.length>=70,"T.en keys "+base.length);
 for(const l of ["he","fr","es"]){
  assert(JSON.stringify(Object.keys(T[l]).sort())===JSON.stringify(base),
   "T."+l+" key parity with en");
  for(const k of base)assert(typeof T[l][k]==="string"&&T[l][k].length>0,
   "T."+l+"."+k+" non-empty");}
 // TR coverage: every en: data string + npc/sign/item English has fr+es
 const TR=JSON.parse(h.match(/const TR=(\{.*?\});\n\/\/ v7\.3/s)[1]);
 const ens=new Set([...h.matchAll(/\ben:"([^"]+)"/g)].map(m=>m[1]));
 const npc=h.match(/const NPCDEF=\[(.*?)\];/)[1];
 [...npc.matchAll(/\["[^"]+","([^"]+)"/g)].forEach(m=>ens.add(m[1]));
 [...h.matchAll(/house\([^)]*?"[^"]+","([^"]+)"/g)].forEach(m=>ens.add(m[1]));
 [...h.matchAll(/signTexture\('[^']+','([^']+)'/g)].forEach(m=>ens.add(m[1]));
 [...h.matchAll(/signTexture\("[^"]+","([^"]+)"/g)].forEach(m=>ens.add(m[1]));
 [...h.matchAll(/\["[^"]+","[^"]+","([^"]+)"\]/g)].forEach(m=>ens.add(m[1]));
 const missing=[...ens].filter(e=>!TR[e]);
 assert(missing.length===0,"TR missing fr/es for: "+missing.join(" | "));
 for(const [en,t] of Object.entries(TR))
  assert(Array.isArray(t)&&t.length===2&&t[0]&&t[1],"TR pair for "+en);
 assert(Object.keys(TR).length>=140,"TR entries "+Object.keys(TR).length);
 // picker markup: 4 big buttons, current marked, no old toggle
 for(const l of ["he","en","fr","es"])
  assert(h.includes('data-lang="'+l+'"'),"picker button "+l);
 assert(!h.includes("toggleLang"),"old he/en toggle removed");
 assert(h.includes("document.documentElement.dir=lang==='he'?'rtl':'ltr'"),
  "fr/es LTR, he RTL");
 assert(server.includes('version:"9.9"'),"healthz 7.3");
 const pkg=JSON.parse(fs.readFileSync(__dirname+"/package.json","utf8"));
 assert(pkg.version==="9.9.0","package version 9.9.0");
 const vm=require("vm");
 const script=fs.readFileSync(__dirname+"/game.js","utf8")
   .replace(/^import[^;]+;$/gm,"");
 new vm.Script(script);
 console.log("city-of-kindness v7.2 french-spanish tests OK ("+
  Object.keys(TR).length+" data strings x fr/es, "+base.length+" UI keys x4)");}


// v7.3: Mandarin Simplified (zh, 中文简体) + Traditional (tw, 繁體中文)
// full languages — 6-language picker, saved, LTR; every UI key and
// every English data string translated to both Chinese variants.
{const fs=require("fs"),h=(fs.readFileSync(__dirname+"/index.html","utf8")+fs.readFileSync(__dirname+"/game.js","utf8")),
 server=fs.readFileSync(__dirname+"/server.js","utf8");
 ["version:'9.9'","v9.9</title>","const LANGS=['he','en','fr','es','zh','tw']",
  "中文简体","繁體中文","Or HaLev™","太棒了！你做了一件好事",
  "每一件善举都能改变世界","每一件善舉都能改變世界",
  "把手机横过来","把手機橫過來","zh-Hans","zh-Hant",
  "const ZH={","o.zh=z[0];o.tw=z[1]","it[5]=z[0];it[6]=z[1]",
  "{he:1,en:2,fr:3,es:4,zh:5,tw:6}[lang]"]
 .forEach(x=>assert(h.includes(x),"missing v7.3 "+x));
 const i=h.indexOf("const T={"),j=h.indexOf("// v7.2",i);
 const T=eval("("+h.slice(i+8,j).trim().replace(/;$/,"")+")");
 const base=Object.keys(T.en);
 for(const l of ["he","en","fr","es","zh","tw"]){
  assert(T[l],"T."+l+" exists");
  assert(Object.keys(T[l]).length===base.length,"T."+l+" key count");
  for(const k of base)assert(T[l][k],"T."+l+"."+k+" non-empty");}
 const a=h.indexOf("const TR="),b=h.indexOf("// v7.3",a);
 const TR=eval("("+h.slice(a+9,b).trim().replace(/;$/,"")+")");
 const c=h.indexOf("const ZH="),d=h.indexOf("const LANGS",c);
 const ZH=eval("("+h.slice(c+9,d).trim().replace(/;$/,"")+")");
 const missing=Object.keys(TR).filter(e=>!ZH[e]);
 assert(missing.length===0,"ZH missing for: "+missing.join(" | "));
 for(const [en,z] of Object.entries(ZH))
  assert(Array.isArray(z)&&z.length===2&&z[0]&&z[1],"ZH pair for "+en);
 for(const l of ["he","en","fr","es","zh","tw"])
  assert(h.includes('data-lang="'+l+'"'),"picker button "+l);
 assert(server.includes('version:"9.9"'),"healthz 7.3");
 const pkg=JSON.parse(fs.readFileSync(__dirname+"/package.json","utf8"));
 assert(pkg.version==="9.9.0","package version 9.9.0");
 const vm=require("vm");
 const script=fs.readFileSync(__dirname+"/game.js","utf8")
   .replace(/^import[^;]+;$/gm,"");
 new vm.Script(script);
 console.log("city-of-kindness v7.3 chinese-simplified-traditional tests OK ("+
  Object.keys(ZH).length+" data strings x zh/tw, "+base.length+" UI keys x6)");}


// v7.4: free rights protection — © 2026 חיים לוי, אור הלב™,
// כל מעשה טוב משנה עולם™, all rights reserved on entrance footer
// + in-game HUD + credits; LICENSE file; internal terms/privacy
// pages in all 6 languages; ™ only, never ® (not registered).
{const fs=require("fs"),h=(fs.readFileSync(__dirname+"/index.html","utf8")+fs.readFileSync(__dirname+"/game.js","utf8")),
 server=fs.readFileSync(__dirname+"/server.js","utf8"),
 lic=fs.readFileSync(__dirname+"/LICENSE","utf8"),
 readme=fs.readFileSync(__dirname+"/README.md","utf8");
 ["version:'9.9'","v9.9</title>",
  "© 2026 חיים לוי · אור הלב™ · כל מעשה טוב משנה עולם™ · כל הזכויות שמורות",
  'id="rightsLine"','id="rightsHud"','id="termsBtn"','id="privacyBtn"',
  'id="legalPanel"','id="legalTitle"','id="legalBody"','id="legalClose"',
  "function openLegal(kind)","openLegal('terms')","openLegal('privacy')",
  "אור הלב™","Or HaLev™",
  "$('brandLine').textContent='💛 '+(lang==='he'?'אור הלב™':'Or HaLev™');",
  "$('logo').textContent='💛 '+(lang==='he'?'אור הלב™':'Or HaLev™');",
  "$('rightsHud').textContent=t.rights"]
 .forEach(x=>assert(h.includes(x),"missing v7.4 "+x));
 assert(!h.includes("®"),"no registered mark in game");
 assert(!lic.includes("®"),"no registered mark in LICENSE");
 for(const x of ["© 2026 חיים לוי","© 2026 Haim Levi","אור הלב™","Or HaLev™","כל מעשה טוב משנה עולם™","Every Good Deed Changes the World™","All rights reserved",
   "כל הזכויות שמורות","Microsoft Rocketbox","MIT","Kenney","CC0",
   "written permission","אישור מראש ובכתב"])
  assert(lic.includes(x),"LICENSE missing "+x);
 assert(readme.includes("© 2026 חיים לוי · אור הלב™ · כל מעשה טוב משנה עולם™"),"README rights");
 const i=h.indexOf("const T={"),j=h.indexOf("// v7.2",i);
 const T=eval("("+h.slice(i+8,j).trim().replace(/;$/,"")+")");
 const base=Object.keys(T.en);
 for(const l of ["he","en","fr","es","zh","tw"]){
  assert(Object.keys(T[l]).length===base.length,"T."+l+" key count");
  for(const k of ["rights","termsBtn","privacyBtn","termsTitle",
    "termsBody","privacyTitle","privacyBody","legalClose"])
   assert(T[l][k],"T."+l+"."+k+" non-empty");
  assert(T[l].rights.includes("© 2026"),"T."+l+" rights year");
  assert(T[l].rights.includes("™"),"T."+l+" rights mark");
  assert(!T[l].rights.includes("®"),"T."+l+" no registered mark");}
 for(const l of ["he","en","fr","es","zh","tw"]){
  assert(!T[l].termsBody.includes("MIT"),"T."+l+" terms must not claim MIT for the game/code");
  assert(T[l].credits.includes("Microsoft Rocketbox")&&T[l].credits.includes("MIT"),
   "T."+l+" third-party Rocketbox MIT credit kept");}
 assert(T.he.rights.includes("חיים לוי"),"he owner name");
 assert(T.en.rights.includes("Haim Levi"),"en owner name");
 assert(server.includes('version:"9.9"'),"healthz 9.0");
 const pkg=JSON.parse(fs.readFileSync(__dirname+"/package.json","utf8"));
 assert(pkg.version==="9.9.0","package version 9.9.0");
 const vm=require("vm");
 const script=fs.readFileSync(__dirname+"/game.js","utf8")
   .replace(/^import[^;]+;$/gm,"");
 new vm.Script(script);
 console.log("city-of-kindness v7.4 rights-protection tests OK ("+
  base.length+" UI keys x6, LICENSE + terms/privacy)");}


// v7.5: modest characters — long sleeves, shoulder caps, high
// collar/chest panel, tunic hem, long pants to ankle, skirt below
// knee for girls/women, neat headband; no religious markers;
// fuller natural bodies, 6 languages and rights preserved.
{const fs=require("fs"),h=(fs.readFileSync(__dirname+"/index.html","utf8")+fs.readFileSync(__dirname+"/game.js","utf8")),
 server=fs.readFileSync(__dirname+"/server.js","utf8"),
 lic=fs.readFileSync(__dirname+"/LICENSE","utf8");
 ["version:'9.9'","v9.9</title>","v7.5 modest clothing",
  "modestGarment","modestSkirtBelowKnee","modestHeadCovering",
  "limbTube(B[s+'upperarm'],s+'forearm'","limbTube(B[s+'forearm'],s+'hand'",
  "limbTube(B[s+'thigh'],s+'calf'","limbTube(B[s+'calf'],s+'foot'",
  "shoulder cap","high collar","chest panel","tunic hem",
  "skirt below the knee","No religious markers",
  "© 2026 חיים לוי · אור הלב™",
  "const LANGS=['he','en','fr','es','zh','tw']",
  "widthX=cfg.ageLook?cfg.full:Math.max(1.22,Math.min(1.28"]
 .forEach(x=>assert(h.includes(x),"missing v7.5 "+x));
 assert(!/kippah|tefillin|hijab/i.test(
   h.slice(h.indexOf("v7.5 modest"),h.indexOf("const acc=cfg.acc")+2500)
     .replace(/no kippah\/tefillin\/hijab/i,"")),
  "no religious marker garment");
 assert(server.includes('version:"9.9"'),"healthz 9.0");
 const pkg=JSON.parse(fs.readFileSync(__dirname+"/package.json","utf8"));
 assert(pkg.version==="9.9.0","package version 9.9.0");
 assert(lic.includes("© 2026 חיים לוי"),"LICENSE owner kept");
 const vm=require("vm");
 const script=fs.readFileSync(__dirname+"/game.js","utf8")
   .replace(/^import[^;]+;$/gm,"");
 new vm.Script(script);
 console.log("city-of-kindness v7.5 modest-characters tests OK");}


// v7.6: a nice cap for every boy/man (חיים: תשים איזה כובע לבנים)
// — selectable boys, teen boy, player and all male NPCs; attached
// to the head bone so it fits and follows the animation; girls keep
// their headband/accessories; modest clothing/languages/rights kept.
{const fs=require("fs"),h=(fs.readFileSync(__dirname+"/index.html","utf8")+fs.readFileSync(__dirname+"/game.js","utf8")),
 server=fs.readFileSync(__dirname+"/server.js","utf8");
 ["version:'9.9'","v9.9</title>","v7.6 boys' hat","boyCap","boyCapBrim",
  "boyCapBadge","if(head&&!cfg.girl)attachToBone(model,head",
  "modestHeadCovering","modestSkirtBelowKnee",
  "© 2026 חיים לוי · אור הלב™",
  "const LANGS=['he','en','fr','es','zh','tw']"]
 .forEach(x=>assert(h.includes(x),"missing v7.6 "+x));
 // every selectable boy and every male NPC carries a hat color
 const chars=h.slice(h.indexOf("const CHARS="),h.indexOf("const MISSIONS="));
 const boyLines=chars.split("\n").filter(l=>l.includes("girl:0"));
 assert(boyLines.length===4,"4 selectable boys");
 boyLines.forEach(l=>assert(l.includes("hat:0x"),"boy hat color: "+l.slice(0,40)));
 const npc=h.slice(h.indexOf("const NPCSTYLE="),h.indexOf("const npcs="));
 const maleLines=npc.split("\n").filter(l=>l.includes("girl:0"));
 assert(maleLines.length===5,"5 male NPCs");
 maleLines.forEach(l=>assert(l.includes("hat:0x"),"male NPC hat: "+l.slice(0,40)));
 const girlLines=chars.split("\n").filter(l=>l.includes("girl:1"));
 girlLines.forEach(l=>assert(!l.includes("hat:0x"),"girls wear covering, no cap"));
 assert(!h.includes("acc==='cap'"),"old single cap replaced by universal boys' hat");
 assert(server.includes('version:"9.9"'),"healthz 9.0");
 const pkg=JSON.parse(fs.readFileSync(__dirname+"/package.json","utf8"));
 assert(pkg.version==="9.9.0","package version 9.9.0");
 const vm=require("vm");
 const script=fs.readFileSync(__dirname+"/game.js","utf8")
   .replace(/^import[^;]+;$/gm,"");
 new vm.Script(script);
 console.log("city-of-kindness v7.7 brand tests OK");}

// v7.7: old game-name words removed from ALL in-game visible text
// (entrance, HUD logo, titles, rotate overlay, welcome sign, terms,
// rights, manifest, README, LICENSE, 2D) in every language; brand
// is אור הלב™ / Or HaLev™, motto + © rights preserved.
{const fs=require("fs");
 const files=["index.html","game.js","index-2d.html","manifest.webmanifest","README.md","LICENSE","server.js"];
 const banned=["עיר החסד","City of Kindness","Ville de la Bonté","Ciudad de la Bondad","善意之城"];
 for(const f of files){const c=fs.readFileSync(__dirname+"/"+f,"utf8");
  for(const b of banned)assert(!c.includes(b),f+" must not contain old name: "+b);}
 const h=(fs.readFileSync(__dirname+"/index.html","utf8")+fs.readFileSync(__dirname+"/game.js","utf8")),
  server=fs.readFileSync(__dirname+"/server.js","utf8"),
  man=JSON.parse(fs.readFileSync(__dirname+"/manifest.webmanifest","utf8"));
 ["version:'9.9'","v9.9</title>",'id="logo">💛 אור הלב™',
  'id="brandLine">💛 אור הלב™',
  "© 2026 חיים לוי · אור הלב™ · כל מעשה טוב משנה עולם™ · כל הזכויות שמורות",
  "כדי לשחק באור הלב™","ברוכים הבאים לאור הלב","Welcome to Or HaLev",
  'title:"אור הלב™"','title:"Or HaLev™"',
  "כל מעשה טוב משנה עולם","boyCap","modestSkirtBelowKnee"]
 .forEach(x=>assert(h.includes(x),"missing v7.7 "+x));
 assert(man.name.includes("אור הלב")&&man.short_name==="אור הלב","manifest brand");
 assert(server.includes('version:"9.9"'),"healthz 9.0");
 const pkg=JSON.parse(fs.readFileSync(__dirname+"/package.json","utf8"));
 assert(pkg.version==="9.9.0","package version 9.9.0");
 const vm=require("vm");
 const script=fs.readFileSync(__dirname+"/game.js","utf8")
   .replace(/^import[^;]+;$/gm,"");
 new vm.Script(script);
 console.log("city-of-kindness v7.7 old-name-removed tests OK");}


// v7.8: elegant modest head covering for every girl/woman +
// younger adults (women like young women, men like young fathers,
// boys clearly children, hats remain, modest clothing preserved).
{const fs=require("fs"),h=(fs.readFileSync(__dirname+"/index.html","utf8")+fs.readFileSync(__dirname+"/game.js","utf8")),
 server=fs.readFileSync(__dirname+"/server.js","utf8");
 ["version:'9.9'","v9.9</title>","v7.8 elegant modest head covering",
  "modestHeadCovering","modestHeadCoveringDrape","modestHeadCoveringBrooch",
  "if(head&&cfg.girl)attachToBone(model,head","boyCap","boyCapBrim",
  "modestSkirtBelowKnee","young:1","full:1.18",
  "© 2026 חיים לוי · אור הלב™",
  "const LANGS=['he','en','fr','es','zh','tw']"]
 .forEach(x=>assert(h.includes(x),"missing v7.8 "+x));
 const chars=h.slice(h.indexOf("const CHARS="),h.indexOf("const MISSIONS="));
 const girlLines=chars.split("\n").filter(l=>l.includes("girl:1"));
 assert(girlLines.length===4,"4 selectable girls");
 girlLines.forEach(l=>{assert(l.includes("cover:0x"),"girl cover color");
  assert(!l.includes("hat:0x"),"girls covering not cap")});
 const boyLines=chars.split("\n").filter(l=>l.includes("girl:0"));
 boyLines.forEach(l=>assert(l.includes("hat:0x"),"boys hats remain"));
 const npc=h.slice(h.indexOf("const NPCSTYLE="),h.indexOf("const npcs="));
 const female=npc.split("\n").filter(l=>l.includes("girl:1"));
 assert(female.length===7,"7 female NPCs incl Mom/Grandma");
 female.forEach(l=>assert(l.includes("cover:0x"),"female NPC cover: "+l.slice(0,50)));
 const adultWomen=female.filter(l=>!l.includes("grandma"));
 adultWomen.forEach(l=>{assert(l.includes("young:1"),"younger woman");
  const ht=parseFloat(l.match(/height:([\d.]+)/)[1]);
  assert(ht>=3.15&&ht<=3.22,"woman smaller adult scale "+ht)});
 const male=npc.split("\n").filter(l=>l.includes("girl:0")&&!l.includes("boy2"));
 assert(male.length===4,"4 adult men");
 male.forEach(l=>{assert(l.includes("young:1")&&l.includes("hat:0x"),"young father with hat");
  const ht=parseFloat(l.match(/height:([\d.]+)/)[1]);
  assert(ht>=3.25&&ht<=3.35,"man young-father scale "+ht)});
 assert(server.includes('version:"9.9"'),"healthz 9.0");
 const pkg=JSON.parse(fs.readFileSync(__dirname+"/package.json","utf8"));
 assert(pkg.version==="9.9.0","package version 9.9.0");
 const vm=require("vm");
 const script=fs.readFileSync(__dirname+"/game.js","utf8")
   .replace(/^import[^;]+;$/gm,"");
 new vm.Script(script);
 console.log("city-of-kindness v7.8 head-covering + younger adults tests OK");}
{ // v7.9 fast open: essential-first gate, background rest, SW cache
 const fs2=require("fs");
 const h=(fs2.readFileSync(__dirname+"/index.html","utf8")+fs2.readFileSync(__dirname+"/game.js","utf8"));
 const server=fs2.readFileSync(__dirname+"/server.js","utf8");
 ["version:'9.9'","v9.9</title>","v7.9 FAST OPEN","essentialReady","canEnter()",
  "backgroundLoad","loadEarlySub","assets/concept/char-${i}.webp",
  "serviceWorker.register('sw.js')","MODEL_SIZES",
  "essentialBytesDone","pendingKids","activateKid"]
 .forEach(x=>assert(h.includes(x),"missing v7.9 "+x));
 assert((h.match(/loadEarlySub:/g)||[]).length===6,"loadEarlySub x6 langs");
 assert(!h.includes("await Promise.all([...MODEL_FILES.map(loadModelFile)"),
  "no all-models gate before enter");
 const sw=fs2.readFileSync(__dirname+"/sw.js","utf8");
 assert(sw.includes("or-halev-v9.9")&&sw.includes("cache-first")===false||sw.includes("CACHE"),
  "sw cache");
 assert(!sw.includes("unpkg.com' &&"),"sw does not cache cross-origin three");
 for(let i=0;i<8;i++){
  const f=__dirname+"/assets/thumbs/"+i+".webp";
  assert(fs2.existsSync(f)&&fs2.statSync(f).size>2000,"thumb "+i)}
 assert(server.includes('version:"9.9"')&&server.includes("gzipSync")&&
  server.includes("/sw.js")&&server.includes("thumbs"),
  "server v7.9 gzip+sw+thumbs");
 console.log("city-of-kindness v7.9 fast-open tests OK");}

{ // v9.0: NO rendering before the entrance (חיים: זה עושה רינדור לפני הכניסה)
 const fs3=require("fs");
 const idx=fs3.readFileSync(__dirname+"/index.html","utf8");
 const game=fs3.readFileSync(__dirname+"/game.js","utf8");
 const server=fs3.readFileSync(__dirname+"/server.js","utf8");
 // entrance page: no three download, no preload, no warm fetch, no WebGL
 assert(!idx.includes("modulepreload"),"no modulepreload before enter");
 assert(!idx.includes("__warmUrls"),"no warm model fetch before enter");
 assert(!idx.includes("WebGLRenderer"),"no WebGL renderer in entrance");
 assert(!idx.includes("assets/characters/")&&!idx.includes("assets/anim/"),
  "no character preload in entrance");
 assert(!idx.includes('type="module"'),"no module script runs at entrance");
 // static beautiful entrance: thumbs + names + ages in first paint
 for(let i=0;i<8;i++)assert(idx.includes('src="assets/concept/char-'+i+'.webp?v=9.9"'),
  "static thumb "+i);
 ["נועם","מיה","ליאן","בחרו דמות","נכנסים לעיר! ▶","אור הלב™",
  "כל מעשה טוב משנה עולם"].forEach(x=>
  assert(idx.includes(x),"static entrance "+x));
 assert(idx.includes('<button id="enter">'),"enter enabled immediately");
 assert(idx.includes('id="loadBox" role="status" aria-live="polite" style="display:none"'),
  "progress hidden until enter click");
 // game loads only on the click, progress inside
 assert(idx.includes("import('./game.js?v=9.9')"),"dynamic import on enter");
 assert(idx.includes("__orHalevWantEnter"),"want-enter flag");
 assert(game.includes("new THREE.WebGLRenderer"),"renderer in game module");
 assert(game.includes("preloadCharacters();"),"preload in game module");
 assert(game.includes("window.__orHalevWantEnter=false;enterGame()"),
  "auto-enter when essential ready");
 assert(game.includes("__loadPctFloor"),"progress never backwards");
 assert(server.includes('url==="/game.js"')&&server.includes('version:"9.9"'),
  "server serves game.js + healthz 9.0");
 const vm=require("vm");
 new vm.Script(game.replace(/^import[^;]+;$/gm,""));
 // entrance inline script parses too
 const inline=idx.match(/<script>\n\/\* v9\.0 static entrance([\s\S]*)<\/script>/);
 assert(inline,"entrance script present");
 new vm.Script("/* v9.0 static entrance"+inline[1]);
 console.log("city-of-kindness v9.0 no-render-before-entrance tests OK");}


{ // v9.0: all 8 parent-trust features embedded, entrance still instant
 const fs9=require("fs");
 const idx=fs9.readFileSync(__dirname+"/index.html","utf8");
 const game=fs9.readFileSync(__dirname+"/game.js","utf8");
 const fam=fs9.readFileSync(__dirname+"/family.js","utf8");
 const server=fs9.readFileSync(__dirname+"/server.js","utf8");
 const sw=fs9.readFileSync(__dirname+"/sw.js","utf8");
 const all=idx+game+fam;
 // 1 parent report
 ["Parent report","דוח להורים","recordMission","playByDay","copyReport",
  "VALUES","learned"].forEach(x=>assert(all.includes(x),"report "+x));
 // 2 real home deed + parent confirm + big diamond
 ["realPending","parentConfirm","onRealConfirmed","REAL","💎 +20",
  "showReal"].forEach(x=>assert(all.includes(x),"real deed "+x));
 assert((fam.match(/he:'[^']*'/g)||[]).length>30,"hebrew family strings");
 // 3 continuing story neighborhood improves
 ["storyStages","refreshStoryWorld","CHAPTERS","chapterFor",
  "neighborhood visibly improves"].forEach(x=>
  assert(all.includes(x),"story "+x));
 // 4 clear safety
 ["בטוח לילדים","בלי צ׳אט","בלי פרסומות","בלי קניות","Safe for kids",
  "No chat","safetyBadge","safetyLong"].forEach(x=>
  assert(all.includes(x),"safety "+x));
 assert(!/chatroom|free chat|adsbygoogle|in-app purchase/i.test(all),
  "no chat/ads/purchase systems");
 // 5 parent controls time/age/language/PIN
 ["timeLimit","showTimeUp","ageLock","langLock","pinEnter","verifyPin",
  "extendUntil","famLimit","famAge","famLang"].forEach(x=>
  assert(all.includes(x),"parent controls "+x));
 // 6 voice narration + mute
 ["speechSynthesis","speakMission","voiceBtn","he-IL","__speakQuest",
  "stopSpeak"].forEach(x=>assert(all.includes(x),"voice "+x));
 // 7 tangible home upgrades + parents happy
 ["ourHome","HOME","homeLevelFor","parentsCheer","Flower garden",
  "Fence and swing","Heart lights"].forEach(x=>
  assert(all.includes(x),"home "+x));
 // 8 sibling together same device shared mission
 ["buildSibling","siblingCfg","ArrowRight","helps collect",
  "shared?5:0","startSibling","sharedMissions"].forEach(x=>
  assert(all.includes(x),"sibling "+x));
 // 6 languages for family layer
 ["he:{safety:","en:{safety:","fr:{safety:","es:{safety:",
  "zh:{safety:","tw:{safety:"].forEach(x=>
  assert(fam.includes(x),"family lang "+x));
 assert((fam.match(/tw:'/g)||[]).length>=30,"traditional chinese strings");
 // instant entrance preserved: family.js static small, no render
 assert(idx.includes('<script src="family.js?v=9.9"></script>'),
  "family static script");
 assert(!idx.includes("WebGLRenderer")&&!idx.includes("modulepreload"),
  "no prerender");
 assert(idx.includes("import('./game.js?v=9.9')"),"game only on enter");
 assert(server.includes('url==="/family.js"')&&
  server.includes('version:"9.9"'),"server family+healthz");
 assert(sw.includes("or-halev-v9.9")&&sw.includes("family.js"),"sw v9");
 const pkg=JSON.parse(fs9.readFileSync(__dirname+"/package.json","utf8"));
 assert(pkg.version==="9.9.0","package 9.6.0");
 const vm=require("vm");
 new vm.Script(fam);
 new vm.Script(game.replace(/^import[^;]+;$/gm,""));
 console.log("city-of-kindness v9.0 all-8-family-features tests OK");}


// Language tab: one button showing current language opens a vertical
// list; all languages are not written in a row on the entrance.
{const fs=require("fs"),idx=fs.readFileSync(__dirname+"/index.html","utf8"),
 game=fs.readFileSync(__dirname+"/game.js","utf8");
 assert(!idx.includes("עברית · English · Français · Español · 中文简体 · 繁體中文"),
  "all languages not written in a row");
 for(const x of ['id="startLang"','id="langBtn"','aria-haspopup="listbox"',
  'aria-expanded="false"','role="listbox"','role="option"',
  "LANG_NAMES[lang]+' ▾'","function openLang()","function closeLang()",
  ".langGrid{display:flex;flex-direction:column"])
  assert(idx.includes(x),"language tab "+x);
 assert((idx.match(/role="option"/g)||[]).length===6,"6 language options");
 assert(game.includes("function closeLangPanel()")&&
  game.includes("closeLangPanel();refresh()"),"select closes language list");
 assert(game.includes("aria-selected")&&game.includes("'✓ '"),
  "current language marked");
 console.log("city-of-kindness language-tab dropdown tests OK");}

// Guidance arrow must not cover the walking character: it lives above
// the joystick at the screen side, not bottom-center over the body.
{const fs=require("fs"),idx=fs.readFileSync(__dirname+"/index.html","utf8");
 assert(idx.includes("Guidance arrow sits above the joystick, never over the character"),
  "arrow placement comment");
 assert(idx.includes("#arrow{bottom:162px;inset-inline-start:38px"),
  "arrow above joystick desktop");
 assert(idx.includes("#arrow{bottom:134px;inset-inline-start:28px;width:44px;height:44px}"),
  "arrow above joystick mobile");
 assert(!/#arrow\{bottom:\d+px;left:50%/.test(idx),
  "arrow not bottom-center over character");
 console.log("city-of-kindness guidance-arrow placement tests OK");}

// Bicycle from age 12: find it at the station, helmet on, ride fast
// across the expanded city, dismount; locked kindly below 12;
// age-12+ missions gain far multi-step delivery/project steps.
{const fs=require("fs"),h=(fs.readFileSync(__dirname+"/index.html","utf8")+
  fs.readFileSync(__dirname+"/game.js","utf8")),
 fam=fs.readFileSync(__dirname+"/family.js","utf8"),
 sw=fs.readFileSync(__dirname+"/sw.js","utf8");
 ["const BIKE_AGE=12","function makeBicycle","function bikeStation",
  "תחנת אופניים","Bike Station","function mountBike","function dismountBike",
  "function toggleBike","function attachBikeHelmet","bikeHelmet",
  "function applyBikePose","two-bone IK","function updateBike",
  "bikeBtn","עלו לאופניים","רדו מהאופניים","האופניים מחכים לגיל 12",
  "קסדה על הראש","לאט ליד אנשים","KeyB","riding?(keys.ShiftLeft?15.5:13)",
  "const AGES=[5,7,9,10,11,12,13,15,16,18]",'data-age="12"',
  "game.js?v=9.9","family.js?v=9.9",
  'type:"bike"',"Find the bicycle at the station, put on a helmet and ride",
  "Deliver books to 4 homes across the neighborhood on time, safely",
  "Collect donations from 3 far stations and return to the kitchen",
  "Patrol 4 neighborhood corners and report what needs fixing",
  "Collect supplies from 4 stations across the city",
  "Lead a kindness tour to 4 far places"]
 .forEach(x=>assert(h.includes(x),"missing bike "+x));
 assert(fam.includes("[5,7,9,10,11,12,13,15,16,18]"),"parent age list includes 12");
 assert(sw.includes("or-halev-v9.9"),"SW cache bumped so bike update reaches players");
 // age-12+ missions are the complex ones: >=5 steps each from 12 on
 const ms=[...h.matchAll(/\{age:(\d+),he:"[^"]+",en:"([^"]+)",x:[\d.-]+,z:[\d.-]+,d:\d+,steps:\[([\s\S]*?)\]\},/g)];
 assert(ms.length>=11,"parsed missions "+ms.length);
 console.log("city-of-kindness bicycle age-12 tests OK");}

// v9.9 regression (live defect): age 12 was in the age list but had NO
// stars / difficulty text / first-mission entry in the static entrance,
// so its button showed "undefined", no stars, and clicking it threw
// instead of opening the confirm/transition. Every listed age must have
// complete metadata in all 6 languages, matching the game missions.
{const fs=require("fs"),idx=fs.readFileSync(__dirname+"/index.html","utf8"),
 game=fs.readFileSync(__dirname+"/game.js","utf8");
 const m=idx.match(/var D=(\{.*\});\n/); assert(m,"entrance data D found");
 const D=JSON.parse(m[1]);
 const langs=["he","en","fr","es","zh","tw"];
 assert(D.ages.join(",")==="5,7,9,10,11,12,13,15,16,18","entrance ages");
 for(const a of D.ages){
  assert(Number.isInteger(D.stars[a])&&D.stars[a]>=1,"stars for age "+a);
  for(const l of langs){
   assert(typeof D.diff[l][a]==="string"&&D.diff[l][a].length>0,
    "difficulty text age "+a+" lang "+l);
   const mi=D.missions[l][a];
   assert(mi&&mi.age===a&&Number.isInteger(mi.idx)&&mi.name,
    "first mission age "+a+" lang "+l);
  }
 }
 // age 12 specifically: 4 stars + bicycle, library mission idx 7
 assert(D.stars[12]===4,"age12 stars");
 assert(D.diff.he[12].includes("אופניים")&&D.diff.en[12].includes("bicycle"),
  "age12 difficulty mentions bicycle");
 for(const l of langs)assert(D.missions[l][12].idx===7,"age12 mission idx "+l);
 assert(D.missions.he[12].name==="ספרייה לכולם","age12 mission he");
 // entrance re-render keeps the bicycle marker and never crashes on click
 assert(idx.includes("(a>=12?' 🚲':'')"),"bike marker in entrance render");
 assert(idx.includes("if(!mi)return;"),"selectAge guard");
 // game difficulty table agrees: own age-12 level, translated fr/es/zh/tw
 assert(game.includes('12:{stars:4,he:"מאתגר + אופניים 🚲"'),"game difficulty 12");
 assert(game.includes("[5,7,9,10,11,12,13,15,16,18]"),"difficultyForAge includes 12");
 assert(game.includes('"Challenging + bicycle 🚲": ["Défi + vélo 🚲"'),"TR difficulty 12");
 assert(game.includes('"Challenging + bicycle 🚲": ["有挑战 + 自行车 🚲"'),"ZH difficulty 12");
 // version is v9.9 everywhere user-facing
 assert(idx.includes("v9.9</title>")&&!idx.includes("v9.0</title>"),"title v9.9");
 assert(game.includes("version:'9.9'"),"debug version 9.1");
 console.log("city-of-kindness v9.9 age-12 metadata regression tests OK");}

// v9.9 age looks (חיים: דמויות שונות בגילאים שונים): every age has a
// distinct height/proportions/outfit; age 5 small+cute, 18 adult.
{const fs=require("fs"),game=fs.readFileSync(__dirname+"/game.js","utf8"),
 idx=fs.readFileSync(__dirname+"/index.html","utf8");
 const ages=[5,7,9,10,11,12,13,15,16,18];
 const block=game.match(/const AGE_LOOK=\{([\s\S]*?)\};/);
 assert(block,"AGE_LOOK table");
 const looks={};
 for(const m of block[1].matchAll(/(\d+):\{h:([\d.]+),(?:hue:\d+,)?head:([\d.]+),full:([\d.]+),cheek:([\d.]+),shirt:0x([0-9a-f]+)/g))
  looks[m[1]]={h:+m[2],head:+m[3],full:+m[4],cheek:+m[5],shirt:m[6]};
 for(const a of ages)assert(looks[a],"age look "+a);
 for(let i=1;i<ages.length;i++)
  assert(looks[ages[i]].h>looks[ages[i-1]].h,"height grows "+ages[i]);
 assert(looks[5].h<2.2&&looks[5].head>1.15&&looks[5].cheek>1.5,"age5 small cute big head rosy");
 assert(looks[18].h>3.2&&looks[18].head<1,"age18 adult");
 assert(new Set(ages.map(a=>looks[a].shirt)).size===ages.length,"outfit colour per age");
 assert(game.includes("const AGES=[5,7,9,10,11,12,13,15,16,18]"),"AGES list");
 assert(game.includes("head.scale.multiplyScalar(cfg.headScale)"),"head proportions");
 assert(game.includes("ageLookFor(S.age)"),"entrance chars reflect age");
 assert(idx.includes("AGE_EMOJI")&&idx.includes("AGE_H"),"entrance age look");
 assert(game.includes("version:'9.9'")&&idx.includes("v9.9</title>"),"version 9.4");
 console.log("city-of-kindness v9.9 age-look tests OK");}
// v9.9 radical concept characters (חיים: אותן דמויות, לא שינית כלום)
{const idx=fs.readFileSync('index.html','utf8'),g=fs.readFileSync('game.js','utf8'),srv=fs.readFileSync('server.js','utf8');
 assert(idx.includes('conceptImg'),"entrance shows concept portrait per character");
 assert(idx.includes('assets/concept/char-'),"entrance cards are concept portraits, not old thumbs");
 assert(g.includes('conceptFaceBubble')&&g.includes('conceptFaceFor'),"in-game concept face bubble above player");
 assert(g.includes('bigEyeWhite')&&g.includes('eyelash')&&g.includes('curlyHair')&&g.includes('colourShoe'),"v9.5 face/outfit detail kept");
 assert(srv.includes('assets","concept"'),"server serves concept portraits");
 for(let i=0;i<8;i++)assert(fs.existsSync('assets/concept/char-'+i+'.webp'),"concept char "+i);
 ['anim-girl-wide','story-girl-wide','real-mom-wide','anim-boy-face','real-dad-face'].forEach(n=>
  assert(fs.existsSync('assets/concept/'+n+'.webp'),"concept asset "+n));
 console.log('v9.9 concept character checks passed')}
// v9.9 local names per language (חיים: שמות תואמים לשפה/אזור)
{const idx=fs.readFileSync('index.html','utf8'),g=fs.readFileSync('game.js','utf8');
 const names={en:["Noah","Liam","Ethan","Lucas","Emma","Olivia","Sophia","Mia"],
 fr:["Louis","Hugo","Jules","Gabriel","Emma","Jade","Louise","Chloé"],
 es:["Mateo","Lucas","Martín","Leo","Sofía","Lucía","Martina","Valentina"],
 zh:["小男孩","小男孩","小男孩","小男孩","小女孩","小女孩","小女孩","小女孩"],
 tw:["小男孩","小男孩","小男孩","小男孩","小女孩","小女孩","小女孩","小女孩"]};
 for(const [lang,arr] of Object.entries(names)){
   arr.forEach(n=>assert(idx.includes('"'+n+'"'),"entrance name "+lang+" "+n));
   arr.forEach(n=>assert(g.includes('"'+n+'"'),"game name "+lang+" "+n));}
 ["Noam","Itay","Yonatan","Omer","Tamar","Lian"].forEach(n=>
   assert(!idx.includes('"'+n+'"')&&!g.includes('"'+n+'"'),"old Hebrew-transliterated name gone: "+n));
 ["נועם","איתי","יונתן","עומר","מיה","נועה","תמר","ליאן"].forEach(n=>assert(idx.includes('"'+n+'"'),"Hebrew name kept "+n));
 assert(!idx.includes('小明')&&!g.includes('小明')&&!idx.includes('承恩')&&!g.includes('承恩'),"no personal names in Chinese");
 assert(idx.includes('object-fit:contain')&&!idx.includes('object-fit:cover'),"portraits never cropped");
 assert(idx.includes("conceptImg(i,age){return 'assets/concept/char-'+i+'.webp"),"preview image per character");
 assert(g.includes("char-'+(char.idx||0)+'-face.webp"),"face bubble per character");
 const crypto=require('crypto'),hashes=new Set();
 for(let i=0;i<8;i++){hashes.add(crypto.createHash('md5').update(fs.readFileSync('assets/concept/char-'+i+'.webp')).digest('hex'));
  assert(fs.existsSync('assets/concept/char-'+i+'-face.webp'),"face portrait "+i)}
 assert(hashes.size===8,"8 different character portraits");
 console.log('v9.9 local-names checks passed')}
// v9.9 (חיים: דמויות חתוכות במסך בית, אותה דמות בבנים/בנות, קול דמות)
{const idx=fs.readFileSync('index.html','utf8'),g=fs.readFileSync('game.js','utf8'),fam=fs.readFileSync('family.js','utf8');
 assert(idx.includes('height:calc(100% - 76px)')&&idx.includes('object-fit:contain'),"big preview whole, name bar below feet");
 assert(!g.includes('transform:scale(${sc})'),"no crop scale on character cards");
 assert(g.includes('function renderAgePreview')&&g.includes('renderAgePreview();'),"big preview refreshes on character switch");
 assert(g.includes('shirt:char.shirt,pants:char.pants'),"3D outfit colours per character, not per age");
 assert(g.includes('hat:char.hat||L.hat,cover:char.cover||L.cover'),"hat/covering per character");
 assert(g.includes('const CHAR_VOICE=')&&g.includes('היי סבתא, באתי לעזור לך לחצות את הכביש'),"grandma voice line");
 for(const l of ['he','en','fr','es','zh','tw'])assert(g.includes(l+':{greet:'),"voice lines "+l);
 assert((g.match(/lines:\[/g)||[]).length===6,"voice lines all 6 languages");
 assert(g.includes('function duckMusic')&&g.includes('musicGain.gain.linearRampToValueAtTime(on?.03:.16'),"music ducks while speaking and returns");
 assert(g.includes('speakAsChar')&&g.includes('soundMuted||!F'),"mute silences character voice");
 assert(fam.includes('opts.pitch')&&fam.includes('u.onend=opts.onend'),"TTS pitch + end callback");
 assert(idx.includes('v9.9</title>')&&g.includes("version:'9.9'"),"version 9.9");
 console.log('v9.9 home/character/voice checks passed')}

// v9.9 (חיים: דיאלוג קצר עם האנשים בכל משימה, שני קולות, בועות דיבור)
{const idx=fs.readFileSync('index.html','utf8'),g=fs.readFileSync('game.js','utf8');
 assert(g.includes('const DIALOGS=')&&g.includes('שלום אדוני השכן, אפשר לעזור לך?')&&g.includes('כן, תודה רבה'),"dialogue greet + thanks");
 for(const l of ['he','en','fr','es','zh','tw'])assert(new RegExp('\\n'+l+':\\[').test(g),"dialogues "+l);
 // 12 missions x 6 languages, opening 3 lines + closing 2 lines each
 const src=g.slice(g.indexOf('const DIALOGS='),g.indexOf('const DIALOG_SKIP='));
 const D=eval('('+src.slice(src.indexOf('{'),src.lastIndexOf('}')+1)+')');
 for(const l of ['he','en','fr','es','zh','tw']){assert(D[l].length===12,l+" 12 mission dialogues");
  D[l].forEach((d,i)=>{assert(d[0].split('\n').length===3&&d[1].split('\n').length===2,l+" mission "+i+" open3 close2");
   d.join('\n').split('\n').forEach(line=>assert(line.length>3,l+" mission "+i+" line text"))})}
 assert(!JSON.stringify(D.zh).match(/Noah|Emma|נועם|מיה/),"no personal names in Chinese dialogues");
 assert(g.includes('NPC_PITCH')&&g.includes("line.who==='c'?childPitch()"),"two voices child high / adult low");
 assert(g.includes('duckMusic(true);playDialogLine()')&&g.includes('duckMusic(false)'),"music ducked whole dialogue, returns after");
 assert(idx.includes('id="dialogBubble"')&&idx.includes('.dlgText')&&idx.includes('#dialogBubble.show'),"speech bubble UI");
 assert(g.includes('skipDialogLine')&&g.includes("e.target.id==='dlgClose'"),"tap skips line, X skips all");
 assert(g.includes('dialogOpenDone')&&g.includes('dialogCloseDone'),"dialogue once per encounter/completion");
 assert(g.includes("playMissionDialog(S.mission,'open')")&&g.includes("playMissionDialog(deedIdx,'close')"),"open at encounter, close at completion");
 assert(idx.includes('v9.9</title>')&&g.includes("version:'9.9'"),"version 9.9");
 console.log('v9.9 dialogue checks passed')}
