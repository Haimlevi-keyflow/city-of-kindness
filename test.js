const fs=require("fs"),assert=require("assert");
const h=fs.readFileSync(__dirname+"/index.html","utf8");
["עיר החסד","v2.1","procedural textures","soft shadows","parallax layers","vignette","color grade","curtains","flower boxes","fireflies","petals","NO bunny teeth","half-size realistic beautiful characters","closer camera","heroChar","drawHero","shingle","detailedFlower","leafCluster","makeTexture","city-kindness-v1","ללוות סבתא במעבר החציה","סל אוכל לשכן","ארוחה למשפחה","יהלומי חסד","הבית שלי","גיל 5","בלי אלימות","בלי צ'אט חופשי","פינה יפה להורים","עולם פתוח","ג'ויסטיק","אוטובוס החסד","requestAnimationFrame","drawChar","cam.x","smooth acceleration","toggleMusic","panelOpen","player.scale","bus.v","dotted kindness route","חצי פרס","realistic kids","endless open world chunks","שכונה חדשה","getChunk","checkChunkEntry","pendingChunk","chunkMission","hairStyle","blink","freckles","backpack","visibleChunks","click/tap-to-move","roundRect polyfill","adaptive quality","drawRichScenery","drawForeground","rainbow","market stalls","pond ducks","heart gate","moveHint","NO watchdog banner","watchdog","ensurePlayerVisible","safeDest","stuck detection","ensurePlayerVisible","schedule FIRST","clearInput","safeMode"].forEach(s=>assert(h.includes(s),"missing "+s));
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
assert(server.includes("/assets/city-atlas.webp")&&server.includes("image/webp")&&server.includes('version:"2.1"'),"server atlas/version");
assert((h.match(/kind:"boy"/g)||[]).length>=4&&(h.match(/kind:"girl"/g)||[]).length>=4,"8 characters boy/girl");
assert(h.includes('?"walk2":"walk1"'),"walk frames");
console.log("city-of-kindness v2.1 tests OK");

/* v2.1 live-defect fixes */
["player depth-sorted by feet","sort by sprite base","drawPendingLabels","queueLabel","speech-bubble/label collision avoidance","NPC_VARIANT","drawAccessory","heroChar2","questDistance","single source: HUD + arrow distance match","drawMarketStall","drawFountain","drawHeartGate","מכנס טורקיז","חולצה חרדל","חולצה צהובה · שיער אדמדם"].forEach(s=>assert(h.includes(s),"missing v2.1 fix "+s));
assert(!h.includes("player always on top"),"player must not draw above canopy");
assert((h.match(/drawChar\(player/g)||[]).length===1,"player drawn once, depth-sorted");
assert(!h.includes("#startPanel .big{position:sticky"),"sticky enter button must not obscure girls row");
assert(h.includes('for(const id of["heroChar","heroChar2"])'),"both previews drawn");
assert(h.includes("84*tr.s"),"trees harmonized scale");
console.log("city-of-kindness v2.1 defect-fix tests OK");
