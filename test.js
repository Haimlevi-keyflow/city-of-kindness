const fs=require("fs"),assert=require("assert");
const h=fs.readFileSync(__dirname+"/index.html","utf8");
["עיר החסד","v0.3","ללוות סבתא במעבר החציה","סל אוכל לשכן","ארוחה למשפחה","יהלומי חסד","הבית שלי","גיל 5","בלי אלימות","בלי צ'אט חופשי","פינה יפה להורים","עולם פתוח","ג'ויסטיק","אוטובוס החסד","requestAnimationFrame","drawChar","cam.x","smooth acceleration","toggleMusic","panelOpen","player.scale","bus.v","dotted kindness route","חצי פרס"].forEach(s=>assert(h.includes(s),"missing "+s));
["כיפה","תפילין","מגן דוד","חרב","נשק"].forEach(s=>assert(!h.includes(s),"forbidden "+s));
assert((h.match(/\{id:"/g)||[]).length>=19,"missions+shop");
assert((h.match(/makeChar\(/g)||[]).length>=13,"player+npcs");
const js=h.match(/<script>([\s\S]*)<\/script>/)[1];
new Function(js.replace(/localStorage/g,"({getItem:()=>null,setItem:()=>{}})"));
console.log("city-of-kindness v0.3 tests OK");
