const fs=require("fs"),assert=require("assert");
const h=fs.readFileSync(__dirname+"/index.html","utf8");
["City of Kindness v4.6","THREE.WebGLRenderer","CapsuleGeometry","castShadow","rainbow","castle","fountain","Kindness Market","Kindness Bus","אוטובוס החסד","ללוות סבתא במעבר החציה","Help Grandma cross","city-kindness-lang","city-kindness-char","joyVec","pointerup","camYaw","MISSIONS","CHARS","makeKid","labelSprite","doHelp","diamonds","age"].forEach(s=>assert(h.includes(s),"missing "+s));
["כיפה","תפילין","מגן דוד","חרב","נשק"].forEach(s=>assert(!h.includes(s),"forbidden "+s));
assert(fs.existsSync(__dirname+"/index-2d.html"),"2d fallback missing");
assert(fs.existsSync(__dirname+"/assets/city-atlas.webp"),"atlas missing");
["startLang","toggleLang","body.start-open .hud","class=\"start-open\"","addCollider","colliders","WORLD_BOUND","lostpointercapture","targetAge","markerCone","TubeGeometry","plazaTexture","__drops","mini","mlegs","collar","shin","camT","PLAYER_BOUND=57.4","camera.position.set(0,10.6,31.5)"].forEach(x=>assert(h.includes(x),"missing v4.5 "+x));
["pigtails","curly","spiky","waves","iris","pupil","cheek","emblem","mskirt","meye","chips","balloons","birds","sparkles","bench","planter","backdrop-filter","cheerT","__cheer"].forEach(x=>assert(h.includes(x),"missing v4.5 "+x));
console.log("city-of-kindness v4.6 tests OK");
["#top button,#top .pill{pointer-events:auto","clearMovement","stopPropagation","joyUpdate","translate(-50%,-50%)","registerFader","setFaderOpacity","faders","PLAYER_BOUND","hitBound","edge:","s.scale.set(.088,.088,1)","depthTest:false","sm.position.set(0,5.28,4.46)","bg:'#fb8c00'","playerLabel.visible","horiz<9.5","camDist=innerWidth<innerHeight?19.5:15"].forEach(x=>assert(h.includes(x),"missing v4.5 fix "+x));
assert(!h.includes("stick.style.left"),"joystick knob must recenter via transform");
assert(!h.includes("sph(1.5,0xff4081,0,8.2,20)"),"heart gate must not block spawn camera");
console.log("city-of-kindness v4.5 defect-fix tests OK");

["height:152px","height:110px","sizeAttenuation:false","s.scale.set(.145,.036,1)","applyLabel(playerLabel,999)","resetJoystick","touchend","nearCam","uRaw<1.3","baseOpacity","registerFader(g,x,z,8.2,11)","registerFader(g,x,z,4.3*s,8.6*s)","measureText","arrowGlyph","id=\"arrow\"","scene.background","0xf7e3b0","camPitch=.40"].forEach(x=>assert(h.includes(x),"missing v4.5 "+x));
assert(!h.includes("margin:0 auto -24px"),"start names must not sit under legs");
assert(!h.includes("markerCone.material=new THREE.MeshBasicMaterial({color:0xffd54f,depthTest:false"),"mission cone must not render through world");
console.log("city-of-kindness v4.5 defect-fix tests OK");

