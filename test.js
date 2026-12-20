const fs=require("fs"),assert=require("assert");
const h=fs.readFileSync(__dirname+"/index.html","utf8");
["עיר החסד","ללוות סבתא במעבר החציה","סל אוכל לשכן","ארוחה למשפחה","יהלומי חסד","הבית שלי","גיל 5","בלי אלימות","בלי צ'אט חופשי","פינה יפה להורים"].forEach(s=>assert(h.includes(s),"missing "+s));
["כיפה","תפילין","מגן דוד","חרב","נשק"].forEach(s=>assert(!h.includes(s),"forbidden "+s));
assert((h.match(/kind:"/g)||[]).length>=13,"missions");
new Function(h.match(/<script>([\s\S]*)<\/script>/)[1].replace(/localStorage/g,"({getItem:()=>null,setItem:()=>{}})").replace(/pick\(S\.who\);refresh\(\);/,""));
console.log("city-of-kindness tests OK");
