const fs=require("fs"),assert=require("assert");
const h=fs.readFileSync(__dirname+"/index.html","utf8");
["City of Kindness v4.0","THREE.WebGLRenderer","CapsuleGeometry","castShadow","rainbow","castle","fountain","Kindness Market","Kindness Bus","אוטובוס החסד","ללוות סבתא במעבר החציה","Help Grandma cross","city-kindness-lang","city-kindness-char","joyVec","pointerup","camYaw","MISSIONS","CHARS","makeKid","labelSprite","doHelp","diamonds","age"].forEach(s=>assert(h.includes(s),"missing "+s));
["כיפה","תפילין","מגן דוד","חרב","נשק"].forEach(s=>assert(!h.includes(s),"forbidden "+s));
assert(fs.existsSync(__dirname+"/index-2d.html"),"2d fallback missing");
assert(fs.existsSync(__dirname+"/assets/city-atlas.webp"),"atlas missing");
console.log("city-of-kindness v4.0 tests OK");
