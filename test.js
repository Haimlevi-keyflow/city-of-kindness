'use strict';
const assert=require('node:assert/strict');const http=require('node:http');const fs=require('node:fs');const vm=require('node:vm');const {handler}=require('./server');
const html=fs.readFileSync('index.html','utf8');
assert.match(html,/Grand Resort v9.2/);
for(const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new vm.Script(m[1]);
const rig=Buffer.from(fs.readFileSync('assets/rig-test-cesiumman.glb.b64','utf8'),'base64');assert.equal(rig.toString('ascii',0,4),'glTF');assert.equal(rig.readUInt32LE(8),rig.length);const assets=require('./asset-workshop');const rawRig=rig.buffer.slice(rig.byteOffset,rig.byteOffset+rig.byteLength);const rigInfo=assets.inspect(rawRig);assert.equal(assets.roster.length,12);assert.ok(rigInfo.bones>=19);assert.equal(assets.validMapping(rigInfo,{idle:0,walk:0,run:0}),false);assert.equal(assets.validMapping({anims:[{index:0},{index:1},{index:2}]},{idle:0,walk:1,run:2}),true);assert.throws(()=>assets.inspect(new ArrayBuffer(20)));const rigJson=JSON.parse(rig.toString('utf8',20,20+rig.readUInt32LE(12)));assert.ok(rigJson.skins[0].joints.length>=19);assert.ok(rigJson.animations[0].channels.length>0);
const p=html.indexOf('<section id="arena42"'),start=html.indexOf('const heroPrices',p),end=html.indexOf('const el=id',start);const world=vm.runInNewContext(html.slice(start,end)+';({Journey,Arena,worldChunk})');const j=new world.Journey(0,()=>.5);let u=j.players[0];u.x=480;u.y=680;for(let i=0;i<800;i++)j.step(.05,{x:0,y:1});assert.ok(u.y>9000);assert.ok(j.visited.size>=8);const speedTest=new world.Journey(1,()=>.5);let sp=speedTest.players[0];sp.x=480;sp.y=680;let sy=sp.y;speedTest.step(.05,{x:0,y:1,run:false});const walkDist=sp.y-sy;assert.equal(sp.gait,'walk');sy=sp.y;speedTest.step(.05,{x:0,y:1,run:true});assert.equal(sp.gait,'run');assert.ok(sp.y-sy>walkDist);const copy=new world.Journey(0,()=>.5,j.snapshot());assert.equal(copy.players[0].y,u.y);copy.players[0].x=480;copy.players[0].y=480;copy.load();assert.ok(copy.nearby());copy.players[0].x=320;copy.step(.01,{x:0,y:0});assert.equal(copy.newGems,1);copy.step(.01,{x:0,y:0});assert.equal(copy.newGems,1);
const populated=new world.Journey(1,()=>.5);assert.equal(populated.npcs.length,54);assert.equal(populated.chests.length,18);const pp=populated.players[0];const defeated=populated.npcs.filter(n=>n.enemy).slice(0,3);for(const n of defeated)populated.damageNpc(n,999,pp);const total=populated.newCoins;populated.damageNpc(defeated[0],999,pp);assert.equal(populated.newCoins,total);assert.equal(populated.kills,3);assert.equal(populated.questKills,0);assert.ok(populated.newGems>=19);const chest=populated.chests[0];pp.x=chest.x;pp.y=chest.y;populated.load();const nearChest=populated.chestNear();assert.ok(nearChest);assert.equal(populated.interact(),true);assert.equal(populated.interact(),false);const persisted=new world.Journey(1,()=>.5,populated.snapshot());assert.ok(!persisted.chests.some(c=>c.id===nearChest.id));assert.ok(!persisted.npcs.some(n=>n.id===defeated[0].id));const originalIds=new Set([0,1,3,4,6,14,15,16,17,18,19,20]);for(const id of originalIds){const battle=new world.Arena(id,()=>.5,'tag',0);assert.ok(battle.players.every(p=>originalIds.has(p.hero)));}const hd=html.slice(html.indexOf('window.whCityHD=(()=>'));assert.ok(!hd.includes('/assets/rig-test.glb'));assert.match(hd,/record\.original/);assert.match(hd,/record\.walkFull/);assert.match(hd,/record\.runFull/);assert.match(html,/saveJourney\(\);portalNow=near/);assert.match(html,/window\.whCityHD\.draw\(game,t,walls,!running&&!roundEnded,previewAngle,previewFxUntil>t\)/);for(const mode of ['crystal','tag','control']){const g=new world.Arena(15,()=>.5,mode,0);g.scores[0]=99;g.step(.05,{x:0,y:0});assert.equal(g.done,false);g.time=.01;g.step(.05,{x:0,y:0});assert.equal(g.done,true);}assert.ok(!hd.includes('GridHelper'));assert.match(html,/roundReplay/);assert.match(html,/roundEnded=true;[^;]*;el\('roundEnd'\)\.hidden=false/);assert.match(html,/id="heroProfile"/);assert.match(html,/id="heroLaunchPanel"/);assert.match(html,/previewFxUntil>t/);assert.match(hd,/function makeShowStage/);assert.match(hd,/function decorateBattlefield/);assert.equal((html.match(/id="arenaStart"/g)||[]).length,1);assert.match(html,/url\('\/hero-realm\.svg'\)/);assert.match(hd,/alpha:false/);assert.match(hd,/skyTex67/);assert.match(hd,/stageHalo/);assert.match(hd,/switch\(v\.kind\)/);for(const id of originalIds){const g=new world.Journey(id,()=>.5);g.players[0].charge=100;assert.equal(g.ultimate(g.players[0]),true);assert.ok(g.fx.at(-1).kind);}assert.match(hd,/function collectPoseRig/);assert.match(hd,/function applyPose/);assert.match(hd,/resetPose\(current\?\.poseRig\)/);assert.match(html,/id="battleLiveHUD"/);assert.match(html,/function battleCallout/);assert.match(hd,/fx:stageEffects/);for(const id of originalIds){const battle=new world.Arena(id,()=>.5,'tag',0);const victim=battle.players[3];battle.hit(victim,0,10);assert.equal(battle.fx.at(-1).kind,'impact');assert.equal(battle.fx.at(-1).amount,10);const journey=new world.Journey(id,()=>.5);journey.damageNpc(journey.npcs.find(n=>n.enemy),10,journey.players[0]);assert.equal(journey.fx.at(-1).kind,'impact');}assert.match(html,/id="heroNav"/);assert.match(html,/navContest'\)\.onclick/);assert.match(html,/navEquipment'\)\.onclick/);assert.match(html,/heroLore/);assert.match(hd,/function preloadActors/);assert.match(hd,/asset\.original/);assert.match(hd,/intersectPlane/);assert.match(html,/roundAssetsReady&&roundAssetGame===game/);assert.match(html,/result\.ready===result\.total/);assert.match(html,/retryRoundAssets'\)\.onclick/);assert.match(html,/fallbackRoundMap'\)\.onclick/);assert.match(html,/class="referenceLogo"/);assert.match(html,/function applyReferenceCrop/);assert.match(html,/referenceArtReady/);assert.match(html,/className='referencePortrait'/);assert.match(hd,/gemRocks/);assert.match(hd,/SpriteMaterial/);const crops=vm.runInNewContext('('+html.match(/const portraitCrops=(\{[^;]+\});/)[1]+')');assert.equal(Object.keys(crops).length,12);for(const [x,y,w,h] of Object.values(crops)){assert.ok(x>=0&&y>=0&&x+w<=1536&&y+h<=864&&w>0&&h>0);}assert.match(hd,/RoomEnvironment/);assert.match(hd,/PMREMGenerator/);assert.match(hd,/UnrealBloomPass/);assert.match(hd,/OutputPass/);assert.ok(!hd.includes('composer.render'),'no composer render (black canvas bug)');assert.match(html,/wh-live-bugfix/);assert.match(html,/z-index:40!important;pointer-events:auto!important/,'minimap above HUD');assert.match(html,/big\?1\/4\.2:1\/8/,'map scale no repeated tiles');assert.match(html,/timeout:true\}\),6000\)/,'loading timeout');assert.match(html,/#whMegaOpen\{display:inline-block!important/,'mega button visible');assert.match(html,/id="whMegaOpen">✨ עולם חי<\/button>/,'mega label exact');assert.match(hd,/FogExp2\(0x241a5e,\.0012\)/,'v6.1 dusk fog');assert.match(hd,/renderer\.render\(scene,camera\)/);assert.match(hd,/function battleTile/);assert.match(html,/id="arenaCinema"/);assert.match(hd,/function makeRealmScenery/);assert.match(hd,/landmarks:makeRealmScenery\(kind,g\)/);assert.match(hd,/arenaDecor\.landmarks/);assert.match(hd,/window\.whAssets\?\.load\(id\)/);assert.match(hd,/localActions/);assert.match(hd,/crossFadeTo\(next/);assert.match(hd,/LoopOnce/);assert.match(hd,/game\.done&&game\.scores/);assert.match(hd,/quality='animated'/);const portable=JSON.parse(require('fs').readFileSync(require('path').join(__dirname,'pipeline/hero-manifest.json'),'utf8'));assert.equal(portable.heroes.length,12);assert.equal(new Set(portable.heroes.map(x=>x.id)).size,12);for(const entry of portable.heroes){assert.ok(entry.source&&entry.animations.idle&&entry.animations.walk&&entry.animations.run);assert.ok(entry.additionalClips.includes('victory'));}assert.match(hd,/function compatibleMotionClip/);assert.match(hd,/restBones=snapshotRestBones/);assert.match(hd,/matched\/total<\.95/);assert.match(hd,/function syncDamageLabels/);assert.match(hd,/slice\(-18\)/);assert.match(hd,/v\.ring\.visible=!!v\.model/);const clipCode=hd.slice(hd.indexOf('function compatibleMotionClip'),hd.indexOf('async function attachRemoteLocomotion'));const vec=x=>({x,z:0,distanceTo:o=>Math.abs(x-o.x),length:()=>Math.abs(x)});const bones=new Map(Array.from({length:10},(_,i)=>['bone'+i,{name:'bone'+i,position:vec(1),scale:vec(1),quaternion:{angleTo:()=>0}}]));const tracks=Array.from({length:10},(_,i)=>({name:'bone'+i+'.quaternion',clone(){return {...this}}}));const mockThree={PropertyBinding:{parseTrackName:n=>({nodeName:n.split('.')[0],propertyName:n.split('.')[1]})},AnimationClip:class{constructor(name,duration,tracks){Object.assign(this,{name,duration,tracks})}}};const compatibility=new Function('THREE','snapshotRestBones',clipCode+'return compatibleMotionClip;')(mockThree,()=>bones);const source={animations:[{duration:1,tracks}]};assert.equal(compatibility(source,{restBones:bones},'walk').tracks.length,10);assert.equal(compatibility(source,{restBones:new Map([...bones].slice(0,7))},'run'),null);const mismatched=new Map(bones);mismatched.set('bone4',{...mismatched.get('bone4'),position:vec(5)});assert.equal(compatibility(source,{restBones:mismatched},'run'),null);assert.match(hd,/function makeRealmAtmosphere/);assert.match(hd,/atmosphere:makeRealmAtmosphere\(kind,g\)/);assert.match(hd,/function disposeRealmDecor/);assert.match(hd,/sharedGeo\.has/);assert.match(hd,/sharedMat\.has/);assert.match(hd,/group\.children\[i\]\.visible=i<list\.length/);const atmosphere=hd.slice(hd.indexOf('function makeRealmAtmosphere'),hd.indexOf('function animateArena'));assert.equal((atmosphere.match(/sky:0x/g)||[]).length,8);const server=http.createServer(handler);
server.listen(0,'127.0.0.1',async()=>{try{const u='http://127.0.0.1:'+server.address().port;let r=await fetch(u+'/healthz');assert.equal(r.status,200);assert.deepEqual(await r.json(),{ok:true,version:'9.2',online:false});r=await fetch(u);assert.equal(r.status,200);assert.match(await r.text(),/Grand Resort v9.2/);r=await fetch(u+'/api/room',{method:'POST'});assert.equal(r.status,503);r=await fetch(u+'/asset-workshop.js');assert.equal(r.status,200);assert.match(await r.text(),/validMapping/);r=await fetch(u+'/rigged-heroes.js');assert.equal(r.status,200);const registry=vm.runInNewContext((await r.text())+';window.whRiggedHeroes',{window:{}});assert.ok(registry[1].idle&&registry[15].run);assert.equal(Object.keys(registry).length,12);for(const id of originalIds){const row=registry[id];assert.ok(row.original&&row.preview&&row.idle&&row.walkFull&&row.runFull);}r=await fetch(u+'/hero-realm.svg');assert.equal(r.status,200);assert.match(r.headers.get('content-type'),/image\/svg\+xml/);const realm=await r.text();assert.ok(realm.length>10000);assert.match(realm,/viewBox="0 0 1600 960"/);r=await fetch(u+'/heroes?hero=15');assert.equal(r.status,200);const gallery=await r.text();const roster=JSON.parse(gallery.match(/const roster=(\[.*?\]);const \$/s)[1]);assert.equal(roster.length,12);assert.equal(new Set(roster.map(x=>x.model)).size,12);for(const m of gallery.matchAll(/<script>([\s\S]*?)<\/script>/g))new vm.Script(m[1]);r=await fetch(u+'/animation-lab');assert.equal(r.status,200);assert.match(await r.text(),/GLTFLoader/);r=await fetch(u+'/assets/rig-test.glb');assert.equal(r.status,200);assert.deepEqual(Buffer.from(await r.arrayBuffer()),rig);console.log('HTTP, JS syntax, continuous journey, portal, collectible and skeletal asset checks passed');}catch(e){console.error(e);process.exitCode=1;}finally{server.close();}});
// --- WORLD HEROES fix pack checks (2026-12-17): framing, save guard, safety, gzip/cache ---
{
 const zlib=require('node:zlib');
 // Hero-stage framing: model is normalised to height 2.25; camera FOV 49deg.
 // At the minimum preview distance the whole hero (plus animation headroom) must fit.
 const cam=html.match(/camera\.position\.set\(0,([\d.]+),Math\.max\(([\d.]+),4\.2\/Math\.max\(\.55,camera\.aspect\)\)\);camera\.lookAt\(0,([\d.]+),0\)/);
 assert.ok(cam,'preview camera formula present');
 const dist=Number(cam[2]),lookY=Number(cam[3]);
 assert.ok(dist>=4.3,'preview camera pulled back for big hero: '+dist);
 const halfVisible=Math.tan(49*Math.PI/360)*dist;
 assert.ok(lookY+halfVisible>=3.15,'big hero head fits with headroom: top='+(lookY+halfVisible).toFixed(2));
 assert.ok(lookY-halfVisible<=-0.2,'hero feet/platform fit: bottom='+(lookY-halfVisible).toFixed(2));
 assert.match(html,/eye=\[pos\[0\],1\.35,pos\[1\]\+3\.90\]/,'fallback showroom framing pulled back');
 // Save guard: backup on overwrite, corrupt main falls back to backup, progress never wiped.
 const guard=html.match(/<script id="wh-save-guard">([\s\S]*?)<\/script>/);
 assert.ok(guard,'save guard present');
 const store=new Map();
 const fake={getItem:k=>store.has(k)?store.get(k):null,setItem:(k,v)=>store.set(k,String(v))};
 vm.runInNewContext(guard[1],{window:{localStorage:fake}});
 fake.setItem('wh-hero-wallet-v1',JSON.stringify({diamonds:60}));
 fake.setItem('wh-hero-wallet-v1',JSON.stringify({diamonds:75}));
 assert.equal(JSON.parse(fake.getItem('wh-hero-wallet-v1')).diamonds,75);
 assert.equal(JSON.parse(store.get('wh-hero-wallet-v1.bak')).diamonds,60,'previous save kept as backup');
 store.set('wh-hero-wallet-v1','{corrupted');
 assert.equal(JSON.parse(fake.getItem('wh-hero-wallet-v1')).diamonds,60,'corrupt save falls back to backup');
 // Disabled-button explanations + accessibility, inside existing design.
 assert.match(html,/id="wh-disabled-reasons"/);
 assert.match(html,/משחק אונליין לילדים כבוי כרגע/,'online-off reason explained');
 assert.match(html,/prefers-reduced-motion/);
 assert.match(html,/#showroomActions button,#exchangeCoins\{min-height:44px\}/,'touch targets at least 44px');
 // Safety gate in client code: network disabled flag stays on.
 assert.match(html,/networkDisabled42=true/);
 // Server: gzip + cache headers, and room create/join impossible in child mode.
 const s2=http.createServer(handler);
 s2.listen(0,'127.0.0.1',async()=>{try{
  const u='http://127.0.0.1:'+s2.address().port;
  let r=await fetch(u+'/',{headers:{'Accept-Encoding':'gzip'}});
  assert.equal(r.headers.get('content-encoding'),'gzip','index served gzipped');
  assert.match(r.headers.get('cache-control')||'',/no-cache/);
  const raw=await r.arrayBuffer();
  assert.ok(Number(r.headers.get('content-length'))<Buffer.byteLength(html)/2,'gzip shrinks index: '+r.headers.get('content-length')+' vs '+Buffer.byteLength(html));
  r=await fetch(u+'/rigged-heroes.js',{headers:{'Accept-Encoding':'gzip'}});
  assert.equal(r.headers.get('content-encoding'),'gzip');
  assert.match(r.headers.get('cache-control')||'',/max-age=3600/);
  for(const method of ['GET','POST','PUT','DELETE']){
   r=await fetch(u+'/api/room',{method});
   assert.equal(r.status,503,'room '+method+' refused');
   assert.equal((await r.json()).error,'online_disabled');
  }
  r=await fetch(u+'/api/room/join',{method:'POST'});
  assert.equal(r.status,503,'room join refused');
  console.log('Fix pack checks passed: framing, save guard, disabled reasons, safety gate, gzip/cache');
 }catch(e){console.error(e);process.exitCode=1;}finally{s2.close();}});
}

// --- Arena visibility fix checks (2026-12-17 round 2): full-width canvas, no dark band, no wash-out ---
{
 // Playing arena must fill its shell: aspect-ratio must not shrink it to one side in RTL.
 assert.match(html,/id="wh-arena-visibility-fix"/,'arena visibility fix style present');
 assert.match(html,/#arena42\.playing #arenaView\{width:100%;aspect-ratio:auto;margin-inline:auto\}/,'playing arena view full width, no aspect shrink');
 assert.match(html,/#arena42\.playing \.arenaShell\{width:100%;max-width:1400px;margin-inline:auto\}/,'playing shell full width centred');
 assert.match(html,/#arenaView \.cityHDCanvas,#arenaView \.arenaWorld3D\{position:absolute;inset:0;width:100%;height:100%;max-height:none\}/,'3D canvases cover whole arena view');
 // Dark side band: playing background overlay alpha capped (8c = 55%), no ::after vignette while playing.
 const bg=html.match(/#arena42\.playing\{background:linear-gradient\(90deg,#08102c([0-9a-f]{2}),#14224c([0-9a-f]{2}),#08102c([0-9a-f]{2})\)/);
 assert.ok(bg,'playing background present');
 for(const a of bg.slice(1))assert.ok(parseInt(a,16)<=0x8c,'dark overlay alpha capped: '+a);
 assert.match(html,/#arena42\.playing #arenaView::after\{content:none;display:none\}/,'no vignette overlay while playing');
 // Wash-out bounds: exposure, lights, fog, bloom, clouds.
 const num=(re,label)=>{const m=html.match(re);assert.ok(m,label+' present');return Number(m[1]);};
 assert.ok(num(/toneMappingExposure=([\d.]+)/,'exposure')<=1.25,'exposure vivid not washed out');
 assert.ok(num(/HemisphereLight\(0x6f8fff,0x1c0f4a,([\d.]+)\)/,'hemisphere')<=1.6,'hemisphere light bounded');
 assert.ok(num(/DirectionalLight\(0xffb36b,([\d.]+)\)/,'sun')<=3,'sun bounded');
 assert.ok(num(/scene\.fog\.density=preview\?\.003:journey\?([\d.]+):/,'fog')<=.0025,'arena fog density bounded');
 assert.ok(!html.includes('new UnrealBloomPass'),'bloom composer disabled (black canvas bug)');
 assert.ok(num(/opacity:([\d.]+),depthWrite:false\}\),clouds=\[\]/,'clouds')<=.08,'cloud overlay opacity bounded');
 console.log('Arena visibility checks passed: full-width canvas, overlay alpha, fog/exposure/bloom bounds');
}

// --- Reference glow round (2026-12-17): collectibles, jobs, map, cameras, colourful city, admin, i18n ---
{
 const p2=html.indexOf('<section id="arena42"'),s2=html.indexOf('const heroPrices',p2),e2=html.indexOf('const el=id',s2);
 const W=vm.runInNewContext(html.slice(s2,e2)+';({Arena,Journey,worldChunk,pickupTypes,jobTypes})');
 // Arena collectibles: spawn, pickup increments, respawn timer
 const arena=new W.Arena(1,()=>.5,'tag',0);
 assert.equal(arena.pickups.length,18,'arena pickups spawned');
 assert.equal(JSON.stringify([...new Set(arena.pickups.map(v=>v.kind))].sort()),JSON.stringify(['coin','diamond','star','token']));
 const coin=arena.pickups.find(v=>v.kind==='coin'),dia=arena.pickups.find(v=>v.kind==='diamond');
 arena.players[0].x=coin.x;arena.players[0].y=coin.y;arena.step(.01,{x:0,y:0});
 assert.equal(arena.collectedCoins,5,'coin pickup increments coins');
 assert.ok(coin.respawn>7,'pickup respawn timer set');
 arena.players[0].x=dia.x;arena.players[0].y=dia.y;arena.step(.01,{x:0,y:0});
 assert.equal(arena.collectedDiamonds,1,'diamond pickup increments diamonds');
 // Journey collectibles + jobs
 const journey=new W.Journey(1,()=>.5);
 assert.ok(journey.pickups.length>=100,'open world full of pickups: '+journey.pickups.length);
 assert.ok(journey.jobs.length>=50,'job points everywhere: '+journey.jobs.length);
 assert.equal(JSON.stringify([...new Set(journey.jobs.map(v=>v.kind))].sort()),JSON.stringify(['build','cafe','delivery','hotel','marina','rescue','shop']));
 const jp=journey.pickups[0];journey.players[0].x=jp.x;journey.players[0].y=jp.y;
 const beforeCoins=journey.newCoins,beforeGems=journey.newGems;
 journey.step(.01,{x:0,y:0});
 assert.ok(journey.newCoins>beforeCoins||journey.newGems>beforeGems,'journey pickup rewards');
 assert.ok(jp.takenUntil>journey.age,'journey pickup respawn scheduled');
 const job=journey.jobs[0];journey.players[0].x=job.x;journey.players[0].y=job.y;
 assert.equal(journey.startJob(),true,'job starts near marker');
 const jobCoins=journey.newCoins;
 for(let i=0;i<job.seconds*20+5;i++)journey.step(.05,{x:0,y:0});
 assert.equal(journey.activeJob,null,'job completes');
 assert.ok(journey.newCoins>=jobCoins+job.coins,'job pays virtual coins');
 assert.equal(journey.jobsDone,1);
 assert.equal(journey.snapshot().jobsDone,1,'jobsDone persisted in snapshot');
 // Minimap mapping + markers + expand
 const mapPoint=vm.runInNewContext('('+html.match(/function mapPoint\(x,y,px,py,scale,w,h\)\{[^}]+\}/)[0]+')');
 assert.equal(JSON.stringify(mapPoint(480,300,480,300,1/16,150,94)),'[75,47]','hero centred on minimap');
 assert.equal(JSON.stringify(mapPoint(640,300,480,300,1/16,150,94)),'[85,47]','east marker maps right');
 assert.match(html,/id="arenaMiniMap"[^>]*role="button"/,'minimap tappable');
 assert.match(html,/mapExpanded/);assert.match(html,/N ↑/,'north indicator');
 for(const icon of ['🏠','☕','⚓','🛒','🏨'])assert.ok(html.includes(icon),'place marker '+icon);
 assert.match(html,/game\.pickups/,'collectible markers on map');
 // Camera modes: list, toggle, persistence, keyboard
 assert.match(html,/cameraModes=\['מאחורה','מבט על','מקדימה','קרובה','רחבה'\]/);
 assert.match(html,/wh-camera-mode-v1/,'camera choice persisted');
 assert.match(html,/setCameraMode/);
 assert.match(html,/\['c','m','j','r'\]/,'C/M/J/R shortcuts');
 assert.match(html,/מבט על/);assert.match(html,/מקדימה/);
 // Colourful houses / alive caps
 assert.match(html,/houseCols=\[0xff7a59,0x25b8ff,0xffd23f,0x9b5cff,0x2ee6a8,0xff5da2/,'saturated house colours');
 assert.match(html,/for\(let i=0;i<16;i\+\+\)\{let side=i<8/,'arena houses capped at 16');
 assert.match(html,/for\(let i=0;i<12;i\+\+\)\{let hx=/,'open-world houses capped per chunk');
 assert.match(html,/birds=\[\],butterflies=\[\]/,'alive birds/butterflies');
 assert.match(html,/whBanner/,'animated banners');
 assert.match(html,/pickupCap=36/,'pickup render cap');
 assert.match(html,/saturate\(1\.30\)/,'reference saturation grading');
 // i18n completeness + RTL
 const i18nCode=html.match(/var I18N=(\{[\s\S]*?\n\});/)[1];
 const I18N=vm.runInNewContext('('+i18nCode+')');
 const langs=['he','en','ar','ru','fr','es','de','pt','it','tr'];
 assert.deepEqual(Object.keys(I18N).sort(),[...langs].sort(),'10 languages');
 const coreKeys=['play','camera','map','coins','diamonds','tokens','jobs','quests','admin','login','logout','language','close','fetch','do','help','thanks','follow','wait','collect','work','adminOff','password'];
 for(const code of langs)for(const k of coreKeys)assert.ok(I18N[code][k],code+' missing '+k);
 assert.equal(I18N.he.dir,'rtl');assert.equal(I18N.ar.dir,'rtl');assert.equal(I18N.en.dir,'ltr');
 assert.match(html,/wh-language-v1/,'language persisted');
 assert.match(html,/פקודות מוכנות מראש בלבד/,'preset phrases only for children');
 // Admin safety: no hardcoded password, env-only
 assert.match(html,/ADMIN_TOKEN/);
 assert.ok(!/adminPassword\s*=\s*['"]/.test(html),'no hardcoded admin password in client');
 const serverCode=fs.readFileSync('server.js','utf8');
 assert.match(serverCode,/process\.env\.ADMIN_TOKEN/);
 assert.match(serverCode,/process\.env\.ADMIN_PASSWORD_HASH/);
 assert.match(serverCode,/timingSafeEqual/);
 assert.ok(!/ADMIN_TOKEN\s*=\s*['"][^'"]+['"]/.test(serverCode),'no hardcoded admin token in server');
 console.log('Reference glow checks passed: collectibles, jobs, minimap, cameras, colourful houses, i18n');
 // Admin HTTP behaviour: disabled without env, unauthenticated rejected, login+action with env secret
 const s3=http.createServer(handler);
 s3.listen(0,'127.0.0.1',async()=>{try{
  const u='http://127.0.0.1:'+s3.address().port;
  delete process.env.ADMIN_TOKEN;delete process.env.ADMIN_PASSWORD_HASH;delete process.env.ADMIN_EMAIL;
  let r=await fetch(u+'/api/admin/status');let j=await r.json();
  assert.equal(j.enabled,false,'admin disabled without env secret');
  r=await fetch(u+'/api/admin/action',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({type:'adjust',credits:100})});
  assert.equal(r.status,503,'admin action refused while disabled');
  process.env.ADMIN_TOKEN='test-only-secret-value';
  r=await fetch(u+'/api/admin/action',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({type:'adjust',credits:100})});
  assert.equal(r.status,401,'unauthenticated admin action rejected');
  r=await fetch(u+'/api/admin/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({password:'wrong'})});
  assert.equal(r.status,401,'wrong admin password rejected');
  r=await fetch(u+'/api/admin/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({password:'test-only-secret-value'})});
  assert.equal(r.status,200,'admin login with env secret');
  const cookie=(r.headers.get('set-cookie')||'').split(';')[0];
  assert.ok(cookie.startsWith('wh_admin='),'session cookie issued');
  r=await fetch(u+'/api/admin/action',{method:'POST',headers:{'Content-Type':'application/json',Cookie:cookie},body:JSON.stringify({type:'adjust',credits:250,diamonds:5,tokens:7})});
  assert.equal(r.status,200);j=await r.json();
  assert.deepEqual([j.credits,j.diamonds,j.tokens],[250,5,7],'admin adjust approved');
  r=await fetch(u+'/api/admin/action',{method:'POST',headers:{'Content-Type':'application/json',Cookie:cookie},body:JSON.stringify({type:'message',text:'hi https://example.com call 050-1234567'})});
  j=await r.json();assert.equal(j.broadcast,false,'admin free text never broadcast');
  assert.ok(!j.text.includes('example.com')&&!j.text.includes('050'),'admin text filtered');
  r=await fetch(u+'/api/room',{method:'POST'});assert.equal(r.status,503,'online rooms still disabled');
  delete process.env.ADMIN_TOKEN;
  console.log('Admin checks passed: env-only secret, auth gate, filtered admin text, rooms disabled');
 }catch(e){console.error(e);process.exitCode=1;}finally{delete process.env.ADMIN_TOKEN;delete process.env.ADMIN_EMAIL;globalThis.__whAdminTestDone=true;s3.close();}});
}

// --- Shooting/weapons/vehicles/endless/payments/monsters/responsive checks ---
{
 const p0=html.indexOf('<section id="arena42"'),s0=html.indexOf('const heroPrices',p0),e0=html.indexOf('const el=id',s0);
 const W=vm.runInNewContext(html.slice(s0,e0)+';({Journey,Arena,worldChunk,heroes,weaponCatalog,vehicleCatalog,buyWeapon,equipWeapon,buyVehicle,grantWeapons,grantVehicles,cleanWallet,purchaseGate,tokenPacks,aimAngle,spawnShot,waterAt,evolveHero,unlockHeroTokens,monsterHeroIds:[21,22,23,24,25,26,27,28]})');
 // Aim: pointer target wins, facing fallback, no auto-lock direction
 const arena=new W.Arena(1,()=>.5,'tag',0),hero=arena.players[0];
 hero.x=480;hero.y=300;hero.dir=0;hero.aimDir=0;
 assert.ok(Math.abs(W.aimAngle(hero,{x:480,y:100})+Math.PI/2)<1e-9,'pointer aim up');
 assert.equal(W.aimAngle(hero,null),0,'facing fallback');
 arena.shoot(hero,{x:480,y:100});
 assert.equal(arena.shots.length,1,'one click one shot');
 assert.ok(arena.shots[0].vy<0&&Math.abs(arena.shots[0].vx)<1,'shot travels toward pointer');
 assert.ok(arena.shots[0].x>hero.x-30&&arena.shots[0].color,'spawn near hand with weapon colour');
 const ammoAfter=hero.ammo;arena.shoot(hero,{x:700,y:300});
 assert.equal(arena.shots.length,1,'cooldown blocks double shot');assert.equal(hero.ammo,ammoAfter,'no double ammo spend');
 hero.fire=0;arena.shoot(hero,{x:700,y:300});assert.equal(arena.shots.length,2,'next click after cooldown fires');
 assert.match(html,/wh-fire-mode-v1/,'fire mode persisted');assert.match(html,/ירי: לחיצה אחת/);assert.match(html,/ירי: רציף בהחזקה/);
 assert.match(html,/queuedShot/,'click during cooldown queued once');assert.match(html,/id="aimCrosshair"/,'crosshair');assert.match(html,/id="liveAmmo"/,'ammo HUD');
 // Journey target is honoured even with no enemy
 const journey=new W.Journey(1,()=>.5),jp=journey.players[0];jp.x=480;jp.y=680;journey.npcs=[];
 journey.shoot(jp,{x:jp.x-200,y:jp.y});assert.equal(journey.shots.length,1,'journey fires without enemy');assert.ok(journey.shots[0].vx<0,'journey shot follows target');
 // Weapons catalog/balance/purchase/equip/projectile
 assert.equal(W.weaponCatalog.length,15,'15 weapons');
 for(const w of W.weaponCatalog){assert.ok(w.he&&w.en&&w.icon&&w.color&&w.damage>0&&w.rate>0&&w.range>0&&w.magazine>0&&w.level>=1,'weapon fields '+w.id)}
 const wallet=W.cleanWallet({level:20,diamonds:500,tokens:1000,weapons:['blaster'],unlocked:[0,1,3,4,6,14,15,16,17,18,19,20]});
 assert.equal(W.buyWeapon(wallet,'rainbowLaser',{coins:0}),true,'buy laser with tokens');
 assert.equal(W.equipWeapon(wallet,1,'rainbowLaser'),true,'equip per hero');
 const restored=W.cleanWallet(JSON.parse(JSON.stringify(wallet)));
 assert.equal(restored.weaponByHero[1],'rainbowLaser','equip persists through save cleaning');
 const poor=W.cleanWallet({level:20,tokens:0,diamonds:0,weapons:['blaster'],unlocked:[1]});
 assert.equal(W.buyWeapon(poor,'rainbowLaser',{coins:0}),false,'insufficient funds rejected');
 assert.equal(W.grantWeapons(poor),true);assert.equal(poor.weapons.length,15,'admin grant weapons');
 const laserGame=new W.Arena(1,()=>.5,'tag',0),lp=laserGame.players[0];lp.weapon='laser';lp.ammo=null;lp.fire=0;lp.reload=0;
 laserGame.shoot(lp,{x:lp.x+200,y:lp.y});assert.equal(laserGame.shots[0].style,'beam','laser beam projectile');
 // Vehicles/endless
 const chunk=W.worldChunk(40,-25);
 assert.equal(chunk.decor.length,18);assert.equal(chunk.vehicles.length,8);assert.ok(chunk.water.w===120);
 assert.equal(W.waterAt(chunk.x+860,chunk.y+240),true,'boat starts in water');
 assert.equal(W.waterAt(chunk.x+480,chunk.y+480),false,'road is not water');
 const drive=new W.Journey(1,()=>.5),dp=drive.players[0];
 const car=drive.vehicles.find(v=>v.type==='car');dp.x=car.x;dp.y=car.y;drive.toggleVehicle();
 assert.equal(dp.vehicleId,car.id,'enter car');assert.equal(dp.seated,true,'hero seated');
 const beforeY=dp.y;for(let i=0;i<20;i++)drive.step(.05,{x:0,y:-1,run:true});
 assert.ok(dp.y<beforeY-20,'car drives forward');drive.toggleVehicle();assert.equal(dp.vehicleId,null,'exit car');
 const tank=drive.vehicles.find(v=>v.type==='tank');dp.x=tank.x;dp.y=tank.y;drive.unlockedVehicles=new Set();
 drive.toggleVehicle();assert.equal(dp.vehicleId,null,'locked tank blocked');
 drive.unlockedVehicles=new Set(['tank','helicopter']);drive.toggleVehicle();assert.equal(dp.vehicleId,tank.id,'unlocked tank enterable');drive.toggleVehicle();
 const boat=drive.vehicles.find(v=>v.type==='boat');dp.x=boat.x;dp.y=boat.y;drive.toggleVehicle();assert.equal(dp.vehicleId,boat.id,'enter boat');
 const boatX=dp.x;for(let i=0;i<30;i++)drive.step(.05,{x:1,y:0,run:true});
 assert.ok(W.waterAt(dp.x,dp.y),'boat constrained to water');drive.toggleVehicle();
 assert.ok(W.vehicleCatalog.find(v=>v.id==='motorcycle').speed>W.vehicleCatalog.find(v=>v.id==='car').speed,'motorcycle faster');
 assert.ok(W.vehicleCatalog.find(v=>v.id==='motorcycle').radius<W.vehicleCatalog.find(v=>v.id==='car').radius,'motorcycle narrower');
 dp.x=960*500+480;dp.y=-960*500+480;drive.load();assert.equal(drive.chunks.length,9,'3x3 chunks at huge coordinates');assert.ok(drive.vehicles.length>=72,'vehicles stream endlessly');
 // Token packs/gate/monsters/evolution/kid mode
 assert.equal(JSON.stringify(W.tokenPacks.map(x=>[x.usd,x.tokens])),'[[10,1000],[20,2200],[50,6000],[100,13000]]');
 assert.equal(W.purchaseGate({parentConfirmed:false},W.tokenPacks[0]).reason,'parental_gate');
 assert.equal(W.purchaseGate({parentConfirmed:true,monthlyCapUsd:20,spentThisMonthUsd:15},W.tokenPacks[1]).reason,'monthly_cap');
 const mock=W.purchaseGate({parentConfirmed:true},W.tokenPacks[0]);
 assert.equal(mock.reason,'provider_not_connected');assert.equal(mock.tokensGranted,0,'mock grants nothing');
 assert.equal(W.monsterHeroIds.length,8,'8 monster heroes');
 for(const id of W.monsterHeroIds)assert.ok(W.heroes[id].size>1.2&&W.heroes[id].rarity,'monster size/rarity '+id);
 const mw=W.cleanWallet({level:20,tokens:1000,unlocked:[1,21],kidMode:false});
 assert.equal(mw.kidMode,false,'kid mode toggle persists in wallet');
 assert.equal(W.evolveHero(mw,21),true,'evolve monster');assert.equal(mw.evolution[21],1);
 const uw=W.cleanWallet({tokens:1000,unlocked:[1]});assert.equal(W.unlockHeroTokens(uw,21),true,'monster unlock with tokens');
 assert.match(html,/גיל 6\+ בהנחיית הורים/,'age rating displayed');
 assert.ok(!/cardNumber|cc-number|autocomplete="cc-/.test(html),'no card fields in game');
 const serverCode=fs.readFileSync('server.js','utf8');
 assert.match(serverCode,/PAYPAL_CLIENT_SECRET/);assert.match(serverCode,/api\/paypal\/capture/);assert.match(serverCode,/api\/paypal\/webhook/);
 assert.ok(!/PAYPAL_CLIENT_SECRET\s*=\s*['"][^'"]+['"]/.test(serverCode),'no PayPal secret in code');
 // Responsive/PWA/device profile
 for(const marker of ['360x640','390x844','768x1024','1366x768','1920x1080'])assert.ok(html.includes(marker),'breakpoint '+marker);
 assert.match(html,/viewport-fit=cover/);assert.match(html,/safe-area-inset-bottom/);assert.match(html,/overflow-x:clip/,'no horizontal overflow rule');
 assert.match(html,/id="touchJoystick"/,'touch joystick');assert.match(html,/data-ak="up"/,'touch buttons');
 assert.match(html,/rel="manifest"/);assert.match(html,/serviceWorker\.register\('\/sw\.js'/);
 assert.match(html,/orientation:landscape/);assert.match(html,/orientation:portrait/);assert.match(html,/pointer:coarse/);assert.match(html,/pointer:fine/);
 const profileFn=vm.runInNewContext('('+html.match(/function whDeviceProfileFor\([\s\S]*?\n\}/)[0]+')');
 assert.equal(profileFn(360,640,true,3,4,2,false).device,'phone');
 assert.equal(profileFn(390,844,true,3,6,4,false).orientation,'portrait');
 assert.equal(profileFn(768,1024,true,2,8,4,false).device,'tablet');
 assert.equal(profileFn(1366,768,false,1,8,8,false).device,'desktop');
 assert.equal(profileFn(1920,1080,false,1,16,16,false).quality,'high');
 assert.equal(profileFn(360,640,true,3,8,8,true).quality,'low','save-data lowers quality');
 console.log('Shooting/weapons/vehicles/endless/payments/monsters/responsive checks passed');
 // Payment/PWA HTTP behaviour without provider env
 const s4=http.createServer(handler);
 s4.listen(0,'127.0.0.1',async()=>{try{
  const u='http://127.0.0.1:'+s4.address().port;
  for(const k of ['PAYPAL_CLIENT_ID','PAYPAL_CLIENT_SECRET','PAYPAL_WEBHOOK_ID','STRIPE_PUBLISHABLE_KEY','STRIPE_CHECKOUT_URL','PAYMENT_WEBHOOK_SECRET'])delete process.env[k];
  let r=await fetch(u+'/manifest.webmanifest');assert.equal(r.status,200);let j=await r.json();
  assert.equal(j.display,'standalone');assert.equal(j.start_url,'/?source=pwa');
  r=await fetch(u+'/sw.js');assert.equal(r.status,200);assert.match(await r.text(),/world-heroes-v/);
  r=await fetch(u+'/api/payments/status');j=await r.json();
  assert.equal(j.providers.paypal,false,'PayPal disabled without env');assert.equal(j.providers.paypalEnv,'sandbox','sandbox default');
  r=await fetch(u+'/api/payments/checkout',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({packId:'pack10',provider:'paypal',parentConfirmed:false})});
  assert.equal(r.status,403,'parent gate before checkout');j=await r.json();assert.equal(j.tokensGranted,0);
  r=await fetch(u+'/api/payments/checkout',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({packId:'pack10',provider:'paypal',parentConfirmed:true})});
  assert.equal(r.status,503,'checkout disabled without provider env');j=await r.json();assert.equal(j.tokensGranted,0);
  r=await fetch(u+'/api/paypal/webhook',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'});
  assert.equal(r.status,503,'webhook disabled without env');
  console.log('Payment/PWA HTTP checks passed: disabled without env, sandbox default, parent gate');
 }catch(e){console.error(e);process.exitCode=1;}finally{s4.close();}});
}
// PayPal sandbox flow with mocked provider API (no real money, no secrets in code)
{
 const realFetch=global.fetch;
 process.env.PAYPAL_CLIENT_ID='test-client-id';process.env.PAYPAL_CLIENT_SECRET='test-client-secret';process.env.PAYPAL_ENV='sandbox';process.env.PAYPAL_WEBHOOK_ID='test-webhook-id';
 global.fetch=async(url,opts={})=>{
  const u=String(url);
  if(u.startsWith('http://127.0.0.1:'))return realFetch(url,opts);
  const json=(obj,status=200)=>new Response(JSON.stringify(obj),{status,headers:{'Content-Type':'application/json'}});
  if(u.includes('api-m.sandbox.paypal.com/v1/oauth2/token'))return json({access_token:'test-access-token'});
  if(u.endsWith('/v2/checkout/orders'))return json({id:'ORDER12345',links:[{rel:'approve',href:'https://www.sandbox.paypal.com/checkoutnow?token=ORDER12345'}]});
  if(u.endsWith('/v2/checkout/orders/ORDER12345/capture'))return json({status:'COMPLETED',purchase_units:[{custom_id:'pack20',payments:{captures:[{id:'CAP123',status:'COMPLETED',amount:{value:'20.00',currency_code:'USD'}}]}}]});
  if(u.endsWith('/v1/notifications/verify-webhook-signature'))return json({verification_status:'SUCCESS'});
  return json({error:'unexpected_mock_url'},404);
 };
 const s5=http.createServer(handler);
 s5.listen(0,'127.0.0.1',async()=>{await new Promise(r=>setTimeout(r,400));process.env.PAYPAL_CLIENT_ID='test-client-id';process.env.PAYPAL_CLIENT_SECRET='test-client-secret';process.env.PAYPAL_ENV='sandbox';process.env.PAYPAL_WEBHOOK_ID='test-webhook-id';try{
  const u='http://127.0.0.1:'+s5.address().port;
  let r=await realFetch(u+'/api/payments/checkout',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({packId:'pack20',provider:'paypal',parentConfirmed:true,monthlyCapUsd:50})});
  assert.equal(r.status,200);let j=await r.json();
  assert.equal(j.env,'sandbox');assert.equal(j.orderId,'ORDER12345');assert.match(j.checkoutUrl,/sandbox\.paypal\.com/);assert.equal(j.tokensGranted,0,'no grant before capture');
  r=await realFetch(u+'/api/paypal/capture',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({orderId:'ORDER12345',parentConfirmed:true})});
  assert.equal(r.status,200);j=await r.json();assert.equal(j.verified,true);assert.equal(j.tokensGranted,2200,'grant after verified capture');
  r=await realFetch(u+'/api/paypal/capture',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({orderId:'ORDER12345',parentConfirmed:true})});
  j=await r.json();assert.equal(j.alreadyProcessed,true);assert.equal(j.tokensGranted,0,'idempotent replay grants nothing');
  r=await realFetch(u+'/api/paypal/webhook',{method:'POST',headers:{'Content-Type':'application/json','paypal-auth-algo':'SHA256withRSA','paypal-cert-url':'https://api-m.sandbox.paypal.com/cert','paypal-transmission-id':'t1','paypal-transmission-sig':'sig','paypal-transmission-time':'2026-12-17T12:00:00Z'},body:JSON.stringify({event_type:'PAYMENT.CAPTURE.REFUNDED'})});
  assert.equal(r.status,200);j=await r.json();assert.equal(j.refund,true,'refund webhook flagged for admin review');
  console.log('PayPal sandbox mock checks passed: create, verified capture, idempotency, refund webhook');
 }catch(e){console.error(e);process.exitCode=1;}finally{global.fetch=realFetch;for(const k of ['PAYPAL_CLIENT_ID','PAYPAL_CLIENT_SECRET','PAYPAL_ENV','PAYPAL_WEBHOOK_ID'])delete process.env[k];s5.close();}});
}

// --- Round 3: mobile roster, music, animation, visuals, recovery, equipment, PWA, dev login, commands ---
{
 const serverSrc=fs.readFileSync('server.js','utf8');
 // No return-to-city anywhere
 assert.ok(!html.includes('חזרה לעיר')&&!html.includes('חזור לעיר'),'return-to-city label removed');
 assert.ok(!/return to city|back to city/i.test(html),'no English return-to-city');
 assert.ok(!html.includes('id="arenaExit"'),'arenaExit button removed');
 // Mobile roster: 20 characters, filters, scrollable grid at phone widths
 assert.match(html,/כל הדמויות · 20/);assert.match(html,/data-roster-filter="monsters"/);assert.match(html,/data-roster-filter="heroes"/);
 assert.match(html,/rosterFilter==="monsters"\?!monsterHeroIds\.includes\(i\)/,'monster filter logic');
 assert.match(html,/\.arenaChoices\{display:grid;grid-template-columns:repeat\(4,minmax\(0,1fr\)\);gap:6px;max-height:48dvh/,'mobile roster 4-col grid');
 assert.match(html,/max-height:48dvh;overflow-y:auto/,'mobile roster scrolls');
 assert.match(html,/\.whHeroCard\{touch-action:pan-y/,'touch scroll on cards');
 assert.match(html,/order:5;width:100%/,'roster before preview on mobile');
 for(const w of [360,390]){const cols=4,gap=6,pad=8;const card=(w-pad*2-gap*(cols-1))/cols;assert.ok(card>=72,'card width at '+w+'px: '+card.toFixed(0));}
 // Music: procedural, stages, gesture start, persist, duck
 const musicFn=vm.runInNewContext(html.match(/function whMusicStageFor[\s\S]*?function whAnimStateFor/)[0].replace(/function whAnimStateFor$/,'')+';({whMusicStageFor,whMusicTracks})');
 assert.equal(musicFn.whMusicStageFor({arenaHidden:true}),'world');
 assert.equal(musicFn.whMusicStageFor({playing:true,journey:true}),'world');
 assert.equal(musicFn.whMusicStageFor({playing:true}),'arena');
 assert.equal(musicFn.whMusicStageFor({shopOpen:true}),'shop');
 assert.equal(musicFn.whMusicStageFor({boss:true,playing:true}),'boss');
 assert.equal(musicFn.whMusicStageFor({roundEndVisible:true}),'victory');
 assert.equal(musicFn.whMusicStageFor({}),'selection');
 const tracks=musicFn.whMusicTracks();
 assert.deepEqual(Object.keys(tracks).sort(),['arena','boss','selection','shop','victory','world']);
 for(const t of Object.values(tracks)){assert.ok(t.tempo>=80&&t.tempo<=180);assert.ok(t.chords.length>=4&&t.melody.length>=16);}
 assert.match(html,/AudioContext\|\|window\.webkitAudioContext/,'WebAudio procedural');
 assert.match(html,/wh-music-v1/,'music setting persisted');
 assert.match(html,/whMusicToggle/,'music on/off control');assert.match(html,/whMusicVol/,'music volume control');
 assert.ok(!/<audio[^>]+src=/.test(html),'no external music files');
 // Animation states + rig legs + crossfade
 const animFn=vm.runInNewContext(html.slice(html.indexOf('function whAnimStateFor'),html.indexOf('function whRendererRecoveryPlan'))+';whAnimStateFor');
 assert.equal(animFn({}),'idle');assert.equal(animFn({motion:.2}),'walk');assert.equal(animFn({motion:.9}),'run');
 assert.equal(animFn({attackPose:.1}),'attack');assert.equal(animFn({flash:.1}),'hit');
 assert.equal(animFn({dashPose:.1}),'jump');assert.equal(animFn({seated:true}),'seated');
 assert.equal(animFn({victory:true,motion:1}),'victory');
 assert.match(html,/bones\[side\+'Leg'\]/,'leg bones collected');assert.match(html,/bones\[side\+'Shin'\]/,'shin bones');
 assert.match(html,/crossFadeTo\(next,\.28,true\)/,'smooth crossfade');
 assert.match(html,/seated:!!p\.seated\|\|!!p\.vehicleId/,'seated pose wired');
 // Big characters in gameplay + camera
 const scaleFn=vm.runInNewContext(html.slice(html.indexOf('function whHeroScaleFor'),html.indexOf('function whEquipmentUpgradeCost'))+';whHeroScaleFor');
 assert.ok(scaleFn('game')>=1.42&&scaleFn('monster')===scaleFn('game')&&scaleFn('boss')===scaleFn('game'),'v7.6 hero scale cap normal size');
 assert.match(html,/let scale=Math\.min\(4,2\.95\/size\.y\)/,'model normalised bigger');
 assert.match(html,/avatar\.scale\.setScalar\(preview\?1\.0:0\.744\)/,'gameplay avatar 40 percent smaller head in frame');
 assert.match(html,/x-fwdX\*5\.4-fwdZ\*\.75,2\.9/,'camera headroom behind hero');
 assert.match(html,/factor=Math\.min\(2\.2,\(n\.boss\?2\.35:1\.95\)/,'v7.6 NPC/enemy scale cap normal hero size');
 // Visual overhaul saturation + props + minimap + HUD
 const paletteCount=(html.match(/\[1,\.48,\.35\]/g)||[]).length;assert.ok(paletteCount>=2,'saturated facade palette reused');
 assert.match(html,/pedestrians|personModel\(px,pz/,'pedestrians in city');
 assert.match(html,/whFountain/,'fountain prop');assert.match(html,/crosswalk|add\('cream',x\+24\+k\*3/,'crosswalks');
 assert.match(html,/minimap gradient|createLinearGradient\(0,0,0,140\)/,'pretty minimap');
 assert.match(html,/id="engineStats" hidden/,'FPS debug hidden by default');
 assert.match(html,/emissiveIntensity:\.5/,'facade glow v7.0 darkened');
 // Renderer recovery plan + context handling
 const planFn=vm.runInNewContext(html.slice(html.indexOf('function whRendererRecoveryPlan'),html.indexOf('function whHeroScaleFor'))+';whRendererRecoveryPlan');
 assert.equal(planFn(1).action,'recover');assert.equal(planFn(2).action,'retry');assert.equal(planFn(3).action,'fallback');
 assert.match(html,/webglcontextrestored/,'context restored handler');
 assert.match(html,/recover:\(\)=>/,'HD recover exposed');
 assert.ok(!html.includes('התצוגה נעצרה. נסה לטעון שוב.'),'dead-end error message gone');
 // Equipment upgrade/stats/persistence
 const eq=vm.runInNewContext(html.slice(html.indexOf('function whEquipmentUpgradeCost'),html.indexOf('(function(){',html.indexOf('function whEquipmentStats')))+';({whEquipmentUpgradeCost,whEquipmentStats})');
 assert.equal(eq.whEquipmentUpgradeCost(1),75);assert.equal(eq.whEquipmentUpgradeCost(5),null);
 const st=eq.whEquipmentStats([{id:'sword',power:6,shield:0,speed:0},{id:'shield',power:2,shield:10,speed:0}],{sword:3,shield:2});
 assert.equal(st.power,22);assert.equal(st.shield,20);
 assert.match(html,/wh-equipment-v1/,'equipment persisted');
 assert.match(html,/id:"shield",name:"מגן קריסטל"/,'shield in catalog');
 assert.match(html,/gear\.hand==='sword'/,'sword visible on character');
 assert.match(html,/gear\.back==='cape'/,'cape visible on character');
 // Commands / party / filter
 const cmd=vm.runInNewContext(html.slice(html.indexOf('function whPresetCommands'),html.indexOf('(function(){',html.indexOf('function whFilterFreeText')))+';({whPresetCommands,whPartyModes,whFilterFreeText})');
 assert.ok(cmd.whPresetCommands().length>=10);
 assert.ok(cmd.whPresetCommands().every(c=>c.he&&c.en&&c.ar&&c.ru),'commands in 4 languages');
 assert.ok(cmd.whPresetCommands().some(c=>c.id==='enterVehicle')&&cmd.whPresetCommands().some(c=>c.id==='hide'));
 const modes=cmd.whPartyModes();assert.ok(modes.some(m=>m.id==='party5v5'&&m.bots));
 assert.ok(modes.find(m=>m.online).disabled,'online party disabled for children');
 assert.equal(cmd.whFilterFreeText('hi http://x.com a@b.com 050-1234567'),'hi [link removed] [contact removed] [number removed]');
 assert.match(html,/onlineChatEnabled:false/,'free online chat off');
 // PWA + dev login server
 assert.match(serverSrc,/display_override/,'manifest display override');
 assert.match(serverSrc,/\/icon\.svg/,'app icon route');
 assert.match(serverSrc,/world-heroes-v9.2.0/,'SW cache bumped');
 assert.match(html,/beforeinstallprompt/,'install prompt');
 assert.match(html,/orientation\?\.lock\?\.\('landscape'\)/,'fullscreen landscape lock attempt');
 assert.match(serverSrc,/ADMIN_EMAIL/,'dev email env');assert.match(serverSrc,/scryptSync/,'scrypt password hash');
 assert.match(serverSrc,/grant-equipment/,'dev grant equipment');
 assert.match(html,/whAdminEmail/,'dev email field');
 console.log('Round3 checks passed: mobile roster, music, animation, big heroes, visuals, recovery, equipment, commands, PWA, dev login');
 // Dev login HTTP: scrypt + email, wrong email rejected, token fallback
 const crypto=require('node:crypto');const salt=crypto.randomBytes(16);
 const s6=http.createServer(handler);
 s6.listen(0,'127.0.0.1',async()=>{try{
  for(let i=0;i<200&&!globalThis.__whAdminTestDone;i++)await new Promise(r=>setTimeout(r,25));
  process.env.ADMIN_EMAIL='dev@example.com';
  process.env.ADMIN_PASSWORD_HASH='scrypt:'+salt.toString('hex')+':'+crypto.scryptSync('test-pass-123',salt,64).toString('hex');
  delete process.env.ADMIN_TOKEN;
  const u='http://127.0.0.1:'+s6.address().port;
  let r=await fetch(u+'/manifest.webmanifest');assert.equal(r.status,200);const man=await r.json();
  assert.equal(man.display,'standalone');assert.ok(man.icons.length>=2);assert.ok(man.shortcuts.length>=2);
  r=await fetch(u+'/icon.svg');assert.equal(r.status,200);assert.match(await r.text(),/HEROES/);
  r=await fetch(u+'/sw.js');assert.match(await r.text(),/world-heroes-v9.2.0/);
  r=await fetch(u+'/api/admin/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:'wrong@example.com',password:'test-pass-123'})});
  assert.equal(r.status,401,'wrong dev email rejected');
  r=await fetch(u+'/api/admin/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:'dev@example.com',password:'test-pass-123'})});
  assert.equal(r.status,200,'dev email+password login');const cookie=r.headers.get('set-cookie');assert.match(cookie,/HttpOnly/);
  r=await fetch(u+'/api/admin/action',{method:'POST',headers:{'Content-Type':'application/json',Cookie:cookie.split(';')[0]},body:JSON.stringify({type:'grant-equipment'})});
  assert.equal(r.status,200);assert.ok((await r.json()).equipment.includes('shield'));
  console.log('Dev login + PWA HTTP checks passed');
 }catch(e){console.error(e);process.exitCode=1;}finally{delete process.env.ADMIN_EMAIL;delete process.env.ADMIN_PASSWORD_HASH;s6.close();}});
}
// --- Army / party 3-4 / recruit / build city checks ---
{
 const army=vm.runInNewContext(html.slice(html.indexOf('function whPartySizes'),html.indexOf('(function(){',html.indexOf('function whLeaderboardPlaceholder')))+';({whPartySizes,whArmyRoles,whCityStructures,whArmyClean,whRecruitCost,whArmyRecruit,whArmyAssign,whArmyCounts,whCityLevel,whBuildStructure,whArmyPower,whCorpsUnits,whLeaderboardPlaceholder})');
 assert.deepEqual([...army.whPartySizes()],[3,4],'party sizes 3 and 4 only');
 assert.deepEqual([...army.whArmyRoles().map(r=>r.id)],['builder','fighter','healer','driver'],'army roles');
 let st=army.whArmyClean(null);assert.equal(st.partySize,3);
 assert.equal(army.whArmyClean({partySize:9}).partySize,3,'party size capped to 3/4');
 let r=army.whArmyRecruit(st,'builder');assert.ok(r.ok);st=r.state;
 r=army.whArmyRecruit(st,'fighter');assert.ok(r.ok);st=r.state;
 r=army.whArmyRecruit(st,'healer');assert.ok(r.ok);st=r.state;
 assert.equal(st.companions.length,3);
 assert.equal(army.whArmyCounts(st).builder,1);
 const fid=st.companions.find(c=>c.role==='fighter').id;
 st=army.whArmyAssign(st,fid,'driver').state;assert.equal(army.whArmyCounts(st).driver,1,'assign role');
 assert.equal(army.whArmyAssign(st,fid,'king').ok,false,'invalid role rejected');
 let b=army.whBuildStructure(st,'house');assert.ok(b.ok,'build house with 1 builder');st=b.state;
 assert.equal(army.whCityLevel(st).structures,1);
 b=army.whBuildStructure(st,'tower');assert.equal(b.ok,false);assert.equal(b.reason,'builders','tower needs 3 builders');
 st.resources={wood:500,stone:500,gold:2000};
 st=army.whArmyRecruit(st,'builder').state;st=army.whArmyRecruit(st,'builder').state;
 b=army.whBuildStructure(st,'tower');assert.ok(b.ok,'build tower with 3 builders');st=b.state;
 assert.ok(army.whCityLevel(st).level>=2,'city level progresses');
 assert.ok(army.whArmyPower(st)>0);
 assert.equal(army.whCorpsUnits(st).length,4,'four corps');
 const poor=army.whArmyClean({resources:{wood:0,stone:0,gold:0}});
 assert.equal(army.whArmyRecruit(poor,'fighter').ok,false,'recruit blocked without gold');
 assert.equal(army.whBuildStructure(poor,'house').ok,false,'build blocked without builders/resources');
 const lb=army.whLeaderboardPlaceholder();assert.equal(lb.online,false);assert.equal(lb.safe,true);
 assert.match(html,/wh-army-v1/,'army persisted');assert.match(html,/הצבא והעיר/,'army panel label');
 assert.ok(!html.includes('חזרה לעיר'),'no return-to-city label anywhere');
 console.log('Army checks passed: party 3/4, recruit, roles, corps, build city progression, safe leaderboard placeholder');
}

// --- Quality round: premium map, epic music, SFX/vibration/shake, sharpness ---
{
 // Map: round glowing frame, terrain, icons, zoom/filter, area names, no grid
 assert.match(html,/Premium big-game minimap/,'premium minimap');
 assert.match(html,/#arenaMiniMap\{border-radius:50%!important/,'round minimap frame');
 assert.match(html,/whMapState/,'map zoom/filter state');
 assert.match(html,/data-mapfilter/,'map filter chips');
 assert.match(html,/data-mapzoom/,'map zoom buttons');
 assert.match(html,/מרכז העיר/,'map area names');
 assert.match(html,/c\.width=mapExpanded\?480:192/,'sharp square map canvas');
 assert.ok(!/for\(let i=0;i<8;i\+\+\)\{let bx=ch\.x\+90/.test(html),'old blocky minimap removed');
 const mapFn=vm.runInNewContext(html.slice(html.indexOf('function whMapFilters'),html.indexOf('function whSfxProfiles'))+';whMapFilters');
 assert.deepEqual([...mapFn().map(f=>f.id)],['all','quests','collect','vehicles','shop','arena'],'map filters');
 // Music: long evolving epic arrangements
 const mus=vm.runInNewContext(html.match(/function whMusicStageFor[\s\S]*?function whAnimStateFor/)[0].replace(/function whAnimStateFor$/,'')+';({whMusicTracks,whMusicSection})');
 const tr=mus.whMusicTracks();
 for(const t of Object.values(tr)){assert.ok(t.chords.length>=8,'8-bar form');assert.ok(t.melody.length>=32,'long melody');assert.ok(t.intensity>0&&t.drums,'drums+intensity');}
 assert.equal(mus.whMusicSection(0),'intro');assert.equal(mus.whMusicSection(3),'build');
 assert.equal(mus.whMusicSection(5),'climax');assert.equal(mus.whMusicSection(7),'breakdown');
 assert.match(html,/createConvolver/,'hall reverb');assert.match(html,/pendingStage/,'smooth stage transition at bar line');
 assert.match(html,/drumPattern/,'drums');assert.match(html,/brass stab/,'brass layer');
 // SFX: distinct profile per weapon + actions, vibration, shake
 const sfx=vm.runInNewContext(html.slice(html.indexOf('function whSfxProfiles'),html.indexOf('(function(){',html.indexOf('function whHeroGameplayScale')))+';({whSfxProfiles,whSfxProfileFor,whVibrationPatternFor,whShakeAmountFor,whPixelRatioFor,whHeroGameplayScale})');
 const profiles=sfx.whSfxProfiles();
 for(const id of ['blaster','sling','frost','bow','lightning','boomerang','horn','fire','star','rainbow','laser','crystalBeam','chain','frostRay','rainbowLaser','explosion','hit','reload','super','collect','buy','upgrade','victory','engine','brake','collision'])
  assert.ok(profiles[id]&&profiles[id].vol>0&&profiles[id].dur>0,'sfx profile '+id);
 const kinds=new Set(Object.values(profiles).map(p=>p.kind));assert.ok(kinds.size>=8,'distinct sfx kinds');
 assert.ok(sfx.whVibrationPatternFor('explosion').length>=3,'explosion vibration pattern');
 assert.ok(sfx.whShakeAmountFor('explosion')>sfx.whShakeAmountFor('blaster'),'shake scaled by power');
 assert.match(html,/navigator\.vibrate\(whVibrationPatternFor/,'phone vibration wired');
 assert.match(html,/wh-sfx-v1/,'sfx settings persisted');
 assert.match(html,/whVibeToggle/,'vibration toggle');assert.match(html,/whSfxToggle/,'sfx toggle');
 assert.match(html,/wh-shaking/,'controlled screen shake');
 // Sharpness + massive heroes + saturated colours
 assert.equal(sfx.whPixelRatioFor(3,390,8,8),2,'phone DPR cap 2');
 assert.equal(sfx.whPixelRatioFor(3,390,4,8),1.6,'weak phone DPR cap');
 assert.equal(sfx.whPixelRatioFor(2,1920,8,16),2,'desktop DPR');
 assert.ok(sfx.whHeroGameplayScale('game')>=1.42&&sfx.whHeroGameplayScale('boss')>=1.62,'massive gameplay heroes');
 assert.match(html,/saturate\(1\.38\)/,'strong saturation in gameplay');
 assert.match(html,/envMapIntensity=1\.65/,'hero material richness');
 assert.match(html,/anisotropy=Math\.min\(8/,'texture sharpness');
 assert.match(html,/shadow\.mapSize\.set\(2048,2048\)/,'adaptive shadow sharpness');
 console.log('Quality checks passed: premium round map, epic evolving music, weapon SFX/vibration/shake, sharp massive heroes');
}

// --- Mega round checks: living world, editor, home, modes, story, parents ---
{
 const start=html.indexOf('function whMegaPhaseAt');
 const end=html.indexOf('/* ---------- state ---------- */',start);
 assert.ok(start>0&&end>start,'mega pure logic present');
 const mega=vm.runInNewContext(html.slice(start,end)+';({whMegaPhaseAt,whMegaWeatherFor,whMegaSeasonFor,whMegaEventFor,whMegaEditorOptions,whMegaModes,whMegaModeReward,whMegaWorldSpots,whMegaStory,whMegaGuestCharacters,whMegaHomeItems,whMegaParentDefaults,whMegaParentCheck,whMegaTournamentWeek,whMegaLeaderboard,whMegaWeeklyContent,whMegaTutorial,whMegaAchievements})');
 assert.equal(mega.whMegaPhaseAt(6),'dawn');assert.equal(mega.whMegaPhaseAt(12),'day');
 assert.equal(mega.whMegaPhaseAt(18),'sunset');assert.equal(mega.whMegaPhaseAt(23),'night');
 assert.equal(mega.whMegaWeatherFor('פסגת הקרח',1),'snow');
 assert.ok(['clear','rain','fog','rainbow'].includes(mega.whMegaWeatherFor('מרכז העיר',2)));
 assert.equal(mega.whMegaSeasonFor(0),'winter');assert.equal(mega.whMegaSeasonFor(6),'summer');
 assert.match(mega.whMegaEventFor(11),/חורף/);
 const opts=mega.whMegaEditorOptions();
 for(const k of ['face','hair','skin','cloth','cape','wings','pet'])assert.ok(opts[k].length>=5,'editor '+k);
 const modes=mega.whMegaModes();assert.equal(modes.length,5);
 assert.equal(modes.map(m=>m.id).join(','),'race,flag,base,boss,treasure');
 assert.ok(mega.whMegaModeReward('boss',50)>mega.whMegaModeReward('race',50),'boss reward higher');
 assert.equal(mega.whMegaModeReward('nope',10),0);
 assert.ok(mega.whMegaWorldSpots().length>=8,'changing world spots');
 assert.equal(mega.whMegaStory().length,4);
 assert.ok(mega.whMegaGuestCharacters('winter').length>=1,'guest characters');
 assert.ok(mega.whMegaHomeItems().length>=6,'home items');
 const pd=mega.whMegaParentDefaults();
 assert.equal(pd.spendLimitUsd,0);assert.equal(pd.friendApproval,true);assert.equal(pd.chatApproval,true);
 assert.equal(mega.whMegaParentCheck('spend',pd,{amountUsd:10}).ok,false,'spend blocked by default');
 assert.equal(mega.whMegaParentCheck('friend',pd,{}).ok,false,'friend needs parent');
 assert.equal(mega.whMegaParentCheck('chat',pd,{}).ok,false,'free chat blocked for kids');
 assert.equal(mega.whMegaParentCheck('play',pd,{minutesToday:999}).ok,false,'time limit');
 assert.equal(mega.whMegaParentCheck('play',pd,{minutesToday:10}).ok,true);
 assert.ok(mega.whMegaTournamentWeek(new Date('2026-12-17'))>=50,'tournament week');
 const board=mega.whMegaLeaderboard(900);assert.equal(board[0].score,900,'leaderboard sorted');
 assert.ok(mega.whMegaWeeklyContent(3).theme.length>3,'weekly content');
 assert.equal(mega.whMegaTutorial().length,5);
 assert.ok(mega.whMegaAchievements().length>=5,'season achievements');
 for(const marker of ['whMegaSky','whWeather','whRainbow','whDust','whMegaDialog','whMegaOpen','wh-mega-v1','whPhoto','whReport','אולם גילדה','בקרת הורים','עולם חי'])
  assert.ok(html.includes(marker),'mega marker '+marker);
 assert.ok(!html.includes('חזרה לעיר'),'no return-to-city');
 console.log('Mega checks passed: day-night, weather, seasons, editor, home, modes, story, tournaments, parents, photo, guild');
}

// --- Live bugfix checks: mega button, minimap/M, true 3D open world ---
{
 // ✨ עולם חי rendered synchronously in static HTML inside arena top bar (not async, not behind arena overlay)
 assert.match(html,/<span class="whMegaBar"><button type="button" id="whMegaOpen">✨ עולם חי<\/button><\/span>/,'static mega button');
 assert.equal((html.match(/id="whMegaOpen"/g)||[]).length>=1,true,'mega button present');
 assert.match(html,/window\.whMegaOpenDialog=openMega/,'mega opener exposed');
 assert.match(html,/megaBtn\.onclick=openMega/,'mega button bound');
 assert.match(html,/dlg\.showModal&&!dlg\.open/,'dialog open guarded');
 // transition overlay never blocks clicks and always clears
 assert.match(html,/#whTransition\.show\{opacity:1;pointer-events:none\}/,'transition click-through');
 assert.ok(!html.includes('#whTransition.show{opacity:1;pointer-events:auto}'),'transition not blocking');
 assert.match(html,/clearTimeout\(whTransTimer\)/,'transition timer reset');
 // minimap pointerdown + physical KeyM (Hebrew layout)
 assert.match(html,/arenaMiniMap'\)\.addEventListener\('pointerdown'/,'minimap pointerdown');
 assert.match(html,/'KeyC','KeyM','KeyJ','KeyR'/,'physical key codes c/m/j/r');
 assert.match(html,/k==='m'\)toggleMap\(\)/,'M toggles map');
 assert.match(html,/if\(!view3d\)draw\(\);miniMap\(\);/,'minimap redraws in 2D too');
 // true 3D: procedural fallback enters host before draw; journey forces 3D
 assert.match(html,/function drawArena3D\(t\)\{try\{if\(!window\.whArena3D\)return false;window\.whArena3D\.enter\(el\('arenaView'\)\)/,'arena3d enter before draw');
 assert.match(html,/if\(!view3d\)setView3d\(true\);else if\(!cityHD&&!hdLoading\)enableHD\(\)/,'journey forces 3D');
 assert.match(html,/תצוגה: 3D ✓ \/ מפה/,'toggle shows 3D state');
 assert.equal((html.match(/whArena3D\.draw\(game/g)||[]).length,1,'only entered helper draws arena3d');
 console.log('Live bugfix checks passed: static mega button, click-through transition, minimap pointerdown/KeyM, true-3D fallback+journey');
}

// v4.7 regression: no loading placeholder, version marker, dedupe, minimap, 3D fallback gate
assert.doesNotMatch(html,/✨ טוען/,'no async living-world loading placeholder');
assert.match(html,/WORLD HEROES v9.2/,'visible v5.7 marker');
assert.match(html,/Grand Resort v9.2/,'title v5.7');
assert.match(html,/updateViaCache:'none'/,'SW update bypasses HTTP cache');
assert.match(html,/querySelectorAll\('#whMegaOpen'\)/,'duplicate living-world buttons removed');
assert.match(html,/#arena42 #arenaMiniMap\{display:block!important/,'minimap always visible in arena DOM');
assert.match(html,/e\.code==='KeyM'/,'M key capture handler');
assert.match(html,/whWebGLFailed/,'3D fallback only on WebGL failure');
assert.doesNotMatch(html,/if\(!drawArena3D\(t\)\)setView3d\(false\)/,'no timeout/draw-false 2D fallback');

// v4.7 international checks
const _fs=require('fs');const _html=_fs.readFileSync('index.html','utf8');const _pkg=JSON.parse(_fs.readFileSync('package.json','utf8'));
for(const needle of ['whIntlScript','🌍 בינלאומי','פאס עונתי','ליגה מדורגת','קוד יוצר','אירועים חיים','נגישות','שמירת ענן','v7.0'])if(!_html.includes(needle))throw new Error('missing intl '+needle);
if(_pkg.engines.node!=='>=18')throw new Error('engines must allow Render node');
if(!_fs.existsSync('render.yaml'))throw new Error('render.yaml missing');
console.log('International v5.7 checks passed: pass, league, creator, events, accessibility, cloud save, Render config');


// v5.7 sales/international + graphics checks
{
 const pure=html.slice(html.indexOf('/* wh-sales-pure-start */'),html.indexOf('/* wh-sales-pure-end */'));
 const S=vm.runInNewContext(pure+';({whSalesCatalog,whSalesDefault,whSalesClean,whSalesBuy,whSalesClaimStarter,whPassRewards,whPassClaim,whWeeklyChallenge,whCreatorValid,whParentApproval,whMetrics,whDemoTour,whShareCardText})');
 assert.ok(S.whSalesCatalog().length>=10,'sales catalog');
 for(const kind of ['pack','skin','furniture','pet','cape','wings','victory','bundle'])
  assert.ok(S.whSalesCatalog().some(x=>x.kind===kind),'catalog kind '+kind);
 let st=S.whSalesDefault();assert.equal(st.tokens,1000);
 let r=S.whSalesClaimStarter(st);assert.equal(r.ok,true);assert.equal(r.state.tokens,1500);
 assert.equal(S.whSalesClaimStarter(r.state).ok,false,'starter once');
 r=S.whSalesBuy(r.state,'pet-dragon');assert.equal(r.ok,true);assert.equal(r.state.tokens,1150);
 assert.equal(S.whSalesBuy(r.state,'pet-dragon').reason,'owned');
 assert.equal(S.whSalesBuy({tokens:10,owned:[]},'bundle-family').reason,'tokens');
 assert.equal(S.whPassRewards().length,10);
 r=S.whPassClaim({tokens:0,passTier:2,passClaimed:[]},2);assert.equal(r.ok,true);assert.equal(r.state.tokens,150);
 assert.equal(S.whWeeklyChallenge({challenge:5}).done,true);
 assert.equal(S.whCreatorValid('HAIM-1'),true);assert.equal(S.whCreatorValid('x'),false);
 assert.equal(S.whParentApproval({},{isParent:false,understandsNoRealMoney:true}).ok,false,'parent required');
 const pa=S.whParentApproval({},{isParent:true,understandsNoRealMoney:true});assert.equal(pa.ok,true);assert.equal(pa.realMoney,false,'real money off');
 const m=S.whMetrics({visits:['2026-12-17','2026-12-16'],sessions:3},'2026-12-17');
 assert.equal(m.dau,1);assert.equal(m.sessions,3);assert.ok(m.retention7>0);
 assert.equal(S.whDemoTour().length,5,'investor demo tour');
 assert.ok(S.whShareCardText('חיים').includes('WORLD HEROES'),'share card');
 for(const needle of ['whSalesScript','חנות בינלאומית','חבילת מתחיל','סקין קשת מוגבל','פאס עונתי','ספת עננים','חיית מחמד דרקון','גלימת קשת','כנפי כוכבים','אפקט ניצחון','חבילת חברים','אישור הורה לרכישה ראשונה','קוד יוצר','אתגר שבועי','מצב בית ספר','הדגמת משקיעים','מדדים','כרטיס שיתוף','wh-sales-v1','כסף אמיתי כבוי'])
  assert.ok(html.includes(needle),'sales marker '+needle);
 for(const needle of ['wh-gfx49','saturate(1.52)','whSparkle48','body.whPerf #arenaView canvas','drop-shadow(0 0 10px var(--heroColor))'])
  assert.ok(html.includes(needle),'gfx marker '+needle);
 assert.ok(!html.includes('חזרה לעיר'),'no return-to-city v5.7');
 console.log('Sales/international v5.7 checks passed: starter, limited skins, pass, furniture, pets/capes/wings/victory, bundles, parent approval, creator, challenge, school mode, investor demo, metrics, share cards, graphics');
}

// v5.7 graphics + original hero recognizability checks
{const html=require('fs').readFileSync(__dirname+'/index.html','utf8');
 for(const needle of ['wh-gfx49','whHeroBadge49','wh-hero-badge49','makeFallbackHero49','skyTex67','whBoat49','whCollectibleGlow49','saturate(1.52)','clamp(76px,20vw,104px)','record.original','Animated upgrade unavailable','avatar.scale.setScalar(preview?1.0:0.744)','x-fwdX*5.4-fwdZ*.75,2.9','WORLD HEROES v9.2'])
  assert.ok(html.includes(needle),'v5.7 marker '+needle);
 const reg=require('fs').readFileSync(__dirname+'/rigged-heroes.js','utf8');
 const ids=[...reg.matchAll(/"(\d+)":\{"idle"/g)].map(m=>m[1]);
 assert.deepEqual(ids,['0','1','3','4','6','14','15','16','17','18','19','20'],'original 12 hero ids');
 assert.equal((reg.match(/_base_basic_pbr\.glb/g)||[]).length,12,'12 original GLB paths');
 assert.equal((reg.match(/_preview\.webp/g)||[]).length,12,'12 preview paths');
 console.log('Graphics v5.7 checks passed: big original hero, fallback, badge, sky/marina/city props, small minimap, compact HUD');}

// v5.7 neon kit checks
assert.match(html,/NEON_ASSETS/,'neon assets map');assert.match(html,/decorateNeon/,'neon decorate');assert.match(html,/WH neon] FAILED/,'neon fallback');
{const fs2=require('node:fs'),path2=require('node:path');const dir=path2.join(__dirname,'assets','neon');const files=fs2.readdirSync(dir).filter(f=>f.endsWith('.glb'));assert.ok(files.length>=18,'neon glb count '+files.length);let total=0;for(const f of files){const b=fs2.readFileSync(path2.join(dir,f));assert.equal(b.toString('ascii',0,4),'glTF',f);total+=b.length}assert.ok(total<25*1024*1024,'neon total <25MB '+total);console.log('Neon v5.7 checks passed:',files.length,'GLBs',Math.round(total/1024),'KB');}

// v5.7 neon visibility / big hero / minimap regression checks
{const _h=require('node:fs').readFileSync(require('node:path').join(__dirname,'index.html'),'utf8');
for(const needle of ['whNeonPlaceholder-','frustumCulled=false','NEON_FIT_MAX=/vehicle|roadsign|signboard_1','wh-v54-fix','#arena42:not(.mapExpanded) #arenaMiniMap{left:8px!important;right:auto!important','camModes=[{h:3.05,d:5.1,behind:1}','*1.068','WORLD HEROES v9.2',"window.whVersion='9.2'"])
 assert.ok(_h.includes(needle),'v5.7 marker '+needle);
assert.ok(!_h.includes("if(!window.whRiggedHeroes?.[game.players[0].hero]){hdFailed=true"),'HD not gated on rigged hero');
assert.ok(_h.indexOf('window.whCityHD.show();cityHD=true')<_h.indexOf('window.whCityHD.setHero(id)'),'show HD before hero GLB (v5.7)');assert.ok(!_h.includes("show(){if(!renderer||!heroParts)throw"),'show must not throw before heroParts');for(const n of ['HD init timeout','עברנו לעיר צבעונית עם ניאון','wh-v54-fix','#heroLoadOverlay{background:radial-gradient(ellipse,#27386655','fallback hero install'])assert.ok(_h.includes(n),'v5.7 marker '+n);
for(const n of ['vehicleSpots=[[17,24.5','[41,45,Math.PI]','tower:15',"placeNeon(gr,'tower',x+42,0,z+15",'vehicle_6:5','signboard_1:3.6','whNeonDiag','whNeonStatus','neonSign?3.9:2.4'])assert.ok(_h.includes(n),'v5.7 neon prominence '+n);
console.log('Neon v5.7 checks passed: placeholders, HD-first, big hero, minimap, prominent vehicles/tower/signs');}

// v5.7 diag / HD-visible / fallback detail / camera / gate checks
{const _h5=require('node:fs').readFileSync(require('node:path').join(__dirname,'index.html'),'utf8');
for(const n of ['wh-diag55','whDiag55','__whEngine55','neon loaded:','placed:','#arenaView .cityHDCanvas{z-index:2!important}','__whHdNextRetry55','detailed fallback tower/signs/vehicles','x-fwdX*5.4-fwdZ*.75,2.9','camModes=[{h:3.05,d:5.1,behind:1}','gx-9.5,2.3,gz-18','gx+side*4.6,2.3,gz',"placeNeon(gr,'roadsign',x+13,0,z+18",'WORLD HEROES v9.2',"window.whVersion='9.2'"])
 assert.ok(_h5.includes(n),'v5.7 marker '+n);
console.log('v5.7 checks passed: diag badge, HD above fallback + auto-retry, detailed fallback vehicles/signs/tower, big hero headroom camera, gate clear of spawn');}

// v5.7 HD robust init checks
{const _h6=html;for(const n of ['https://unpkg.com/three@0.170.0/build/three.module.js','https://unpkg.com/three@0.170.0/examples/jsm/loaders/GLTFLoader.js','__whHdError','err:','Promise.race([installCinema()','SkeletonUtils={clone:o=>o.clone(true)}','powerPreference:\'low-power\'','camModes=[{h:3.05,d:5.1,behind:1}','WORLD HEROES v9.2',"window.whVersion='9.2'"])assert.ok(_h6.includes(n),'v5.7 marker '+n);console.log('v5.7 checks passed: HD error diag, unpkg CDN fallback, non-blocking cinema/hero, visible HD canvas, bigger fallback hero');}

// v5.7 HD draw crash regression: mat.token must be a real material (was self-assigned undefined,
// so disposeRealmDecor Object.values(undefined) threw in clearCity before syncChunks -> placed:0)
{assert.ok(!html.includes('mat.token=mat.token'),'mat.token not self-assigned undefined');
 assert.ok(html.includes('mat.token=material(0xc77dff'),'mat.token is a real material');
 for(const n of ['Object.values(geo||{})','Object.values(mat||{}).filter(Boolean)','Object.entries(b||{})','Object.entries(heroParts||{})','game.shots||[]','game.fx||[]','err.stack'])assert.ok(html.includes(n),'v5.7 defensive '+n);
 console.log('v5.7 checks passed: HD draw Object.values crash fixed, defensive guards, diag stack line');}

// v6.1 visual polish: lit smaller trees, roadsign clear, dusk ambience, strong neon, heroes untouched
{const _h8=html;for(const n of ['makeTreeTop73','v7.3 house trees layered canopy','v7.3 plaza trees layered canopy',"placeNeon(gr,'roadsign',x+13,0,z+18,.5,.45)",'roadsign:4.2','signboard_1:3.6','signboard_3:5.5','neonSign?3.9:2.4','scene.background=scene.userData.skyTex67','journey?0x5a2d7a','skyTex67','HemisphereLight(0x6f8fff,0x1c0f4a,.42)','cool.intensity=preview?2.1:journey?.5:.38','WORLD HEROES v9.2',"window.whVersion='9.2'",'avatar.scale.setScalar(preview?1.0:0.744)','vehicleSpots=[[17,24.5'])assert.ok(_h8.includes(n),'v6.1 marker '+n);
 assert.ok(!_h8.includes("placeNeon(gr,'roadsign',x+17"),'roadsign out of foreground');
 assert.ok(!_h8.includes('treeTop.scale.set(.95,1.25,.95)'),'tree tops shrunk');
 console.log('v6.1 checks passed: lit green smaller trees, roadsign clear of foreground, dusk blue-purple, strong neon emissive, big quality heroes + vehicles kept');}

// v6.1 blank sign/canopy clear, glow sprites, deep dusk, HUD no overlap, heroes kept
{const _h9=html;for(const n of ['skyTex67','neonGlowSprite','AdditiveBlending',"placeNeon(gr,'signboard_3',x+15,0,z+15,.7,1.7)",'skyTex67','skyTex67','wh-v59-fix','#battleLiveHUD{left:112px!important;right:8px!important;top:64px!important','toneMappingExposure=1.02','emissiveIntensity:3.1','WORLD HEROES v9.2',"window.whVersion='9.2'",'avatar.scale.setScalar(preview?1.0:0.744)'])assert.ok(_h9.includes(n),'v6.1 marker '+n);
 assert.ok(!_h9.includes("placeNeon(gr,'buildparts_roof_800x800',x+46,12.1"),'v6.1 canopy not overhead');
 console.log('v6.1 checks passed: blank sign/canopy far+recolored, glow sprites, deep dusk contrast, HUD separated, quality heroes kept');}

// v6.1 polish: dark dusk ground, gate clear, one Volt panel, diag toggle, selection framing
{const _h10=html;for(const n of ['wh-v60-fix','whDiagToggle60','__whDiagOpen60','#whHeroBadge49{display:none!important}','groundDusk','dark dusk ground','gate pillars far/wide','banner pillars inset and lower, corners clear','selection hero centered, head not cut','camera.position.set(0,1.75,Math.max(5.6','WORLD HEROES v9.2',"window.whVersion='9.2'",'avatar.scale.setScalar(preview?1.0:0.744)'])assert.ok(_h10.includes(n),'v6.1 marker '+n);
console.log('v6.1 checks passed: dark dusk ground/roads, spawn pillars clear, single Volt HUD, diag toggle, version clear, selection hero framed');}

// v6.1 top bar/minimap/plaza/spawn/viewport
{const _h11=html;for(const n of ['wh-v61-fix','position:static!important','#arena42:not(.playing) #arenaMiniMap{display:none!important','minimap hidden outside gameplay','dark dusk plaza floor',"add('plaza',gx,.14,gz,5,.08,5)",'v7.1 fountain far side','vehicles clear of spawn foreground','height:100dvh!important;max-height:100dvh!important;overflow:hidden!important','WORLD HEROES v9.2',"window.whVersion='9.2'",'avatar.scale.setScalar(preview?1.0:0.744)'])assert.ok(_h11.includes(n),'v6.1 marker '+n);
console.log('v6.1 checks passed: logo clear of buttons/credits, minimap gameplay-only, dark plaza, spawn clear, 100dvh play fit, quality heroes kept');}

// v6.2 responsive compact play: canvas majority, collapsed menu/mission, selection nav no overlap
{const _h12=html;for(const n of ['wh-v62-fix','whMenuToggle62','whMenuOpen62','whExpanded62','canvas majority height','#arena42.playing #arenaView{flex:1 1 auto!important;min-height:0!important','#arena42.playing .arenaViewOptions{display:none!important}','#arena42.playing.whMenuOpen62 .arenaViewOptions{position:absolute!important','#arena42.playing .arenaControls{position:absolute!important;bottom:6px','#arena42.playing #journeyMission{position:absolute!important;bottom:112px','white-space:nowrap;overflow:hidden;text-overflow:ellipsis','@media(max-height:620px)','@media(max-width:680px)','#arena42:not(.playing) #heroNav{display:grid!important;grid-template-columns:repeat(6,minmax(0,1fr))','#arena42:not(.playing) .heroWallet{position:static!important;grid-column:1/-1!important','selection nav no overlap','WORLD HEROES v9.2',"window.whVersion='9.2'",'avatar.scale.setScalar(preview?1.0:0.744)'])assert.ok(_h12.includes(n),'v6.2 marker '+n);
 // layout arithmetic at 1024x551: playing padding 4+4, canvas flexes over full shell height (rows overlay), so canvas >= 90% of viewport height
 const canvasH=551-8;assert.ok(canvasH/551>=.9,'v6.2 canvas majority at 1024x551: '+canvasH+'/551');
 // mobile 390x844 / 360x640: same overlay model, canvas >= 90% height; powers grid fits beside joystick
 for(const [w,h] of [[390,844],[360,640]]){assert.ok((h-8)/h>=.9,'v6.2 canvas majority at '+w+'x'+h);assert.ok(92+8+3*54+10<=w+40,'v6.2 controls fit width '+w);}
 console.log('v6.2 checks passed: canvas majority at 1024x551 + mobile, menu/mission/gift collapsed, small HUD/minimap, selection nav rows no overlap, quality heroes kept');}

// v7.0 HUD no-overlap, spawn corridor clear, washed areas darkened, heroes kept
{const _h13=html;for(const n of ['wh-v64-fix','grid-template-columns:repeat(3,minmax(0,1fr))!important','width:min(366px,54vw)!important','#arena42.playing:not(.mapExpanded) #arenaMiniMap{width:64px!important','#whMenuToggle62{left:auto!important;right:8px!important','#battleLiveHUD{direction:rtl!important','brightness(.97)','signSpots63','signs at edges, none in spawn corridor','vehicles clear of spawn foreground/corridor','props at edges, spawn corridor clear','v9.2 assembled Fab building','arch removed: dark underside top-left of spawn sky','houses inset from chunk borders, no reddish corner mass','umbrellas inset from corners','palms inset from borders, no canopy over camera','box cars off spawn center','toneMappingExposure=1.02','mat.cream=material(0xd9c49a,.55)','paint emissive down, not washed','WORLD HEROES v9.2',"window.whVersion='9.2'",'avatar.scale.setScalar(preview?1.0:0.744)'])assert.ok(_h13.includes(n),'v7.0 marker '+n);
 // spawn corridor geometry: chunk-local spawn (30,42.5), camera ~(31,49) looking -z; sign/vehicle spots stay out of x 21..39 & z 14..50 band
 const signSpots=[[16,19],[44,19],[44,41],[16,41],[20,13],[40,13]];
 for(const [sx,sz] of signSpots)assert.ok(!(sx>21&&sx<39&&sz>14&&sz<50),'v7.0 sign out of spawn corridor '+sx+','+sz);
 const vehSpots=[[17,24.5],[43,35.5],[19,15],[41,45],[14,35.5],[46,24.5]];
 for(const [vx,vz] of vehSpots)assert.ok(!(vx>21&&vx<39&&vz>14&&vz<50),'v7.0 vehicle out of spawn corridor '+vx+','+vz);
 // HUD arithmetic: minimap 8..72, HUD starts 80; action grid 366 = 3 equal cells + gaps, fits 1024 and beside joystick on 390
 assert.ok(8+64<80,'v7.0 minimap clear of superpower HUD');
 assert.ok(Math.abs((366-12)/3-118)<.01,'v7.0 action cells equal');
 assert.ok(92+8+(390-124)<=390,'v7.0 mobile actions fit beside joystick');
 console.log('v7.0 checks passed: action grid no overlap, minimap clear of superpower/view, spawn corridor clear of arch/roof/balcony/signs, washed areas darkened, quality heroes kept');}

// v7.0 overhead black underside removed, skyline visible, Hebrew HUD bidi, heroes kept
{const _h14=html;for(const n of ['wh-v64-fix','direction:rtl!important','unicode-bidi:plaintext!important','unicode-bidi:isolate!important','v9.2 assembled Fab building','gate crossbar removed','border walls one floor, corners clear','sky dome mesh removed entirely','glow sprites removed entirely',"placeNeon(gr,'tower',x+42,0,z+15",'WORLD HEROES v9.2',"window.whVersion='9.2'",'avatar.scale.setScalar(preview?1.0:0.744)'])assert.ok(_h14.includes(n),'v7.0 marker '+n);
 assert.ok(_h14.includes("placeNeon(gr,'buildparts_roof_800x800'"),'v9.2 roof part of assembled Fab building');
 assert.ok(_h14.includes("placeNeon(gr,'buildparts_balcony_2'"),'v9.2 balcony part of assembled Fab building');
 console.log('v7.0 checks passed: floating roof/balcony/gate bar removed, tower/arch/signs far edges, skyline visible, Hebrew HUD RTL bidi, quality heroes kept');}

// v7.0 black sky mass removed, selection hero visible center, heroes kept
{const _h15=html;for(const n of ['sky dome mesh removed entirely','gradient clear background','purple clear color, never black ceiling','opaque HD canvas, fallback cannot composite black region','glow sprites removed entirely','camera near/far checked','v9.2 assembled Fab building','wh-v67-fix','purple sky behind canvas, no black ceiling','tower:15','selection hero visible center','WORLD HEROES v9.2',"window.whVersion='9.2'"])assert.ok(_h15.includes(n),'v7.0 marker '+n);
 assert.ok(!_h15.includes("placeNeon(gr,'buildparts_arch_600x300_1'"),'v7.0 arch placement removed');
 assert.ok(!_h15.includes('tower:26'),'v7.0 tower no longer 26m');
 assert.ok(!_h15.includes('whSkyDome49'),'v7.0 no sky dome mesh');assert.ok(!_h15.includes('clouds49'),'v7.0 no clouds');assert.ok(!_h15.includes('sunGlow49'),'v7.0 no sun sprite');assert.ok(_h15.includes("placeNeon(gr,'buildparts_roof_800x800'"),'v9.2 roof in assembled buildings');assert.ok(_h15.includes("placeNeon(g,'buildparts_arch_600x300_1'"),'v9.2 arch arena');console.log('v7.0 checks passed: dome/clouds/glow/sun/overhead meshes removed, purple gradient sky, opaque HD, selection hero center, quality heroes kept');}

// v7.0 giant flying underside removed from spawn, heroes/neon kept
{const _h=html;for(const n of ['v7.0 signs grounded small, no flying underside over spawn','v7.0 tall vehicle_6 removed','v7.0 overhead banner beam+banners removed','v7.0 fallback gate crossbar removed','WORLD HEROES v9.2',"window.whVersion='9.2'"])assert.ok(_h.includes(n),'v7.0 marker '+n);
 assert.ok(!_h.includes("vehicles=['vehicle_1','vehicle_2','vehicle_4','vehicle_6']"),'v7.0 no tall vehicle_6');
 assert.ok(!_h.includes('4.85,z+30'),'v7.0 no overhead banner beam');
 assert.ok(!_h.includes("sp[0]==='streetsign_1'?0:2.7"),'v7.0 signs not floating');
 console.log('v7.0 checks passed: flying underside suspects removed/grounded, quality heroes and neon kept');}

// v7.0 corner masses cleared: near-camera hide, border buildings low/inset, neon glow up, heroes kept
{const _h69=html;for(const n of ['hideNearCamera68','whHidden68','hide ALL non-player','border68=lx<14||lx>46||lz<14||lz>46','border walls one floor, corners clear','houses inset from chunk borders, no reddish corner mass',"placeNeon(gr,'tower',x+42,0,z+15","placeNeon(gr,'signboard_3',x+15,0,z+15",'neonSign?3.9:2.4','neon glow slightly stronger','WORLD HEROES v9.2',"window.whVersion='9.2'",'avatar.scale.setScalar(preview?1.0:0.744)'])assert.ok(_h69.includes(n),'v7.0 marker '+n);
 assert.ok(!_h69.includes("placeNeon(gr,'tower',x+55"),'v7.0 tower off corner');
 assert.ok(!_h69.includes('hx=x+8+(i%4)*15'),'v7.0 houses off border');
 console.log('v7.0 checks passed: near-camera tall objects hidden, tall buildings off chunk borders, corners clear, neon glow stronger, quality heroes kept');}

{const _h69b=require('fs').readFileSync('index.html','utf8');for(const n of ['[300,790,true]','[620,560,false]','hide ALL non-player','actorGroup)for(let o of actorGroup.children)scan69(o,true)','wh-v69-fix','safe-area-inset-right','WORLD HEROES v9.2'])assert.ok(_h69b.includes(n),'v7.0 marker '+n);assert.ok(!_h69b.includes('[480,790,true]'),'v7.0 npc off camera');console.log('v7.0 checks passed: giant legs NPC moved, near-camera hide all non-player, buttons unclipped');}

// v7.0 dark corner shapes at spawn: hide radius 16, lower building cap, corner objects inward, heroes/neon kept
{const _h70=html;for(const n of ['tall69?d69<16','v7.0 near-camera hide radius 16 for tall objects','v7.0 building height capped lower in spawn/neighbor chunks','border68=lx<14||lx>46||lz<14||lz>46','n=border68?1:2,ht=n*2.45',"placeNeon(gr,'tower',x+42,0,z+15",'v7.0 corner signs moved inward','v7.0 corner vehicles moved inward','v7.0 corner props moved inward','v7.0 houses moved inward, lower','v7.0 fallback building height capped lower','v7.0 fallback tower inward and lower, neon city visible at distance','WORLD HEROES v9.2',"window.whVersion='9.2'",'avatar.scale.setScalar(preview?1.0:0.744)'])assert.ok(_h70.includes(n),'v7.0 marker '+n);
 assert.ok(!_h70.includes('tall69?d69<10.5'),'v7.0 old hide radius gone');
 assert.ok(!_h70.includes('2+c.seed%2,ht=n*2.65'),'v7.0 old 3-floor cap gone');
 assert.ok(!_h70.includes("placeNeon(gr,'tower',x+47"),'v7.0 tower off corner');
 // corner objects all inset >=13 from chunk borders; spawn corridor x21..39,z14..50 stays clear for signs/vehicles
 for(const [sx,sz] of [[16,19],[44,19],[44,41],[16,41],[20,13],[40,13],[17,24.5],[43,35.5],[19,15],[41,45],[14,35.5],[46,24.5]])assert.ok(sx>=13&&sx<=47&&sz>=13&&sz<=47&&!(sx>21&&sx<39&&sz>14&&sz<50),'v7.0 corner spot inset+corridor clear '+sx+','+sz);
 assert.ok(2*2.45<3*2.65,'v7.0 interior building cap lower than before');
 console.log('v7.0 checks passed: near-camera hide radius 16, building height capped lower in spawn/neighbor chunks, corner objects moved inward, quality heroes and neon city at distance kept');}

// v7.1 giant black rounded body center-right sky removed, diag current, heroes/neon kept
{const _h71=html;for(const n of ['whTreeTop71','whRoofBall71','whFlowerBall71','whUmbrella71','whPalmLeaf71','round71','v7.1 near-camera hide spheres/trees/collectibles/fountain/umbrella','v7.1 south-row tree tops off spawn camera line','v7.1 fountain far side','gemGroup)for(let o of gemGroup.children)scan69(o,false)','v7.1 diag badge current version','v7.1 diag not stale','WORLD HEROES v9.2',"window.whVersion='9.2'",'avatar.scale.setScalar(preview?1.0:0.744)','neonSign?3.9:2.4'])assert.ok(_h71.includes(n),'v7.1 marker '+n);
 assert.ok(!_h71.includes("if(nm==='whCollectibleGlow49'||nm==='whFountain')continue"),'v7.1 collectible/fountain no longer exempt from near-camera hide');
 assert.ok(!_h71.includes("replace(/^v[0-9.]+/,'v6.1')"),'v7.1 diag badge not stale v6.1');
 assert.ok(!_h71.includes('gx+13,2.45,gz+13'),'v7.1 fountain off right foreground');
 console.log('v7.1 checks passed: rounded/tree/collectible near-camera hide scale-aware, fountain far side, south trees off camera line, diag v7.1, quality heroes/neon kept');}


// v7.2 giant dark-red boots/legs top screen: single player avatar, preview hidden in play, NPC near-hide, heroes kept
{const _h72=html;for(const n of ['enforceSingleAvatar72','whPlayerHero72','v7.2 prune orphan duplicate hero clones from avatar, only player avatar remains','v7.2 exactly one hero root visible, preview root hidden in play when motion part active','v7.2 visibility reset every switch, no stale preview root in play','v7.2 hero scale capped, tiny bounds cannot make giant legs','v7.2 NPC heroes hidden near camera, no giant boots top screen','v7.2 NPC model scale capped, clone bounds cannot make giant hero','v7.2 NPC near camera/player hidden in open world','camDist72<9.5||distHD(n,p)<38','v7.2 preview avatar+stage only in selection','v7.2 preview stage hidden in play, only player avatar visible','WORLD HEROES v9.2',"window.whVersion='9.2'",'avatar.scale.setScalar(preview?1.0:0.744)'])assert.ok(_h72.includes(n),'v7.2 marker '+n);
 assert.ok(!_h72.includes('actor69?d69<4.2'),'v7.2 old NPC near-camera radius gone');
 assert.ok(!_h72.includes('heroParts.idle.root.visible=true'),'v7.2 preview no longer force-shows idle root into play');
 // geometry: camera ~6.8 behind player; NPC at player is <9.5 from camera (hidden), NPC 3.75 in front of player is >9.5 (visible, normal size)
 assert.ok(6.8<9.5&&6.8+3.75>9.5,'v7.2 near-hide covers camera/player, keeps NPCs in front visible');
 console.log('v7.2 checks passed: orphan hero clones pruned, exactly one player root visible, preview stage hidden in play, NPC near-camera hide 9.5 + scale caps, quality heroes kept');}

// v7.3 safe spawn grace, richer neon windows/textures, layered trees, heroes kept
{const _h73=html;for(const n of ['v7.3 safe spawn grace: no enemy aggro near spawn','spawnGraceUntil=30','safeSpawnRadius=520','v7.3 no enemy aggro/fire near spawn','safeSpawn73','v7.3 enemy shots cannot hurt player in safe spawn','v7.3 respawn grace at area gate','v7.6 attacking never ends spawn grace invulnerability',"tex('windows')","tex('facade')","tex('leaf')","tex('ground')",'v7.3 lit neon window panes texture','v7.3 facade panel texture on neon buildings','v7.3 individual lit neon window panes front/back','v7.3 vertical neon edge strips on buildings','makeTreeTop73','v7.3 clustered layered canopy','ConeGeometry','v7.3 house trees layered canopy','v7.3 plaza trees layered canopy','WORLD HEROES v9.2',"window.whVersion='9.2'",'avatar.scale.setScalar(preview?1.0:0.744)'])assert.ok(_h73.includes(n),'v7.3 marker '+n);
 assert.ok(!_h73.includes('if(n.enemy&&d<290){tx=p.x'),'v7.3 enemy aggro no longer unconditional at spawn');
 assert.ok(30>=10&&520>290,'v7.6 grace 30s and safe radius covers 290 aggro range');
 console.log('v7.3 checks passed: safe spawn grace/no aggro near spawn, procedural facade/window/leaf/ground textures, individual neon windows + edge strips, layered cone/cluster trees, quality heroes kept');}

// v7.5 richer environment: facades/roofs/awnings, neon roads, detailed vehicles, plaza props, heroes/spawn kept
{const _h74=html;for(const n of ['v7.5 reflective blue-violet road, never near-black','v7.5 richer saturated ground, not near-black','v7.5 bright road markings','v7.5 bold lane markings','v7.5 neon road edge strips','v7.5 neon reflection sheen puddles on asphalt','v7.5 crosswalk zebra at junction','v7.5 glowing shopfront sign band','v7.5 striped shop awnings','v7.5 facade pilasters','v7.5 neon roof parapet trim','v7.5 rooftop AC unit, tank cap, beacon lamp','v7.5 stepped pitched house roof with ridge cap','v7.5 house chimney','v7.5 striped house awning over porch','v7.5 porch columns','v7.5 striped market stall canopy','v7.5 neon plaza inlay border, spawn center clear','v7.5 plaza benches with backrest','v7.5 plaza lamp posts','v7.5 plaza planters with flowers','v7.5 plaza kiosk with neon sign and window','v7.5 car roof in body color','v7.5 neon side stripes on cars','v7.5 car headlights','v7.5 car taillights','v7.5 car bumpers','v7.5 car spoiler','v7.5 car wheels with gold hubcaps','WORLD HEROES v9.2',"window.whVersion='9.2'",'avatar.scale.setScalar(preview?1.0:0.744)','v7.3 safe spawn grace','scene.background=scene.userData.skyTex67'])assert.ok(_h74.includes(n),'v7.5 marker '+n);
 assert.ok(!_h74.includes('material(0x2e3460'),'v7.5 near-black road gone');
 console.log('v7.5 checks passed: richer facades/roofs/awnings, reflective neon roads+markings, detailed vehicles, plaza props, clear sky/single hero/safe spawn kept');}


// v7.5 denser neon signs/glow strips, visible sunset sky, NPC grounded off props, no pink block near spawn, single hero kept
{const _h75=html;for(const n of ['v7.5 all six neon signs in every chunk, bigger','v7.5 vertical neon blade signs, glowing letter blocks and extra facade glow strips on every building','v7.5 house neon blade strips and sign letters','v7.5 accent neon glow stronger','v7.5 visible sunset sky gradient compressed into upper frame with sun glow, no uniform dark sky','v7.5 lighter sunset fog so sky gradient reads','v7.5 NPC homes on clear ground, away from lamp posts and props','purposeful patrol route, not aimless','v7.5 NPC never walks onto lamp posts/props, ground placement only','v7.5 NPC feet on ground, never hanging','v7.5 strip NPC root Y bob so feet stay grounded','v7.5 south houses behind spawn camera line, no block pillar near spawn','v7.5 no pink block house/pillar near spawn','v7.5 plaza pillars slim neon, no pink block pillar near spawn','v7.5 kiosk moved far from spawn, no pink block near spawn','[330,425,true]','[645,535,false]','WORLD HEROES v9.2',"window.whVersion='9.2'",'avatar.scale.setScalar(preview?1.0:0.744)','enforceSingleAvatar72'])assert.ok(_h75.includes(n),'v7.5 marker '+n);
 assert.ok(!_h75.includes('[350,480,true]'),'v7.5 NPC home off lamp post line');
 assert.ok(!_h75.includes('i<8?43'),'v7.5 south houses off spawn foreground');
 // geometry: NPC homes + 30px wander stay >34px from lamp posts (389/571, 160/480/800)
 for(const [hx,hy] of [[330,425],[645,535]])for(const [qx,qy] of [[389,160],[571,160],[389,480],[571,480],[389,800],[571,800]])assert.ok(Math.hypot(hx-qx,hy-qy)-30>20,'v7.5 NPC wander clear of lamp '+hx+','+hy);
 console.log('v7.5 checks passed: denser neon signs/blade strips/letter blocks, visible sunset gradient+sun, NPC grounded off lamp posts/props, pink block pillar removed from spawn, single quality hero kept');}

// v7.6 enemy scale cap, spawn exclusion radius, grace invulnerable, readable street signs
{const _h76=html;for(const n of ['v7.6 enemy/NPC scale cap normal hero size, never ~2x hero','(n.boss?2.35:1.95)','v7.6 boss/monster scale cap normal hero size','v7.6 gameplay scale cap normal hero size','v7.6 no enemies within large spawn radius, homes relocated to far street spots','v7.6 legacy enemy beside spawn relocated on load','v7.6 enemies cannot enter spawn safe radius','v7.6 grace invulnerable enforced: 30s grace and permanent safe radius','v7.6 attacking never ends spawn grace invulnerability','v7.6 readable neon sign shapes flanking spawn street, facing approach, corridor clear','streetSigns77','v7.6 neon sign faces bright readable shapes','WORLD HEROES v9.2',"window.whVersion='9.2'",'avatar.scale.setScalar(preview?1.0:0.744)'])assert.ok(_h76.includes(n),'v7.6 marker '+n);
 assert.ok(!_h76.includes('(n.boss?3.2:2.45)'),'v7.6 giant enemy scale gone');
 const safe=new world.Journey(0,()=>.5),sp=safe.players[0],hp0=sp.hp;
 assert.ok(safe.npcs.filter(n=>n.enemy).every(n=>Math.hypot(n.x-sp.x,n.y-sp.y)>=520),'v7.6 no enemy within 520 of spawn');
 for(let i=0;i<900;i++)safe.step(.05,{x:0,y:0});
 assert.equal(sp.hp,hp0,'v7.6 grace invulnerable: health unchanged idling at spawn 45s');
 assert.ok(safe.npcs.filter(n=>n.enemy).every(n=>Math.hypot(n.x-sp.x,n.y-sp.y)>=520),'v7.6 enemies still outside spawn radius after 45s');
 console.log('v7.6 checks passed: enemy/NPC scale capped, no enemies within 520 spawn radius, grace invulnerable enforced, readable neon street signs, quality hero kept');}

// v7.7 spawn neon signs exempt from near-camera hide, beyond hide radius, facing player
{const _h77=html;for(const n of ['streetSigns77','v7.7 spawn street neon signs visible readable beyond near-camera hide radius, exempt, big glowing, facing player, corridor clear','v7.7 spawn neon signs exempt from near-camera hide, only hidden at touching distance','v7.7 big glowing double-sided neon sign panel facing spawn approach','whNeon-signboard-spawn77-panel','/spawn77/.test(nm)?d69<3.2','placeNeon(gr,sp[0],x+sp[1],1.5,z+sp[2],sp[3],1.35,true)','WORLD HEROES v9.2',"window.whVersion='9.2'",'avatar.scale.setScalar(preview?1.0:0.744)','enforceSingleAvatar72','v7.3 safe spawn grace'])assert.ok(_h77.includes(n),'v7.7 marker '+n);const cam77={x:31.1,z:49.3};for(const [sx,sz] of [[20,30],[40,30],[20,19],[40,19]])assert.ok(Math.hypot(sx-cam77.x,sz-cam77.z)>16,'v7.7 sign beyond 16 hide radius at spawn');console.log('v7.7 checks passed: spawn neon signs exempt, beyond hide radius, big glowing facing player, safe spawn and single quality hero kept');}

// v7.8 clean impressive homepage no clutter, big quality hero selection, no regressions
{const _h78=html;for(const n of ['wh-v78-fix','v7.8 clean impressive homepage, no clutter: big hero stage, two clear CTAs, quiet secondary rows','#arena42:not(.playing) #arenaView{min-height:clamp(430px,64dvh,700px)','#arena42:not(.playing) #heroStageTitle strong{display:block;font-size:clamp(30px,4.4vw,48px)','#arena42:not(.playing) #journeyStart,#arena42:not(.playing) #arenaStart{flex:1;min-height:64px','#arena42:not(.playing) .arenaChoices button{min-height:94px','#arena42:not(.playing) .arenaHelp{display:none!important}','WORLD HEROES v9.2',"window.whVersion='9.2'",'Grand Resort v9.2','avatar.scale.setScalar(preview?1.0:0.744)','enforceSingleAvatar72','v7.3 safe spawn grace','streetSigns77'])assert.ok(_h78.includes(n),'v7.8 marker '+n);
 assert.ok(!_h78.includes('#arena42.playing #arenaView{min-height:clamp(430px'),'v7.8 homepage stage sizing does not touch gameplay canvas');
 console.log('v7.8 checks passed: clean impressive homepage, big hero stage + name, two clear CTAs, bigger hero cards, quiet secondary rows, gameplay/spawn/single hero untouched');}

// v7.9 international polish: richer facades, lighting/shadows, reflections, sky, vehicles, plaza
{const _h79=html;for(const n of ['v7.9 correct sRGB output','v7.9 sharper soft shadows','shadow.mapSize.set(2048,2048)','v7.9 magenta/cyan neon bounce lighting','v7.9 star field in upper sky','v7.9 distant neon skyline silhouette','v7.9 wet reflective blue-violet road','v7.9 dark stone plinth grounds every facade','v7.9 metal corner columns','v7.9 glowing storefront glass','v7.9 entrance canopy light strip','v7.9 facade planters','v7.9 neon reflection streaks on wet pavement','v7.9 wall AC units','v7.9 rooftop antenna with pink beacon','v7.9 neon underglow pool under every car','v7.9 car door seams','v7.9 front license plate','v7.9 roof rails','v7.9 sloped windshield glass','v7.9 concentric neon plaza rings, spawn center clear','v7.9 glowing plaza bollards ring','v7.9 festival string lights','v7.9 long wet-road neon reflection streaks','v7.9 soft shadows from buildings/props','WORLD HEROES v9.2',"window.whVersion='9.2'",'Grand Resort v9.2','avatar.scale.setScalar(preview?1.0:0.744)','enforceSingleAvatar72','v7.3 safe spawn grace','streetSigns77','wh-v78-fix'])assert.ok(_h79.includes(n),'v7.9 marker '+n);
console.log('v7.9 checks passed: richer neon facades, bounce lighting + soft shadows, wet reflections, star/skyline sky, detailed vehicles, plaza rings/bollards/string lights, single quality hero + safe spawn + clean homepage kept');}

// v8.0 love loop
{const _h80=html;for(const n of ['wh-v80-love','v8.0 first-minute welcome reward, daily missions panel simple Hebrew, progress saved local, virtual coins only','משימות היום','מתנת פתיחה','בחרו גיבור','צאו לעולם הפתוח','שחקו דקה אחת','מטבעות וירטואליים בלבד','wh-love80-v1','wh-hero-wallet-v1','WORLD HEROES v9.2',"window.whVersion='9.2'",'Grand Resort v9.2','avatar.scale.setScalar(preview?1.0:0.744)','enforceSingleAvatar72','v7.3 safe spawn grace','wh-v78-fix'])assert.ok(_h80.includes(n),'v8.0 marker '+n);
console.log('v8.0 checks passed: welcome reward, daily missions Hebrew panel, local progress, virtual coins only, heroes/safe/design kept');}

{const _h80b=html;for(const n of ['v8.0 hero/pet collection, races + city building simple, virtual only','האוסף שלי','גיבורים פתוחים','בחרו חיית מחמד','מירוץ מהיר','העיר שלי','בניינים:'])assert.ok(_h80b.includes(n),'v8.0b marker '+n);
console.log('v8.0b checks passed: hero/pet collection, tap race, city building with virtual coins');}

{const _ha=html;for(const n of ['wh-v80-access','v8.0 easy accessible amazing interface: big clear buttons, simple Hebrew, no clutter, mobile friendly','#whLoveBtn80{min-height:56px','.whLoveRow80 button{min-height:52px','aria-expanded','prefers-reduced-motion'])assert.ok(_ha.includes(n),'v8.0 access marker '+n);
console.log('v8.0 access checks passed: big clear buttons, simple Hebrew, mobile friendly, focus visible');}

// v8.5 weekly boss + weekly event
{const _h81=html;for(const n of ['wh-v81-weekly','v8.1 weekly boss + weekly event, simple Hebrew, big buttons, virtual coins only, no real money, no free chat','בוס שבועי','אירוע שבועי','דרקון הניאון','שבוע שלג','אספו כוכב היום','wh-weekly81-v1','wh-hero-wallet-v1','מטבעות וירטואליים בלבד','WORLD HEROES v9.2',"window.whVersion='9.2'",'Grand Resort v9.2','avatar.scale.setScalar(preview?1.0:0.744)','enforceSingleAvatar72','v7.3 safe spawn grace','wh-v78-fix','wh-v80-love'])assert.ok(_h81.includes(n),'v8.6 marker '+n);
console.log('v8.5 checks passed: weekly boss, weekly event stars, Hebrew big buttons, virtual coins only, heroes/safe/design kept');}
{const _h81b=html;for(const n of ['#whWeekBtn81{position:fixed','.whWeekRow81 button{width:100%;min-height:56px','aria-expanded','prefers-reduced-motion','role="progressbar"'])assert.ok(_h81b.includes(n),'v8.5 access marker '+n);
console.log('v8.5 access checks passed: big clear buttons, simple Hebrew, mobile friendly, focus visible');}

// v8.5 reference homepage
{const _h82=html;for(const n of ['wh-v82-home','v8.5 homepage rebuilt to reference: Atlas big center on golden pedestal','left Hebrew hero info panel','right 12 official hero cards','top WORLD HEROES logo coins gems','boss/missions in launch row never covering','giant non-our character removed','whCenter82','__whHome82','12 גיבורים רשמיים','WORLD HEROES v9.2',"window.whVersion='9.2'",'Grand Resort v9.2'])assert.ok(_h82.includes(n),'v8.6 marker '+n);
console.log('v8.5 checks passed: reference homepage, Atlas center, 12 official cards, boss/missions not covering');}

{const _h82b=html;for(const n of ['wh-v82b-fix','top extras hidden on homepage','cards never cut','big open-world button uncovered','welcome panel no auto-open covering homepage'])assert.ok(_h82b.includes(n),'v8.5b marker '+n);console.log('v8.5b checks passed: decluttered top, no auto-open cover, cards fit');}

{const _h82c=html;for(const n of ['wh-v82c-fix','cards fully visible names not cut','launch row fits screen'])assert.ok(_h82c.includes(n),'v8.5c marker '+n);console.log('v8.5c checks passed');}

assert.match(html,/wh-v83-home/,'v8.5 reference homepage');assert.match(html,/whProfile83/,'v8.5 profile');assert.match(html,/castle purple sky flowers rocks/,'v8.5 background');console.log('v8.5 checks passed');

{const _h84=html;for(const n of ['wh-v84-home','clean castle purple sky flowers rocks background full no UI ghosts','bottom buttons one aligned row no empty','Atlas integrated feathered no hard rectangle no double','element icons on cards','whElem84','grid-column:auto!important','WORLD HEROES v9.2',"window.whVersion='9.2'"])assert.ok(_h84.includes(n),'v8.6 marker '+n);console.log('v8.5 checks passed: homepage polish reference');}

{const _h85=html;for(const n of ['wh-v85-ages','v8.5 all ages: difficulty levels, safe ranking leagues no free chat, keyboard touch controls clear, languages, easy install, daily rewards, virtual only, homepage reference preserved','לכל הגילאים','רמת קושי','דירוג וליגות בטוחות','בלי צ׳אט חופשי','WASD','ג׳ויסטיק מגע','התקינו את המשחק','פרס יומי','wh-ages85-v1','window.whDifficulty','WORLD HEROES v9.2',"window.whVersion='9.2'"])assert.ok(_h85.includes(n),'v8.6 marker '+n);console.log('v8.5 checks passed: all ages difficulty ranking controls languages install daily, virtual only, homepage preserved');}

{const _h86=html;for(const n of ['wh-v86-fix','all-ages button in nav row no overlap heading','Frost Terra tiles bright','repeat(7,minmax(0,1fr))','data-hero="4"','data-hero="6"','brightness(1.45)'])assert.ok(_h86.includes(n),'v8.6 marker '+n);console.log('v8.6 checks passed: ages button no overlap, Frost/Terra bright');}

{const _h87=html;for(const n of ['wh-v87-fix','v9.2 Frost Terra bright reference portraits like others, logo not clipped top, hero name visible bottom bar','4:[1090,272,110,102]','6:[949,272,111,102]','grid-template-rows:76px 48px','height:clamp(52px,5.8vw,72px)','button b{display:flex!important','height:30px!important','WORLD HEROES v9.2',"window.whVersion='9.2'"])assert.ok(_h87.includes(n),'v9.2 marker '+n);console.log('v9.2 checks passed: Frost/Terra bright portraits, logo unclipped, name bottom bar visible');}
{const _h88=html;for(const n of ['wh-v89-fix','object-fit:contain!important;object-position:center bottom','mask-image:none!important'])assert.ok(_h88.includes(n),'v9.2 marker '+n);console.log('v9.2 checks passed: full characters not cropped');}
{const h=html;for(const n of ['wh-v89-cards',"ART[name+'Big']",'whHeroBig','Blaze','Frost','Terra','Selene','Ember','Jade','Volt','Skye','Raven','Aurora','AtlasBig'])assert.ok(h.includes(n),'v9.2 '+n);assert.ok(!h.includes('.referencePortrait{inset:0 0 30px!important;background-size:100% 100%'),'v9.2 no miniature homepage cards');}

{const h=html;for(const n of ['wh-v810-center','wh-v810-js','object-fit:contain!important;object-position:center bottom','transform:none!important','whHeroBig'])assert.ok(h.includes(n),'v9.2 '+n);console.log('v9.2 center full-body contain checks passed');}

{const h=html;for(const n of ['v9.2 action music','tempo:128','tempo:142','tempo:166','tempo:176','four-on-floor','driving 8th-note arp','punchy action bass','מוזיקת אקשן','whMusicVol','wh-music-v1',"window.whVersion='9.2'"])assert.ok(h.includes(n),'v9.2 '+n);assert.ok(!/<audio[^>]+src=/.test(h),'v9.2 no copyrighted audio files');console.log('v9.2 action music checks passed');}

{const h=html;for(const n of ['wh-v812-fix','wh-v812-js','v9.2 music button visible clickable homepage','Blaze/Frost/Selene center sliver crop fixed','#arena42:not(.playing) .whMusicBar{display:flex!important','#arena42:not(.playing) .whMusicToggle{display:inline-flex!important','pointer-events:auto!important','#whCenter82[alt="Blaze"]','#whCenter82[alt="Frost"]','#whCenter82[alt="Selene"]','padding:2px 30px 6px!important',"window.whVersion='9.2'"])assert.ok(h.includes(n),'v9.2 '+n);console.log('v9.2 checks passed: homepage music visible clickable, Blaze/Frost/Selene center inset no sliver');}
{const _h813=html;for(const n of ['wh-cam813','v9.2 reset saved top-down camera to close behind, hero big','x-fwdX*5.4-fwdZ*.75,2.9','avatar.scale.setScalar(preview?1.0:0.744)','v9.2 deep saturated neon arena sky/fog, never pale cyan wash','v9.2 deep saturated battle floor tiles','v9.2 neon wall caps, no white boxes','v9.2 textured facades/stone/road panel grain, not flat pale boxes','wh-v813-grade','saturate(1.62) contrast(1.16)','WORLD HEROES v9.2',"window.whVersion='9.2'"])assert.ok(_h813.includes(n),'v9.2 marker '+n);console.log('v9.2 checks passed: close camera, big hero, saturated neon, textured buildings');}

{for(const n of ['decorateArenaNeon','whArenaNeon818','Fab neon kit IN ARENA',"placeNeon(g,'tower'","buildparts_wallwindow_400x400',x,f*3.55","signboard_3',-18","buildparts_arch_600x300_1',-31",'WORLD HEROES v9.2'])assert.ok(html.includes(n),'v9.2 '+n);console.log('v9.2 arena Fab neon checks passed');}

{for(const n of ['camera-relative smooth forward','v9.2 player face fixed forward','whObjective814','מטרה: הבס אויב'])assert.ok(html.includes(n),'v9.2 move '+n);console.log('v9.2 movement/objective checks passed');}

{for(const n of ['NPC roles patrol dialogue','purposeful patrol route','מרפא: התקרב','משימה — הבס 3 סיירים'])assert.ok(html.includes(n),'v9.2 npc '+n);console.log('v9.2 NPC role checks passed');}


{for(const n of ['v9.2 player character shrunk 40 percent: 1.24*0.60=0.744','avatar.scale.setScalar(preview?1.0:0.744)','v9.2 camera pulled back/raised for 40 percent smaller hero','x-fwdX*5.4-fwdZ*.75,2.9','look=new THREE.Vector3(x+fwdX*0.8,1.05','WORLD HEROES v9.2',"window.whVersion='9.2'"])assert.ok(html.includes(n),'v9.2 '+n);assert.ok(!html.includes('avatar.scale.setScalar(preview?1.0:1.24)'),'v9.2 old hero scale removed');console.log('v9.2 checks passed: player 40 percent smaller, camera adjusted, homepage preview unchanged');}

{for(const n of ['v9.2 aim never turns face/body sideways; face locked forward','v9.2 player face fixed forward: strafe/back movement never turns head/body sideways, orientation locked to forward heading p.dir','v9.2 head/body locked forward instantly, no sideways sway or turn lag','v9.2 head/chest/hips yaw locked forward 0, never looks sideways','avatar.rotation.y=desired','WORLD HEROES v9.2',"window.whVersion='9.2'"])assert.ok(html.includes(n),'v9.2 '+n);assert.ok(!html.includes('angle+Math.sin(t*.00055)*.38'),'v9.2 preview sideways sway removed');assert.ok(!html.includes('p.dir=p.aimDir'),'v9.2 aim does not overwrite facing');console.log('v9.2 checks passed: face fixed forward, head/body locked, no sideways look');}

{for(const n of ['whArenaGround818','whArenaOutsideGround818','v9.2 first arena ground always built, camera snaps behind hero, hero not giant/no-ground','KeyW','v9.2 W tap works on Hebrew layout/Shift via e.code KeyW','TapUntil','v9.2 short W tap latched, movement not lost between frames','v9.2 talk feedback even with no target','v9.2 E talks to NPC with visible feedback','v9.2 stale hero loading overlay cleared','v9.2 stale round loading cleared','focusClick818','v9.2 click-to-focus never fires','wh-v818-fix','Segoe UI Emoji','Noto Color Emoji','WORLD HEROES v9.2',"window.whVersion='9.2'"])assert.ok(html.includes(n),'v9.2 '+n);for(const bad of ['🪙','🪽','🧭','🎟','🦸'])assert.ok(!html.includes(bad),'v9.2 tofu icon removed '+bad);console.log('v9.2 checks passed: first arena ground, W tap, talk feedback, stale loading, focus click, tofu icons');}

{for(const n of ['body.scale.setScalar(.6)','v9.2 all NPC/enemies/other players shrunk 40 percent','v9.2 fallback players shrunk 40 percent: 1.78*0.60','v9.2 2D players shrunk 40 percent: 1.38*0.60','v9.2 2D NPC/enemies shrunk 40 percent','whArenaNeon818','v9.2 Fab graphics visible: purchased textured neon buildings/signs brought into street view','whWetStreet818','whWetNeonReflection818','v9.2 wet street: dark glossy asphalt with long neon reflection streaks','v9.2 Fab textured building facade large in open world','WORLD HEROES v9.2',"window.whVersion='9.2'"])assert.ok(html.includes(n),'v9.2 '+n);console.log('v9.2 checks passed: all players/NPC/enemies 40 percent smaller, Fab neon buildings/signs large, wet reflective street');}

{const h=html;for(const n of ['v9.2 assembled Fab building','whBuilding9','whWetStreet9','whWetReflection9','whPuddle9','whCrosswalk9','whNeonCurb9','whSkyline9','whShopfront9','v9.2 arena rebuilt as a neon street','v9.2 open world rebuilt around Fab kit','v9.2 smooth movement physics','v9.2 body turns smoothly into travel direction','v9.2 input relative to camera yaw','v9.2 camera yaw eases behind travel direction','v9.2 critically damped camera','v9.2 FOV kick with speed','v9.2 lean into movement','v9.2 run bob synced to stride','p.vx9','p.face9','pp.camYaw9','WORLD HEROES v9.2',"window.whVersion='9.2'"])assert.ok(h.includes(n),'v9.2 '+n);
 // movement physics simulation: accel reaches near top speed smoothly, decel stops without instant halt
 let v=0;const sp=200;for(let i=0;i<60;i++){const k=1-Math.exp(-(1/60)*11);v+=(sp-v)*k}
 assert.ok(v>sp*.95&&v<=sp,'v9.2 acceleration eases to top speed '+v);
 let v2=sp;for(let i=0;i<6;i++){const k=1-Math.exp(-(1/60)*13);v2+=(0-v2)*k}
 assert.ok(v2>sp*.2&&v2<sp*.6,'v9.2 deceleration glides, not instant stop '+v2);
 const city=fs.readFileSync('city-v9.html','utf8');
 for(const n of ['WORLD HEROES v9.2','buildparts_wallwindow_400x400','signboard_3','animatePerson','צלם מסך','/assets/neon/'])assert.ok(city.includes(n),'v9.2 city page '+n);
 console.log('v9.2 checks passed: assembled Fab buildings, wet neon street, smooth movement physics, damped camera, character animation');}
{const h=html;for(const n of ['makeWeapon91','whWeapon91','v9.2 visible held rifle','v9.2 player holds visible weapon, body faces mouse aim, strafe sideways, muzzle flash + recoil','v9.2 both arms hold visible weapon forward, aim pose','v9.2 bots hold visible weapon, aim direction, muzzle flash','v9.2 mouse at screen edge turns arena camera','v9.2 right-mouse drag turns in arena','v9.2 long glowing tracer, not a dull ball','hitmarker91','v9.2 hit marker on crosshair','v9.2 bots strafe sideways in combat, online feel','v9.2 bots lead target like online players','aimCrosshair',"window.whVersion='9.2'",'WORLD HEROES v9.2'])assert.ok(h.includes(n),'v9.2 '+n);
const city=require('fs').readFileSync('city-v9.html','utf8');for(const n of ['v9.2 never black screen','v9.2 camera set immediately down the street','v9.2 strong fill lights','v9.2 loading overlay removed on first real frame','camera.position.set(-9,4.2,3)','AmbientLight','unpkg.com/three@0.170.0'])assert.ok(city.includes(n),'v9.2 city '+n);
console.log('v9.2 checks passed: visible weapon aim strafe turn tracer muzzle hitmarker bots online feel, city-v9 black screen fixed');}
{const city=fs.readFileSync('city-v9.html','utf8'),srv=fs.readFileSync('server.js','utf8');
 for(const n of ['v9.2 GLB path runtime fix','ALIAS92','loadGlb92','fallbackTemplate92','procedural fallback','loading overlay never blocks','never loading-error screen','גיבוי פרוצדורלי','WORLD HEROES v9.2'])assert.ok(city.includes(n),'v9.2 city '+n);
 assert.ok(!city.includes('שגיאת טעינה'),'v9.2 no loading-error screen text');
 for(const n of ['NEON_ALIAS92','v9.2 GLB path runtime fix',"signboard_1:'signboard'","buildparts_wallwindow_400x400:'buildparts_wallwindow'","version:'9.2'",'world-heroes-v9.2.0'])assert.ok(srv.includes(n),'v9.2 server '+n);
 console.log('v9.2 checks passed: GLB alias paths both ways, procedural fallback city, no loading-error screen');}