// v4.5: spawn deck, camera zoom, occlusion fade, HUD/label/sign clipping, seam, edge marker
["spawnPromenade","0xffe3ae","plazaRim","roadLevel","CircleGeometry(265,64)","edgeMarker","edgeDist","edgeArrow",
"labelOpacity","applyLabel","polygonOffsetFactor:-2","camera.fov=innerWidth<innerHeight?70:58",
"Math.max(camT,.72)","1-Math.exp(-dt*6.5)","goal<f.opacity?40:5","__cityDebug","version:'4.6'",
"white-space:normal;text-align:center","flex-wrap:nowrap","max-height:32dvh","clamp(camPitch+dy*.0035,.28,.60)"]
.forEach(x=>assert(h.includes(x),"missing v4.5 "+x));
assert(!h.includes("0x54687c"),"grey road deck colour must be gone");
assert(!h.includes("camT<1?1:"),"camera must not snap-zoom when blocked");
assert(!h.includes(".34,.92"),"camera pitch must not go steep top-down");
assert(!h.includes("sm.position.set(0,5.42"),"sign must clear the roof line");
assert(!h.includes("white-space:nowrap;box-shadow:0 14px 34px rgba(0,0,0,.35)}"),"toast must wrap, not clip");
console.log("city-of-kindness v4.5 defect-fix tests OK");

// v4.5: HUD title no truncation, wider camera, rich foreground, reliable fade, wall texture
["flex-wrap:wrap","#logo{order:1","max-width:none;text-align:center","overflow:visible;text-overflow:clip",
"top:calc(104px","camDist=innerWidth<innerHeight?19.5:15","camera.fov=innerWidth<innerHeight?70:58",
"Math.sin(camYaw)*2.6","promenadeTexture","flower beds","welcomeSign","Welcome to the City of Kindness",
"ברוכים הבאים לעיר החסד","pendingSigns","wallTexture","stone plinth","corner trim","eaves trim",
"screenBlock","playerNDC","occDist<camHeadDist-.3","f.r+3.2","goal=blocking?.04:1","version:'4.6'"]
.forEach(x=>assert(h.includes(x),"missing v4.5 "+x));
assert(!h.includes("#logo{max-width:31vw}"),"HUD title must not truncate in portrait");
assert(!h.includes("camDist=innerWidth<innerHeight?15:13"),"portrait camera must be wider");
console.log("city-of-kindness v4.5 defect-fix tests OK");

// v4.6: gate sign/fountain, bunting, Dad/camera, tree fade, hedge/bench, fountain feet, balloon HUD
["welcomeSign.position.set(0,7.35,.34)","box(12.6,1.15,.55,0x00897b,0,7.35,0,arch)",
"const centerJet=cyl(.1,.2,2.2,0xd9f5ff,0,5.2,0,g,10)",
"[[-6.8,-1.6],[1.6,6.8]]","8.65-Math.sin(t*Math.PI)*.55",
"const a=s*Math.PI/2+Math.PI/4","p0.clone().lerp(p1,t)",
'x:14,z:27,d:10',"registerFader(g,m.x,m.z,1.25,3.7)","n.lab.material.opacity*=n.fader.opacity",
"occlusionRay","intersectObjects(f.meshes,false)","rayBlock||","goal=blocking?.04:1",
"addBoxCollider","addBoxCollider(bx,hz,1.75,1.85,0,1.5)","addBoxCollider(x,z,1.25,.55,rot,1.5,g)",
"bench(-10.5,30,.25)","addCollider(p[0],p[1],1.7,3.2)","addCollider(x,z,1.05,1.5,g)",
"surfaceHeightAt","characterBaseY","playerBaseY","n.baseY+Math.abs",
"g.userData.baseY=38+(i%3)*5","b.position.y=b.userData.baseY","version:'4.6'"]
.forEach(x=>assert(h.includes(x),"missing v4.6 "+x));
assert(!h.includes("welcomeSign.position.set(0,6.15"),"gate sign must clear fountain cone");
assert(!h.includes("bench(0,31,0)"),"bench must not sit inside spawn camera");
assert(!h.includes("x:0,z:26,d:10"),"Dad must not sit on spawn-camera axis");
assert(!h.includes("player.position.y=.11+"),"player feet must sit on plaza/fountain surface");
assert(!h.includes("g.position.set(x,24+(i%3)*4,z)"),"balloons must stay clear of HUD");
assert(!h.includes("Math.cos(a)*(15-t*30)"),"plaza bunting must not cross centre/face");
console.log("city-of-kindness v4.6 defect-fix tests OK");
