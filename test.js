const fs=require("fs"),assert=require("assert");
const h=fs.readFileSync(__dirname+"/index.html","utf8");
["עיר החסד","v3.1","procedural textures","soft shadows","parallax layers","vignette","color grade","curtains","flower boxes","fireflies","petals","NO bunny teeth","half-size realistic beautiful characters","closer camera","heroChar","drawHero","shingle","detailedFlower","leafCluster","makeTexture","city-kindness-v1","ללוות סבתא במעבר החציה","סל אוכל לשכן","ארוחה למשפחה","יהלומי חסד","הבית שלי","גיל 5","בלי אלימות","בלי צ'אט חופשי","פינה יפה להורים","עולם פתוח","ג'ויסטיק","אוטובוס החסד","requestAnimationFrame","drawChar","cam.x","smooth acceleration","toggleMusic","panelOpen","player.scale","bus.v","dotted kindness route","חצי פרס","realistic kids","endless open world chunks","שכונה חדשה","getChunk","checkChunkEntry","pendingChunk","chunkMission","hairStyle","blink","freckles","backpack","visibleChunks","click/tap-to-move","roundRect polyfill","adaptive quality","drawRichScenery","drawForeground","rainbow","market stalls","pond ducks","heart gate","moveHint","NO watchdog banner","watchdog","ensurePlayerVisible","safeDest","stuck detection","ensurePlayerVisible","schedule FIRST","clearInput","safeMode"].forEach(s=>assert(h.includes(s),"missing "+s));
["כיפה","תפילין","מגן דוד","חרב","נשק"].forEach(s=>assert(!h.includes(s),"forbidden "+s));
assert((h.match(/\{id:"/g)||[]).length>=19,"missions+shop");
assert((h.match(/makeChar\(/g)||[]).length>=13,"player+npcs");
assert(!h.includes("Math.max(60,Math.min(W-60,player.x))"),"player must not be bounded - endless world");
const js=h.match(/<script>([\s\S]*)<\/script>/)[1];
new Function(js.replace(/localStorage/g,"({getItem:()=>null,setItem:()=>{}})"));
assert(!h.includes("/* teeth */"),"no bunny/front teeth in smiles");
["id=\"fatal\"","#fatal","נתקע בטעינת העיר","לטעון מחדש"].forEach(s=>assert(!h.includes(s),"watchdog banner must be gone: "+s));
assert(h.includes("1.13*0.5"),"characters must be exactly 50% smaller");
assert(h.includes("realistic head ratio"),"realistic proportions");
assert(h.includes("almond natural eyes"),"natural eyes");
["realistic individual leaves","scalloped shingle rows","arched top light","stepping-stone path","dappled sunlight","ambient occlusion under eaves"].forEach(s=>assert(h.includes(s),"missing "+s));
["label clearance","exclamation clear of label/head","human face volume","garment stitching","rounded stone quoins","irregular natural canopy"].forEach(s=>assert(h.includes(s),"missing v1.0 "+s));
assert(!h.includes("top=c.y-(totalH+22)*s"),"old label position covered heads");


/* v2.0 real CC0 graphics + character selection */
const path=require("path"),server=fs.readFileSync(__dirname+"/server.js","utf8");
["assets/city-atlas.webp","ATLAS_MANIFEST","creditsPanel","CC0 1.0","Kenney","drawCharProcedural","drawBuildingProcedural","atlasReady","const CHARACTERS=",'id="charGrid"','id="charGrid2"',"renderCharacterGrids","function selectCharacter","S.char=i;save()","החלפת דמות","openCharacterPanel","ageGrow","AGES.indexOf(ageOf())",'drawSprite("van"','drawSprite("lamp"'].forEach(s=>assert(h.includes(s),"missing v2.1 "+s));
assert(fs.existsSync(path.join(__dirname,"assets","city-atlas.webp")),"atlas exists");
const atlasSize=fs.statSync(path.join(__dirname,"assets","city-atlas.webp")).size;
assert(atlasSize>200000&&atlasSize<3000000,"atlas size "+atlasSize);
assert(fs.readFileSync(path.join(__dirname,"assets","CREDITS.md"),"utf8").includes("CC0"),"credits CC0");
assert(server.includes("/assets/city-atlas.webp")&&server.includes("image/webp")&&server.includes('version:"3.1"'),"server atlas/version");
assert((h.match(/kind:"boy"/g)||[]).length>=4&&(h.match(/kind:"girl"/g)||[]).length>=4,"8 characters boy/girl");
assert(h.includes('?"walk2":"walk1"'),"walk frames");
console.log("city-of-kindness v3.1 tests OK");

/* v2.1 live-defect fixes */
["player depth-sorted by feet","sort by sprite base","drawPendingLabels","queueLabel","label anchored to head","NPC_VARIANT","drawAccessory","heroChar2","questDistance","single source: HUD + arrow distance match","drawMarketStall","drawFountain","drawHeartGate","מכנס טורקיז","חולצה חרדל","חולצה צהובה · שיער אדמדם"].forEach(s=>assert(h.includes(s),"missing v2.1 fix "+s));
assert(!h.includes("player always on top"),"player must not draw above canopy");
assert((h.match(/drawChar\(player/g)||[]).length===1,"player drawn once, depth-sorted");
assert(!h.includes("#startPanel .big{position:sticky"),"sticky enter button must not obscure girls row");
assert(h.includes('for(const id of["heroChar","heroChar2"])'),"both previews drawn");
assert(h.includes("84*tr.s"),"trees harmonized scale");
console.log("city-of-kindness v2.1 defect-fix tests OK");

/* v2.2 live-defect fixes */
["v2.2: start + character panels fully fit","max-height:calc(100dvh - 16px)","overflow:hidden;padding:clamp(6px,1.4dvh,14px)","12dvh","8.2dvh","@media(max-height:640px)","label anchored to head","small displacement only (max 26px side, 14px up)","every drawn NPC/player gets a label","frameQuestDist","refreshQuestDistance","same rounded value every frame","opaque pill background, legible over stall","caps sit lower on head","spriteHeadFrac","old5-7 atlas sprites are empty","old4 walk/cheer sprites are empty"].forEach(s=>assert(h.includes(s),"missing v2.2 fix "+s));
assert(!h.includes("top-=34"),"labels must never nudge up onto stalls");
assert(!h.includes("Math.hypot(player.x-c.x,player.y-c.y)<330"),"every NPC must be labeled, no distance gate");
assert(h.includes("for(const off of[0,-14,14,-26,26])"),"v2.4 small label displacement");
assert((h.match(/frameQuestDist/g)||[]).length>=5,"HUD+arrow share frameQuestDist");
assert(h.includes("hudTick++;updateHUD()"),"HUD updates same frame as arrow");
assert(!h.includes("questDistance(tp)+\" מ׳\""),"arrow must use frameQuestDist, not recompute");
console.log("city-of-kindness v2.2 defect-fix tests OK");

/* v2.3 minor polish */
["labels hide/fade when NPC hidden behind scenery or offscreen edge","no floating המורה/המוכר, no clipped אבא/סבא","frameOccluders","frameView","labelAlpha","buildingOccluder","treeOccluder","addOccluder(my+92","addOccluder(822","caps sit lower on head","procedural cap sits lower on head","mission card clear of top-right logo pill","thin stem keeps staggered label tied"].forEach(s=>assert(h.includes(s),"missing v2.3 polish "+s));
assert(h.includes("if(alpha<.15)continue"),"occluded/offscreen labels hidden");
assert(h.includes("o.base<=L.c.y+2"),"only scenery in front hides a label");
assert(h.includes("g2.arc(0,16,16,Math.PI,0)"),"cap dome lower on head");
assert(h.includes("#quest{pointer-events:none;top:124px"),"quest card below logo pill");
console.log("city-of-kindness v2.3 polish tests OK");

/* v2.4 label/HUD polish */
["City of Kindness v3.1","frameLabelBlockers","frameSigns","hudZonesWorld","labelSpotClean","layoutSigns","drawSigns","labels never under top menu/HUD/minimap","never over stall sign/balloon/speech bubble/HUD/top edge","hide if no clean spot near head","balloon + basket: labels never overlap","opaque hint pill above scenery","minimap bottom-left","pink triangle tight between אני label and head","deferred signs drawn once, above foliage, fully readable (גינה/בית/חנות/שוק החסד/מרפאה)"].forEach(s=>assert(h.includes(s),"missing v2.4 polish "+s));
assert(!h.includes("-52,52"),"labels must not displace 52px from head");
assert(!h.includes("dy of[0,-24,12]"),"labels must not stagger 24px up onto signs");
assert(h.includes("if(!best)continue"),"no clean spot -> label hidden");
assert(h.includes("baseTop=isPlayer?L.headTop-39:L.headTop-24"),"player/NPC label tight to head");
assert(h.includes("pHead-17")&&h.includes("pHead-3"),"pink triangle tight between label and head");
assert(h.includes("#moveHint{pointer-events:none;align-items:center;gap:10px;z-index:35"),"hint pill above scenery");
assert(h.includes("background:rgba(36,48,77,.97)"),"hint pill opaque");
assert(h.includes("#minimap{pointer-events:none;position:fixed;z-index:18;bottom:18px;left:18px"),"minimap bottom-left clear of logo/quest/hint");
console.log("city-of-kindness v2.4 polish tests OK");

/* v2.5 polish: אני priority, sign collisions, head-hidden labels, persistent hint */
["אני label always tight above player head","spawn cluster: אני never displaced, others yield","pink triangle tight between אני label and head","building signs never overlap each other/HUD/hint/minimap/mission banner","clamp edge sign fully inside screen","mostly offscreen edge sign: hidden","no clean spot: sign hidden, never overlapping/illegible","duplicate sign: one readable copy","hudZonesScreen","quest-arrow pill zone","אני label + triangle stack reserved","quest ! marker reserved","head hidden behind scenery: label hides, no floating המורה/המוכר","hint persistent or clearly dismissible, never disappears unexplained","הרמז ייעלם כשתתחילו ללכת",'id="hintClose"',"showMoveHint","dismissMoveHint","first walk dismisses hint"].forEach(s=>assert(h.includes(s),"missing v2.5 polish "+s));
assert(!h.includes("drawEdgeSigns"),"old edge-sign redraw replaced by deferred sign pass");
assert(!h.includes('setTimeout(()=>mh.style.display="none",7000)'),"hint must not vanish unexplained after 7s");
assert(h.includes("const alpha=labelAlpha(L,w2,baseTop)"),"v2.6 player label fades/hides behind scenery");
assert(h.includes("hard:true"),"player label rect is hard priority for other labels");
assert(h.includes("if(q.hard&&rectsOverlap(rect,q,2))return false"),"other labels hide rather than touch אני");
assert(h.includes("layoutSigns();")&&h.indexOf("layoutSigns();")<h.indexOf("drawPendingLabels();",h.indexOf("layoutSigns();")),"signs laid out before NPC labels");
assert((h.match(/frameSigns\.push/g)||[]).length>=6,"all sign sources deferred (building x2, market, chunk, bus x2)");
assert(!h.includes('ctx.fillText("שוק החסד",mx'),"market sign not drawn immediately");
assert(h.includes("c.vis>.28"),"mostly-offscreen signs hidden");
assert(h.includes("Math.hypot(sx-c.sx,sy-c.sy)>170"),"signs never teleported far from building");
assert(h.includes("[L.x,L.headTop+5]")&&h.includes("occluderCovers(o,px,py)"),"head-hidden label check");
assert(h.includes('document.getElementById("hintClose").onclick=dismissMoveHint'),"hint clearly dismissible");
console.log("city-of-kindness v2.5 polish tests OK");


/* v2.6 minor: אני fade behind stall, apple/balloon label blockers, quest card vs fountain */
["אני label+triangle fade/hide together behind stall/scenery","never float over apples","apple/produce row: המורה/סבא labels never covered by / overlapping the apple row","foreground balloons drawn over labels: register as label blockers","labels are never covered by a balloon","quest card not overlap fountain top if feasible","positionQuestCard","framePlayerLabelAlpha","triangle fades/hides with אני label behind stall/scenery","graded by how much of head+label front scenery covers"].forEach(s=>assert(h.includes(s),"missing v2.6 minor "+s));
assert(!h.includes("if(L.c===player)break"),"player label must not be exempt from scenery occlusion");
assert(!h.includes("const alpha=isPlayer?1:"),"player label alpha must come from labelAlpha");
assert(h.includes("if(covered>=3)return 0"),"mostly hidden head/label -> label hidden");
assert(h.includes("ctx.globalAlpha=framePlayerLabelAlpha"),"triangle shares אני label alpha");
assert(h.includes("frameLabelBlockers.push({x0:mx-88"),"apple row registered as label blocker");
assert(h.includes("positionQuestCard();")&&h.indexOf("positionQuestCard();")<h.indexOf("layoutSigns();"),"quest card repositioned before sign/label layout");
assert(h.includes('q.style.opacity=".45"'),"quest card fades if no clean side vs fountain");
console.log("city-of-kindness v2.6 minor tests OK");

/* v3.0 international graphics */
["v3.0 international graphics","drawV3Sky","drawV3BuildingDetails","drawV3TreeDetails","drawV3Plaza","rainbow arc + distant castle","warm god-ray shafts","horizon depth fog","striped shop awning","chimney smoke","warm window glow","blossom/fruit","hanging lanterns","bunting flags + string lights","confetti petals","squash-and-stretch walk","idle breathing","warm rim glow","beautiful start hero scene","גרפיקה בינלאומית חדשה","cinematic glass panels"].forEach(s=>assert(h.includes(s),"missing v3.0 "+s));
assert(h.includes("drawV3Sky(t);")&&h.includes("drawV3Plaza(t);"),"v3 layers drawn");
console.log("city-of-kindness v3.0 international graphics tests OK");

/* v3.1 Hebrew + English + mobile portrait */
["v3.1 Hebrew + English","city-kindness-lang","function setLang","function toggleLang","HE_EN","translateDOM","MutationObserver","document.documentElement.dir","City of Kindness v3.1","עיר החסד — City of Kindness v3.1","langBtn","data-lang=\"en\"","data-lang=\"he\"","Walk Grandma Across the Crosswalk","Kindness Market","Choose a cute character","Graphics Credits","mobile portrait","@media(max-width:430px)","_mob?1:3","_bs=_mob?.55:1"].forEach(s=>assert(h.includes(s),"missing v3.1 "+s));
assert((h.match(/data-lang="en"/g)||[]).length>=2,"English toggle on start + character panels");
assert(h.includes('id="langBtn"'),"in-game language toggle");
console.log("city-of-kindness v3.1 Hebrew+English mobile tests OK");
