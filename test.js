const fs=require("fs"),assert=require("assert");
const h=fs.readFileSync(__dirname+"/index.html","utf8");
["City of Kindness v4.3","THREE.WebGLRenderer","CapsuleGeometry","castShadow","rainbow","castle","fountain","Kindness Market","Kindness Bus","אוטובוס החסד","ללוות סבתא במעבר החציה","Help Grandma cross","city-kindness-lang","city-kindness-char","joyVec","pointerup","camYaw","MISSIONS","CHARS","makeKid","labelSprite","doHelp","diamonds","age"].forEach(s=>assert(h.includes(s),"missing "+s));
["כיפה","תפילין","מגן דוד","חרב","נשק"].forEach(s=>assert(!h.includes(s),"forbidden "+s));
assert(fs.existsSync(__dirname+"/index-2d.html"),"2d fallback missing");
assert(fs.existsSync(__dirname+"/assets/city-atlas.webp"),"atlas missing");
["startLang","toggleLang","body.start-open .hud","class=\"start-open\"","addCollider","colliders","WORLD_BOUND","lostpointercapture","targetAge","markerCone","TubeGeometry","plazaTexture","__drops","mini","mlegs","collar","shin","camT","PLAYER_BOUND=57.4","camera.position.set(0,8,27)"].forEach(x=>assert(h.includes(x),"missing v4.3 "+x));
["pigtails","curly","spiky","waves","iris","pupil","cheek","emblem","mskirt","meye","chips","balloons","birds","sparkles","bench","planter","backdrop-filter","cheerT","__cheer"].forEach(x=>assert(h.includes(x),"missing v4.3 "+x));
console.log("city-of-kindness v4.3 tests OK");
["#top button,#top .pill{pointer-events:auto","clearMovement","stopPropagation","joyUpdate","translate(-50%,-50%)","registerFader","setFaderOpacity","faders","PLAYER_BOUND","hitBound","edge:","s.scale.set(.088,.088,1)","depthTest:false","sm.position.set(0,5.42,4.42)","bg:'#fb8c00'","playerLabel.visible","distanceTo(head)<5","camDist=12.5"].forEach(x=>assert(h.includes(x),"missing v4.3 fix "+x));
assert(!h.includes("stick.style.left"),"joystick knob must recenter via transform");
assert(!h.includes("sph(1.5,0xff4081,0,8.2,20)"),"heart gate must not block spawn camera");
console.log("city-of-kindness v4.3 defect-fix tests OK");

["height:152px","height:110px","sizeAttenuation:false","s.scale.set(.165,.041,1)","playerLabel.visible=camera.position.distanceTo(head)>8","resetJoystick","touchend","nearCam","uRaw<1.3","baseOpacity","registerFader(g,x,z,8.2,11)","registerFader(g,x,z,4.3*s,8.6*s)","measureText","arrowGlyph","id=\"arrow\"","scene.background","0xf3e2b8","camPitch=.46"].forEach(x=>assert(h.includes(x),"missing v4.3 "+x));
assert(!h.includes("margin:0 auto -24px"),"start names must not sit under legs");
assert(!h.includes("markerCone.material=new THREE.MeshBasicMaterial({color:0xffd54f,depthTest:false"),"mission cone must not render through world");
console.log("city-of-kindness v4.3 defect-fix tests OK");
