// אור הלב™ v10.0 game module — loaded ONLY after the Enter click
// (חיים: זה עושה רינדור לפני הכניסה). The entrance in index.html is
// static HTML + thumbs; no Three.js download, no WebGL renderer, no
// city build and no model preload happen before Enter is pressed.

import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';
const $=id=>document.getElementById(id);
window.__orHalevGameLoaded=true;
const CHARS=[
{name:"עמית",en:"Noah",shirt:0x2196f3,pants:0x283593,hair:"#4a2c14",skin:"#f2c79b",girl:0,model:"boy1",hue:0,pack:0xffca28,shoe:0xff5252,eye:"#5b3a1e",acc:"star",hat:0x1e5aa8},
{name:"עידו",en:"Liam",shirt:0xc97b5a,pants:0x37474f,hair:"#20140c",skin:"#8a5a3b",girl:0,model:"boy2",hue:0,pack:0x29b6f6,shoe:0xffeb3b,eye:"#2e5e8c",acc:"glasses",hat:0x8a4b2a},
{name:"עומר",en:"Ethan",shirt:0x2e7d6b,pants:0x5d4037,hair:"#7a4a1f",skin:"#f7d7ae",girl:0,model:"boy1",hue:110,width:.96,pack:0x35c759,shoe:0x35c759,eye:"#3f7d4e",acc:"cap",hat:0x2e7d6b},
{name:"נועם",en:"Lucas",shirt:0x546e7a,pants:0x263238,hair:"#111111",skin:"#8a5a3b",girl:0,model:"boy2",hue:150,width:1.04,pack:0xff9800,shoe:0x40c4ff,eye:"#4a2c14",acc:"headphones",hat:0x37474f},
{name:"עופרי",en:"Emma",shirt:0xc48b9a,pants:0x6d4c5e,hair:"#6d3b1e",skin:"#f2c79b",girl:1,model:"girl1",hue:0,pack:0xba68c8,shoe:0xff4081,eye:"#6d4c2f",acc:"flower",cover:0xc48b9a},
{name:"עדי",en:"Olivia",shirt:0x00acc1,pants:0x006064,hair:"#2b1a12",skin:"#f2c79b",girl:1,model:"girl1",hue:210,width:.96,pack:0xffd54f,shoe:0x00bcd4,eye:"#2e5e8c",acc:"headband",cover:0x2a9d8f},
{name:"עדן",en:"Sophia",shirt:0x7e6aa8,pants:0x33691e,hair:"#e3b959",skin:"#f7d7ae",girl:1,model:"girl1",hue:-50,width:1.03,pack:0xff8a65,shoe:0x8bc34a,eye:"#7a4a1f",acc:"bow",cover:0x8e7cc3},
{name:"אלמה",en:"Mia",shirt:0xc98a4b,pants:0xe65100,hair:"#b34a1f",skin:"#e8b184",girl:1,model:"girl1",hue:60,width:.98,pack:0x4fc3f7,shoe:0xff7043,eye:"#3f7d4e",acc:"clip",cover:0xd9a441}];
// v10.0 skins (חיים: אחרי ארבע משימות אפשר לבחור סקינים — כובע שונה,
// חליפה שונה, נעליים שונים, דמות שנראית שונה כי הצלחת)
const SKINS=[
{id:0,he:"המראה שלי",en:"My look",emoji:"💛",ring:"#ffd54f"},
{id:1,he:"גיבור הלב",en:"Heart Hero",emoji:"🦸",ring:"#ff5252",shirt:0xe53935,pants:0x1a237e,hat:0xffd54f,cover:0xe53935,shoe:0xffd54f,pack:0x1e88e5,skinAcc:"star"},
{id:2,he:"חוקר הטבע",en:"Nature Explorer",emoji:"🌿",ring:"#35c759",shirt:0x2e7d32,pants:0x6d4c41,hat:0x8bc34a,cover:0x2e7d32,shoe:0x795548,pack:0xff9800,skinAcc:"cap"},
{id:3,he:"נסיך/ת הים",en:"Sea Royal",emoji:"🐚",ring:"#29b6f6",shirt:0x00acc1,pants:0x4a148c,hat:0x29b6f6,cover:0x7e57c2,shoe:0xff80ab,pack:0x26c6da,skinAcc:"flower"},
{id:4,he:"כוכב החלל",en:"Space Star",emoji:"🚀",ring:"#ba68c8",shirt:0x4527a0,pants:0x212121,hat:0xffeb3b,cover:0x4527a0,shoe:0x69f0ae,pack:0xff4081,skinAcc:"headphones"}];
function skinCfg(){return SKINS[Math.min(Math.max(0,(typeof S!=='undefined'?S.skin:0)|0),SKINS.length-1)]}

const MISSIONS=[
{age:5,he:"ללוות סבתא במעבר החציה",en:"Help Grandma cross the street",x:4.2,z:6.8,d:5,steps:[{type:"escort",he:"גשו לסבתא ולחצו עזרה",en:"Go to Grandma and press Help",x:4.2,z:6.8}]},
{age:5,he:"זר פרחים לאמא",en:"A flower bouquet for Mom",x:-13.5,z:12.5,d:6,steps:[
{type:"collect",he:"אספו 3 פרחים זוהרים",en:"Collect 3 glowing flowers",points:[[3.8,16],[-3.8,20],[4.2,28.5]],items:[["🌸","פרח","Flower"],["🌼","פרח","Flower"],["🌷","פרח","Flower"]]},
{type:"goto",he:"הביאו את הזר לאמא ולחצו עזרה",en:"Bring the bouquet to Mom and press Help",x:-13.5,z:12.5}]},
{age:7,he:"סל אוכל לשכן",en:"Food basket for a neighbor",x:-16.8,z:5.2,d:8,steps:[
{type:"goto",he:"קחו סל מהשוק",en:"Pick up a basket at the market",x:-15,z:-20.5},
{type:"collect",he:"אספו לחם, פירות וחלב",en:"Collect bread, fruit and milk",points:[[-16,-10],[-12.8,-14.2],[-24,-6]],items:[["🍞","לחם","Bread"],["🍎","פירות","Fruit"],["🥛","חלב","Milk"]]},
{type:"goto",he:"מסרו את הסל לשכן",en:"Deliver the basket to the neighbor",x:-16.8,z:5.2}]},
{age:7,he:"גינה נקייה ופורחת",en:"A clean, blooming garden",x:6,z:-28,d:9,steps:[
{type:"collect",he:"אספו 4 בקבוקים מהגינה",en:"Collect 4 bottles from the garden",points:[[0,-24],[10,-24],[-2.2,-34],[12,-32]],items:[["♻️","בקבוק","Bottle"],["♻️","בקבוק","Bottle"],["♻️","בקבוק","Bottle"],["♻️","בקבוק","Bottle"]]},
{type:"choice",he:"לאן זורקים בקבוק פלסטיק?",en:"Where does a plastic bottle go?",x:6,z:-28,answer:1,choices:[{he:"🍌 פח אורגני",en:"🍌 Organic bin"},{he:"♻️ פח מחזור",en:"♻️ Recycling bin"},{he:"🌸 בערוגה",en:"🌸 In the flower bed"}]},
{type:"goto",he:"שתלו פרחים עם הגננת",en:"Plant flowers with the gardener",x:6,z:-28}]},
{age:9,he:"ארוחה חמה בזמן",en:"A warm meal on time",x:-10,z:-20,d:12,steps:[
{type:"goto",he:"גשו למטבח וקחו מגש",en:"Go to the kitchen and take a tray",x:24,z:25},
{type:"collect",he:"אספו 3 מנות מהמטבח",en:"Collect 3 dishes from the kitchen",points:[[18,26],[30,24],[24,30]],items:[["🍲","מנה","Dish"],["🥗","מנה","Dish"],["🍰","מנה","Dish"]]},
{type:"timed",time:80,he:"עברו בנקודות והגיעו לפני שהאוכל מתקרר!",en:"Follow the checkpoints before the food gets cold!",points:[[12,8],[0,-8.5],[-10,-20]]}]},
{age:9,he:"ספרי המורה בסדר הנכון",en:"The teacher's books in order",x:-26,z:-8,d:12,steps:[
{type:"goto",he:"גשו למורה וזכרו את סדר הספרים",en:"Go to the teacher and remember the book order",x:-26,z:-8},
{type:"sequence",he:"לחצו על הספרים באותו סדר",en:"Tap the books in the same order",x:-26,z:-8,sequence:["📕","📗","📘","📙"]},
{type:"route",he:"חלקו ספרים ל־3 כיתות לפי הסדר",en:"Deliver books to 3 classrooms in order",points:[[-20,-2],[-28,4],[-18,12]]}]},
{age:11,he:"שרשרת עזרה: החתול האבוד",en:"Help chain: the lost cat",x:16.5,z:-11.5,d:16,steps:[
{type:"collect",he:"אספו 3 רמזים: קולר, צעצוע ועקבות",en:"Collect 3 clues: collar, toy and paw prints",points:[[12.8,-6.8],[24,-6],[14,-22]],items:[["🔎","קולר","Collar"],["🧸","צעצוע","Toy"],["🐾","עקבות","Paw prints"]]},
{type:"choice",he:"העקבות מובילות לאן?",en:"Where do the paw prints lead?",x:16.5,z:-11.5,answer:0,choices:[{he:"🌳 אל העץ",en:"🌳 To the tree"},{he:"🏠 אל הגג",en:"🏠 To the roof"},{he:"💧 אל המזרקה",en:"💧 To the fountain"}]},
{type:"route",he:"עקבו אחרי המסלול בלי לדלג",en:"Follow the trail without skipping",points:[[27,-22],[18,-26],[20,-11]]},
{type:"goto",he:"האכילו את החתול עם אורי",en:"Feed the cat with Ben",x:16.5,z:-11.5}]},
{age:12,he:"ספרייה לכולם",en:"A library for everyone",x:-34,z:18,d:18,steps:[
{type:"bike",he:"מצאו את האופניים בתחנה, שימו קסדה ועלו לרכיבה",en:"Find the bicycle at the station, put on a helmet and ride",x:4,z:19},
{type:"collect",he:"אספו 6 ספרי תרומה ברחבי העיר",en:"Collect 6 donated books around the city",points:[[-46,20],[-20,44],[20,44],[46,18],[34,-34],[-27.8,24.2]],items:[["📕","ספר","Book"],["📗","ספר","Book"],["📘","ספר","Book"],["📙","ספר","Book"],["📚","ספר","Book"],["📖","ספר","Book"]]},
{type:"choice",he:"איך מסדרים את הספרים?",en:"How should the books be sorted?",x:-34,z:18,answer:2,choices:[{he:"🎲 באקראי",en:"🎲 Randomly"},{he:"🌈 רק לפי צבע",en:"🌈 Only by color"},{he:"🔤 לפי נושא וגיל",en:"🔤 By topic and age"}]},
{type:"resource",he:"יש 20 אסימונים. מה התוכנית החכמה?",en:"You have 20 tokens. What is the smart plan?",x:-34,z:18,answer:1,choices:[{he:"🪑 כיסא זהב אחד (20)",en:"🪑 One golden chair (20)"},{he:"📚 מדפים 12 + פינת קריאה 8",en:"📚 Shelves 12 + reading corner 8"},{he:"🎈 בלונים 20",en:"🎈 Balloons for 20"}]},
{type:"timed",time:110,he:"חלקו ספרים ל־4 בתים ברחבי השכונה בזמן, בזהירות",en:"Deliver books to 4 homes across the neighborhood on time, safely",points:[[-44,-18],[-18,-44],[24,-44],[46,8]]},
{type:"goto",he:"פתחו את הספרייה עם הספרנית",en:"Open the library with the librarian",x:-34,z:18}]},
{age:13,he:"מטבח קהילתי",en:"Community kitchen",x:24,z:27,d:20,steps:[
{type:"collect",he:"אספו 5 מצרכים מספקים שונים",en:"Collect 5 ingredients from different suppliers",points:[[34,8],[21.5,6.5],[13.8,16.8],[30,30],[16,32]],items:[["🥕","מצרך","Ingredient"],["🧀","מצרך","Ingredient"],["🍅","מצרך","Ingredient"],["🥚","מצרך","Ingredient"],["🧺","מצרך","Ingredient"]]},
{type:"choice",he:"איזה סל מאוזן ובריא?",en:"Which basket is balanced and healthy?",x:24,z:27,answer:0,choices:[{he:"🥗 ירקות, לחם וחלבון",en:"🥗 Vegetables, bread and protein"},{he:"🍬 רק ממתקים",en:"🍬 Only sweets"},{he:"🥤 רק שתייה מתוקה",en:"🥤 Only sweet drinks"}]},
{type:"timed",time:90,he:"חלקו ארוחות ל־3 בתים לפני השקיעה",en:"Deliver meals to 3 homes before sunset",points:[[20.5,11],[8,-2],[24,27]]},
{type:"route",he:"אספו תרומות מ־3 תחנות רחוקות וחזרו למטבח",en:"Collect donations from 3 far stations and return to the kitchen",points:[[-46,30],[-48,-22],[48,-22]]},
{type:"goto",he:"סכמו את היום עם האופה",en:"Wrap up the day with the baker",x:24,z:27}]},
{age:15,he:"פרויקט הפארק",en:"The park project",x:34,z:-20,d:24,steps:[
{type:"route",he:"בדקו 4 נקודות בפארק לפי הסדר",en:"Inspect 4 park spots in order",points:[[26,-26],[34,-30],[42,-22],[34,-14]]},
{type:"collect",he:"אספו כלים וחומרים",en:"Collect tools and materials",points:[[28,-18],[38,-16],[30,-32],[40,-28]],items:[["🔧","כלי","Tool"],["🪵","חומר","Material"],["🔨","כלי","Tool"],["🪣","חומר","Material"]]},
{type:"resource",he:"תקציב 30: מה יעזור להכי הרבה אנשים?",en:"Budget 30: what helps the most people?",x:34,z:-20,answer:2,choices:[{he:"🗿 פסל ענק (30)",en:"🗿 A giant statue (30)"},{he:"🎡 גלגל ענק (30)",en:"🎡 A Ferris wheel (30)"},{he:"🌳 צל 12 + ספסלים 10 + מים 8",en:"🌳 Shade 12 + benches 10 + water 8"}]},
{type:"timed",time:100,he:"סיירו ב־4 פינות השכונה ודווחו על מה שצריך לתקן",en:"Patrol 4 neighborhood corners and report what needs fixing",points:[[-46,-44],[46,-44],[46,44],[-46,44]]},
{type:"goto",he:"בנו את הפארק עם המאמן",en:"Build the park with the coach",x:34,z:-20}]},
{age:16,he:"פסטיבל החסד",en:"Kindness festival",x:0,z:-38,d:28,steps:[
{type:"route",he:"הזמינו מתנדבים מ־3 מקומות",en:"Invite volunteers from 3 places",points:[[-24,-28],[0,-24],[24,-28]]},
{type:"sequence",he:"סדרו את לוח הפסטיבל",en:"Arrange the festival schedule",x:0,z:-38,sequence:["🎵","🎨","🍲","💃"]},
{type:"choice",he:"איזה מסלול נגיש לכולם?",en:"Which route is accessible to everyone?",x:0,z:-38,answer:1,choices:[{he:"🪜 רק מדרגות תלולות",en:"🪜 Only steep stairs"},{he:"♿ רמפה רחבה וצל",en:"♿ A wide ramp with shade"},{he:"🪨 דרך אבנים",en:"🪨 Over the rocks"}]},
{type:"collect",he:"אספו ציוד מ־4 תחנות ברחבי העיר",en:"Collect supplies from 4 stations across the city",points:[[-48,0],[48,0],[0,48],[-34,44]],items:[["⛺","אוהל","Tent"],["📦","ארגז","Box"],["💡","תאורה","Lights"],["🪑","כיסאות","Chairs"]]},
{type:"timed",time:100,he:"הביאו ציוד ל־3 דוכנים בזמן",en:"Bring supplies to 3 stalls on time",points:[[-14,-34],[14,-34],[0,-38]]}]},
{age:18,he:"פינה יפה להורים ולקהילה",en:"A lovely corner for parents and community",x:14,z:27,d:32,steps:[
{type:"collect",he:"אספו 5 זיכרונות ותמונות מהשכנים",en:"Collect 5 memories and photos from neighbors",points:[[-20,24],[-6,34],[8,36],[24,30],[30,12]],items:[["📸","תמונה","Photo"],["💌","זיכרון","Memory"],["🖼️","תמונה","Photo"],["💛","זיכרון","Memory"],["📷","תמונה","Photo"]]},
{type:"resource",he:"תקציב 40: תוכנית שמחזיקה שנים",en:"Budget 40: a plan that lasts for years",x:14,z:27,answer:0,choices:[{he:"🌳 עצים 16 + ספסלים 14 + תאורה 10",en:"🌳 Trees 16 + benches 14 + lights 10"},{he:"🎆 זיקוקים לערב אחד (40)",en:"🎆 Fireworks for one evening (40)"},{he:"🪧 שלט ענק בלבד (40)",en:"🪧 Only a giant sign (40)"}]},
{type:"route",he:"הזמינו שכנים מ־3 רחובות",en:"Invite neighbors from 3 streets",points:[[-14,16],[0,24],[14,18]]},
{type:"route",he:"הובילו סיור חסד ל־4 מקומות רחוקים",en:"Lead a kindness tour to 4 far places",points:[[48,24],[24,48],[-24,48],[-48,24]]},
{type:"goto",he:"בנו וחנכו את הפינה עם אבא",en:"Build and open the corner with Dad",x:14,z:27}]}];

// v6.4: specific good-deed text per mission (past tense, he/en)
const DEEDS=[
{he:"עזרת לסבתא לחצות את הכביש בבטחה",en:"You helped Grandma cross the street safely"},
{he:"הבאת זר פרחים יפה לאמא",en:"You brought Mom a beautiful flower bouquet"},
{he:"מסרת סל אוכל לשכן",en:"You delivered a food basket to a neighbor"},
{he:"ניקית את הגינה ושתלת פרחים",en:"You cleaned the garden and planted flowers"},
{he:"הבאת ארוחה חמה בזמן",en:"You delivered a warm meal on time"},
{he:"עזרת למורה עם הספרים",en:"You helped the teacher with the books"},
{he:"מצאת את החתול האבוד והאכלת אותו",en:"You found the lost cat and fed it"},
{he:"פתחת ספרייה לכולם",en:"You opened a library for everyone"},
{he:"בישלת וחילקת ארוחות במטבח הקהילתי",en:"You cooked and shared meals at the community kitchen"},
{he:"בנית פארק יפה לכולם",en:"You built a beautiful park for everyone"},
{he:"ארגנת פסטיבל חסד נגיש לכולם",en:"You organized a kindness festival for everyone"},
{he:"בנית פינה יפה להורים ולקהילה",en:"You built a lovely corner for parents and community"}];
// v6.5: motto phrases rotating at entrance, during play and after missions
const MOTTOES=[
{he:"כל מעשה טוב משנה עולם",en:"Every good deed changes the world"},
{he:"גדלים עם לב גדול",en:"Growing up with a big heart"},
{he:"עשה טוב, היה גיבור",en:"Do good, be a hero"},
{he:"הלב שלך יכול לשנות הכל",en:"Your heart can change everything"},
{he:"מעשה קטן, אור גדול",en:"A small deed, a big light"},
{he:"בואו נעשה טוב ביחד",en:"Let's do good together"},
{he:"כל יום, מעשה טוב אחד",en:"One good deed every day"}];
const NPCDEF=[["סבתא","Grandma",0x9c27b0],["אמא","Mom",0xff5c8a],["שכן","Neighbor",0x607d8b],["גננת","Gardener",0x35c759],["דודה","Aunt",0xff7043],["מורה","Teacher",0x3f51b5],["אורי","Ben",0xff9800],["ספרנית","Librarian",0x5e35b1],["אופה","Baker",0x8d6e63],["מאמן","Coach",0x00897b],["ראש העיר","Mayor",0x3949ab],["אבא","Dad",0x795548]];
// v7.0: difficulty scales with age — 5 very easy (generous time, big
// help radius, fewer collect items, full sparkle guidance + hints),
// rising star by star to 18 champion challenge (tighter timers, smaller
// help radius, short memory time, sparse guidance, bigger rewards).
// Gentle retry always: wrong answer / timeout never loses diamonds.
const DIFFICULTY={
5:{stars:1,he:"קל מאוד",en:"Very easy",time:1.8,help:1.5,collect:.66,reward:1,guide:16,mem:1.6,hint:1},
7:{stars:2,he:"קל",en:"Easy",time:1.4,help:1.25,collect:.75,reward:1,guide:14,mem:1.3,hint:1},
9:{stars:3,he:"בינוני",en:"Medium",time:1.15,help:1.1,collect:1,reward:1.1,guide:12,mem:1,hint:1},
10:{stars:3,he:"בינוני",en:"Medium",time:1.05,help:1.05,collect:1,reward:1.12,guide:11,mem:.92,hint:1},
11:{stars:4,he:"מאתגר",en:"Challenging",time:1,help:1,collect:1,reward:1.15,guide:10,mem:.85,hint:0},
12:{stars:4,he:"מאתגר + אופניים 🚲",en:"Challenging + bicycle 🚲",time:.95,help:.97,collect:1,reward:1.2,guide:9,mem:.8,hint:0},
13:{stars:5,he:"קשה",en:"Hard",time:.9,help:.95,collect:1,reward:1.25,guide:8,mem:.75,hint:0},
15:{stars:6,he:"קשה מאוד",en:"Very hard",time:.85,help:.9,collect:1,reward:1.4,guide:7,mem:.65,hint:0},
16:{stars:6,he:"קשה מאוד",en:"Very hard",time:.8,help:.88,collect:1,reward:1.5,guide:6,mem:.6,hint:0},
18:{stars:7,he:"אתגר אלופים",en:"Champion challenge",time:.75,help:.85,collect:1,reward:1.6,guide:5,mem:.55,hint:0}};
function difficultyForAge(age){let b=5;for(const a of [5,7,9,10,11,12,13,15,16,18])if(age>=a)b=a;return DIFFICULTY[b]}
function currentDifficulty(){return difficultyForAge(MISSIONS[S.mission]?MISSIONS[S.mission].age:S.age)}
function difficultyLabel(age){const d=difficultyForAge(age);return '⭐'.repeat(d.stars)+' '+pick(d)}
function missionReward(m){return Math.round(m.d*difficultyForAge(m.age).reward)}
function stepTime(st){return st&&st.time?Math.round(st.time*currentDifficulty().time):null}
function collectNeed(st){if(!st||!st.points)return 0;
 return st.type==='collect'?Math.max(1,Math.min(st.points.length,Math.ceil(st.points.length*currentDifficulty().collect))):st.points.length}
function helpRange(){return 3.8*currentDifficulty().help}
function pointRadius(st){return (st.type==='collect'?2.4:3)*currentDifficulty().help}
let lang=localStorage.getItem('city-kindness-lang')||'he';
if(!['he','en','fr','es','zh','tw'].includes(lang))lang='he';
let sel=+localStorage.getItem('city-kindness-char')||0;
let S=JSON.parse(localStorage.getItem('city-kindness-v4')||'{"diamonds":0,"age":5,"mission":0,"step":0,"gotList":[],"seq":0}');
S.mission=Math.min(Math.max(0,S.mission|0),MISSIONS.length);S.step=Math.max(0,S.step|0);S.gotList=Array.isArray(S.gotList)?S.gotList:[];S.seq=Math.max(0,S.seq|0);if(MISSIONS[S.mission]){if(!(S.age>=5&&S.age<=18))S.age=MISSIONS[S.mission].age;if(S.step>=MISSIONS[S.mission].steps.length)S.step=0}
S.bonusDiamonds=Math.max(0,S.bonusDiamonds|0);S.diamonds=S.preserveDiamonds?Math.max(0,S.diamonds|0):MISSIONS.slice(0,S.mission).reduce((sum,m)=>sum+missionReward(m),0)+S.bonusDiamonds; // gem total reconciled with completed missions (kept as-is after an age switch)
const T={he:{title:"אור הלב™",sub:"עולם פתוח של מעשים טובים 💛",choose:"בחרו דמות",enter:"נכנסים לעיר! ▶",hint:"WASD / חצים / ג'ויסטיק / לחיצה על מקום · גררו לסיבוב מצלמה · 🎥 לאיפוס מצלמה",help:"💛 עזרה",quest:"משימת חסד",done:"כל הכבוד! קיבלתם",far:"התקרבו לדמות עם ה־!",all:"סיימתם את כל המשימות! אלופי החסד 🏆",edge:"זה קצה העיר 🌈",greet:"שלום סבתא! בואי, אלווה אותך 💛",crossing:"חוצים יחד בבטחה…",thanks:"תודה רבה, ילד/ה טוב/ה! 💛",ready:"אפשר לעזור עכשיו 💛",step:"שלב",ageMission:"משימה לגיל",collected:"נאספו",tryAgain:"לא נורא, נסו שוב — לא איבדתם יהלומים 💛",stepDone:"מעולה! לשלב הבא ⭐",timeUp:"הזמן נגמר, מתחילים את השלב מחדש בלי לאבד יהלומים 💛",follow:"עקבו אחרי הניצוצות ✨",answer:"בחרו תשובה 👇",sequence:"הסדר לזכור",helpGo:"💛 קדימה!",helpFollow:"✨ לניצוצות",helpChoose:"👇 בחרו",helpOrder:"📚 הסדר",helpCollect:"✨ אוספים!",helpRoute:"✨ לנקודה",reward:"פרס",total:"סך הכול",collecting:"אוספים עכשיו ✨",checkpoint:"הגעתם לנקודה ✨",lookBoth:"👀 מסתכלים לשני הצדדים…",onRoad:"🚶 על מעבר החציה — לאט ובטוח",safeSide:"✅ הגענו לצד הבטוח!",tapGo:"✨ הולכים לשם…",tapBlocked:"לא מצאתי דרך לשם — נסו מקום פתוח 💛",camReset:"🎥 מצלמה",reset:"🔄 התחילו מחדש",resetConfirm:"לחצו שוב על 🔄 לאישור איפוס ההתקדמות",resetDone:"התחלנו מחדש! המשימה הראשונה: ללוות את סבתא 💛",replay:"🔄 שחקו שוב מההתחלה",memorize:"זכרו את הסדר… 👀",hiddenOrder:"הסדר מוסתר — לחצו מהזיכרון 🧠",showAgain:"👀 הצג שוב",loading:"💛 מכינים את הדמויות האמיתיות…",loadingSub:"רגע אחד — הילדים, אמא, אבא וסבתא מתלבשים",loadingEnter:"⏳ מכינים את העיר…",loadReady:"✅ הדמויות מוכנות!",loadReadySub:"כולם כאן — אפשר להיכנס לעיר",loadEarlySub:"אפשר להיכנס — שאר הדמויות יגיעו ברקע 💛",loadError:"לא הצלחנו לטעון את הדמויות 💛",loadErrorSub:"בדקו את החיבור לאינטרנט ונסו שוב",retry:"🔄 נסו שוב",deedTitle:"יופי! עשית מעשה טוב",deedStep:"יופי! מעשה טוב בדרך",rotateTitle:"סובבו את הטלפון לרוחב",rotateSub:"כדי לשחק באור הלב™, המשחק עובד רק במסך רחב 💛",agePick:"🎂 בחרו גיל — אפשר לעבור לגיל אחר",ageTitle:"🎂 לאיזה גיל עוברים?",ageSub:"בחרו גיל והמשימות והדמות יתאימו לגיל הזה 💛",ageConfirm:"לעבור לגיל {age}?\nהמשימות יתחילו מהמשימה של גיל {age}: {mission}\nהיהלומים נשמרים 💎 {diamonds}",ageYes:"✅ כן, עוברים",ageNo:"ביטול",ageClose:"סגירה ✖",ageNow:"עכשיו",ageDone:"🎂 עברנו לגיל {age}! המשימה: {mission} 💛",ageAlready:"כבר נמצאים במשימה של גיל {age} 💛",ageBtn:"🎂 גיל {age} ▾",gems:"יהלומים",credits:"דמויות ריאליסטיות: Microsoft Rocketbox · MIT",diffHint:"💡 רמז: חשבו מה הכי עוזר לכולם",rights:"© 2026 חיים לוי · אור הלב™ · כל מעשה טוב משנה עולם™ · כל הזכויות שמורות",termsBtn:"📜 תנאי שימוש",privacyBtn:"🔒 פרטיות",termsTitle:"📜 תנאי שימוש",termsBody:"© 2026 חיים לוי. כל הזכויות שמורות.\nאור הלב™ וכל מעשה טוב משנה עולם™ הם סימני המסחר של חיים לוי.\nהמשחק, העיצוב, הטקסטים והתכנים שייכים לחיים לוי. אין להעתיק, לשכפל, להפיץ, למכור או לעשות שימוש מסחרי במשחק או בחלק ממנו בלי אישור בכתב מחיים לוי.\nמותר לשחק במשחק להנאה אישית. נכסי צד שלישי נשארים ברישיונות שלהם, כמפורט בקרדיטים; הם אינם משנים את הזכויות במשחק ובקוד שלו.",privacyTitle:"🔒 פרטיות",privacyBody:"המשחק שומר במכשיר שלכם בלבד את ההתקדמות, השפה והגדרות הקול. לא נאסף מידע אישי, אין חשבונות ואין צ׳אט. מחיקת נתוני הדפדפן מוחקת את ההתקדמות.",bikeMount:"🚲 עלו לאופניים",bikeDismount:"⬇️ רדו מהאופניים",bikeLocked:"🚲 האופניים מחכים לגיל 12 💛",bikeHelmet:"⛑️ קסדה על הראש! רוכבים בזהירות ומסתכלים לשני הצדדים 👀",bikeOff:"🚲 ירדתם בבטחה — האופניים מחכים כאן",bikeSlow:"🐢 לאט ליד אנשים — בטיחות קודם 💛",bikeHint:"🚲 מגיל 12: מצאו את האופניים בתחנה ורכבו מהר ברחבי העיר",bikeRiding:"🚲 רוכבים! ג׳ויסטיק / WASD / לחיצה על מקום",legalClose:"סגירה ✖"},
en:{title:"Or HaLev™",sub:"An open world of good deeds 💛",choose:"Choose your character",enter:"Enter the City! ▶",hint:"WASD / arrows / joystick / tap a place · drag to rotate camera · 🎥 resets camera",help:"💛 Help",quest:"Kindness Mission",done:"Great job! You earned",far:"Go to the character with the !",all:"All missions complete! Kindness Champions 🏆",edge:"This is the edge of the city 🌈",greet:"Hello Grandma! I will walk with you 💛",crossing:"Crossing together safely…",thanks:"Thank you so much, kind child! 💛",ready:"You can help now 💛",step:"Step",ageMission:"Mission for age",collected:"Collected",tryAgain:"No worries, try again — no diamonds lost 💛",stepDone:"Great! Next step ⭐",timeUp:"Time is up — restart this step with no diamonds lost 💛",follow:"Follow the sparkles ✨",answer:"Choose an answer 👇",sequence:"Order to remember",helpGo:"💛 Go!",helpFollow:"✨ Sparkles",helpChoose:"👇 Choose",helpOrder:"📚 Order",helpCollect:"✨ Collect!",helpRoute:"✨ Checkpoint",reward:"Reward",total:"total",collecting:"Collecting now ✨",checkpoint:"At the checkpoint ✨",lookBoth:"👀 Look both ways…",onRoad:"🚶 On the crossing — slow and safe",safeSide:"✅ We reached the safe side!",tapGo:"✨ Walking there…",tapBlocked:"No path there — try an open spot 💛",camReset:"🎥 Camera",reset:"🔄 Start over",resetConfirm:"Tap 🔄 again to confirm resetting progress",resetDone:"Starting over! First mission: help Grandma 💛",replay:"🔄 Play again from the start",memorize:"Memorize the order… 👀",hiddenOrder:"Order hidden — tap from memory 🧠",showAgain:"👀 Show again",loading:"💛 Preparing the real characters…",loadingSub:"One moment — the kids, Mom, Dad and Grandma are getting ready",loadingEnter:"⏳ Preparing the city…",loadReady:"✅ Characters ready!",loadReadySub:"Everyone is here — you can enter the city",loadEarlySub:"You can enter — the rest arrive in the background 💛",loadError:"We could not load the characters 💛",loadErrorSub:"Check your internet connection and try again",retry:"🔄 Try again",deedTitle:"Great! You did a good deed",deedStep:"Great! A good deed on the way",rotateTitle:"Turn your phone sideways",rotateSub:"Or HaLev™ plays in landscape only 💛",agePick:"🎂 Choose an age — you can switch ages",ageTitle:"🎂 Which age shall we play?",ageSub:"Pick an age and the missions and character will match it 💛",ageConfirm:"Switch to age {age}?\nMissions will start from the age {age} mission: {mission}\nYour diamonds stay 💎 {diamonds}",ageYes:"✅ Yes, switch",ageNo:"Cancel",ageClose:"Close ✖",ageNow:"now",ageDone:"🎂 Now age {age}! Mission: {mission} 💛",ageAlready:"You are already on the age {age} mission 💛",ageBtn:"🎂 Age {age} ▾",gems:"diamonds",credits:"Realistic characters: Microsoft Rocketbox · MIT",diffHint:"💡 Hint: think what helps everyone most",rights:"© 2026 Haim Levi · Or HaLev™ · Every Good Deed Changes the World™ · All rights reserved",termsBtn:"📜 Terms of Use",privacyBtn:"🔒 Privacy",termsTitle:"📜 Terms of Use",termsBody:"© 2026 Haim Levi. All rights reserved.\nOr HaLev™ and Every Good Deed Changes the World™ are trademarks of Haim Levi.\nThe game, design, texts and content belong to Haim Levi. Do not copy, reproduce, distribute, sell or commercially use the game or any part of it without written permission from Haim Levi.\nYou may play the game for personal enjoyment. Third-party assets remain under their own licenses, as noted in the credits; they do not change the rights in the game or its code.",privacyTitle:"🔒 Privacy",privacyBody:"The game saves only your progress, language and sound settings on your own device. No personal data is collected, there are no accounts and no chat. Clearing browser data deletes your progress.",bikeMount:"🚲 Ride the bike",bikeDismount:"⬇️ Get off the bike",bikeLocked:"🚲 The bicycle unlocks at age 12 💛",bikeHelmet:"⛑️ Helmet on! Ride carefully and look both ways 👀",bikeOff:"🚲 You got off safely — the bike waits here",bikeSlow:"🐢 Slow near people — safety first 💛",bikeHint:"🚲 Age 12+: find the bicycle at the station and ride fast across the city",bikeRiding:"🚲 Riding! Joystick / WASD / tap a place",legalClose:"Close ✖"},
fr:{title:"Or HaLev™",sub:"Un monde ouvert de bonnes actions 💛",choose:"Choisis ton personnage",enter:"Entrer dans la ville ! ▶",hint:"WASD / flèches / joystick / touche un endroit · glisse pour tourner la caméra · 🎥 réinitialise la caméra",help:"💛 Aider",quest:"Mission de bonté",done:"Bravo ! Tu as gagné",far:"Va vers le personnage avec le !",all:"Toutes les missions sont terminées ! Champions de la bonté 🏆",edge:"C'est le bord de la ville 🌈",greet:"Bonjour Mamie ! Je vais marcher avec toi 💛",crossing:"On traverse ensemble en sécurité…",thanks:"Merci beaucoup, gentil enfant ! 💛",ready:"Tu peux aider maintenant 💛",step:"Étape",ageMission:"Mission pour l'âge",collected:"Ramassé",tryAgain:"Pas de souci, réessaie — aucun diamant perdu 💛",stepDone:"Super ! Étape suivante ⭐",timeUp:"Le temps est écoulé — recommence cette étape sans perdre de diamants 💛",follow:"Suis les étincelles ✨",answer:"Choisis une réponse 👇",sequence:"Ordre à retenir",helpGo:"💛 Allons-y !",helpFollow:"✨ Étincelles",helpChoose:"👇 Choisir",helpOrder:"📚 Ordre",helpCollect:"✨ Ramasser !",helpRoute:"✨ Point de passage",reward:"Récompense",total:"total",collecting:"Ramassage en cours ✨",checkpoint:"Au point de passage ✨",lookBoth:"👀 Regarde des deux côtés…",onRoad:"🚶 Sur le passage piéton — lentement et en sécurité",safeSide:"✅ Nous sommes arrivés de l'autre côté !",tapGo:"✨ On y va…",tapBlocked:"Pas de chemin par là — essaie un endroit dégagé 💛",camReset:"🎥 Caméra",reset:"🔄 Recommencer",resetConfirm:"Touche encore 🔄 pour confirmer la réinitialisation",resetDone:"On recommence ! Première mission : aider Mamie 💛",replay:"🔄 Rejouer depuis le début",memorize:"Retiens l'ordre… 👀",hiddenOrder:"Ordre caché — touche de mémoire 🧠",showAgain:"👀 Montrer encore",loading:"💛 Préparation des vrais personnages…",loadingSub:"Un instant — les enfants, Maman, Papa et Mamie se préparent",loadingEnter:"⏳ Préparation de la ville…",loadReady:"✅ Personnages prêts !",loadReadySub:"Tout le monde est là — tu peux entrer dans la ville",loadEarlySub:"Tu peux entrer — les autres arrivent en arrière-plan 💛",loadError:"Impossible de charger les personnages 💛",loadErrorSub:"Vérifie ta connexion internet et réessaie",retry:"🔄 Réessayer",deedTitle:"Bravo ! Tu as fait une bonne action",deedStep:"Bravo ! Une bonne action en route",rotateTitle:"Tourne ton téléphone à l'horizontale",rotateSub:"Or HaLev™ se joue uniquement en mode paysage 💛",agePick:"🎂 Choisis un âge — tu peux changer d'âge",ageTitle:"🎂 Quel âge allons-nous jouer ?",ageSub:"Choisis un âge et les missions et le personnage s'y adapteront 💛",ageConfirm:"Passer à l'âge {age} ?\nLes missions commenceront à la mission de {age} ans : {mission}\nTes diamants restent 💎 {diamonds}",ageYes:"✅ Oui, on y va",ageNo:"Annuler",ageClose:"Fermer ✖",ageNow:"maintenant",ageDone:"🎂 Maintenant {age} ans ! Mission : {mission} 💛",ageAlready:"Tu es déjà sur la mission de {age} ans 💛",ageBtn:"🎂 {age} ans ▾",gems:"diamants",credits:"Personnages réalistes : Microsoft Rocketbox · MIT",diffHint:"💡 Indice : pense à ce qui aide le plus tout le monde",rights:"© 2026 Haim Levi · Or HaLev™ · Chaque bonne action change le monde™ · Tous droits réservés",termsBtn:"📜 Conditions d'utilisation",privacyBtn:"🔒 Confidentialité",termsTitle:"📜 Conditions d'utilisation",termsBody:"© 2026 Haim Levi. Tous droits réservés.\nOr HaLev™ et Chaque bonne action change le monde™ sont des marques de Haim Levi.\nLe jeu, le design, les textes et le contenu appartiennent à Haim Levi. Il est interdit de copier, reproduire, distribuer, vendre ou utiliser commercialement le jeu ou une partie de celui-ci sans l'autorisation écrite de Haim Levi.\nTu peux jouer pour ton plaisir personnel. Les éléments de tiers restent sous leurs propres licences, comme indiqué dans les crédits ; ils ne modifient pas les droits sur le jeu ni sur son code.",privacyTitle:"🔒 Confidentialité",privacyBody:"Le jeu enregistre uniquement ta progression, ta langue et tes réglages sonores sur ton appareil. Aucune donnée personnelle n'est collectée, il n'y a ni comptes ni chat. Effacer les données du navigateur supprime ta progression.",bikeMount:"🚲 Monter sur le vélo",bikeDismount:"⬇️ Descendre du vélo",bikeLocked:"🚲 Le vélo se débloque à 12 ans 💛",bikeHelmet:"⛑️ Casque mis ! Roulez prudemment et regardez des deux côtés 👀",bikeOff:"🚲 Vous êtes descendu en sécurité — le vélo attend ici",bikeSlow:"🐢 Lentement près des gens — la sécurité d'abord 💛",bikeHint:"🚲 Dès 12 ans : trouvez le vélo à la station et roulez vite dans la ville",bikeRiding:"🚲 En route ! Joystick / WASD / touchez un endroit",legalClose:"Fermer ✖"},
es:{title:"Or HaLev™",sub:"Un mundo abierto de buenas acciones 💛",choose:"Elige tu personaje",enter:"¡Entrar en la ciudad! ▶",hint:"WASD / flechas / joystick / toca un lugar · arrastra para girar la cámara · 🎥 reinicia la cámara",help:"💛 Ayudar",quest:"Misión de bondad",done:"¡Muy bien! Ganaste",far:"Ve al personaje con el !",all:"¡Todas las misiones completadas! Campeones de la bondad 🏆",edge:"Este es el borde de la ciudad 🌈",greet:"¡Hola, abuela! Caminaré contigo 💛",crossing:"Cruzando juntos con seguridad…",thanks:"¡Muchas gracias, niño/a bueno/a! 💛",ready:"Ya puedes ayudar 💛",step:"Paso",ageMission:"Misión para la edad",collected:"Recogido",tryAgain:"No pasa nada, inténtalo otra vez — sin perder diamantes 💛",stepDone:"¡Genial! Siguiente paso ⭐",timeUp:"Se acabó el tiempo — reinicia este paso sin perder diamantes 💛",follow:"Sigue los destellos ✨",answer:"Elige una respuesta 👇",sequence:"Orden para recordar",helpGo:"💛 ¡Vamos!",helpFollow:"✨ Destellos",helpChoose:"👇 Elegir",helpOrder:"📚 Orden",helpCollect:"✨ ¡Recoger!",helpRoute:"✨ Punto de control",reward:"Recompensa",total:"total",collecting:"Recogiendo ahora ✨",checkpoint:"En el punto de control ✨",lookBoth:"👀 Mira a ambos lados…",onRoad:"🚶 En el paso de peatones — despacio y con seguridad",safeSide:"✅ ¡Llegamos al otro lado!",tapGo:"✨ Caminando hacia allí…",tapBlocked:"No hay camino por ahí — prueba un lugar despejado 💛",camReset:"🎥 Cámara",reset:"🔄 Empezar de nuevo",resetConfirm:"Toca 🔄 otra vez para confirmar el reinicio",resetDone:"¡Empezamos de nuevo! Primera misión: ayudar a la abuela 💛",replay:"🔄 Jugar otra vez desde el principio",memorize:"Memoriza el orden… 👀",hiddenOrder:"Orden oculto — toca de memoria 🧠",showAgain:"👀 Mostrar otra vez",loading:"💛 Preparando los personajes reales…",loadingSub:"Un momento — los niños, mamá, papá y la abuela se están preparando",loadingEnter:"⏳ Preparando la ciudad…",loadReady:"✅ ¡Personajes listos!",loadReadySub:"Todos están aquí — ya puedes entrar en la ciudad",loadEarlySub:"Ya puedes entrar — el resto llega en segundo plano 💛",loadError:"No pudimos cargar los personajes 💛",loadErrorSub:"Revisa tu conexión a internet e inténtalo otra vez",retry:"🔄 Intentar otra vez",deedTitle:"¡Bravo! Hiciste una buena acción",deedStep:"¡Bravo! Una buena acción en camino",rotateTitle:"Gira tu teléfono a horizontal",rotateSub:"Or HaLev™ solo se juega en horizontal 💛",agePick:"🎂 Elige una edad — puedes cambiar de edad",ageTitle:"🎂 ¿Qué edad vamos a jugar?",ageSub:"Elige una edad y las misiones y el personaje se adaptarán 💛",ageConfirm:"¿Cambiar a la edad {age}?\nLas misiones empezarán en la misión de {age} años: {mission}\nTus diamantes se quedan 💎 {diamonds}",ageYes:"✅ Sí, cambiar",ageNo:"Cancelar",ageClose:"Cerrar ✖",ageNow:"ahora",ageDone:"🎂 ¡Ahora {age} años! Misión: {mission} 💛",ageAlready:"Ya estás en la misión de {age} años 💛",ageBtn:"🎂 {age} años ▾",gems:"diamantes",credits:"Personajes realistas: Microsoft Rocketbox · MIT",diffHint:"💡 Pista: piensa qué ayuda más a todos",rights:"© 2026 Haim Levi · Or HaLev™ · Cada buena acción cambia el mundo™ · Todos los derechos reservados",termsBtn:"📜 Términos de uso",privacyBtn:"🔒 Privacidad",termsTitle:"📜 Términos de uso",termsBody:"© 2026 Haim Levi. Todos los derechos reservados.\nOr HaLev™ y Cada buena acción cambia el mundo™ son marcas de Haim Levi.\nEl juego, el diseño, los textos y el contenido pertenecen a Haim Levi. No copies, reproduzcas, distribuyas, vendas ni uses comercialmente el juego o cualquier parte de él sin permiso escrito de Haim Levi.\nPuedes jugar para tu disfrute personal. Los recursos de terceros siguen bajo sus propias licencias, como se indica en los créditos; no cambian los derechos sobre el juego ni su código.",privacyTitle:"🔒 Privacidad",privacyBody:"El juego guarda solo tu progreso, idioma y ajustes de sonido en tu propio dispositivo. No se recopilan datos personales, no hay cuentas ni chat. Borrar los datos del navegador elimina tu progreso.",bikeMount:"🚲 Subir a la bicicleta",bikeDismount:"⬇️ Bajar de la bicicleta",bikeLocked:"🚲 La bicicleta se desbloquea a los 12 años 💛",bikeHelmet:"⛑️ ¡Casco puesto! Pedalea con cuidado y mira a ambos lados 👀",bikeOff:"🚲 Bajaste con seguridad — la bicicleta espera aquí",bikeSlow:"🐢 Despacio cerca de la gente — la seguridad primero 💛",bikeHint:"🚲 Desde los 12: encuentra la bicicleta en la estación y pedalea rápido por la ciudad",bikeRiding:"🚲 ¡Pedaleando! Joystick / WASD / toca un lugar",legalClose:"Cerrar ✖"},
zh:{title:"Or HaLev™",sub:"一个充满善举的开放世界 💛",choose:"选择你的角色",enter:"进入城市！▶",hint:"WASD / 方向键 / 摇杆 / 点击地点 · 拖动旋转镜头 · 🎥 重置镜头",help:"💛 帮助",quest:"善意任务",done:"太棒了！你获得了",far:"去找头上有 ! 的角色",all:"所有任务完成！善意冠军 🏆",edge:"这里是城市的边缘 🌈",greet:"奶奶您好！我陪您一起走 💛",crossing:"一起安全过马路……",thanks:"非常感谢，善良的孩子！💛",ready:"现在可以帮忙了 💛",step:"步骤",ageMission:"适合年龄的任务",collected:"已收集",tryAgain:"没关系，再试一次 — 不会失去钻石 💛",stepDone:"太棒了！下一步 ⭐",timeUp:"时间到了 — 重新开始这一步，不会失去钻石 💛",follow:"跟着闪光走 ✨",answer:"选择一个答案 👇",sequence:"要记住的顺序",helpGo:"💛 出发！",helpFollow:"✨ 跟着闪光",helpChoose:"👇 选择",helpOrder:"📚 顺序",helpCollect:"✨ 收集！",helpRoute:"✨ 去检查点",reward:"奖励",total:"总计",collecting:"正在收集 ✨",checkpoint:"到达检查点 ✨",lookBoth:"👀 看看左右两边……",onRoad:"🚶 在斑马线上 — 慢慢走，安全第一",safeSide:"✅ 我们到达安全的一边了！",tapGo:"✨ 正在走过去……",tapBlocked:"那里没有路 — 试试空旷的地方 💛",camReset:"🎥 镜头",reset:"🔄 重新开始",resetConfirm:"再点一次 🔄 确认重置进度",resetDone:"重新开始！第一个任务：帮助奶奶 💛",replay:"🔄 从头再玩一次",memorize:"记住顺序…… 👀",hiddenOrder:"顺序已隐藏 — 凭记忆点击 🧠",showAgain:"👀 再看一次",loading:"💛 正在准备真实角色……",loadingSub:"稍等一下 — 孩子们、妈妈、爸爸和奶奶正在准备",loadingEnter:"⏳ 正在准备城市……",loadReady:"✅ 角色准备好了！",loadReadySub:"大家都到了 — 可以进入城市了",loadEarlySub:"可以进入了 — 其余角色会在后台到达 💛",loadError:"我们无法加载角色 💛",loadErrorSub:"检查你的网络连接，然后再试一次",retry:"🔄 再试一次",deedTitle:"太棒了！你做了一件好事",deedStep:"太棒了！善举正在路上",rotateTitle:"把手机横过来",rotateSub:"Or HaLev™ 只能横屏玩 💛",agePick:"🎂 选择年龄 — 可以切换年龄",ageTitle:"🎂 我们玩哪个年龄？",ageSub:"选择一个年龄，任务和角色会与之匹配 💛",ageConfirm:"切换到 {age} 岁？\n任务将从 {age} 岁的任务开始：{mission}\n你的钻石保留 💎 {diamonds}",ageYes:"✅ 是的，切换",ageNo:"取消",ageClose:"关闭 ✖",ageNow:"现在",ageDone:"🎂 现在 {age} 岁了！任务：{mission} 💛",ageAlready:"你已经在 {age} 岁的任务中了 💛",ageBtn:"🎂 {age} 岁 ▾",gems:"钻石",credits:"真实角色：Microsoft Rocketbox · MIT",diffHint:"💡 提示：想想什么对大家最有帮助",rights:"© 2026 Haim Levi · Or HaLev™ · 每一件善举都能改变世界™ · 版权所有",termsBtn:"📜 使用条款",privacyBtn:"🔒 隐私",termsTitle:"📜 使用条款",termsBody:"© 2026 Haim Levi。版权所有。\nOr HaLev™ 和 每一件善举都能改变世界™ 是 Haim Levi 的商标。\n游戏、设计、文字和内容属于 Haim Levi。未经 Haim Levi 书面许可，不得复制、转载、分发、出售或商业使用本游戏或其任何部分。\n你可以为个人娱乐而游玩。第三方素材仍受其各自许可证约束，见制作名单；这不改变本游戏及其代码的权利。",privacyTitle:"🔒 隐私",privacyBody:"游戏仅在你的设备上保存进度、语言和声音设置。不收集个人数据，没有账户，也没有聊天。清除浏览器数据会删除你的进度。",bikeMount:"🚲 骑上自行车",bikeDismount:"⬇️ 下车",bikeLocked:"🚲 自行车在 12 岁解锁 💛",bikeHelmet:"⛑️ 戴好头盔！小心骑行，左右看看 👀",bikeOff:"🚲 你安全下车了 — 自行车在这里等你",bikeSlow:"🐢 靠近行人时放慢 — 安全第一 💛",bikeHint:"🚲 12 岁起：在车站找到自行车，快速骑遍城市",bikeRiding:"🚲 骑行中！摇杆 / WASD / 点击地点",legalClose:"关闭 ✖"},
tw:{title:"Or HaLev™",sub:"一個充滿善舉的開放世界 💛",choose:"選擇你的角色",enter:"進入城市！▶",hint:"WASD / 方向鍵 / 搖桿 / 點擊地點 · 拖動旋轉鏡頭 · 🎥 重置鏡頭",help:"💛 幫助",quest:"善意任務",done:"太棒了！你獲得了",far:"去找頭上有 ! 的角色",all:"所有任務完成！善意冠軍 🏆",edge:"這裡是城市的邊緣 🌈",greet:"奶奶您好！我陪您一起走 💛",crossing:"一起安全過馬路……",thanks:"非常感謝，善良的孩子！💛",ready:"現在可以幫忙了 💛",step:"步驟",ageMission:"適合年齡的任務",collected:"已收集",tryAgain:"沒關係，再試一次 — 不會失去鑽石 💛",stepDone:"太棒了！下一步 ⭐",timeUp:"時間到了 — 重新開始這一步，不會失去鑽石 💛",follow:"跟著閃光走 ✨",answer:"選擇一個答案 👇",sequence:"要記住的順序",helpGo:"💛 出發！",helpFollow:"✨ 跟著閃光",helpChoose:"👇 選擇",helpOrder:"📚 順序",helpCollect:"✨ 收集！",helpRoute:"✨ 去檢查點",reward:"獎勵",total:"總計",collecting:"正在收集 ✨",checkpoint:"到達檢查點 ✨",lookBoth:"👀 看看左右兩邊……",onRoad:"🚶 在斑馬線上 — 慢慢走，安全第一",safeSide:"✅ 我們到達安全的一邊了！",tapGo:"✨ 正在走過去……",tapBlocked:"那裡沒有路 — 試試空曠的地方 💛",camReset:"🎥 鏡頭",reset:"🔄 重新開始",resetConfirm:"再點一次 🔄 確認重置進度",resetDone:"重新開始！第一個任務：幫助奶奶 💛",replay:"🔄 從頭再玩一次",memorize:"記住順序…… 👀",hiddenOrder:"順序已隱藏 — 憑記憶點擊 🧠",showAgain:"👀 再看一次",loading:"💛 正在準備真實角色……",loadingSub:"稍等一下 — 孩子們、媽媽、爸爸和奶奶正在準備",loadingEnter:"⏳ 正在準備城市……",loadReady:"✅ 角色準備好了！",loadReadySub:"大家都到了 — 可以進入城市了",loadEarlySub:"可以進入了 — 其餘角色會在背景到達 💛",loadError:"我們無法載入角色 💛",loadErrorSub:"檢查你的網路連線，然後再試一次",retry:"🔄 再試一次",deedTitle:"太棒了！你做了一件好事",deedStep:"太棒了！善舉正在路上",rotateTitle:"把手機橫過來",rotateSub:"Or HaLev™ 只能橫屏玩 💛",agePick:"🎂 選擇年齡 — 可以切換年齡",ageTitle:"🎂 我們玩哪個年齡？",ageSub:"選擇一個年齡，任務和角色會與之匹配 💛",ageConfirm:"切換到 {age} 歲？\n任務將從 {age} 歲的任務開始：{mission}\n你的鑽石保留 💎 {diamonds}",ageYes:"✅ 是的，切換",ageNo:"取消",ageClose:"關閉 ✖",ageNow:"現在",ageDone:"🎂 現在 {age} 歲了！任務：{mission} 💛",ageAlready:"你已經在 {age} 歲的任務中了 💛",ageBtn:"🎂 {age} 歲 ▾",gems:"鑽石",credits:"真實角色：Microsoft Rocketbox · MIT",diffHint:"💡 提示：想想什麼對大家最有幫助",rights:"© 2026 Haim Levi · Or HaLev™ · 每一件善舉都能改變世界™ · 版權所有",termsBtn:"📜 使用條款",privacyBtn:"🔒 隱私",termsTitle:"📜 使用條款",termsBody:"© 2026 Haim Levi。版權所有。\nOr HaLev™ 和 每一件善舉都能改變世界™ 是 Haim Levi 的商標。\n遊戲、設計、文字和內容屬於 Haim Levi。未經 Haim Levi 書面許可，不得複製、轉載、分發、出售或商業使用本遊戲或其任何部分。\n你可以為個人娛樂而遊玩。第三方素材仍受其各自許可證約束，見製作名單；這不改變本遊戲及其程式碼的權利。",privacyTitle:"🔒 隱私",privacyBody:"遊戲僅在你的裝置上保存進度、語言和聲音設定。不收集個人資料，沒有帳戶，也沒有聊天。清除瀏覽器資料會刪除你的進度。",bikeMount:"🚲 騎上自行車",bikeDismount:"⬇️ 下車",bikeLocked:"🚲 自行車在 12 歲解鎖 💛",bikeHelmet:"⛑️ 戴好安全帽！小心騎行，左右看看 👀",bikeOff:"🚲 你安全下車了 — 自行車在這裡等你",bikeSlow:"🐢 靠近行人時放慢 — 安全第一 💛",bikeHint:"🚲 12 歲起：在車站找到自行車，快速騎遍城市",bikeRiding:"🚲 騎行中！搖桿 / WASD / 點擊地點",legalClose:"關閉 ✖"}};

// v7.2: French + Spanish full languages. TR maps every English data
// string (missions, steps, choices, items, deeds, mottoes, difficulty,
// NPC/character names, signs) to [fr,es]; T.fr/T.es hold all UI text.
// pick(obj) reads obj[lang] with English fallback; trEn(en) does the
// same for bare English literals (signs, labels).
const TR={"Noah":["Louis","Mateo"],"Liam":["Hugo","Lucas"],"Ethan":["Jules","Martín"],"Lucas":["Gabriel","Leo"],"Emma":["Emma","Sofía"],"Olivia":["Jade","Lucía"],"Sophia":["Louise","Martina"],"Mia":["Chloé","Valentina"],"Help Grandma cross the street": ["Aider Mamie à traverser la rue", "Ayudar a la abuela a cruzar la calle"], "Go to Grandma and press Help": ["Va vers Mamie et appuie sur Aider", "Ve con la abuela y pulsa Ayudar"], "A flower bouquet for Mom": ["Un bouquet de fleurs pour Maman", "Un ramo de flores para mamá"], "Collect 3 glowing flowers": ["Ramasse 3 fleurs brillantes", "Recoge 3 flores brillantes"], "Bring the bouquet to Mom and press Help": ["Apporte le bouquet à Maman et appuie sur Aider", "Lleva el ramo a mamá y pulsa Ayudar"], "Food basket for a neighbor": ["Panier de nourriture pour un voisin", "Cesta de comida para un vecino"], "Pick up a basket at the market": ["Prends un panier au marché", "Recoge una cesta en el mercado"], "Collect bread, fruit and milk": ["Ramasse du pain, des fruits et du lait", "Recoge pan, fruta y leche"], "Deliver the basket to the neighbor": ["Livre le panier au voisin", "Entrega la cesta al vecino"], "A clean, blooming garden": ["Un jardin propre et fleuri", "Un jardín limpio y florido"], "Collect 4 bottles from the garden": ["Ramasse 4 bouteilles dans le jardin", "Recoge 4 botellas del jardín"], "Where does a plastic bottle go?": ["Où va une bouteille en plastique ?", "¿Dónde va una botella de plástico?"], "🍌 Organic bin": ["🍌 Poubelle organique", "🍌 Contenedor orgánico"], "♻️ Recycling bin": ["♻️ Poubelle de recyclage", "♻️ Contenedor de reciclaje"], "🌸 In the flower bed": ["🌸 Dans le parterre de fleurs", "🌸 En el cantero de flores"], "Plant flowers with the gardener": ["Plante des fleurs avec la jardinière", "Planta flores con la jardinera"], "A warm meal on time": ["Un repas chaud à temps", "Una comida caliente a tiempo"], "Go to the kitchen and take a tray": ["Va à la cuisine et prends un plateau", "Ve a la cocina y toma una bandeja"], "Collect 3 dishes from the kitchen": ["Ramasse 3 plats dans la cuisine", "Recoge 3 platos de la cocina"], "Follow the checkpoints before the food gets cold!": ["Suis les points de passage avant que le repas refroidisse !", "¡Sigue los puntos de control antes de que la comida se enfríe!"], "The teacher's books in order": ["Les livres de la maîtresse dans l'ordre", "Los libros de la maestra en orden"], "Go to the teacher and remember the book order": ["Va vers la maîtresse et retiens l'ordre des livres", "Ve con la maestra y recuerda el orden de los libros"], "Tap the books in the same order": ["Touche les livres dans le même ordre", "Toca los libros en el mismo orden"], "Deliver books to 3 classrooms in order": ["Livre les livres à 3 classes dans l'ordre", "Entrega libros a 3 aulas en orden"], "Help chain: the lost cat": ["Chaîne d'aide : le chat perdu", "Cadena de ayuda: el gato perdido"], "Collect 3 clues: collar, toy and paw prints": ["Ramasse 3 indices : collier, jouet et empreintes", "Recoge 3 pistas: collar, juguete y huellas"], "Where do the paw prints lead?": ["Où mènent les empreintes ?", "¿Adónde llevan las huellas?"], "🌳 To the tree": ["🌳 Vers l'arbre", "🌳 Al árbol"], "🏠 To the roof": ["🏠 Vers le toit", "🏠 Al techo"], "💧 To the fountain": ["💧 Vers la fontaine", "💧 A la fuente"], "Follow the trail without skipping": ["Suis la piste sans sauter d'étape", "Sigue el rastro sin saltar pasos"], "Feed the cat with Ben": ["Nourris le chat avec Léo", "Alimenta al gato con Diego"], "A library for everyone": ["Une bibliothèque pour tous", "Una biblioteca para todos"], "Collect 6 donated books around the city": ["Ramasse 6 livres donnés dans la ville", "Recoge 6 libros donados por la ciudad"], "How should the books be sorted?": ["Comment trier les livres ?", "¿Cómo hay que ordenar los libros?"], "🎲 Randomly": ["🎲 Au hasard", "🎲 Al azar"], "🌈 Only by color": ["🌈 Seulement par couleur", "🌈 Solo por color"], "🔤 By topic and age": ["🔤 Par sujet et par âge", "🔤 Por tema y edad"], "You have 20 tokens. What is the smart plan?": ["Tu as 20 jetons. Quel est le plan malin ?", "Tienes 20 fichas. ¿Cuál es el plan inteligente?"], "🪑 One golden chair (20)": ["🪑 Une chaise en or (20)", "🪑 Una silla de oro (20)"], "📚 Shelves 12 + reading corner 8": ["📚 Étagères 12 + coin lecture 8", "📚 Estanterías 12 + rincón de lectura 8"], "🎈 Balloons for 20": ["🎈 Des ballons pour 20", "🎈 Globos por 20"], "Open the library with the librarian": ["Ouvre la bibliothèque avec la bibliothécaire", "Abre la biblioteca con la bibliotecaria"], "Community kitchen": ["Cuisine communautaire", "Cocina comunitaria"], "Collect 5 ingredients from different suppliers": ["Ramasse 5 ingrédients chez différents fournisseurs", "Recoge 5 ingredientes de distintos proveedores"], "Which basket is balanced and healthy?": ["Quel panier est équilibré et sain ?", "¿Qué cesta es equilibrada y saludable?"], "🥗 Vegetables, bread and protein": ["🥗 Légumes, pain et protéines", "🥗 Verduras, pan y proteínas"], "🍬 Only sweets": ["🍬 Seulement des bonbons", "🍬 Solo dulces"], "🥤 Only sweet drinks": ["🥤 Seulement des boissons sucrées", "🥤 Solo bebidas dulces"], "Deliver meals to 3 homes before sunset": ["Livre des repas à 3 maisons avant le coucher du soleil", "Entrega comidas a 3 casas antes del atardecer"], "The park project": ["Le projet du parc", "El proyecto del parque"], "Inspect 4 park spots in order": ["Inspecte 4 endroits du parc dans l'ordre", "Inspecciona 4 lugares del parque en orden"], "Collect tools and materials": ["Ramasse des outils et des matériaux", "Recoge herramientas y materiales"], "Budget 30: what helps the most people?": ["Budget 30 : qu'est-ce qui aide le plus de gens ?", "Presupuesto 30: ¿qué ayuda a más personas?"], "🗿 A giant statue (30)": ["🗿 Une statue géante (30)", "🗿 Una estatua gigante (30)"], "🎡 A Ferris wheel (30)": ["🎡 Une grande roue (30)", "🎡 Una noria (30)"], "🌳 Shade 12 + benches 10 + water 8": ["🌳 Ombre 12 + bancs 10 + eau 8", "🌳 Sombra 12 + bancos 10 + agua 8"], "Build the park with the coach": ["Construis le parc avec le coach", "Construye el parque con el entrenador"], "Kindness festival": ["Festival de la bonté", "Festival de la bondad"], "Invite volunteers from 3 places": ["Invite des bénévoles de 3 endroits", "Invita voluntarios de 3 lugares"], "Arrange the festival schedule": ["Organise le programme du festival", "Organiza el programa del festival"], "Which route is accessible to everyone?": ["Quel chemin est accessible à tous ?", "¿Qué ruta es accesible para todos?"], "🪜 Only steep stairs": ["🪜 Seulement des escaliers raides", "🪜 Solo escaleras empinadas"], "♿ A wide ramp with shade": ["♿ Une large rampe avec de l'ombre", "♿ Una rampa ancha con sombra"], "🪨 Over the rocks": ["🪨 Par-dessus les rochers", "🪨 Sobre las rocas"], "Bring supplies to 3 stalls on time": ["Apporte le matériel à 3 stands à temps", "Lleva suministros a 3 puestos a tiempo"], "A lovely corner for parents and community": ["Un joli coin pour les parents et la communauté", "Un rincón bonito para los padres y la comunidad"], "Collect 5 memories and photos from neighbors": ["Ramasse 5 souvenirs et photos des voisins", "Recoge 5 recuerdos y fotos de los vecinos"], "Budget 40: a plan that lasts for years": ["Budget 40 : un plan qui dure des années", "Presupuesto 40: un plan que dura años"], "🌳 Trees 16 + benches 14 + lights 10": ["🌳 Arbres 16 + bancs 14 + lumières 10", "🌳 Árboles 16 + bancos 14 + luces 10"], "🎆 Fireworks for one evening (40)": ["🎆 Feu d'artifice pour une soirée (40)", "🎆 Fuegos artificiales por una noche (40)"], "🪧 Only a giant sign (40)": ["🪧 Seulement un panneau géant (40)", "🪧 Solo un cartel gigante (40)"], "Invite neighbors from 3 streets": ["Invite les voisins de 3 rues", "Invita a vecinos de 3 calles"], "Build and open the corner with Dad": ["Construis et inaugure le coin avec Papa", "Construye e inaugura el rincón con papá"], "Flower": ["Fleur", "Flor"], "Bread": ["Pain", "Pan"], "Fruit": ["Fruits", "Fruta"], "Milk": ["Lait", "Leche"], "Bottle": ["Bouteille", "Botella"], "Dish": ["Plat", "Plato"], "Collar": ["Collier", "Collar"], "Toy": ["Jouet", "Juguete"], "Paw prints": ["Empreintes", "Huellas"], "Book": ["Livre", "Libro"], "Ingredient": ["Ingrédient", "Ingrediente"], "Tool": ["Outil", "Herramienta"], "Material": ["Matériau", "Material"], "Photo": ["Photo", "Foto"], "Memory": ["Souvenir", "Recuerdo"], "You helped Grandma cross the street safely": ["Tu as aidé Mamie à traverser la rue en sécurité", "Ayudaste a la abuela a cruzar la calle con seguridad"], "You brought Mom a beautiful flower bouquet": ["Tu as apporté un beau bouquet de fleurs à Maman", "Trajiste un hermoso ramo de flores a mamá"], "You delivered a food basket to a neighbor": ["Tu as livré un panier de nourriture à un voisin", "Entregaste una cesta de comida a un vecino"], "You cleaned the garden and planted flowers": ["Tu as nettoyé le jardin et planté des fleurs", "Limpiaste el jardín y plantaste flores"], "You delivered a warm meal on time": ["Tu as livré un repas chaud à temps", "Entregaste una comida caliente a tiempo"], "You helped the teacher with the books": ["Tu as aidé la maîtresse avec les livres", "Ayudaste a la maestra con los libros"], "You found the lost cat and fed it": ["Tu as trouvé le chat perdu et tu l'as nourri", "Encontraste al gato perdido y lo alimentaste"], "You opened a library for everyone": ["Tu as ouvert une bibliothèque pour tous", "Abriste una biblioteca para todos"], "You cooked and shared meals at the community kitchen": ["Tu as cuisiné et partagé des repas à la cuisine communautaire", "Cocinaste y compartiste comidas en la cocina comunitaria"], "You built a beautiful park for everyone": ["Tu as construit un beau parc pour tous", "Construiste un parque hermoso para todos"], "You organized a kindness festival for everyone": ["Tu as organisé un festival de la bonté pour tous", "Organizaste un festival de la bondad para todos"], "You built a lovely corner for parents and community": ["Tu as construit un joli coin pour les parents et la communauté", "Construiste un rincón bonito para los padres y la comunidad"], "Every good deed changes the world": ["Chaque bonne action change le monde", "Cada buena acción cambia el mundo"], "Growing up with a big heart": ["Grandir avec un grand cœur", "Crecer con un corazón grande"], "Do good, be a hero": ["Fais le bien, sois un héros", "Haz el bien, sé un héroe"], "Your heart can change everything": ["Ton cœur peut tout changer", "Tu corazón puede cambiarlo todo"], "A small deed, a big light": ["Un petit geste, une grande lumière", "Una pequeña acción, una gran luz"], "Let's do good together": ["Faisons le bien ensemble", "Hagamos el bien juntos"], "One good deed every day": ["Une bonne action chaque jour", "Una buena acción cada día"], "Very easy": ["Très facile", "Muy fácil"], "Easy": ["Facile", "Fácil"], "Medium": ["Moyen", "Medio"], "Challenging": ["Défi", "Desafiante"], "Challenging + bicycle 🚲": ["Défi + vélo 🚲", "Desafiante + bicicleta 🚲"], "Hard": ["Difficile", "Difícil"], "Very hard": ["Très difficile", "Muy difícil"], "Champion challenge": ["Défi des champions", "Desafío de campeones"], "Grandma": ["Mamie", "Abuela"], "Mom": ["Maman", "Mamá"], "Neighbor": ["Voisin", "Vecino"], "Gardener": ["Jardinière", "Jardinera"], "Aunt": ["Tante", "Tía"], "Teacher": ["Maîtresse", "Maestra"], "Ben": ["Léo", "Diego"], "Librarian": ["Bibliothécaire", "Bibliotecaria"], "Baker": ["Boulangère", "Panadera"], "Coach": ["Coach", "Entrenador"], "Mayor": ["Maire", "Alcalde"], "Dad": ["Papa", "Papá"], "Me": ["Moi", "Yo"], "Welcome to Or HaLev": ["Bienvenue à Or HaLev", "Bienvenidos a Or HaLev"], "Our Home": ["Notre maison", "Nuestra casa"], "Bakery": ["Boulangerie", "Panadería"], "Art Studio": ["Atelier d'art", "Taller de arte"], "Garden": ["Jardin", "Jardín"], "Kindness Market": ["Marché de la Bonté", "Mercado de la Bondad"], "Clinic": ["Clinique", "Clínica"], "Library": ["Bibliothèque", "Biblioteca"], "School": ["École", "Escuela"], "Kindness Hall": ["Salle de la Bonté", "Salón de la Bondad"], "Kindness Bus": ["Bus de la Bonté", "Autobús de la Bondad"], "Collect": ["Ramasser", "Recoger"], "Checkpoint": ["Point de passage", "Punto de control"], "Point": ["Point", "Punto"], "Unmute music": ["Activer la musique", "Activar la música"], "Mute music": ["Couper la musique", "Silenciar la música"], "Find the bicycle at the station, put on a helmet and ride": ["Trouve le vélo à la station, mets un casque et roule", "Encuentra la bicicleta en la estación, ponte el casco y pedalea"], "Deliver books to 4 homes across the neighborhood on time, safely": ["Livre des livres à 4 maisons du quartier à temps, en sécurité", "Entrega libros a 4 casas del barrio a tiempo, con seguridad"], "Collect donations from 3 far stations and return to the kitchen": ["Ramasse des dons dans 3 stations lointaines et reviens à la cuisine", "Recoge donaciones de 3 estaciones lejanas y vuelve a la cocina"], "Wrap up the day with the baker": ["Termine la journée avec la boulangère", "Termina el día con la panadera"], "Patrol 4 neighborhood corners and report what needs fixing": ["Patrouille aux 4 coins du quartier et signale ce qu'il faut réparer", "Recorre las 4 esquinas del barrio e informa qué hay que arreglar"], "Collect supplies from 4 stations across the city": ["Ramasse du matériel dans 4 stations de la ville", "Recoge material de 4 estaciones de la ciudad"], "Tent": ["Tente", "Tienda"], "Box": ["Caisse", "Caja"], "Lights": ["Lumières", "Luces"], "Chairs": ["Chaises", "Sillas"], "Lead a kindness tour to 4 far places": ["Mène une visite de bonté vers 4 lieux lointains", "Guía un recorrido de bondad a 4 lugares lejanos"], "Bike Station": ["Station de vélos", "Estación de bicicletas"], "Bicycle": ["Vélo", "Bicicleta"], "My look": ["Mon look", "Mi aspecto"], "Heart Hero": ["Héros du Cœur", "Héroe del Corazón"], "Nature Explorer": ["Explorateur de la nature", "Explorador de la naturaleza"], "Sea Royal": ["Royauté de la mer", "Realeza del mar"], "Space Star": ["Étoile de l'espace", "Estrella del espacio"], "Our City": ["Notre ville", "Nuestra ciudad"], "New York": ["New York", "Nueva York"], "Big Planet Earth": ["Grande planète Terre", "Gran planeta Tierra"], "Tropical Island": ["Île tropicale", "Isla tropical"], "New York 🗽": ["New York 🗽", "Nueva York 🗽"], "Big Planet Earth 🌍": ["Grande planète Terre 🌍", "Gran planeta Tierra 🌍"], "Tropical Island 🏝️": ["Île tropicale 🏝️", "Isla tropical 🏝️"], "TAXI": ["TAXI", "TAXI"], "Collect 5 help stars in New York": ["Ramasse 5 étoiles d'aide à New York", "Recoge 5 estrellas de ayuda en Nueva York"], "Share 5 warm meals by the skyscrapers": ["Partage 5 repas chauds près des gratte-ciel", "Comparte 5 comidas calientes junto a los rascacielos"], "Light 5 heart lamps in the big city": ["Allume 5 lampes cœur dans la grande ville", "Enciende 5 lámparas corazón en la gran ciudad"], "Collect 5 clean water drops for the world": ["Ramasse 5 gouttes d'eau propre pour le monde", "Recoge 5 gotas de agua limpia para el mundo"], "Plant 5 trees across the continents": ["Plante 5 arbres sur les continents", "Planta 5 árboles en los continentes"], "Collect 5 peace hearts from around the world": ["Ramasse 5 cœurs de paix du monde entier", "Recoge 5 corazones de paz de todo el mundo"], "Collect 5 pretty shells from the beach": ["Ramasse 5 jolis coquillages sur la plage", "Recoge 5 conchas bonitas de la playa"], "Share 5 coconuts with island friends": ["Partage 5 noix de coco avec les amis de l'île", "Comparte 5 cocos con amigos de la isla"], "Collect 5 glowing starfish": ["Ramasse 5 étoiles de mer brillantes", "Recoge 5 estrellas de mar brillantes"]};
// v7.3: Mandarin Simplified (zh) + Traditional (tw) full languages.
const ZH={"Noah": ["小男孩", "小男孩"], "Liam": ["小男孩", "小男孩"], "Ethan": ["小男孩", "小男孩"], "Lucas": ["小男孩", "小男孩"], "Emma": ["小女孩", "小女孩"], "Olivia": ["小女孩", "小女孩"], "Sophia": ["小女孩", "小女孩"], "Mia": ["小女孩", "小女孩"], "Help Grandma cross the street": ["帮助奶奶过马路", "幫助奶奶過馬路"], "Go to Grandma and press Help": ["去奶奶身边，按“帮助”", "去奶奶身邊，按「幫助」"], "A flower bouquet for Mom": ["送给妈妈的花束", "送給媽媽的花束"], "Collect 3 glowing flowers": ["收集 3 朵发光的花", "收集 3 朵發光的花"], "Bring the bouquet to Mom and press Help": ["把花束带给妈妈，按“帮助”", "把花束帶給媽媽，按「幫助」"], "Food basket for a neighbor": ["给邻居的食物篮", "給鄰居的食物籃"], "Pick up a basket at the market": ["在市场拿一个篮子", "在市場拿一個籃子"], "Collect bread, fruit and milk": ["收集面包、水果和牛奶", "收集麵包、水果和牛奶"], "Deliver the basket to the neighbor": ["把篮子送给邻居", "把籃子送給鄰居"], "A clean, blooming garden": ["干净、开满花的花园", "乾淨、開滿花的花園"], "Collect 4 bottles from the garden": ["从花园收集 4 个瓶子", "從花園收集 4 個瓶子"], "Where does a plastic bottle go?": ["塑料瓶应该放在哪里？", "塑膠瓶應該放在哪裡？"], "🍌 Organic bin": ["🍌 有机垃圾桶", "🍌 有機垃圾桶"], "♻️ Recycling bin": ["♻️ 回收桶", "♻️ 回收桶"], "🌸 In the flower bed": ["🌸 在花坛里", "🌸 在花壇裡"], "Plant flowers with the gardener": ["和园丁一起种花", "和園丁一起種花"], "A warm meal on time": ["准时送达的热餐", "準時送達的熱餐"], "Go to the kitchen and take a tray": ["去厨房拿一个托盘", "去廚房拿一個托盤"], "Collect 3 dishes from the kitchen": ["从厨房收集 3 道菜", "從廚房收集 3 道菜"], "Follow the checkpoints before the food gets cold!": ["在食物变凉之前跟着检查点走！", "在食物變涼之前跟著檢查點走！"], "The teacher's books in order": ["按顺序整理老师的书", "按順序整理老師的書"], "Go to the teacher and remember the book order": ["去老师身边，记住书的顺序", "去老師身邊，記住書的順序"], "Tap the books in the same order": ["按相同的顺序点击书", "按相同的順序點擊書"], "Deliver books to 3 classrooms in order": ["按顺序把书送到 3 间教室", "按順序把書送到 3 間教室"], "Help chain: the lost cat": ["帮助链：走失的猫", "幫助鏈：走失的貓"], "Collect 3 clues: collar, toy and paw prints": ["收集 3 条线索：项圈、玩具和爪印", "收集 3 條線索：項圈、玩具和爪印"], "Where do the paw prints lead?": ["爪印通向哪里？", "爪印通向哪裡？"], "🌳 To the tree": ["🌳 到树边", "🌳 到樹邊"], "🏠 To the roof": ["🏠 到屋顶", "🏠 到屋頂"], "💧 To the fountain": ["💧 到喷泉", "💧 到噴泉"], "Follow the trail without skipping": ["跟着足迹走，不要跳过", "跟著足跡走，不要跳過"], "Feed the cat with Ben": ["和小朋友一起喂猫", "和小朋友一起餵貓"], "A library for everyone": ["属于大家的图书馆", "屬於大家的圖書館"], "Collect 6 donated books around the city": ["在城市里收集 6 本捐赠的书", "在城市裡收集 6 本捐贈的書"], "How should the books be sorted?": ["书应该怎样分类？", "書應該怎樣分類？"], "🎲 Randomly": ["🎲 随机", "🎲 隨機"], "🌈 Only by color": ["🌈 只按颜色", "🌈 只按顏色"], "🔤 By topic and age": ["🔤 按主题和年龄", "🔤 按主題和年齡"], "You have 20 tokens. What is the smart plan?": ["你有 20 个代币。聪明的计划是什么？", "你有 20 個代幣。聰明的計劃是什麼？"], "🪑 One golden chair (20)": ["🪑 一把金椅子（20）", "🪑 一把金椅子（20）"], "📚 Shelves 12 + reading corner 8": ["📚 书架 12 + 阅读角 8", "📚 書架 12 + 閱讀角 8"], "🎈 Balloons for 20": ["🎈 用 20 买气球", "🎈 用 20 買氣球"], "Open the library with the librarian": ["和图书管理员一起开放图书馆", "和圖書管理員一起開放圖書館"], "Community kitchen": ["社区厨房", "社區廚房"], "Collect 5 ingredients from different suppliers": ["从不同供应商收集 5 种食材", "從不同供應商收集 5 種食材"], "Which basket is balanced and healthy?": ["哪个篮子均衡又健康？", "哪個籃子均衡又健康？"], "🥗 Vegetables, bread and protein": ["🥗 蔬菜、面包和蛋白质", "🥗 蔬菜、麵包和蛋白質"], "🍬 Only sweets": ["🍬 只有糖果", "🍬 只有糖果"], "🥤 Only sweet drinks": ["🥤 只有甜饮料", "🥤 只有甜飲料"], "Deliver meals to 3 homes before sunset": ["日落前把餐送到 3 个家庭", "日落前把餐送到 3 個家庭"], "The park project": ["公园项目", "公園項目"], "Inspect 4 park spots in order": ["按顺序检查公园的 4 个地点", "按順序檢查公園的 4 個地點"], "Collect tools and materials": ["收集工具和材料", "收集工具和材料"], "Budget 30: what helps the most people?": ["预算 30：什么能帮助最多的人？", "預算 30：什麼能幫助最多的人？"], "🗿 A giant statue (30)": ["🗿 一座巨大的雕像（30）", "🗿 一座巨大的雕像（30）"], "🎡 A Ferris wheel (30)": ["🎡 一座摩天轮（30）", "🎡 一座摩天輪（30）"], "🌳 Shade 12 + benches 10 + water 8": ["🌳 树荫 12 + 长椅 10 + 水 8", "🌳 樹蔭 12 + 長椅 10 + 水 8"], "Build the park with the coach": ["和教练一起建造公园", "和教練一起建造公園"], "Kindness festival": ["善意节", "善意節"], "Invite volunteers from 3 places": ["从 3 个地方邀请志愿者", "從 3 個地方邀請志願者"], "Arrange the festival schedule": ["安排节日日程", "安排節日日程"], "Which route is accessible to everyone?": ["哪条路线所有人都能走？", "哪條路線所有人都能走？"], "🪜 Only steep stairs": ["🪜 只有陡峭的楼梯", "🪜 只有陡峭的樓梯"], "♿ A wide ramp with shade": ["♿ 有树荫的宽坡道", "♿ 有樹蔭的寬坡道"], "🪨 Over the rocks": ["🪨 翻过岩石", "🪨 翻過岩石"], "Bring supplies to 3 stalls on time": ["准时把物资送到 3 个摊位", "準時把物資送到 3 個攤位"], "A lovely corner for parents and community": ["为父母和社区打造的温馨角落", "為父母和社區打造的溫馨角落"], "Collect 5 memories and photos from neighbors": ["从邻居那里收集 5 份回忆和照片", "從鄰居那裡收集 5 份回憶和照片"], "Budget 40: a plan that lasts for years": ["预算 40：一个能持续多年的计划", "預算 40：一個能持續多年的計劃"], "🌳 Trees 16 + benches 14 + lights 10": ["🌳 树木 16 + 长椅 14 + 灯光 10", "🌳 樹木 16 + 長椅 14 + 燈光 10"], "🎆 Fireworks for one evening (40)": ["🎆 一晚的烟花（40）", "🎆 一晚的煙花（40）"], "🪧 Only a giant sign (40)": ["🪧 只有一个巨大的标志（40）", "🪧 只有一個巨大的標誌（40）"], "Invite neighbors from 3 streets": ["邀请 3 条街道的邻居", "邀請 3 條街道的鄰居"], "Build and open the corner with Dad": ["和爸爸一起建造并开放这个角落", "和爸爸一起建造並開放這個角落"], "Flower": ["花", "花"], "Bread": ["面包", "麵包"], "Fruit": ["水果", "水果"], "Milk": ["牛奶", "牛奶"], "Bottle": ["瓶子", "瓶子"], "Dish": ["菜肴", "菜餚"], "Collar": ["项圈", "項圈"], "Toy": ["玩具", "玩具"], "Paw prints": ["爪印", "爪印"], "Book": ["书", "書"], "Ingredient": ["食材", "食材"], "Tool": ["工具", "工具"], "Material": ["材料", "材料"], "Photo": ["照片", "照片"], "Memory": ["回忆", "回憶"], "You helped Grandma cross the street safely": ["你帮助奶奶安全过马路", "你幫助奶奶安全過馬路"], "You brought Mom a beautiful flower bouquet": ["你给妈妈带来了一束美丽的花", "你給媽媽帶來了一束美麗的花"], "You delivered a food basket to a neighbor": ["你给邻居送了食物篮", "你給鄰居送了食物籃"], "You cleaned the garden and planted flowers": ["你清理了花园并种了花", "你清理了花園並種了花"], "You delivered a warm meal on time": ["你准时送达了热餐", "你準時送達了熱餐"], "You helped the teacher with the books": ["你帮助老师整理了书", "你幫助老師整理了書"], "You found the lost cat and fed it": ["你找到了走失的猫并喂了它", "你找到了走失的貓並餵了它"], "You opened a library for everyone": ["你开放了属于大家的图书馆", "你開放了屬於大家的圖書館"], "You cooked and shared meals at the community kitchen": ["你在社区厨房做饭并分享餐食", "你在社區廚房做飯並分享餐食"], "You built a beautiful park for everyone": ["你为所有人建造了一个美丽的公园", "你為所有人建造了一個美麗的公園"], "You organized a kindness festival for everyone": ["你为所有人组织了善意节", "你為所有人組織了善意節"], "You built a lovely corner for parents and community": ["你为父母和社区建造了一个温馨角落", "你為父母和社區建造了一個溫馨角落"], "Every good deed changes the world": ["每一件善举都能改变世界", "每一件善舉都能改變世界"], "Growing up with a big heart": ["带着一颗大大的心长大", "帶著一顆大大的心長大"], "Do good, be a hero": ["做好事，成为英雄", "做好事，成為英雄"], "Your heart can change everything": ["你的心可以改变一切", "你的心可以改變一切"], "A small deed, a big light": ["小小的善举，大大的光芒", "小小的善舉，大大的光芒"], "Let's do good together": ["让我们一起做好事", "讓我們一起做好事"], "One good deed every day": ["每天做一件好事", "每天做一件好事"], "Very easy": ["非常简单", "非常簡單"], "Easy": ["简单", "簡單"], "Medium": ["中等", "中等"], "Challenging": ["有挑战", "有挑戰"], "Challenging + bicycle 🚲": ["有挑战 + 自行车 🚲", "有挑戰 + 自行車 🚲"], "Hard": ["困难", "困難"], "Very hard": ["非常困难", "非常困難"], "Champion challenge": ["冠军挑战", "冠軍挑戰"], "Grandma": ["奶奶", "奶奶"], "Mom": ["妈妈", "媽媽"], "Neighbor": ["邻居", "鄰居"], "Gardener": ["园丁", "園丁"], "Aunt": ["阿姨", "阿姨"], "Teacher": ["老师", "老師"], "Ben": ["小朋友", "小朋友"], "Librarian": ["图书管理员", "圖書管理員"], "Baker": ["面包师", "麵包師"], "Coach": ["教练", "教練"], "Mayor": ["市长", "市長"], "Dad": ["爸爸", "爸爸"], "Me": ["我", "我"], "Welcome to Or HaLev": ["欢迎来到 Or HaLev", "歡迎來到 Or HaLev"], "Our Home": ["我们的家", "我們的家"], "Bakery": ["面包房", "麵包房"], "Art Studio": ["艺术工作室", "藝術工作室"], "Garden": ["花园", "花園"], "Kindness Market": ["善意市场", "善意市場"], "Clinic": ["诊所", "診所"], "Library": ["图书馆", "圖書館"], "School": ["学校", "學校"], "Kindness Hall": ["善意大厅", "善意大廳"], "Kindness Bus": ["善意巴士", "善意巴士"], "Collect": ["收集", "收集"], "Checkpoint": ["检查点", "檢查點"], "Point": ["地点", "地點"], "Unmute music": ["打开音乐", "打開音樂"], "Mute music": ["静音音乐", "靜音音樂"], "Find the bicycle at the station, put on a helmet and ride": ["在车站找到自行车，戴上头盔骑行", "在車站找到自行車，戴上安全帽騎行"], "Deliver books to 4 homes across the neighborhood on time, safely": ["安全准时地把书送到社区的 4 个家", "安全準時地把書送到社區的 4 個家"], "Collect donations from 3 far stations and return to the kitchen": ["从 3 个远处车站收集捐赠并回到厨房", "從 3 個遠處車站收集捐贈並回到廚房"], "Wrap up the day with the baker": ["和面包师一起总结这一天", "和麵包師一起總結這一天"], "Patrol 4 neighborhood corners and report what needs fixing": ["巡查社区的 4 个角落并报告需要修理的地方", "巡查社區的 4 個角落並報告需要修理的地方"], "Collect supplies from 4 stations across the city": ["从全城 4 个车站收集物资", "從全城 4 個車站收集物資"], "Tent": ["帐篷", "帳篷"], "Box": ["箱子", "箱子"], "Lights": ["灯光", "燈光"], "Chairs": ["椅子", "椅子"], "Lead a kindness tour to 4 far places": ["带领善意之旅去 4 个远处的地方", "帶領善意之旅去 4 個遠處的地方"], "Bike Station": ["自行车站", "自行車站"], "Bicycle": ["自行车", "自行車"], "My look": ["我的样子", "我的樣子"], "Heart Hero": ["爱心英雄", "愛心英雄"], "Nature Explorer": ["自然探险家", "自然探險家"], "Sea Royal": ["海洋小皇室", "海洋小皇室"], "Space Star": ["太空之星", "太空之星"], "Our City": ["我们的城市", "我們的城市"], "New York": ["纽约", "紐約"], "Big Planet Earth": ["大大的地球", "大大的地球"], "Tropical Island": ["热带小岛", "熱帶小島"], "New York 🗽": ["纽约 🗽", "紐約 🗽"], "Big Planet Earth 🌍": ["大大的地球 🌍", "大大的地球 🌍"], "Tropical Island 🏝️": ["热带小岛 🏝️", "熱帶小島 🏝️"], "TAXI": ["出租车", "計程車"], "Collect 5 help stars in New York": ["在纽约收集 5 颗帮助之星", "在紐約收集 5 顆幫助之星"], "Share 5 warm meals by the skyscrapers": ["在摩天大楼旁分享 5 份热餐", "在摩天大樓旁分享 5 份熱餐"], "Light 5 heart lamps in the big city": ["在大城市点亮 5 盏爱心灯", "在大城市點亮 5 盞愛心燈"], "Collect 5 clean water drops for the world": ["为世界收集 5 滴清水", "為世界收集 5 滴清水"], "Plant 5 trees across the continents": ["在各大洲种下 5 棵树", "在各大洲種下 5 棵樹"], "Collect 5 peace hearts from around the world": ["收集来自全世界的 5 颗和平之心", "收集來自全世界的 5 顆和平之心"], "Collect 5 pretty shells from the beach": ["在海滩收集 5 个漂亮贝壳", "在海灘收集 5 個漂亮貝殼"], "Share 5 coconuts with island friends": ["和岛上的朋友分享 5 个椰子", "和島上的朋友分享 5 個椰子"], "Collect 5 glowing starfish": ["收集 5 只发光的海星", "收集 5 隻發光的海星"]};
const LANGS=['he','en','fr','es','zh','tw'];
const LANG_NAMES={he:'עברית',en:'English',fr:'Français',es:'Español',zh:'中文简体',tw:'繁體中文'};
function pick(o){return o?(o[lang]||o.en||o.he||''):''}
function trEn(en){if(lang==='zh'||lang==='tw'){const z=ZH[en];return z?z[lang==='zh'?0:1]:en}const t=TR[en];return t&&(lang==='fr'||lang==='es')?t[lang==='fr'?0:1]:en}
function npcName(i){const n=NPCDEF[i];return lang==='he'?n[0]:trEn(n[1])}
(function applyTranslations(){
 const put=o=>{if(!o||!o.en)return;const t=TR[o.en];if(t){o.fr=t[0];o.es=t[1]}const z=ZH[o.en];if(z){o.zh=z[0];o.tw=z[1]}};
 MISSIONS.forEach(m=>{put(m);m.steps.forEach(st=>{put(st);
  (st.choices||[]).forEach(put);
  (st.items||[]).forEach(it=>{const t=TR[it[2]];if(t){it[3]=t[0];it[4]=t[1]}const z=ZH[it[2]];if(z){it[5]=z[0];it[6]=z[1]}})})});
 DEEDS.forEach(put);MOTTOES.forEach(put);
 Object.values(DIFFICULTY).forEach(put);
 CHARS.forEach((c,i)=>{c.idx=i;c.he=c.name;const t=TR[c.en];c.fr=t?t[0]:c.en;c.es=t?t[1]:c.en;const z=ZH[c.en];c.zh=z?z[0]:c.en;c.tw=z?z[1]:c.en});
})();
function save(){localStorage.setItem('city-kindness-v4',JSON.stringify(S))}
// v9.0 family layer: parent report / real home deed / story / safety /
// parent controls / narration / home upgrades / sibling together.
const F=window.OrHaLevFamily||null;
let familyPaused=false,familyWarned=false,familySecond=0;
function speakMission(){if(!F)return;const m=MISSIONS[S.mission],st=currentStep();
 if(m&&st)F.speak(pick(m)+'. '+pick(st))}
function speakText(txt){if(F)F.speak(txt)}
// v10.0 character voice (חיים: הילדה מדברת, המוזיקה יורדת וחוזרת):
// short spoken line per mission in all 6 languages, child pitch by
// girl/boy and age, music ducks while speaking. TTS voice depends on
// the device; the 🔊 mute button silences voice too.
const CHAR_VOICE={
he:{greet:"היי! באתי לעשות מעשה טוב!",done:"יופי! עשית מעשה טוב!",lines:["היי סבתא, באתי לעזור לך לחצות את הכביש, בואי נעזור לך","אמא, הבאתי לך זר פרחים יפה!","היי שכן, הבאתי לך סל אוכל טעים","בואו ננקה את הגינה ושתיל פרחים","הארוחה החמה מוכנה, בתיאבון!","מורה, סידרתי את הספרים בסדר הנכון","בואו נמצא את החתול האבוד ונאכיל אותו","בואו נחלק ספרים לכולם בספרייה","בואו נבשל יחד במטבח הקהילתי","בואו נטפח את הפארק שיהיה יפה לכולם","בואו נכין את פסטיבל החסד!","בואו ניצור פינה יפה להורים ולקהילה"]},
en:{greet:"Hi! I came to do a good deed!",done:"Yay! You did a good deed!",lines:["Hi Grandma, I came to help you cross the street, let me help you","Mom, I brought you a beautiful bouquet!","Hi neighbor, I brought you a basket of yummy food","Let's clean the garden and plant flowers","The warm meal is ready, enjoy!","Teacher, I put the books in the right order","Let's find the lost cat and feed it","Let's share books with everyone at the library","Let's cook together in the community kitchen","Let's make the park beautiful for everyone","Let's get the kindness festival ready!","Let's make a lovely corner for parents and community"]},
fr:{greet:"Salut ! Je suis venu faire une bonne action !",done:"Bravo ! Tu as fait une bonne action !",lines:["Salut Mamie, je suis venu t'aider à traverser la rue, laisse-moi t'aider","Maman, je t'ai apporté un beau bouquet !","Salut voisin, je t'ai apporté un panier de bonne nourriture","Nettoyons le jardin et plantons des fleurs","Le repas chaud est prêt, bon appétit !","Maîtresse, j'ai rangé les livres dans le bon ordre","Trouvons le chat perdu et donnons-lui à manger","Partageons des livres avec tout le monde à la bibliothèque","Cuisinons ensemble dans la cuisine communautaire","Rendons le parc beau pour tout le monde","Préparons le festival de la bonté !","Créons un joli coin pour les parents et la communauté"]},
es:{greet:"¡Hola! ¡Vine a hacer una buena acción!",done:"¡Bien! ¡Hiciste una buena acción!",lines:["Hola abuela, vine a ayudarte a cruzar la calle, déjame ayudarte","¡Mamá, te traje un ramo de flores hermoso!","Hola vecino, te traje una cesta de comida rica","Limpiemos el jardín y plantemos flores","¡La comida caliente está lista, buen provecho!","Maestra, puse los libros en el orden correcto","Busquemos al gato perdido y démosle de comer","Compartamos libros con todos en la biblioteca","Cocinemos juntos en la cocina comunitaria","Hagamos el parque hermoso para todos","¡Preparemos el festival de la bondad!","Hagamos un rincón bonito para los padres y la comunidad"]},
zh:{greet:"你好！我来做好事啦！",done:"太好了！你做了一件好事！",lines:["奶奶你好，我来帮你过马路，让我来帮你","妈妈，我给你带来了一束漂亮的花！","邻居你好，我给你带来了一篮好吃的","我们来打扫花园，种上花吧","热饭准备好了，请慢用！","老师，我把书按正确的顺序放好了","我们来找到走失的猫，喂它吃东西","我们去图书馆把书分给大家","我们在社区厨房一起做饭吧","我们把公园变得漂漂亮亮的","我们来准备善意节日吧！","我们为父母和社区做一个温馨的角落吧"]},
tw:{greet:"你好！我來做好事啦！",done:"太好了！你做了一件好事！",lines:["奶奶你好，我來幫你過馬路，讓我來幫你","媽媽，我給你帶來了一束漂亮的花！","鄰居你好，我給你帶來了一籃好吃的","我們來打掃花園，種上花吧","熱飯準備好了，請慢用！","老師，我把書按正確的順序放好了","我們來找到走失的貓，餵牠吃東西","我們去圖書館把書分給大家","我們在社區廚房一起做飯吧","我們把公園變得漂漂亮亮的","我們來準備善意節日吧！","我們為父母和社區做一個溫馨的角落吧"]}};
let duckTimer=null;
function duckMusic(on){if(!audioCtx||!musicGain)return;const t=audioCtx.currentTime;
 musicGain.gain.cancelScheduledValues(t);
 musicGain.gain.linearRampToValueAtTime(on?.03:.16,t+.25)}
function speakAsChar(text){if(!text||soundMuted||!F||!F.get().voice)return false;
 const c=CHARS[sel],young=S.age<=10;
 const pitch=c&&c.girl?(young?1.7:1.35):(young?1.45:1.1);
 duckMusic(true);clearTimeout(duckTimer);
 const restore=()=>{clearTimeout(duckTimer);duckMusic(false)};
 duckTimer=setTimeout(restore,Math.max(2500,text.length*180));
 const ok=F.speak(text,{pitch,rate:1.02,onend:restore});
 if(!ok)restore();return ok}
function speakMissionLine(idx){const v=CHAR_VOICE[lang]||CHAR_VOICE.en;
 speakAsChar(v.lines[Math.min(idx,v.lines.length-1)])}
// v10.0 short dialogues (חיים: הילדים מדברים עם האנשים — "שלום אדוני,
// אפשר לעזור לך?" "כן, תודה רבה"): every mission has an opening
// dialogue (child greets + offers help, the person answers, child
// replies) and a closing dialogue (person thanks, child answers
// happily). Two TTS voices: child high pitch, adult/grandma low and
// slower. Music stays ducked for the whole dialogue and returns after.
// Speech bubble with name + text; tap bubble = next line, ✖ = skip all.
// Never blocks play, plays once per mission encounter / completion.
const NPC_PITCH=[.7,.95,.8,.95,.95,.95,1.4,.9,.85,.8,.75,.75];
const DIALOGS={
he:[
["שלום סבתא! אפשר לעזור לך לחצות את הכביש?\nכן, תודה רבה! איזה ילד טוב.\nבואי, נחצה יחד לאט ובבטחה.","תודה רבה, חצינו בבטחה!\nבשמחה, סבתא! יום נפלא 💛"],
["שלום אמא! הכנתי לך משהו יפה.\nבאמת? מה זה?\nזר פרחים, בשבילך!","איזה זר מקסים, תודה רבה!\nבשמחה, אמא! אני אוהב אותך 💛"],
["שלום אדוני השכן, אפשר לעזור לך?\nכן, תודה רבה. הסל כבד לי.\nהבאתי לך סל אוכל טעים!","תודה רבה, זה ממש עוזר!\nבשמחה! בתיאבון 💛"],
["שלום גננת, אפשר לעזור בגינה?\nכן, תודה רבה! יש הרבה עבודה.\nאני אאסוף בקבוקים ונשתול פרחים.","הגינה נקייה ופורחת, תודה רבה!\nבשמחה! איזה כיף לעזור 💛"],
["שלום דודה, אפשר לעזור עם הארוחה?\nכן, תודה רבה! האוכל צריך להגיע חם.\nאני אביא את המנות מהר ובזהירות.","הארוחה הגיעה חמה, תודה רבה!\nבשמחה! בתיאבון לכולם 💛"],
["שלום מורה, אפשר לעזור עם הספרים?\nכן, תודה רבה! הם התבלבלו.\nאני אסדר אותם בסדר הנכון.","כל הספרים מסודרים, תודה רבה!\nבשמחה, מורה! 💛"],
["שלום! אפשר לעזור לך למצוא את החתול?\nכן, תודה רבה! הוא הלך לאיבוד.\nבואו נחפש יחד ונאכיל אותו.","מצאנו את החתול! תודה רבה!\nבשמחה! הוא שמח ורגוע 💛"],
["שלום ספרנית, אפשר לעזור בספרייה?\nכן, תודה רבה! יש ספרים לחלק.\nאני אחלק ספרים לכולם באופניים.","כולם קיבלו ספר, תודה רבה!\nבשמחה! קריאה נעימה 💛"],
["שלום אופה, אפשר לעזור במטבח?\nכן, תודה רבה! נבשל לכולם.\nאני אביא מצרכים ונבשל יחד.","האוכל מוכן וטעים, תודה רבה!\nבשמחה! בתיאבון 💛"],
["שלום מאמן, אפשר לעזור בפארק?\nכן, תודה רבה! הפארק צריך טיפוח.\nאני אעבור בכל הפינות ואסדר.","הפארק יפה ונקי, תודה רבה!\nבשמחה! כיף לשחק כאן 💛"],
["שלום ראש העיר, אפשר לעזור בפסטיבל?\nכן, תודה רבה! הפסטיבל של כולם.\nאני אביא ציוד מכל התחנות.","פסטיבל החסד מוכן, תודה רבה!\nבשמחה! חג שמח לכולם 💛"],
["שלום אבא, אפשר לעזור להורים ולקהילה?\nכן, תודה רבה! רעיון נפלא.\nניצור יחד פינה יפה לכולם.","איזו פינה יפה, תודה רבה!\nבשמחה, אבא! כל מעשה טוב משנה עולם 💛"],
],
en:[
["Hello Grandma! Can I help you cross the street?\nYes, thank you so much! What a kind child.\nCome, we'll cross together, slow and safe.","Thank you, we crossed safely!\nYou're welcome, Grandma! Have a lovely day 💛"],
["Hi Mom! I made something beautiful for you.\nReally? What is it?\nA bouquet of flowers, just for you!","What a lovely bouquet, thank you so much!\nYou're welcome, Mom! I love you 💛"],
["Hello sir, can I help you?\nYes, thank you so much. The basket is heavy.\nI brought you a basket of yummy food!","Thank you, this really helps!\nYou're welcome! Enjoy your meal 💛"],
["Hello gardener, can I help in the garden?\nYes, thank you so much! There's lots to do.\nI'll collect bottles and we'll plant flowers.","The garden is clean and blooming, thank you!\nYou're welcome! Helping is fun 💛"],
["Hello Auntie, can I help with the meal?\nYes, thank you so much! It must arrive warm.\nI'll bring the dishes quickly and carefully.","The meal arrived warm, thank you so much!\nYou're welcome! Enjoy, everyone 💛"],
["Hello teacher, can I help with the books?\nYes, thank you so much! They got mixed up.\nI'll put them in the right order.","All the books are in order, thank you!\nYou're welcome, teacher! 💛"],
["Hello! Can I help you find the cat?\nYes, thank you so much! He's lost.\nLet's look together and feed him.","We found the cat! Thank you so much!\nYou're welcome! He's happy and calm 💛"],
["Hello librarian, can I help at the library?\nYes, thank you so much! Books to share.\nI'll deliver books to everyone by bike.","Everyone got a book, thank you so much!\nYou're welcome! Happy reading 💛"],
["Hello baker, can I help in the kitchen?\nYes, thank you so much! We'll cook for all.\nI'll bring ingredients and we'll cook together.","The food is ready and tasty, thank you!\nYou're welcome! Enjoy your meal 💛"],
["Hello coach, can I help in the park?\nYes, thank you so much! The park needs care.\nI'll visit every corner and tidy up.","The park is beautiful and clean, thank you!\nYou're welcome! It's fun to play here 💛"],
["Hello Mayor, can I help with the festival?\nYes, thank you so much! It's everyone's festival.\nI'll bring equipment from all the stations.","The kindness festival is ready, thank you!\nYou're welcome! Happy festival, everyone 💛"],
["Hi Dad, can I help parents and the community?\nYes, thank you so much! A wonderful idea.\nWe'll make a lovely corner for everyone.","What a beautiful corner, thank you so much!\nYou're welcome, Dad! Every good deed changes the world 💛"],
],
fr:[
["Bonjour Mamie ! Je peux t'aider à traverser la rue ?\nOui, merci beaucoup ! Quel enfant gentil.\nViens, on traverse ensemble, doucement et en sécurité.","Merci, on a traversé en sécurité !\nAvec plaisir, Mamie ! Belle journée 💛"],
["Salut Maman ! Je t'ai préparé quelque chose de beau.\nVraiment ? Qu'est-ce que c'est ?\nUn bouquet de fleurs, pour toi !","Quel beau bouquet, merci beaucoup !\nAvec plaisir, Maman ! Je t'aime 💛"],
["Bonjour monsieur, je peux vous aider ?\nOui, merci beaucoup. Le panier est lourd.\nJe vous ai apporté un panier de bonne nourriture !","Merci, ça aide vraiment !\nAvec plaisir ! Bon appétit 💛"],
["Bonjour jardinière, je peux aider au jardin ?\nOui, merci beaucoup ! Il y a beaucoup à faire.\nJe ramasserai les bouteilles et on plantera des fleurs.","Le jardin est propre et fleuri, merci !\nAvec plaisir ! Aider, c'est joyeux 💛"],
["Bonjour Tante, je peux aider pour le repas ?\nOui, merci beaucoup ! Il doit arriver chaud.\nJ'apporterai les plats vite et avec soin.","Le repas est arrivé chaud, merci beaucoup !\nAvec plaisir ! Bon appétit à tous 💛"],
["Bonjour maîtresse, je peux aider avec les livres ?\nOui, merci beaucoup ! Ils sont mélangés.\nJe vais les ranger dans le bon ordre.","Tous les livres sont rangés, merci !\nAvec plaisir, maîtresse ! 💛"],
["Salut ! Je peux t'aider à trouver le chat ?\nOui, merci beaucoup ! Il est perdu.\nCherchons ensemble et donnons-lui à manger.","On a trouvé le chat ! Merci beaucoup !\nAvec plaisir ! Il est content et calme 💛"],
["Bonjour bibliothécaire, je peux aider ?\nOui, merci beaucoup ! Des livres à partager.\nJe livrerai des livres à tout le monde à vélo.","Tout le monde a un livre, merci beaucoup !\nAvec plaisir ! Bonne lecture 💛"],
["Bonjour boulangère, je peux aider en cuisine ?\nOui, merci beaucoup ! On cuisine pour tous.\nJ'apporterai les ingrédients et on cuisinera ensemble.","Le repas est prêt et délicieux, merci !\nAvec plaisir ! Bon appétit 💛"],
["Bonjour coach, je peux aider dans le parc ?\nOui, merci beaucoup ! Le parc a besoin de soin.\nJe passerai dans chaque coin et je rangerai.","Le parc est beau et propre, merci !\nAvec plaisir ! C'est joyeux de jouer ici 💛"],
["Bonjour Madame la Maire, je peux aider pour la fête ?\nOui, merci beaucoup ! C'est la fête de tous.\nJ'apporterai le matériel de toutes les stations.","La fête de la bonté est prête, merci !\nAvec plaisir ! Bonne fête à tous 💛"],
["Salut Papa, je peux aider les parents et le quartier ?\nOui, merci beaucoup ! Quelle belle idée.\nOn créera un joli coin pour tout le monde.","Quel joli coin, merci beaucoup !\nAvec plaisir, Papa ! Chaque bonne action change le monde 💛"],
],
es:[
["¡Hola abuela! ¿Puedo ayudarte a cruzar la calle?\n¡Sí, muchas gracias! Qué niño tan bueno.\nVen, cruzamos juntos, despacio y seguros.","¡Gracias, cruzamos seguros!\n¡De nada, abuela! Que tengas un día hermoso 💛"],
["¡Hola mamá! Te preparé algo hermoso.\n¿De verdad? ¿Qué es?\n¡Un ramo de flores, para ti!","¡Qué ramo tan bonito, muchas gracias!\n¡De nada, mamá! Te quiero 💛"],
["Hola señor, ¿puedo ayudarle?\nSí, muchas gracias. La cesta pesa mucho.\n¡Le traje una cesta de comida rica!","¡Gracias, esto ayuda mucho!\n¡De nada! Buen provecho 💛"],
["Hola jardinera, ¿puedo ayudar en el jardín?\n¡Sí, muchas gracias! Hay mucho que hacer.\nRecogeré botellas y plantaremos flores.","El jardín está limpio y florecido, ¡gracias!\n¡De nada! Ayudar es divertido 💛"],
["Hola tía, ¿puedo ayudar con la comida?\n¡Sí, muchas gracias! Debe llegar caliente.\nTraeré los platos rápido y con cuidado.","La comida llegó caliente, ¡muchas gracias!\n¡De nada! Buen provecho a todos 💛"],
["Hola maestra, ¿puedo ayudar con los libros?\n¡Sí, muchas gracias! Están desordenados.\nLos pondré en el orden correcto.","Todos los libros están en orden, ¡gracias!\n¡De nada, maestra! 💛"],
["¡Hola! ¿Puedo ayudarte a encontrar al gato?\n¡Sí, muchas gracias! Está perdido.\nBusquémoslo juntos y démosle de comer.","¡Encontramos al gato! ¡Muchas gracias!\n¡De nada! Está feliz y tranquilo 💛"],
["Hola bibliotecaria, ¿puedo ayudar?\n¡Sí, muchas gracias! Hay libros para compartir.\nRepartiré libros a todos en bicicleta.","Todos recibieron un libro, ¡muchas gracias!\n¡De nada! Feliz lectura 💛"],
["Hola panadera, ¿puedo ayudar en la cocina?\n¡Sí, muchas gracias! Cocinaremos para todos.\nTraeré ingredientes y cocinaremos juntos.","La comida está lista y rica, ¡gracias!\n¡De nada! Buen provecho 💛"],
["Hola entrenador, ¿puedo ayudar en el parque?\n¡Sí, muchas gracias! El parque necesita cuidado.\nPasaré por cada rincón y lo ordenaré.","El parque está hermoso y limpio, ¡gracias!\n¡De nada! Es divertido jugar aquí 💛"],
["Hola alcaldesa, ¿puedo ayudar con el festival?\n¡Sí, muchas gracias! Es el festival de todos.\nTraeré equipo de todas las estaciones.","El festival de la bondad está listo, ¡gracias!\n¡De nada! ¡Feliz festival a todos! 💛"],
["Hola papá, ¿puedo ayudar a los padres y la comunidad?\n¡Sí, muchas gracias! Qué idea tan bonita.\nCrearemos un rincón hermoso para todos.","¡Qué rincón tan bonito, muchas gracias!\n¡De nada, papá! Cada buena acción cambia el mundo 💛"],
],
zh:[
["奶奶好！我可以帮您过马路吗？\n好，太谢谢你了！真是个好孩子。\n来，我们一起慢慢地、安全地过马路。","谢谢你，我们安全地过来了！\n不用谢，奶奶！祝您一天愉快 💛"],
["妈妈好！我为你准备了一件漂亮的东西。\n真的吗？是什么呀？\n一束鲜花，送给你的！","多么漂亮的花束，太谢谢你了！\n不用谢，妈妈！我爱你 💛"],
["先生您好，我可以帮您吗？\n好，太谢谢你了。篮子太重了。\n我给您带来了一篮好吃的食物！","谢谢你，这真的帮了大忙！\n不用谢！请慢用 💛"],
["园丁阿姨好，我可以在花园帮忙吗？\n好，太谢谢你了！有很多活要做。\n我来捡瓶子，我们一起种花。","花园干净又开花了，谢谢你！\n不用谢！帮忙真开心 💛"],
["阿姨好，我可以帮忙送饭吗？\n好，太谢谢你了！饭要趁热送到。\n我会小心又快速地把饭菜送来。","饭菜热乎乎地送到了，太谢谢你了！\n不用谢！祝大家吃得开心 💛"],
["老师好，我可以帮忙整理书吗？\n好，太谢谢你了！书都乱了。\n我来把它们按正确的顺序排好。","所有的书都排好了，谢谢你！\n不用谢，老师！💛"],
["你好！我可以帮你找猫吗？\n好，太谢谢你了！它走丢了。\n我们一起找，再喂它吃东西。","我们找到猫了！太谢谢你了！\n不用谢！它开心又安静 💛"],
["图书管理员好，我可以帮忙吗？\n好，太谢谢你了！有书要分给大家。\n我骑自行车把书送给每个人。","每个人都拿到书了，太谢谢你了！\n不用谢！祝阅读愉快 💛"],
["面包师好，我可以在厨房帮忙吗？\n好，太谢谢你了！我们为大家做饭。\n我带来食材，我们一起做饭。","饭菜做好了，真好吃，谢谢你！\n不用谢！请慢用 💛"],
["教练好，我可以在公园帮忙吗？\n好，太谢谢你了！公园需要打理。\n我会走遍每个角落，把它整理好。","公园漂亮又干净，谢谢你！\n不用谢！在这里玩真开心 💛"],
["市长好，我可以帮忙准备节日吗？\n好，太谢谢你了！这是大家的节日。\n我从每个站点把设备带来。","善良节准备好了，谢谢你！\n不用谢！祝大家节日快乐 💛"],
["爸爸好，我可以帮爸爸妈妈和社区吗？\n好，太谢谢你了！多好的想法。\n我们一起为大家建一个漂亮的角落。","多么漂亮的角落，太谢谢你了！\n不用谢，爸爸！每一个善举都能改变世界 💛"],
],
tw:[
["奶奶好！我可以幫您過馬路嗎？\n好，太謝謝你了！真是個好孩子。\n來，我們一起慢慢地、安全地過馬路。","謝謝你，我們安全地過來了！\n不用謝，奶奶！祝您一天愉快 💛"],
["媽媽好！我為你準備了一件漂亮的東西。\n真的嗎？是什麼呀？\n一束鮮花，送給你的！","多麼漂亮的花束，太謝謝你了！\n不用謝，媽媽！我愛你 💛"],
["先生您好，我可以幫您嗎？\n好，太謝謝你了。籃子太重了。\n我給您帶來了一籃好吃的食物！","謝謝你，這真的幫了大忙！\n不用謝！請慢用 💛"],
["園丁阿姨好，我可以在花園幫忙嗎？\n好，太謝謝你了！有很多活要做。\n我來撿瓶子，我們一起種花。","花園乾淨又開花了，謝謝你！\n不用謝！幫忙真開心 💛"],
["阿姨好，我可以幫忙送飯嗎？\n好，太謝謝你了！飯要趁熱送到。\n我會小心又快速地把飯菜送來。","飯菜熱乎乎地送到了，太謝謝你了！\n不用謝！祝大家吃得開心 💛"],
["老師好，我可以幫忙整理書嗎？\n好，太謝謝你了！書都亂了。\n我來把它們按正確的順序排好。","所有的書都排好了，謝謝你！\n不用謝，老師！💛"],
["你好！我可以幫你找貓嗎？\n好，太謝謝你了！它走丟了。\n我們一起找，再餵它吃東西。","我們找到貓了！太謝謝你了！\n不用謝！它開心又安靜 💛"],
["圖書管理員好，我可以幫忙嗎？\n好，太謝謝你了！有書要分給大家。\n我騎自行車把書送給每個人。","每個人都拿到書了，太謝謝你了！\n不用謝！祝閱讀愉快 💛"],
["麵包師好，我可以在廚房幫忙嗎？\n好，太謝謝你了！我們為大家做飯。\n我帶來食材，我們一起做飯。","飯菜做好了，真好吃，謝謝你！\n不用謝！請慢用 💛"],
["教練好，我可以在公園幫忙嗎？\n好，太謝謝你了！公園需要打理。\n我會走遍每個角落，把它整理好。","公園漂亮又乾淨，謝謝你！\n不用謝！在這裡玩真開心 💛"],
["市長好，我可以幫忙準備節日嗎？\n好，太謝謝你了！這是大家的節日。\n我從每個站點把設備帶來。","善良節準備好了，謝謝你！\n不用謝！祝大家節日快樂 💛"],
["爸爸好，我可以幫爸爸媽媽和社區嗎？\n好，太謝謝你了！多好的想法。\n我們一起為大家建一個漂亮的角落。","多麼漂亮的角落，太謝謝你了！\n不用謝，爸爸！每一個善舉都能改變世界 💛"],
],
};
const DIALOG_SKIP={he:'לחצו להמשך ⏭',en:'Tap to continue ⏭',fr:'Touchez pour continuer ⏭',es:'Toca para seguir ⏭',zh:'点按继续 ⏭',tw:'點按繼續 ⏭'};
let dialogState=null,dialogTimer=null;const dialogOpenDone=new Set(),dialogCloseDone=new Set();
function dialogLines(idx,part){const d=(DIALOGS[lang]||DIALOGS.en)[Math.min(idx,11)];if(!d)return[];
 const open=d[0].split('\n'),close=d[1].split('\n');
 return part==='close'?[{who:'n',text:close[0]},{who:'c',text:close[1]}]
  :[{who:'c',text:open[0]},{who:'n',text:open[1]},{who:'c',text:open[2]}]}
function childPitch(){const c=CHARS[sel],young=S.age<=10;
 return c&&c.girl?(young?1.7:1.35):(young?1.45:1.1)}
function showDialogBubble(line,idx){const b=$('dialogBubble');if(!b)return;
 b.dir=lang==='he'?'rtl':'ltr';
 const name=line.who==='c'?pick(CHARS[sel]):npcName(idx);
 b.querySelector('.dlgName').textContent=(line.who==='c'?'💛 ':'🌸 ')+name;
 b.querySelector('.dlgText').textContent=line.text;
 b.querySelector('.dlgSkip').textContent=DIALOG_SKIP[lang]||DIALOG_SKIP.en;
 const img=b.querySelector('.dlgFace');
 if(line.who==='c'){img.src='assets/concept/char-'+sel+'-face.webp?v=10.0';img.style.display=''}
 else img.style.display='none';
 b.classList.toggle('npc',line.who==='n');
 if(!b.classList.contains('show')){void b.offsetWidth;b.classList.add('show')}}
function endDialog(){clearTimeout(dialogTimer);dialogState=null;
 const b=$('dialogBubble');if(b)b.classList.remove('show');
 clearTimeout(duckTimer);duckMusic(false)}
function skipDialogLine(){if(!dialogState)return;
 if(F)F.stopSpeak();clearTimeout(dialogTimer);nextDialogLine()}
function nextDialogLine(){const st=dialogState;if(!st)return;
 st.i++;if(st.i>=st.lines.length){endDialog();return}
 playDialogLine()}
function playDialogLine(){const st=dialogState;if(!st)return;
 const line=st.lines[st.i];showDialogBubble(line,st.idx);
 const wait=Math.max(2200,line.text.length*150);
 let advanced=false;const shownAt=Date.now();const advance=()=>{if(advanced||dialogState!==st)return;
  advanced=true;clearTimeout(dialogTimer);
  const minWait=Math.max(0,1900-(Date.now()-shownAt)); // bubble readable even if TTS ends/errors instantly
  dialogTimer=setTimeout(nextDialogLine,350+minWait)};
 clearTimeout(dialogTimer);dialogTimer=setTimeout(advance,wait+1200);
 if(!soundMuted&&F&&F.get().voice){
  const pitch=line.who==='c'?childPitch():(NPC_PITCH[st.idx]||.85);
  const rate=line.who==='c'?1.02:.85;
  if(!F.speak(line.text,{pitch,rate,onend:advance}))dialogTimer=setTimeout(advance,wait)}
 else dialogTimer=setTimeout(advance,wait)}
function playDialog(idx,part){const lines=dialogLines(idx,part);if(!lines.length)return false;
 endDialog();
 try{const n=(typeof npcs!=='undefined')?npcs[idx]:null;
  if(part==='open'){playEmote(player,'wave',n&&n.g);
   if(n)playEmote(n.g,'wave',player)}
  else if(part==='close'&&n)playEmote(n.g,'bow',player)}catch(e){}const mb=$('mottoBanner');if(mb)mb.classList.remove('show');dialogState={idx,part,lines,i:0};
 duckMusic(true);playDialogLine();return true}
function playMissionDialog(idx,part){const done=part==='close'?dialogCloseDone:dialogOpenDone;
 if(done.has(idx))return false;done.add(idx);return playDialog(idx,part)}

function familyStoryLine(){if(!F)return'';
 return `<br>📖 ${F.t().chapter} ${F.chapterFor(S.mission)+1}: ${F.chapterName(S.mission)} · 🏡 ${F.homeName(S.mission)}`+
 (F.get().sibling?`<br>👧👦 ${F.t().together} · ${F.t().shared} 💎+5`:'')}
// v6.7 landscape-required gate: entering play on a phone/tablet requests
// fullscreen + screen.orientation.lock('landscape') where supported
// (Android / installed PWA; manifest also declares orientation:landscape).
// iOS Safari cannot lock orientation, so portrait shows a big rotate
// overlay instead, pauses play, and auto-resumes in landscape.
// v7.1: NO bypass button (no 'ממשיכים בכל זאת' / continue-anyway) —
// the overlay has no buttons at all; landscape is truly required.
let landscapeBlocked=false,pendingEnter=false,gameEntered=false,landscapeGateArmed=false;
function isPortraitViewport(){return innerHeight>innerWidth}
function landscapeRequiredDevice(){try{
 return matchMedia('(pointer:coarse)').matches||
  (navigator.maxTouchPoints>0&&Math.min(screen.width||innerWidth,screen.height||innerHeight)<=1024)}
 catch(_){return navigator.maxTouchPoints>0}}
function updateRotateOverlayText(){const el=$('rotateOverlay');if(!el)return;
 if(el.dataset.lang===lang)return;el.dataset.lang=lang;
 const other=lang==='he'?'en':lang==='en'?'he':'en';
 el.dir=lang==='he'?'rtl':'ltr';
 $('rotateTitle').textContent=T[lang].rotateTitle;
 $('rotateSub').textContent=T[lang].rotateSub;
 const alt=$('rotateAlt');alt.dir=other==='he'?'rtl':'ltr';
 alt.textContent=T[other].rotateTitle;
}
function setLandscapeBlocked(blocked){
 const changed=blocked!==landscapeBlocked;
 landscapeBlocked=blocked;
 document.body.classList.toggle('landscape-blocked',blocked);
 const el=$('rotateOverlay');if(el)el.classList.toggle('show',blocked);
 if(!changed)return; // transitions only: never clear held keys repeatedly
 if(blocked){try{clearMovement()}catch(_){}
  try{Object.keys(keys).forEach(k=>keys[k]=0)}catch(_){}
  try{if(audioCtx&&audioCtx.state==='running')audioCtx.suspend().catch(()=>{})}catch(_){}}
 else{try{Object.keys(keys).forEach(k=>keys[k]=0)}catch(_){}
  try{if(gameEntered&&audioCtx&&!soundMuted&&audioCtx.state==='suspended')
   audioCtx.resume().catch(()=>{})}catch(_){}}}
function updateLandscapeGate(){updateRotateOverlayText();
 const inPlay=gameEntered&&!document.body.classList.contains('start-open');
 const blocked=(landscapeGateArmed||landscapeRequiredDevice())&&isPortraitViewport()&&(pendingEnter||inPlay);
 setLandscapeBlocked(blocked);
 if(!blocked&&pendingEnter&&canEnter()){pendingEnter=false;completeEnter()}
 return blocked}
async function requestLandscapeMode(){
 if(!landscapeGateArmed&&!landscapeRequiredDevice())return !isPortraitViewport();
 const wait=ms=>new Promise(r=>setTimeout(r,ms));
 try{const el=document.documentElement;
  if(!document.fullscreenElement&&!document.webkitFullscreenElement){
   let p=null;
   try{p=el.requestFullscreen?el.requestFullscreen({navigationUI:'hide'}):
    (el.webkitRequestFullscreen&&el.webkitRequestFullscreen())}
   catch(_){try{p=el.requestFullscreen&&el.requestFullscreen()}catch(__){p=null}}
   if(p&&p.catch)await Promise.race([p.catch(()=>{}),wait(1200)])}}
 catch(_){}
 try{if(screen.orientation&&screen.orientation.lock){
  const p=screen.orientation.lock('landscape');
  if(p&&p.catch)await Promise.race([p.catch(()=>{}),wait(1200)])}}
 catch(_){} // iOS / unsupported: the rotate overlay is the fallback
 const deadline=Date.now()+800;
 while(isPortraitViewport()&&Date.now()<deadline)await wait(50);
 updateLandscapeGate();
 return !isPortraitViewport()}
addEventListener('orientationchange',()=>setTimeout(updateLandscapeGate,60));
addEventListener('fullscreenchange',()=>setTimeout(updateLandscapeGate,60));
if(window.visualViewport)visualViewport.addEventListener('resize',updateLandscapeGate);
// Rotation does not always deliver resize/orientationchange in fullscreen
// on every Android browser: poll the gate while it is armed.
setInterval(()=>{if(landscapeGateArmed||pendingEnter)updateLandscapeGate()},500);
const renderer=new THREE.WebGLRenderer({canvas:$('c'),antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.75)); // smoother on phonesrenderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.3;
const scene=new THREE.Scene();scene.background=new THREE.Color(0x8fd3f7);scene.fog=new THREE.Fog(0xcfeaff,95,245);
const camera=new THREE.PerspectiveCamera(55,1,.1,520);
scene.add(new THREE.HemisphereLight(0xeaf7ff,0x7ed957,1.5));
const rim=new THREE.DirectionalLight(0xffe0b2,1.1);rim.position.set(-40,35,-55);scene.add(rim);
const fill=new THREE.DirectionalLight(0xbfe3ff,.55);fill.position.set(-30,25,60);scene.add(fill);
const sun=new THREE.DirectionalLight(0xfff0c2,2.7);sun.position.set(45,65,30);sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-0.0004;sun.shadow.normalBias=.03;sun.shadow.camera.left=-70;sun.shadow.camera.right=70;sun.shadow.camera.top=70;sun.shadow.camera.bottom=-70;scene.add(sun);
const M=(c,r=.75)=>new THREE.MeshStandardMaterial({color:c,roughness:r});
function box(w,h,d,c,x=0,y=0,z=0,parent=scene){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),M(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;parent.add(m);return m}
function cyl(rt,rb,h,c,x=0,y=0,z=0,parent=scene,seg=18){const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg),M(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;parent.add(m);return m}
function sph(r,c,x=0,y=0,z=0,parent=scene){const m=new THREE.Mesh(new THREE.SphereGeometry(r,22,16),M(c,.85));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;parent.add(m);return m}
function cone(r,h,c,x=0,y=0,z=0,parent=scene){const m=new THREE.Mesh(new THREE.ConeGeometry(r,h,22),M(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;parent.add(m);return m}
const colliders=[],faders=[];
function addCollider(x,z,r,h=8,group=null){colliders.push({x,z,r,h});if(group)registerFader(group,x,z,r,h)}
function addBoxCollider(x,z,hw,hd,rot=0,h=2,group=null){const r=Math.hypot(hw,hd);
colliders.push({x,z,r,h,box:{hw,hd,rot}});if(group)registerFader(group,x,z,r,h)}
function collectFader(f){const mats=new Set(),meshes=[];let count=0;
f.group.traverse(o=>{count++;if(o.isMesh)meshes.push(o);
if(o.isMesh&&o.material){const prep=m=>{
if(m.userData.__faderCloned){mats.add(m);return m}
const c=m.clone();c.userData.__faderCloned=true;
c.userData.baseOpacity=m.opacity;c.userData.baseTransparent=m.transparent;
mats.add(c);return c};
o.material=Array.isArray(o.material)?o.material.map(prep):prep(o.material)}});
f.mats=[...mats];f.meshes=meshes;f.childCount=count;meshes.forEach(m=>{if(m.userData.__baseShadow===undefined)m.userData.__baseShadow=m.castShadow});return f}
function registerFader(group,x,z,r,h){const f={x,z,r:Math.max(r,1.2),h,mats:[],opacity:1,group,meshes:[],childCount:-1};
collectFader(f);faders.push(f);return f}
function refreshFader(f){let count=0;f.group.traverse(()=>count++);
if(count!==f.childCount||f.meshes.some(m=>!m.parent))collectFader(f);return f}
function setFaderOpacity(f,o){if(Math.abs(f.opacity-o)<.005&&o>.015)return;f.opacity=o;f.group.visible=o>.015;
f.meshes.forEach(m=>m.castShadow=o>.2&&!!m.userData.__baseShadow);
f.mats.forEach(m=>{const base=m.userData.baseOpacity??1;m.opacity=base*o;
const tr=o<.999||!!m.userData.baseTransparent;
if(m.transparent!==tr){m.transparent=tr;m.needsUpdate=true}m.depthWrite=o>=.999})}
// sky dome + sun disc + clouds + rainbow + mountains + castle
const sky=new THREE.Mesh(new THREE.SphereGeometry(320,24,14),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,
vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:'varying vec3 v;void main(){float h=normalize(v).y*.5+.5;gl_FragColor=vec4(mix(vec3(.92,.98,1.),vec3(.25,.62,1.),smoothstep(.45,.95,h)),1.);}'}));scene.add(sky);
sph(9,0xfff59d,-95,78,-150).material=new THREE.MeshBasicMaterial({color:0xfff59d});
const clouds=[];for(let i=0;i<16;i++){const g=new THREE.Group();const x=-130+Math.random()*260,y=42+Math.random()*28,z=-130+Math.random()*220;
for(let j=0;j<5;j++){const s=sph(3+Math.random()*3.4,0xffffff,j*3.4-6,Math.random(),Math.random()*2,g);s.material=M(0xffffff,1);s.castShadow=false}
g.position.set(x,y,z);scene.add(g);clouds.push(g)}
[0xff5252,0xff9800,0xffeb3b,0x35c759,0x2196f3,0x9c27b0].forEach((c,i)=>{
const arc=new THREE.Mesh(new THREE.TorusGeometry(88-i*2.2,1.05,10,64,Math.PI),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.75}));
arc.position.set(0,0,-118);scene.add(arc)});
for(let i=0;i<9;i++){const x=-140+i*35;cone(24,34+((i*13)%22),0x7fa8c9,x,14,-150);cone(9,12,0xffffff,x,36+((i*13)%22),-150)}
(function castle(){const g=new THREE.Group();g.position.set(72,0,-105);scene.add(g);
box(26,24,12,0xf3e5f5,0,12,0,g);[-15,15].forEach(x=>{cyl(6,7,38,0xe1bee7,x,19,0,g);cone(8,13,0x7e57c2,x,44,0,g)});
cone(17,16,0x7e57c2,0,32,0,g);box(7,11,1,0x5d4037,0,5.5,6.2,g)})();
// ground, plaza, roads
const ground=new THREE.Mesh(new THREE.CircleGeometry(265,64),M(0x69c24a,.95));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
const plaza=cyl(17,17,.22,0xf6d58a,0,.11,0,scene,48);
(function plazaTexture(){const cv=document.createElement('canvas');cv.width=cv.height=512;const x=cv.getContext('2d');
x.fillStyle='#f6d58a';x.fillRect(0,0,512,512);for(let r=34;r<380;r+=42){x.beginPath();x.arc(256,256,r,0,7);
x.strokeStyle=r%84?'#d9a94f':'#fff3cf';x.lineWidth=7;x.stroke()}
for(let i=0;i<24;i++){const a=i/24*Math.PI*2;x.beginPath();x.moveTo(256+Math.cos(a)*36,256+Math.sin(a)*36);
x.lineTo(256+Math.cos(a)*360,256+Math.sin(a)*360);x.strokeStyle='#e3b75f';x.lineWidth=4;x.stroke()}
const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;plaza.material.map=t;plaza.material.needsUpdate=true})();
let roadLevel=0;
function road(w,d,x,z,rot=0){const lv=roadLevel++*.012,vert=d>w;
const walk=box(vert?w+2.6:w,.07,vert?d:d+2.6,0xf7e3b0,x,.035+lv,z);walk.receiveShadow=true;walk.castShadow=false;
const r=box(w,.07,d,0x7d93a8,x,.075+lv,z);r.rotation.y=rot;r.castShadow=false;
[-1,1].forEach(s=>{const edge=box(vert?.38:w,.035,vert?d:.38,s<0?0xffd54f:0x35c4b5,
vert?x+s*(w/2-.3):x,.125+lv,vert?z:z+s*(d/2-.3));edge.castShadow=false});
for(let i=-4;i<=4;i++){const s=box(vert?.28:2.2,.03,vert?2.2:.28,0xfff8e1,vert?x:x+i*7,.13+lv,vert?z+i*7:z);s.castShadow=false}return r}
road(130,9,0,0);road(9,130,0,0);road(110,8,0,-34);road(110,8,0,34);road(8,110,-34,0);road(8,110,34,0);
// zebra crossing used by the Grandma escort sequence (x=9, across z=0 road)
const zebraStripes=[];for(let i=0;i<7;i++){const stripe=box(3.4,.045,.58,0xffffff,9,.17,-3.6+i*1.2);stripe.castShadow=false;stripe.material=new THREE.MeshBasicMaterial({color:0xffffff});zebraStripes.push(stripe)}
[-1,1].forEach(s=>{const kerb=box(3.8,.16,.42,s<0?0xffd54f:0x35c4b5,9,.16,s*5.05);kerb.castShadow=false});
const plazaRim=new THREE.Mesh(new THREE.TorusGeometry(17,.2,10,72),M(0xffd54f,.6));
plazaRim.rotation.x=Math.PI/2;plazaRim.scale.z=.45;plazaRim.position.y=.23;plazaRim.receiveShadow=true;scene.add(plazaRim);
const pendingSigns=[];
// warm tiled spawn promenade: the foreground at spawn is never a grey road deck
(function spawnPromenade(){const deck=box(11,.09,25,0xffe3ae,0,.095,18.5);deck.castShadow=false;
(function promenadeTexture(){const cv=document.createElement('canvas');cv.width=cv.height=256;const x=cv.getContext('2d');
x.fillStyle='#ffe3ae';x.fillRect(0,0,256,256);
for(let i=-1;i<5;i++)for(let j=-1;j<5;j++){const cx=i*64+((j%2)?32:0),cy=j*64;
x.beginPath();x.moveTo(cx,cy-30);x.lineTo(cx+30,cy);x.lineTo(cx,cy+30);x.lineTo(cx-30,cy);x.closePath();
x.fillStyle=['#ffd9a0','#fff0c9','#ffc9d6','#bdeee8'][(i+j+8)%4];x.fill();
x.strokeStyle='rgba(217,169,79,.75)';x.lineWidth=3;x.stroke()}
const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;
t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(2.2,5);deck.material.map=t;deck.material.needsUpdate=true})();
[-5.25,5.25].forEach((x,i)=>{const b=box(.55,.06,25,i?0x35c4b5:0xffd54f,x,.15,18.5);b.castShadow=false});
for(let i=0;i<9;i++){[-4.35,4.35].forEach((x,j)=>{const dot=cyl(.62,.62,.035,[0xff8fab,0x35c4b5,0xffd54f][(i+j)%3],x,.155,8.6+i*2.55,scene,22);dot.castShadow=false})}
// flower beds + low hedges flanking the promenade: colourful foreground, no plain beige
[-7.4,7.4].forEach((bx,side)=>{const bed=box(3.1,.34,20.5,0x5d4037,bx,.17,20.2);bed.castShadow=false;
const soil=box(2.7,.12,19.9,0x3e7d32,bx,.4,20.2);soil.castShadow=false;
for(let i=0;i<22;i++){const fz=11+i*.92,fx=bx+((i*37)%3-1)*.85;
sph(.34,[0xff4081,0xffeb3b,0xff9800,0xba68c8,0xffffff][(i+side)%5],fx,.78,fz).castShadow=false;
sph(.42,0x2e9e4f,fx+(side?.55:-.55),.62,fz+.4).castShadow=false}
for(let i=0;i<5;i++)sph(.85,0x35a852,bx+(side?1.35:-1.35),.72,12.5+i*4.1).castShadow=false;
// Beds start south of the arch so the promenade has a real north exit
// (v5.1: Mom/flowers were unreachable behind the hedge).
for(let hz=11.9;hz<=29.5;hz+=3.4)addBoxCollider(bx,hz,1.75,1.85,0,1.5)});
// welcome arch north of spawn, sign facing the arriving camera
const arch=new THREE.Group();arch.position.set(0,0,8.2);scene.add(arch);
[-5.9,5.9].forEach(px=>{cyl(.42,.52,7.6,0xff8fab,px,3.8,0,arch);sph(.72,0xff4081,px,7.95,0,arch);
cyl(.85,.95,.5,0xffffff,px,.25,0,arch,18)});
box(11.8,1.55,.55,0x00897b,0,7.05,0,arch);
const welcomeSign=new THREE.Mesh(new THREE.PlaneGeometry(8.9,1.34),
new THREE.MeshBasicMaterial({map:signTexture('ברוכים הבאים לאור הלב','Welcome to Or HaLev','#00897b'),transparent:true,polygonOffset:true,polygonOffsetFactor:-2}));
welcomeSign.position.set(0,7.05,.34);welcomeSign.renderOrder=4;arch.add(welcomeSign);
pendingSigns.push({mesh:welcomeSign,he:'ברוכים הבאים לאור הלב',en:'Welcome to Or HaLev',bg:'#00897b'});
[-5.9,5.9].forEach(px=>addCollider(px,8.2,.82,8.6));registerFader(arch,0,8.2,6.6,8.6);
// No bunting over the spawn promenade: foreground cones blocked the
// welcome sign and the player in the arriving camera view (v5.1).
})();
// fountain + heart gate
(function fountain(){const g=new THREE.Group();scene.add(g);cyl(5.2,5.8,1,0xb0bec5,0,.5,0,g,28);
const water=cyl(4.7,4.7,.25,0x29b6f6,0,1.02,0,g,28);water.material.transparent=true;water.material.opacity=.85;
cyl(.55,.8,3.6,0x90a4ae,0,2.6,0,g);cyl(2.1,1.5,.6,0xb0bec5,0,4.3,0,g,24);
addCollider(0,0,5.9,5.5,g);window.__jets=[];window.__drops=[];for(let i=0;i<10;i++){const j=cyl(.07,.13,1.9,0xb3e5fc,Math.cos(i/10*6.28)*1.5,4.7,Math.sin(i/10*6.28)*1.5,g,8);
j.material.transparent=true;j.material.opacity=.75;j.rotation.z=Math.cos(i/10*6.28)*.5;j.rotation.x=-Math.sin(i/10*6.28)*.5;__jets.push(j)}
for(let i=0;i<42;i++){const d=sph(.11,0xd9f5ff,0,6,0,g);d.material=new THREE.MeshBasicMaterial({color:0xd9f5ff,transparent:true,opacity:.9});
d.castShadow=false;d.userData={a:i/42*Math.PI*2,p:(i%14)/14};__drops.push(d)}
const centerJet=cyl(.1,.2,2.2,0xd9f5ff,0,5.2,0,g,10);centerJet.material.transparent=true;centerJet.material.opacity=.8;__jets.push(centerJet)})();
[-4,4].forEach(x=>{const g=new THREE.Group();g.position.set(x,0,-20);scene.add(g);
cyl(.45,.55,7,0xff8fab,0,3.5,0,g);sph(.8,0xff4081,0,7.4,0,g);addCollider(x,-20,.65,7.5,g)});
const heart=sph(1.5,0xff4081,0,8.2,-20);heart.scale.set(1,1.15,.55);
// houses / shops with signs
function signTexture(he,en,bg){const cv=document.createElement('canvas');cv.width=768;cv.height=128;const x=cv.getContext('2d');
x.fillStyle=bg;x.beginPath();if(x.roundRect)x.roundRect(12,12,744,104,30);else x.rect(12,12,744,104);x.fill();
x.strokeStyle='#fff';x.lineWidth=9;x.stroke();
const label=lang==='he'?he:trEn(en);let fs=56;x.font='900 '+fs+'px Arial';
while(x.measureText(label).width>596&&fs>22){fs-=4;x.font='900 '+fs+'px Arial'}
x.textAlign='center';x.textBaseline='middle';x.lineWidth=7;x.strokeStyle='rgba(60,20,0,.45)';
x.strokeText(label,384,68);x.fillStyle='#fff';x.fillText(label,384,68);
const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t}
const signMeshes=[...pendingSigns];
function wallTexture(hex){const cv=document.createElement('canvas');cv.width=cv.height=256;const x=cv.getContext('2d');
const base='#'+hex.toString(16).padStart(6,'0');x.fillStyle=base;x.fillRect(0,0,256,256);
for(let r=0;r<8;r++){for(let c=-1;c<4;c++){const bx=c*72+(r%2?36:0),by=r*32;
x.fillStyle=(r+c)%2?'rgba(255,255,255,.14)':'rgba(90,50,20,.10)';x.fillRect(bx+2,by+2,68,28)}}
x.strokeStyle='rgba(90,50,20,.28)';x.lineWidth=3;
for(let r=0;r<=8;r++){x.beginPath();x.moveTo(0,r*32);x.lineTo(256,r*32);x.stroke()}
for(let i=0;i<160;i++){x.fillStyle='rgba(90,50,20,.12)';x.fillRect((i*53)%256,(i*97)%256,3,3)}
const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;
t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(2,1.4);return t}
function house(x,z,rot,wall,roof,he,en,shop=0){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rot;scene.add(g);
const wallMesh=box(9,6,8,wall,0,3,0,g);wallMesh.material.map=wallTexture(wall);wallMesh.material.needsUpdate=true;
box(9.5,.85,8.5,0xbcaaa4,0,.42,0,g); // stone plinth
[-4.42,4.42].forEach(cx=>box(.55,6,.55,0xffffff,cx,3,3.9,g)); // corner trim
box(9.9,.42,8.7,0xffffff,0,6.05,0,g); // eaves trim under roof
box(2.5,.28,1.15,0xd7ccc8,0,.14,4.55,g); // door stepconst r=cone(7.2,4.2,roof,0,8.1,0,g);r.scale.z=.82;r.rotation.y=Math.PI/4;
box(1.8,3.2,.25,0x6d4c41,0,1.6,4.08,g);sph(.14,0xffd54f,.65,1.65,4.25,g);
[-2.7,2.7].forEach(wx=>{box(1.9,1.9,.18,0xb3e5fc,wx,3.9,4.06,g);box(.14,1.9,.1,0xffffff,wx,3.9,4.18,g);box(1.9,.14,.1,0xffffff,wx,3.9,4.18,g);box(2.2,.28,.5,0xffffff,wx,2.85,4.2,g);
for(let i=0;i<4;i++)sph(.22,[0xff4081,0xffeb3b,0xff9800,0xe040fb][i],wx-.7+i*.45,3.1,4.45,g)});
if(shop){const aw=box(8,.28,2.6,roof,0,3.15,5.1,g);aw.rotation.x=.32;
for(let i=0;i<6;i++)box(.65,.3,2.65,0xffffff,-3.3+i*1.32,3.17,5.1,g).rotation.x=.32}
cyl(.42,.42,2.4,0x8d6e63,2.8,8.6,-1.5,g);
box(6.55,1.22,.2,0xffffff,0,5.28,4.3,g);
const sm=new THREE.Mesh(new THREE.PlaneGeometry(6.35,1.06),new THREE.MeshBasicMaterial({map:signTexture(he,en,'#e91e63'),transparent:true,polygonOffset:true,polygonOffsetFactor:-2}));
sm.position.set(0,5.28,4.46);sm.rotation.x=-.05;sm.renderOrder=4;g.add(sm);signMeshes.push({mesh:sm,he,en,bg:'#e91e63'});
addBoxCollider(x,z,4.75,4.25,rot,10.5);registerFader(g,x,z,8.2,11);return g}
const ourHome=house(-20,-16,.5,0xfff3e0,0xe53935,"הבית שלנו","Our Home");
house(20,-18,-.5,0xe3f2fd,0x1e88e5,"מאפייה","Bakery",1);
house(-24,16,2.6,0xf3e5f5,0x8e24aa,"יצירה","Art Studio",1);
house(24,17,-2.6,0xe8f5e9,0x43a047,"גינה","Garden");
house(-42,-34,.8,0xfff8e1,0xfb8c00,"שוק החסד","Kindness Market",1);
house(42,-34,-.8,0xe0f2f1,0x00897b,"מרפאה","Clinic");
house(-42,34,2.3,0xfce4ec,0xd81b60,"ספרייה","Library");
house(42,34,-2.3,0xe8eaf6,0x3949ab,"בית ספר","School");
house(0,-48,0,0xfffde7,0xf9a825,"אולם החסד","Kindness Hall",1);
// trees, flowers, lamps, benches, stalls, vehicles
function tree(x,z,s=1,blossom=0){const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);scene.add(g);
cyl(.32,.48,3.2,0x6d4c41,0,1.6,0,g);
[[0,5,0,2.5],[-1.5,4,0,1.8],[1.5,4.1,0,1.9],[0,4.2,1.4,1.7]].forEach(p=>sph(p[3],blossom?0xf8bbd0:0x2e9e4f,p[0],p[1],p[2],g));
for(let i=0;i<8;i++)sph(.22,blossom?0xff4081:0xff5252,(Math.random()-.5)*4,3.6+Math.random()*2.4,(Math.random()-.5)*4,g);addCollider(x,z,.78*s,8.2*s);registerFader(g,x,z,4.3*s,8.6*s);return g}
[[-15,-8],[15,-8],[-19,9],[19,9],[-30,-24],[30,-24],[-30,26],[30,26],[-52,0],[52,0],[0,-62],[-58,-44],[58,44]].forEach((p,i)=>tree(p[0],p[1],1+((i*7)%4)*.14,i%4===0));
for(let i=0;i<130;i++){const a=Math.random()*6.28,r=19+Math.random()*62,x=Math.cos(a)*r,z=Math.sin(a)*r;
if(Math.abs(x)<6||Math.abs(z)<6)continue;sph(.24,[0xff4081,0xffeb3b,0xff9800,0xba68c8,0xffffff][i%5],x,.35,z);cyl(.035,.035,.55,0x2e9e4f,x,.16,z,scene,6)}
function lamp(x,z){const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);
cyl(.12,.16,4.6,0x37474f,0,2.3,0,g);const b=sph(.42,0xfff59d,0,4.85,0,g);b.material=new THREE.MeshBasicMaterial({color:0xfff59d});
addCollider(x,z,.35,5.4,g)}
[[-8,-8],[8,-8],[-8,8],[8,8],[-24,0],[24,0],[-11,25],[11,25]].forEach(p=>lamp(p[0],p[1]));
// v9.0 continuing story: the neighborhood visibly improves and Our
// Home gains tangible upgrades as missions are completed. Stage
// groups appear by completed-mission count; nothing is taken away.
const storyStages=[];
function storyStage(build){const g=new THREE.Group();scene.add(g);
 storyStages.push(g);build(g);return g}
// Stage 1: flower garden in front of Our Home + plaza planters bloom
storyStage(g=>{for(let i=0;i<25;i++){const a=i/25*6.28;
 sph(.34,[0xff4081,0xffeb3b,0xff9800,0xba68c8][i%4],
  -20+Math.cos(a)*7.5,.55,-16+Math.sin(a)*6.5,g).castShadow=false}
 for(let i=0;i<10;i++)sph(.4,0xff8fab,-8+i*1.8,.6,10.5,g).castShadow=false});
// Stage 2: white fence + swing beside Our Home
storyStage(g=>{for(let i=0;i<9;i++)box(.18,1.15,.18,0xffffff,-27+i*1.75,.58,-8.6,g);
 box(14.5,.18,.18,0xffffff,-20,1.05,-8.6,g);
 cyl(.12,.12,3.4,0x8d6e63,-11.5,1.7,-11,g);cyl(.12,.12,3.4,0x8d6e63,-8.5,1.7,-11,g);
 box(3.4,.18,.18,0x6d4c41,-10,3.35,-11,g);
 box(1.5,.16,.7,0xff7043,-10,1.05,-11,g);
 cyl(.045,.045,2.2,0x37474f,-10.6,2.2,-11,g,6);
 cyl(.045,.045,2.2,0x37474f,-9.4,2.2,-11,g,6)});
// Stage 3: heart lights string over the promenade + extra lamps
storyStage(g=>{for(let i=0;i<15;i++){const x=-10.5+i*1.5;
 const b=sph(.3,[0xff4081,0xffd54f,0x69f0ae,0x40c4ff][i%4],x,6.4-Math.sin(i/14*Math.PI)*.8,17,g);
 b.material=new THREE.MeshBasicMaterial({color:[0xff4081,0xffd54f,0x69f0ae,0x40c4ff][i%4]});
 b.castShadow=false}
 [[-14,14],[14,14],[-14,-14],[14,-14]].forEach(p=>{
  cyl(.12,.16,4.6,0x37474f,p[0],2.3,p[1],g);
  const b=sph(.45,0xfff59d,p[0],4.85,p[1],g);
  b.material=new THREE.MeshBasicMaterial({color:0xfff59d})})});
// Stage 4: family corner — bench, heart sign and blossom trees
storyStage(g=>{tree(-29,-7,1.05,1);tree(-11,-25,1.05,1);
 box(2.6,.18,.9,0x8d6e63,-20,.85,-7.2,g);
 const h=sph(1.05,0xff4081,-20,5.9,-9.4,g);h.scale.set(1,1.15,.45);
 h.material=new THREE.MeshBasicMaterial({color:0xff4081});
 for(let i=0;i<12;i++)sph(.3,0xffd54f,-25+i*.9,.5,-6.4,g).castShadow=false});
// Stage 5: celebration bunting + golden heart over Our Home
storyStage(g=>{for(let i=0;i<17;i++){const f=cone(.34,.72,
 [0xff4081,0xffeb3b,0x40c4ff,0x69f0ae][i%4],-27+i*.88,7.6-Math.sin(i/16*Math.PI)*.7,-9.2,g);
 f.rotation.x=Math.PI;f.castShadow=false}
 const h=sph(1.5,0xffd54f,-20,10.6,-16,g);h.scale.set(1,1.15,.45);
 h.material=new THREE.MeshBasicMaterial({color:0xffd54f})});
// Stage 6: rainbow heart gate glow at the plaza (finale neighborhood)
storyStage(g=>{for(let i=0;i<21;i++){const a=i/20*Math.PI;
 const b=sph(.42,[0xff5252,0xff9800,0xffeb3b,0x69f0ae,0x40c4ff,0xba68c8][i%6],
  Math.cos(a)*13,Math.sin(a)*8+1,-20,g);
 b.material=new THREE.MeshBasicMaterial({color:[0xff5252,0xff9800,0xffeb3b,0x69f0ae,0x40c4ff,0xba68c8][i%6]});
 b.castShadow=false}});
function refreshStoryWorld(){const done=S.mission;
 storyStages.forEach((g,i)=>{g.visible=(!window.__orWorld||window.__orWorld==='home')&&done>=i*2})}
refreshStoryWorld();
function stall(x,z,rot,c){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rot;scene.add(g);
box(5,1.4,2.4,0x8d6e63,0,.9,0,g);[-2.2,2.2].forEach(px=>cyl(.12,.12,3.6,0x6d4c41,px,1.8,1,g));
const aw=box(5.8,.25,3.4,c,0,3.8,.4,g);aw.rotation.x=.22;
for(let i=0;i<7;i++)sph(.42,[0xff5252,0xff9800,0xffeb3b,0x69f0ae][i%4],-1.8+i*.6,1.85,.4,g);addBoxCollider(x,z,2.65,1.55,rot,4.4,g)}
stall(-12,22,.4,0xe53935);stall(12,22,-.4,0x1e88e5);stall(-12,-24,-.3,0x43a047);
function vehicle(x,z,rot,c,bus=0){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rot;scene.add(g);
box(bus?9:4.6,bus?3:1.5,bus?3:2.2,c,0,bus?2.1:1.05,0,g);
box(bus?8.4:2.6,1.1,bus?3.06:2.24,0xb3e5fc,bus?0:-.2,bus?2.75:2,0,g);
[[-1,1],[1,1],[-1,-1],[1,-1]].forEach(p=>{const w=cyl(.55,.55,.4,0x263238,p[0]*(bus?3.2:1.55),.55,p[1]*(bus?1.45:1.05),g,18);w.rotation.x=Math.PI/2});
if(bus){box(6.5,1.25,.14,0xffffff,0,1.5,1.54,g);
const sm=new THREE.Mesh(new THREE.PlaneGeometry(5.9,.98),new THREE.MeshBasicMaterial({map:signTexture("אוטובוס החסד","Kindness Bus",'#fb8c00'),transparent:true,polygonOffset:true,polygonOffsetFactor:-2}));
sm.position.set(0,1.5,1.66);sm.renderOrder=4;g.add(sm);signMeshes.push({mesh:sm,he:"אוטובוס החסד",en:"Kindness Bus",bg:'#fb8c00'})}addBoxCollider(x,z,bus?4.65:2.45,bus?1.65:1.25,rot,bus?4:3,g)}
vehicle(28,3.2,0,0xff5252);vehicle(-30,-3.2,Math.PI,0x42a5f5);vehicle(3.2,-30,Math.PI/2,0xffca28,1);
// visible world bounds: hedge + fence ring
const WORLD_BOUND=60,PLAYER_BOUND=57.4;
for(let i=-WORLD_BOUND;i<=WORLD_BOUND;i+=4){[[i,-WORLD_BOUND],[i,WORLD_BOUND],[-WORLD_BOUND,i],[WORLD_BOUND,i]].forEach(p=>{
const hg=new THREE.Group();hg.position.set(p[0],0,p[1]);scene.add(hg);
sph(1.55,0x2e8b47,0,1.15,0,hg);sph(1.05,0x35a852,.7,1.9,.4,hg);
registerFader(hg,p[0],p[1],1.9,3.2);addCollider(p[0],p[1],1.7,3.2);
const fx=THREE.MathUtils.clamp(p[0],-58.6,58.6),fz=THREE.MathUtils.clamp(p[1],-58.6,58.6);
cyl(.09,.11,2.1,0xffffff,fx,1.05,fz,scene,8)})}

// premium props: benches, planters, balloons, birds, sparkles
function bench(x,z,rot){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rot;scene.add(g);addBoxCollider(x,z,1.25,.55,rot,1.5,g);
[-.75,.75].forEach(px=>box(.18,.75,.8,0x37474f,px,.38,0,g));
box(2.3,.16,.85,0x8d6e63,0,.82,0,g);box(2.3,.14,.18,0xa1887f,0,1.35,-.38,g);box(2.3,.14,.18,0xa1887f,0,1.05,-.4,g)}
bench(-10.8,15,.6);bench(10.8,15,-.6);bench(-15,-13,2.2);bench(15,-13,-2.2);bench(-10.5,30,.25);
function planter(x,z){const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);
cyl(.85,.65,.75,0xd84315,0,.38,0,g,16);
for(let i=0;i<7;i++)sph(.3,[0xff4081,0xffeb3b,0xff9800,0xba68c8][i%4],Math.cos(i)*.45,1.05,Math.sin(i)*.45,g);
sph(.55,0x2e9e4f,0,.95,0,g);addCollider(x,z,.88,1.5,g)}
[[-10.8,19],[10.8,19],[-19,7],[19,7],[-19,-7],[19,-7],[0,-19]].forEach(p=>planter(p[0],p[1]));
const balloons=[];for(let i=0;i<7;i++){const g=new THREE.Group();const x=-70+i*20,z=-82+(i%3)*12;
const b=sph(2.6,[0xff5c8a,0xffb300,0x29b6f6,0x9c27b0][i%4],0,0,0,g);b.scale.y=1.18;b.castShadow=false;
const basket=cone(.5,.8,0x8d6e63,0,-3.7,0,g);basket.castShadow=false;
g.scale.setScalar(.72);g.userData.baseY=38+(i%3)*5;g.position.set(x,g.userData.baseY,z);scene.add(g);balloons.push(g)}
const birds=[];for(let i=0;i<12;i++){const g=new THREE.Group();
[-1,1].forEach(s=>{const w=box(1.15,.08,.34,0x37474f,s*.58,0,0,g);w.rotation.z=s*.45;w.castShadow=false});
g.position.set(-70+i*12,36+(i%4)*3,-78+(i%3)*14);scene.add(g);birds.push(g)}
const sparkles=[];for(let i=0;i<46;i++){const s=sph(.13,0xfff59d,(Math.random()-.5)*95,1.4+Math.random()*6,(Math.random()-.5)*95);
s.material=new THREE.MeshBasicMaterial({color:0xfff59d,transparent:true,opacity:.75});s.castShadow=false;sparkles.push(s)}
// Bunting around the plaza, but never on the south foreground chord
// (z=+11) that crossed the spawn view. Each remaining side is a fader
// group so its string and cones raycast-fade like trees/houses.
for(let s=1;s<4;s++){const a=s*Math.PI/2+Math.PI/4,b=a+Math.PI/2,pts=[];
const bg=new THREE.Group();scene.add(bg);
const p0=new THREE.Vector3(Math.cos(a)*19,12.2,Math.sin(a)*19),p1=new THREE.Vector3(Math.cos(b)*19,12.2,Math.sin(b)*19);
for(let i=0;i<=20;i++){const t=i/20,q=p0.clone().lerp(p1,t);q.y=12.2-Math.sin(t*Math.PI)*.9;pts.push(q)}
const string=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),32,.035,6),M(0xffffff,.5));
string.castShadow=false;bg.add(string);
for(let i=1;i<10;i++){const t=i/10,q=p0.clone().lerp(p1,t);
const f=cone(.32,.68,[0xff4081,0xffeb3b,0x40c4ff,0x69f0ae][i%4],q.x,11.65-Math.sin(t*Math.PI)*.9,q.z,bg);
f.rotation.x=Math.PI;f.castShadow=false}
const mid=p0.clone().add(p1).multiplyScalar(.5);
const bf=registerFader(bg,mid.x,mid.z,10.5,13);bf.points=pts.concat(pts.map(q=>new THREE.Vector3(q.x,q.y-.55,q.z)));bf.isBunting=true}
// v6.0 safety net: no mission NPC or collect/route point may ever sit
// inside a collider, even if world props move in a later version.
function ensureMissionPointsOpen(){const fix=o=>{if(blockedAt(o.x,o.z,.78)){const f=nearestFree(o.x,o.z);if(f){o.x=f[0];o.z=f[1]}}};
for(const m of MISSIONS){const ox=m.x,oz=m.z;fix(m);
for(const st of m.steps){if(st.x!==undefined){if(st.x===ox&&st.z===oz){st.x=m.x;st.z=m.z}else fix(st)}
if(st.points)st.points=st.points.map(pt=>{if(!blockedAt(pt[0],pt[1],.78))return pt;
const f=nearestFree(pt[0],pt[1]);return f||pt})}}}
ensureMissionPointsOpen();
function labelSprite(text){const cv=document.createElement('canvas');cv.width=512;cv.height=96;const x=cv.getContext('2d');
let fs=42;x.font='900 '+fs+'px Arial';
while(x.measureText(text).width>400&&fs>20){fs-=2;x.font='900 '+fs+'px Arial'}
const tw=x.measureText(text).width,pw=Math.min(472,Math.max(150,tw+64)),px=(512-pw)/2;
x.fillStyle='rgba(255,255,255,.94)';x.strokeStyle='rgba(13,42,82,.28)';x.lineWidth=4;
x.beginPath();x.roundRect(px,14,pw,68,34);x.fill();x.stroke();
x.fillStyle='#17324f';x.textAlign='center';x.textBaseline='middle';x.fillText(text,256,50);
const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;
const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthTest:true,depthWrite:false,sizeAttenuation:true}));
s.scale.set(Math.max(1.7,Math.min(3.35,pw/140)),.68,1);s.renderOrder=20;return s}
// Realistic human characters (v6.0): Microsoft Rocketbox avatars (MIT
// License, see assets/CREDITS.md) — real child / real dad / real mom with
// photographic face and clothing textures, realistic human proportions
// (child ~6 heads, adult ~7.5 heads), full skeleton with fingers, and
// motion-captured idle / walk / run / wave / cheer clips retargeted by
// bone name. No chibi, no big head, no cube/potato characters. Outfit
// variants come from hue-shifting only the saturated clothing pixels of
// the body texture (skin tones are protected), plus real accessories
// (cap, glasses, headphones, bow, backpack, scarf) attached to bones.
// v6.2: NO fallback/placeholder character is EVER shown (user report:
// bad characters appeared first, then the beautiful ones swapped in).
// All realistic player + NPC models and clips preload behind a beautiful
// opaque loading screen with progress; the Enter button stays disabled
// until every model and every character-select preview is ready, so the
// first thing seen in the city is the real characters.
THREE.Cache.enabled=true;
const charLoader=new GLTFLoader();charLoader.setMeshoptDecoder(MeshoptDecoder);
const normBone=n=>n.replace(/^Bip0\d[ _]/,'').replace(/[ _]/g,'').toLowerCase();
const MODEL_FILES=['boy1','boy2','girl1','teen-boy','teen-girl','grandma','mom','neighbor','gardener','aunt','teacher','librarian','baker','coach','mayor','dad'];
const CLIP_FILES=['f-idle','f-walk','f-run','f-wave','f-cheer','m-idle','m-walk','m-run','m-wave','m-cheer'];
// v7.9 FAST OPEN (חיים: זה בקושי נפתח): Enter unlocks as soon as the
// player + essential NPCs (Grandma, Mom, current mission character)
// are real and loaded — about 3.3MB instead of all 15.8MB. Every other
// model/clip/preview keeps loading in the background (4 at a time) and
// characters appear only as their REAL model, never a fallback. The
// big cheer clips (0.84MB) are background too; cheer falls back to
// idle until its clip arrives, then the action is added live.
const MODEL_SIZES={"boy1": 562188, "boy2": 538408, "girl1": 539348, "teen-boy": 1221824, "teen-girl": 975948, "grandma": 1057168, "mom": 1034908, "neighbor": 1071828, "gardener": 1028584, "aunt": 1094840, "teacher": 988596, "librarian": 1083648, "baker": 527644, "coach": 930664, "mayor": 811124, "dad": 866176};
const CLIP_SIZES={"f-idle": 110432, "f-walk": 46748, "f-run": 56444, "f-wave": 108096, "f-cheer": 346924, "m-idle": 113152, "m-walk": 44344, "m-run": 54548, "m-wave": 98788, "m-cheer": 496912};
let modelsReady=false,essentialReady=false,backgroundDone=false,
 loadFailed=false,loadDone=0,essentialBytesDone=0,essentialBytesTotal=1,
 essentialNpcIdx=[0,1],loadSchedulerStarted=false;
const essentialFileKeys=new Set(),loadedFileKeys=new Set(),
 pendingKids=[],liveKids=new Set();
const loadTotal=MODEL_FILES.length+CLIP_FILES.length+1; // + previews step
function canEnter(){try{return essentialReady&&player.userData.loaded&&
 essentialNpcIdx.every(i=>npcs[i]&&npcs[i].g.userData.loaded)}
 catch(e){return false}}
function updateLoadingUI(){const t=T[lang];const ready=canEnter();
  const pct=ready?100:Math.max(window.__loadPctFloor||0,Math.min(99,
   Math.round(essentialBytesDone/essentialBytesTotal*100)));
  $('loadTitle').textContent=loadFailed?t.loadError:ready?t.loadReady:t.loading;
  $('loadSub').textContent=loadFailed?t.loadErrorSub:
   ready?(backgroundDone?t.loadReadySub:t.loadEarlySub):t.loadingSub;
  $('loadFill').style.width=pct+'%';$('loadPct').textContent=pct+'%';
  $('loadRetry').textContent=t.retry;
  $('loadRetry').style.display=loadFailed?'inline-block':'none';
  $('enter').disabled=!ready;
  $('enter').textContent=ready?t.enter:t.loadingEnter}
function noteFileLoaded(key){if(loadedFileKeys.has(key))return;
 loadedFileKeys.add(key);
 loadDone=Math.min(loadTotal,loadedFileKeys.size+(backgroundDone?1:0));
 if(essentialFileKeys.has(key))essentialBytesDone+=
  (key[0]==='m'?MODEL_SIZES[key.slice(2)]:CLIP_SIZES[key.slice(2)])||0;
 updateLoadingUI()}
const modelPromises={},modelTemplates={},clipPromises={},clipCache={};
function loadModelFile(name){
  if(!modelPromises[name])modelPromises[name]=
   charLoader.loadAsync('assets/characters/'+name+'.glb')
    .then(g=>{modelTemplates[name]=g.scene;noteFileLoaded('m:'+name);
     return g.scene})
    .catch(e=>{delete modelPromises[name];throw e});
  return modelPromises[name]}
function loadClipFile(name){
  if(!clipPromises[name])clipPromises[name]=
   charLoader.loadAsync('assets/anim/'+name+'.glb')
    .then(g=>{const clip=g.animations[0];clipCache[name]=clip;
     noteFileLoaded('c:'+name);
     const act=name.slice(2);
     liveKids.forEach(k=>{const u=k.userData;
      if(u.loaded&&u.addAction&&!u.actions[act]&&
       (u.cfg.girl?'f':'m')===name[0])u.addAction(act,clip)});
     return clip})
    .catch(e=>{delete clipPromises[name];throw e});
  return clipPromises[name]}
function hueShiftTexture(tex,deg){
  const img=tex.image;if(!img||!img.width)return tex;
  const cv=document.createElement('canvas');cv.width=img.width;cv.height=img.height;
  const x=cv.getContext('2d');x.drawImage(img,0,0);
  let data;try{data=x.getImageData(0,0,cv.width,cv.height)}catch(e){return tex}
  const px=data.data,shift=deg/360;
  for(let i=0;i<px.length;i+=4){
    const r=px[i]/255,g=px[i+1]/255,b=px[i+2]/255;
    const mx=Math.max(r,g,b),mn=Math.min(r,g,b),df=mx-mn;
    if(df<.2||mx<.08)continue; // neutrals stay
    let h;if(mx===r)h=((g-b)/df)%6;else if(mx===g)h=(b-r)/df+2;else h=(r-g)/df+4;
    h/=6;if(h<0)h+=1;
    // v7.1 protect skin AND hair: warm hues (red/brown/blonde) at
    // natural saturation/value are never hue-shifted, so clothing
    // variants cannot turn hair pink/red. Only strongly saturated
    // warm clothing (df/mx>=.72 and bright) still shifts.
    if(h<.16&&r>=g&&g>=b&&!(df/mx>=.72&&mx>.55))continue;
    if(h>.02&&h<.14&&df/mx<.55)continue;
    h=(h+shift)%1;if(h<0)h+=1;
    const s=df/mx,v=mx,c=v*s,xx=c*(1-Math.abs((h*6)%2-1)),m=v-c;
    let rr,gg,bb;const seg=Math.floor(h*6)%6;
    if(seg===0){rr=c;gg=xx;bb=0}else if(seg===1){rr=xx;gg=c;bb=0}
    else if(seg===2){rr=0;gg=c;bb=xx}else if(seg===3){rr=0;gg=xx;bb=c}
    else if(seg===4){rr=xx;gg=0;bb=c}else{rr=c;gg=0;bb=xx}
    px[i]=(rr+m)*255;px[i+1]=(gg+m)*255;px[i+2]=(bb+m)*255}
  x.putImageData(data,0,0);
  const t=new THREE.CanvasTexture(cv);
  t.colorSpace=tex.colorSpace;t.flipY=tex.flipY;t.wrapS=tex.wrapS;t.wrapT=tex.wrapT;
  t.anisotropy=8;return t}

function fabricTexture(base,dot){const cv=document.createElement('canvas');cv.width=cv.height=256;const x=cv.getContext('2d');
x.fillStyle='#'+new THREE.Color(base).getHexString();x.fillRect(0,0,256,256);
for(let i=0;i<90;i++){const px=(i*47)%256,py=(i*83)%256;x.fillStyle=i%3?'rgba(255,255,255,.55)':'#'+new THREE.Color(dot).getHexString();
for(let p=0;p<5;p++){const a=p/5*Math.PI*2;x.beginPath();x.arc(px+Math.cos(a)*5,py+Math.sin(a)*5,4.2,0,7);x.fill()}
x.fillStyle='#ffd54f';x.beginPath();x.arc(px,py,3,0,7);x.fill()}
const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(3,2);t.anisotropy=8;return t}
function attachToBone(model,bone,build){
  model.updateMatrixWorld(true);
  const g=new THREE.Group();bone.add(g);
  const wp=new THREE.Vector3(),wq=new THREE.Quaternion(),ws=new THREE.Vector3();
  bone.matrixWorld.decompose(wp,wq,ws);
  g.quaternion.copy(wq.invert()); // prop axes = model axes
  const ps=model.userData.propScale||1;
  g.scale.set(ps/ws.x,ps/ws.y,ps/ws.z); // prop units = native metres, scaled with the body
  build(g);return g}
function addCharProps(model,cfg){
  const B={};model.traverse(o=>{if(o.isBone)B[normBone(o.name)]=o});
  const head=B.head,neck=B.neck,spine=B.spine2||B.spine1;
  const mat=(c,r=.55)=>new THREE.MeshStandardMaterial({color:c,roughness:r});
  const ball=(r,c,x,y,z,parent,sx=1,sy=1,sz=1)=>{const m=new THREE.Mesh(
    new THREE.SphereGeometry(r,24,18),mat(c));m.position.set(x,y,z);
    m.scale.set(sx,sy,sz);m.castShadow=true;parent.add(m);return m};
  const tor=(r,t,c,x,y,z,parent,arc)=>{const m=new THREE.Mesh(
    new THREE.TorusGeometry(r,t,10,28,arc),mat(c,.5));m.position.set(x,y,z);
    m.castShadow=true;parent.add(m);return m};
  const cap3=(r,len,c,x,y,z,parent,rx=0,rz=0)=>{const m=new THREE.Mesh(
    new THREE.CapsuleGeometry(r,len,4,10),mat(c,.5));m.position.set(x,y,z);
    m.rotation.x=rx;m.rotation.z=rz;m.castShadow=true;parent.add(m);return m};
  const acc=cfg.acc;
  // v9.4 age look: younger = relatively bigger head (cute), older = natural
  if(head&&cfg.headScale)head.scale.multiplyScalar(cfg.headScale);

  // v7.5 modest clothing (חיים: דמויות צנועות יותר, ראש ובגדים):
  // overlay garments on EVERY character (selectable kids, teen,
  // player, all NPCs) — long sleeves to the wrist, shoulder caps,
  // high collar + chest panel (no exposed shoulders/neckline/
  // midriff), tunic hem over the hips, long pants to the ankle,
  // and for girls/women a skirt below the knee over leggings.
  // Girls/women: beautiful simple hair, no head covering (v10.0).
  // No religious markers (no kippah/tefillin/hijab) — universal.
  const modestAdult=!['boy1','boy2','girl1'].includes(cfg.model);
  const mScale=modestAdult?1:.78;
  const shirtC=cfg.shirt||0x4a7a9c,pantsC=cfg.pants||0x37474f;
  const limbLen=(bone,child)=>{const c=bone&&bone.children.find(
    o=>normBone(o.name)===child);return c?c.position.length():.24};
  const limbTube=(bone,child,r,color,cover=1)=>{
    if(!bone)return;const len=limbLen(bone,child)*cover;
    const m=new THREE.Mesh(new THREE.CapsuleGeometry(r,Math.max(.02,len-r*1.2),4,12),
      mat(color,.72));
    m.name='modestGarment';m.rotation.z=-Math.PI/2;
    m.position.set(len/2,0,0);m.castShadow=true;bone.add(m)};
  ['l','r'].forEach(s=>{
    // long sleeves: upper arm + forearm to the wrist
    limbTube(B[s+'upperarm'],s+'forearm',.058*mScale,shirtC,1.02);
    limbTube(B[s+'forearm'],s+'hand',.047*mScale,shirtC,.96);
    // shoulder cap: shoulders fully covered
    if(B[s+'upperarm']){const cap=new THREE.Mesh(
      new THREE.SphereGeometry(.072*mScale,20,14),mat(shirtC,.72));
      cap.name='modestGarment';cap.castShadow=true;B[s+'upperarm'].add(cap)}
    // long pants / leggings to the ankle (below-knee coverage)
    limbTube(B[s+'thigh'],s+'calf',.098*mScale,pantsC,1.04);
    limbTube(B[s+'calf'],s+'foot',.076*mScale,pantsC,.98)});
  // v9.4 concept outfit: full colourful tunic over the torso (not
  // just sleeves), belt and a gold heart — like the concept sheets.
  if(B.spine)attachToBone(model,B.spine,g=>{
    const tunic=new THREE.Mesh(new THREE.CylinderGeometry(.150*mScale,.195*mScale,.54*mScale,30,1,true),
      new THREE.MeshStandardMaterial({map:fabricTexture(shirtC,0xffffff),roughness:.66,side:THREE.DoubleSide}));
    tunic.name='conceptTunic';tunic.position.y=.10*mScale;tunic.castShadow=true;g.add(tunic);
    const belt=tor(.182*mScale,.024*mScale,0x6d4c2f,0,-.10*mScale,0,g);belt.name='conceptBelt';belt.rotation.x=Math.PI/2;
    const buckle=ball(.030*mScale,0xffd54f,0,-.10*mScale,.182*mScale,g,1.25,.85,.4);buckle.name='beltBuckle';
    const heart=ball(.052*mScale,0xffd54f,-.075*mScale,.22*mScale,.150*mScale,g,1,1.12,.45);heart.name='goldHeartBadge';
    // white collar, button row and pocket — storybook outfit detail
    const col=tor(.085*mScale,.026*mScale,0xffffff,0,.365*mScale,.01*mScale,g);col.name='whiteCollar';col.rotation.x=Math.PI/2.1;
    for(let i=0;i<4;i++){const btn=ball(.014*mScale,0xffffff,0,(.30-i*.11)*mScale,.168*mScale,g,1,1,.5);btn.name='tunicButton'}
    const pocket=ball(.045*mScale,0xffffff,.085*mScale,.05*mScale,.165*mScale,g,1.15,.9,.35);pocket.name='tunicPocket';
    const scarf=tor(.095*mScale,.030*mScale,cfg.girl?0xff8fab:0xffca28,0,.335*mScale,.02*mScale,g);scarf.name='colourScarf';scarf.rotation.x=Math.PI/2.15;
    const scarfTail=ball(.040*mScale,cfg.girl?0xff8fab:0xffca28,.085*mScale,.16*mScale,.150*mScale,g,.75,1.9,.42);scarfTail.name='colourScarfTail';scarfTail.rotation.z=-.15});
  const spineB=B.spine,spine2B=B.spine2||B.spine1;
  if(spine2B)attachToBone(model,spine2B,g=>{
    // chest panel: high, modest neckline, no exposed midriff
    const chest=ball(.125*mScale,shirtC,0,.01,.04*mScale,g,1.3,1.35,.45);
    chest.name='modestGarment'});
  if(neck)attachToBone(model,neck,g=>{
    const collar=tor(.072*mScale,.03*mScale,shirtC,0,.015,0,g);
    collar.name='modestGarment';collar.rotation.x=Math.PI/2.15});
  if(spineB)attachToBone(model,spineB,g=>{
    // tunic hem over hips for everyone
    const hem=new THREE.Mesh(new THREE.CylinderGeometry(
      .155*mScale,.185*mScale,.24*mScale,24,1,true),
      new THREE.MeshStandardMaterial({color:shirtC,roughness:.75,side:THREE.DoubleSide}));
    hem.name='modestGarment';hem.position.y=-.07*mScale;
    hem.castShadow=true;g.add(hem);
    if(cfg.girl){
      // skirt below the knee over leggings
      const skirt=new THREE.Mesh(new THREE.CylinderGeometry(
        .185*mScale,.295*mScale,.62*mScale,36,1,true),
        new THREE.MeshStandardMaterial({map:fabricTexture(pantsC,0xff8fab),roughness:.82,side:THREE.DoubleSide}));
      skirt.name='modestSkirtBelowKnee';skirt.position.y=-.35*mScale;
      skirt.castShadow=true;g.add(skirt);
      const skirt2=new THREE.Mesh(new THREE.CylinderGeometry(
        .16*mScale,.235*mScale,.38*mScale,36,1,true),
        new THREE.MeshStandardMaterial({map:fabricTexture(0xffffff,pantsC),roughness:.85,side:THREE.DoubleSide,transparent:true,opacity:.92}));
      skirt2.name='floralSkirtLayer';skirt2.position.y=-.28*mScale;skirt2.castShadow=true;g.add(skirt2);
      const hem2=tor(.29*mScale,.016*mScale,0xffffff,0,-.655*mScale,0,g);hem2.name='skirtHem';hem2.rotation.x=Math.PI/2;}});
  // v10.0 beautiful simple hair for EVERY girl/woman (חיים: את
  // הכיסוי ראש של הבנות תוריד, אני רוצה שיהיה שיער יפה פשוט):
  // flowing hair dome + long side/back strands in her own hair
  // colour, face fully open. Modest clothing stays (long sleeves,
  // long skirt below the knee); boys/men keep colorful caps.
  if(head&&cfg.girl)attachToBone(model,head,g=>{
    const hairC=new THREE.Color(cfg.hair||'#6d4c2f').getHex();
    const hs=(modestAdult?1.07:1)*(cfg.headScale||1);
    const dome=ball(.114*hs,hairC,0,.122*hs,-.034*hs,g,.98,.94,1.04);
    dome.name='beautifulHair';
    const fringe=ball(.098*hs,hairC,0,.148*hs,.052*hs,g,1,.55,.72);
    fringe.name='beautifulHairFringe';
    [-1,1].forEach(sd=>{
      const side=ball(.050*hs,hairC,sd*.100*hs,-.045*hs,-.010*hs,g,.55,2.1,.95);
      side.name='beautifulHairSide';side.rotation.z=sd*.07;
      const wave=ball(.040*hs,hairC,sd*.088*hs,-.175*hs,.028*hs,g,.6,1.5,.8);
      wave.name='beautifulHairWave'});
    const back=ball(.102*hs,hairC,0,-.075*hs,-.088*hs,g,.97,1.85,.5);
    back.name='beautifulHairBack';
    const shine=ball(.070*hs,0xffffff,0,.185*hs,-.01*hs,g,1,.35,.8);
    shine.name='hairShine';shine.material.transparent=true;shine.material.opacity=.28});
  // v7.6 boys' hat (חיים: תשים איזה כובע לבנים): a nice neat cap
  // for EVERY boy/man — selectable boys, teen boy, player and all
  // male NPCs. Attached to the head bone, so it fits the head and
  // follows every animation (walk/run/wave/cheer). Girls/women wear beautiful simple hair (v10.0). Modest and tidy, no religious marker.
  if(head)attachToBone(model,head,g=>{
    const hatC=cfg.hat||cfg.cover||cfg.shirt||0x1e5aa8; // כובע טיולים כמו בתמונות הייחוס; לבנות השיער היפה גולש מתחתיו
    const hs=(modestAdult?1.07:1)*(cfg.headScale||1)*(cfg.hatScale||1); // v9.4 big concept cap, huge at age 5
    const dome=ball(.102*hs,hatC,0,.130*hs,-.014,g,.96,.72,1.02);
    dome.name='boyCap';
    const band=tor(.098*hs,.015*hs,hatC,0,.090*hs,-.008,g);
    band.name='boyCap';band.rotation.x=Math.PI/2;band.scale.set(1,1.06,1);
    const brim=ball(.088*hs,hatC,0,.086*hs,.142*hs,g,.82,.13,.95);
    brim.name='boyCapBrim';brim.rotation.x=.10;
    const btn=ball(.019*hs,0xffd54f,0,.200*hs,-.014,g);
    btn.name='boyCap';
    [0xff5252,0xffca28,0x35c759,0x2196f3,0xab47bc].forEach((pc,i)=>{const panel=ball(.052*hs,pc,(i-2)*.042*hs,.182*hs,.030*hs,g,.78,.46,1.25);panel.name='colorfulCapPanel'});
    const badge=ball(.023*hs,0xffd54f,0,.128*hs,.092*hs,g,1,1,.45);
    badge.name='boyCapBadge'});

  // v9.5 CONCEPT FACE (חיים: תנסה עוד לשפר את הדמויות, כמו
  // תמונות הקונספט) — much bigger shiny eyes with lashes, thick
  // brows, small nose, wide lips smile, huge rosy cheeks, ears and
  // puffy curly hair fringe on every character.
  if(head)attachToBone(model,head,g=>{const hs=(modestAdult?1.07:1)*(cfg.headScale||1);
    const hairC=new THREE.Color(cfg.hair||'#4a2c14').getHex();
    const skinC=new THREE.Color(cfg.skin||'#f2c79b').getHex();
    [-1,1].forEach(sd=>{const ck=cfg.cheek||1;
      const ear=ball(.026*hs,skinC,sd*.104*hs,.045*hs,.005*hs,g,.45,1,.75);ear.name='ear';
      const ch=ball(.030*hs*Math.min(1.25,ck),0xff7d9c,sd*.078*hs,.002*hs,.080*hs,g,1.05,.8,.3);ch.name='rosyCheek';ch.material.transparent=true;ch.material.opacity=.72;
      const white=ball(.034*hs,0xffffff,sd*.041*hs,.074*hs,.098*hs,g,1,1.3,.55);white.name='bigEyeWhite';white.material=new THREE.MeshBasicMaterial({color:0xffffff});
      const iris=ball(.021*hs,new THREE.Color(cfg.eye||'#5b3a1e').getHex(),sd*.041*hs,.072*hs,.116*hs,g,1,1.25,.5);iris.name='bigEyeIris';iris.material=new THREE.MeshBasicMaterial({color:new THREE.Color(cfg.eye||'#5b3a1e')});
      const pupil=ball(.010*hs,0x1a1008,sd*.040*hs,.070*hs,.122*hs,g,1,1.25,.5);pupil.name='bigEyePupil';pupil.material=new THREE.MeshBasicMaterial({color:0x1a1008});
      const shine=ball(.006*hs,0xffffff,sd*.034*hs,.082*hs,.128*hs,g);shine.name='eyeShine';shine.material=new THREE.MeshBasicMaterial({color:0xffffff});
      const shine2=ball(.0035*hs,0xffffff,sd*.047*hs,.058*hs,.128*hs,g);shine2.name='eyeShine2';shine2.material=new THREE.MeshBasicMaterial({color:0xffffff});
      // eyelashes: three little strokes over each eye
      for(let i=-1;i<=1;i++){const lash=cap3(.0032*hs,.016*hs,0x2a1a10,sd*.040*hs+i*.020*hs,.108*hs,.108*hs,g,.5,(sd*i)*.55);lash.name='eyelash'}
      const brow=tor(.026*hs,.006*hs,hairC,sd*.040*hs,.112*hs,.104*hs,g,Math.PI);brow.name='brow';brow.scale.set(1.15,.6,1);
      // puffy curly fringe + side curls
      for(let i=0;i<3;i++){const curl=ball((.034-i*.004)*hs,hairC,sd*(.018+i*.034)*hs,(.140-i*.012)*hs,(.078-i*.016)*hs,g,1.1,.9,.9);curl.name='curlyHair'}
      const side=ball(.032*hs,hairC,sd*.096*hs,.085*hs,.030*hs,g,.7,1.25,.85);side.name='sideCurl'});
    const smile=tor(.040*hs,.008*hs,0xc2185b,0,.004*hs,.100*hs,g,Math.PI);smile.name='smileLips';smile.rotation.z=Math.PI;smile.scale.set(1.15,.85,1);
    const lipTop=ball(.020*hs,0xe85d84,0,.012*hs,.104*hs,g,1.5,.45,.4);lipTop.name='upperLip';
    const teeth=ball(.018*hs,0xffffff,0,-.002*hs,.102*hs,g,1.35,.5,.35);teeth.name='smileTeeth';teeth.material=new THREE.MeshBasicMaterial({color:0xffffff});
    const nose=ball(.011*hs,0xe8a87c,0,.040*hs,.114*hs,g,.85,1.1,.65);nose.name='nose'});
  if(head&&acc==='helmet')attachToBone(model,head,g=>{
    const hs=(modestAdult?1.07:1)*(cfg.headScale||1)*1.18;
    const dome=ball(.118*hs,0xffd54f,0,.105*hs,-.01,g,1,.82,1.05);dome.name='bikeHelmet';
    const stripe=ball(.05*hs,0xe53935,0,.165*hs,-.01,g,.55,.5,1.9);stripe.name='bikeHelmetStripe';
    [-1,1].forEach(s=>cap3(.006*hs,.09*hs,0x37474f,s*.085*hs,.0,.03,g))});
  if(head&&acc==='bow'&&cfg.ageYears<=7)attachToBone(model,head,g=>{
    const hs=(cfg.headScale||1)*1.15;
    [-1,1].forEach(s=>{const w=ball(.038*hs,0xff4081,.05+s*.042*hs,.20*hs,.02,g,1.35,.8,.55);w.name='hugeBow';w.rotation.z=s*.5});
    ball(.02*hs,0xffd54f,.05,.20*hs,.05,g)});
  if(head&&(acc==='glasses'||cfg.glasses))attachToBone(model,head,g=>{
    [-1,1].forEach(s=>{const gl=tor(.03,.0035,0x37474f,s*.036,.062,.1,g);
      gl.scale.set(1.3,1,1);
      cap3(.0028,.1,0x37474f,s*.078,.072,.048,g,Math.PI/2)});
    cap3(.0028,.028,0x37474f,0,.07,.102,g,0,Math.PI/2)});
  if(head&&acc==='headphones')attachToBone(model,head,g=>{
    tor(.108,.013,0x263238,0,.075,0,g,Math.PI);
    [-1,1].forEach(s=>ball(.042,0x9c27b0,s*.108,.055,0,g,.55,1.1,.95))});
  if(head&&acc==='bow')attachToBone(model,head,g=>{
    [-1,1].forEach(s=>{const w=ball(.033,0xff4081,.068+s*.033,.185,.045,g,1.3,.75,.55);
      w.rotation.z=s*.5});
    ball(.017,0xffd54f,.068,.185,.07,g)});
  if(head&&acc==='flower')attachToBone(model,head,g=>{
    for(let i=0;i<5;i++){const a=i/5*Math.PI*2;
      ball(.02,0xff8fb3,.075+Math.cos(a)*.026,.17+Math.sin(a)*.026,.055,g,1,1,.55)}
    ball(.017,0xffd54f,.075,.17,.072,g)});
  if(head&&acc==='headband')attachToBone(model,head,g=>{
    const hb=tor(.102,.011,0x00bcd4,0,.085,.005,g,Math.PI);hb.rotation.y=Math.PI/2;
    ball(.02,0xffd54f,.09,.16,.04,g)});
  if(head&&acc==='clip')attachToBone(model,head,g=>{
    ball(.028,0x40c4ff,-.075,.15,.07,g,1.4,.55,.5);
    ball(.016,0xffd54f,-.075,.15,.09,g)});
  // Noam's star is the gold badge on his cap (v7.6).
  if(spine&&cfg.pack)attachToBone(model,spine,g=>{
    const pk=(cfg.packScale||1)*1.18;const bp=ball(.15*pk,cfg.pack,0,-.02,-.22,g,.95,1.35,.62);bp.name='bigTravelBackpack';
    ball(.09*pk,0xffffff,0,.10,-.34,g,.8,.7,.35).name='backpackPocket';
    ball(.082,0xffffff,0,-.15,-.28,g,.95,.85,.38);
    [-1,1].forEach(s=>{const st=tor(.115,.016,cfg.pack,s*.1,.02,-.09,g,Math.PI);
      st.rotation.set(.3,s*.4,s*2.2)})});
  // v9.5 colourful shoes with white soles + side satchel with heart
  ['l','r'].forEach(sd=>{if(B[sd+'foot'])attachToBone(model,B[sd+'foot'],g=>{
    const shoe=ball(.055*mScale,cfg.shoe||0xff5252,0,-.035*mScale,.055*mScale,g,.95,.62,1.85);shoe.name='colourShoe';
    const sole=ball(.056*mScale,0xffffff,0,-.062*mScale,.055*mScale,g,1,.30,1.9);sole.name='shoeSole';
    const toe=ball(.034*mScale,0xffffff,0,-.038*mScale,.145*mScale,g,.95,.6,.7);toe.name='shoeToe'})});
  if(spine)attachToBone(model,spine,g=>{
    const bag=ball(.085*mScale,cfg.pack||0xff8fab,.205*mScale,-.16*mScale,.02*mScale,g,.55,1.05,1.25);bag.name='sideSatchel';
    const flap=ball(.060*mScale,0xffffff,.225*mScale,-.10*mScale,.02*mScale,g,.4,.7,1.1);flap.name='satchelFlap';
    const bh=ball(.028*mScale,0xff4081,.245*mScale,-.17*mScale,.02*mScale,g,.4,1,1);bh.name='satchelHeart';
    const strap=tor(.20*mScale,.014*mScale,0x8d6e63,.02*mScale,.10*mScale,0,g,Math.PI);strap.name='satchelStrap';strap.rotation.z=-.7});
  if(neck&&cfg.scarf)attachToBone(model,neck,g=>{
    const sc=tor(.078,.03,cfg.scarf,0,0,0,g);sc.rotation.x=Math.PI/2.15;
    ball(.045,cfg.scarf,.065,-.18,.11,g,.8,1.7,.5)});
  return B}
// Build a character ONLY from its real preloaded model. Templates are
// cached and cloned (SkeletonUtils), so switching character, growing
// into the teen model and resetting are instant — no empty or bad
// character ever appears in the world.
function buildRealistic(g,cfg,height,template,clips){
  const u=g.userData;
  const model=SkeletonUtils.clone(template);
  // Clone every material per character so camera-proximity fading one
  // NPC can never fade (or tint) another character sharing the template.
  model.traverse(o=>{if(o.isMesh){o.castShadow=true;o.frustumCulled=false;
    if(o.material){o.material=o.material.clone();
      if(cfg.hue&&o.material.name.includes('body')&&o.material.map){
        o.material.map=hueShiftTexture(o.material.map,cfg.hue)}
      // v7.1: slightly cool, desaturating tint on head/hair-card
      // materials reduces pink/red hair artifacts under warm sun.
      if(o.material.name.includes('head')||o.material.name.includes('opacity')){
        o.material.color=new THREE.Color(cfg.greyHead?0xa8adb8:0xe9eef2);
        if('roughness' in o.material)o.material.roughness=1}
      if(cfg.greyHead&&o.material.name.includes('head'))
        o.material.color=new THREE.Color(0xa8adb8);
      // v7.8 younger adults: soft warm youthful face tint
      // (women like young women, men like young fathers)
      if(cfg.young&&o.material.name.includes('head')){
        o.material.color=new THREE.Color(0xfff1e6);
        if('roughness' in o.material)o.material.roughness=.85}
      o.material.needsUpdate=true}}});
  model.scale.set(1,1,1);model.position.set(0,0,0);
  g.add(model);u.model=model;
  const boneByNorm={};
  model.traverse(o=>{if(o.isBone)boneByNorm[normBone(o.name)]=o.name});
  u.mixer=new THREE.AnimationMixer(model);
  const addAction=(name,clip)=>{
    if(!clip)return;
    const anim=clip.clone();
    anim.tracks=anim.tracks.filter(tr=>{
      const dot=tr.name.lastIndexOf('.');
      const target=boneByNorm[normBone(tr.name.slice(0,dot))];
      if(!target)return false;
      tr.name=target+'.'+tr.name.slice(dot+1);return true});
    const action=u.mixer.clipAction(anim);
    action.enabled=true;u.actions[name]=action};
  u.addAction=addAction;liveKids.add(g);
  addAction('idle',clips.idle);addAction('walk',clips.walk);
  addAction('run',clips.run);addAction('wave',clips.wave);
  addAction('cheer',clips.cheer);
  // v6.3 ROOT-CAUSE FIX (giant floating adults): Box3.setFromObject on
  // an unposed skinned clone returned a ~0.5-unit box (cached skeleton
  // bounding box, stale matrices), so adults were scaled x6.6 to ~11
  // units tall -- 3x a house -- with feet floating metres up. Now the
  // idle pose is applied first, matrices/skeleton updated, and the
  // PRECISE skinned-vertex box measured; the model is scaled so its
  // real height equals the target and its feet sit exactly at y=0.
  if(u.actions.idle){u.actions.idle.reset();u.actions.idle.play()}
  u.mixer.update(0);
  g.updateMatrixWorld(true);
  model.traverse(o=>{if(o.isSkinnedMesh&&o.skeleton)o.skeleton.update()});
  const bb=new THREE.Box3().setFromObject(model,true);
  const nativeH=Math.max(.5,bb.max.y-bb.min.y);
  const k=height/nativeH;
  // Box centre/feet relative to the group origin, in group-local axes.
  const rel=new THREE.Vector3((bb.min.x+bb.max.x)/2-g.position.x,
    bb.min.y-g.position.y,(bb.min.z+bb.max.z)/2-g.position.z);
  const cs=Math.cos(-g.rotation.y),sn=Math.sin(-g.rotation.y);
  const cx=cs*rel.x+sn*rel.z,cz=-sn*rel.x+cs*rel.z;
  // v7.1 fuller, rounder bodies — more noticeable (חיים: לא רזות
  // שדופות, שייראו אמיתיות): body/limb width scale x1.22-1.28
  // varying per character (clamped so every character, incl. the
  // slimmer cfg.width variants, lands in that range), depth nearly
  // as much so limbs/torso gain real volume, height unchanged,
  // feet still exactly grounded; natural, no caricature/distortion.
  const nameSeed=[...(cfg.name||cfg.model||'')].reduce((a,c)=>a+c.charCodeAt(0),0);
  const fullX=cfg.full||(1.22+(nameSeed%4)*.02); // 1.22..1.28
  const widthX=cfg.ageLook?cfg.full:Math.max(1.22,Math.min(1.28,(cfg.width||1)*fullX));
  const fullZ=1+(widthX-1)*.88; // depth slightly less than width
  model.scale.set(k*widthX,k,k*fullZ);
  model.position.set(-cx*k*widthX,-rel.y*k,-cz*k*fullZ);
  u.fullX=widthX;u.fullZ=fullZ;
  u.modelScale=k;u.nativeHeight=nativeH;
  u.modelBase={x:model.position.x,y:model.position.y,z:model.position.z};
  u.measuredHeight=nativeH*k;u.feetY=0;
  model.userData.propScale=k*1.13; // accessories fit fuller body
  u.bones=addCharProps(model,cfg);
  u.materials=[];model.traverse(o=>{if(o.isMesh&&o.material&&
    !u.materials.includes(o.material))u.materials.push(o.material)});
  u.fadeOpacity=1;
  u.loaded=true;g.visible=true;model.visible=true;
  const mode=u.mode;u.mode=null;setCharMode(g,mode||'idle',u.speed);
  if(u.onLoad)u.onLoad()}
function activateKid(entry){
  const{g,cfg,height,sex}=entry,u=g.userData;
  if(entry.activated||u.loaded)return;entry.activated=true;
  Promise.all([loadModelFile(cfg.model),loadClipFile(sex+'-idle')])
  .then(([template,idle])=>{
    if(!u.loaded)buildRealistic(g,cfg,height,template,
     {idle,walk:clipCache[sex+'-walk'],run:clipCache[sex+'-run'],
      wave:clipCache[sex+'-wave'],cheer:clipCache[sex+'-cheer']});
    updateLoadingUI()})
  .catch(()=>{entry.activated=false;
    if(entry.essential||!essentialReady){loadFailed=true;updateLoadingUI()}
    else setTimeout(()=>activateKid(entry),4000)})}
function makeKid(cfg,height=3.3){
  const g=new THREE.Group();
  const u=g.userData;
  u.cfg=cfg;u.height=height;u.mode='idle';u.speed=1;u.mixer=null;
  u.actions={};u.bones={};u.loaded=false;u.phase=Math.random()*4;
  if(!cfg.model)return g;
  const sex=cfg.girl?'f':'m';
  const cachedClips={};let allCached=!!modelTemplates[cfg.model];
  ['idle','walk','run','wave','cheer'].forEach(n=>{
    cachedClips[n]=clipCache[sex+'-'+n]});
  if(!cachedClips.idle)allCached=false;
  if(allCached){buildRealistic(g,cfg,height,modelTemplates[cfg.model],cachedClips);return g}
  // Not ready yet: the group stays EMPTY (never a substitute
  // character) and fills in only with its real model. Before the
  // scheduler starts, kids queue so essential characters load first
  // instead of all 16 models fighting for bandwidth at once.
  const entry={g,cfg,height,sex,essential:false,activated:false};
  u.loadEntry=entry;pendingKids.push(entry);
  if(loadSchedulerStarted)activateKid(entry);
  return g}
function setCharMode(g,mode,speed=1){
  const u=g.userData;if(!u)return;
  u.speed=speed;
  if(u.mode===mode)return;
  const prev=u.actions[u.mode],next=u.actions[mode]||u.actions.idle;
  u.mode=mode;
  if(!next)return;
  next.reset();next.setLoop(THREE.LoopRepeat,Infinity);
  next.fadeIn(.22);next.play();
  if(prev&&prev!==next)prev.fadeOut(.22)}
// Per-frame: advance the motion-capture mixer at a speed matched to the
// ground movement, and apply Grandma's gentle stoop after the clip.
function animateKid(g,t,dt){
  const u=g.userData;if(!u)return;
  if(u.mixer){
    const rate=u.mode==='walk'?THREE.MathUtils.clamp(u.speed/3.4,.7,1.7):
      u.mode==='run'?THREE.MathUtils.clamp(u.speed/6.2,.8,1.6):1;
    u.mixer.update(dt*rate);
    if(g===player&&bikeState&&bikeState.riding)applyBikePose(g);
    if(u.cfg&&u.cfg.stoop&&u.bones.spine1){
      u.bones.spine1.rotation.x+=.2;
      if(u.bones.spine2)u.bones.spine2.rotation.x+=.14;
      if(u.bones.neck)u.bones.neck.rotation.x-=.2}}}
// ---- Character animations (חיים 22/12/2026): wave / dance / hug /
// joy-jump / clap / bow ON the built characters themselves, big and
// clearly visible: real wave+cheer motion-capture clips plus a big
// procedural spin/bounce/lean of the whole model, a large emoji
// bubble over the head and rising hearts. Never a tiny side effect.
const EMOTES={
 wave:{clip:'wave',dur:2.4,icon:'👋'},
 dance:{clip:'cheer',dur:3.2,icon:'💃🕺'},
 hug:{clip:'cheer',dur:2.6,icon:'🤗💛'},
 joy:{clip:'cheer',dur:2.2,icon:'🎉💛'},
 clap:{clip:'wave',dur:2.4,icon:'👏👏'},
 bow:{clip:'idle',dur:2.2,icon:'🙏💛'}};
function emoteHearts(g,n=14){
 for(let i=0;i<n;i++){
  const h=sph(.10+Math.random()*.06,[0xff4081,0xffd54f,0xff8a80,0x69f0ae][i%4],
   g.position.x+(Math.random()-.5)*1.8,(g.userData.height||3)*.55+Math.random()*1.6,
   g.position.z+(Math.random()-.5)*1.8);
  h.material=new THREE.MeshBasicMaterial({color:h.material.color});
  const t0=performance.now();
  const rise=setInterval(()=>{h.position.y+=.09;
   h.scale.setScalar(1+Math.sin((performance.now()-t0)/180)*.25);
   if(performance.now()-t0>1900){clearInterval(rise);scene.remove(h)}},50)}}
function emoteBubbleSprite(icon){
 const cv=document.createElement('canvas');cv.width=cv.height=256;
 const x=cv.getContext('2d');
 x.beginPath();x.arc(128,118,104,0,7);
 x.fillStyle='rgba(255,255,255,.96)';x.fill();
 x.lineWidth=10;x.strokeStyle='#ffb300';x.stroke();
 x.beginPath();x.moveTo(104,208);x.lineTo(128,248);x.lineTo(152,208);
 x.closePath();x.fillStyle='rgba(255,255,255,.96)';x.fill();
 x.font='104px Arial';x.textAlign='center';x.textBaseline='middle';
 x.fillText(icon,128,124);
 const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;
 const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false}));
 sp.scale.set(.72,.72,1);sp.renderOrder=30;return sp}
function playEmote(g,kind,target){
 if(!g||!g.userData||!EMOTES[kind])return false;
 const u=g.userData,def=EMOTES[kind];
 if(target)g.rotation.y=Math.atan2(target.position.x-g.position.x,
  target.position.z-g.position.z);
 u.emote={kind,t:0,dur:def.dur,target:target||null};
 if(u.conceptBubble)u.conceptBubble.visible=false;
 if(typeof player!=='undefined'&&g===player&&typeof playerLabel!=='undefined'&&playerLabel)playerLabel.visible=false;
 setCharMode(g,def.clip,1);
 if(u.emoteBubble)g.remove(u.emoteBubble);
 const bub=emoteBubbleSprite(def.icon);
 bub.position.set(.82,(u.height||3)+.38,0);
 g.add(bub);u.emoteBubble=bub;
 if(kind==='dance'||kind==='joy'||kind==='hug')emoteHearts(g,kind==='hug'?18:14);
 return true}
function emoteActive(g){return !!(g&&g.userData&&g.userData.emote)}
function updateEmote(g,dt){
 const u=g.userData;if(!u||!u.emote)return;
 const e=u.emote;e.t+=dt;
 const k=Math.min(1,e.t/e.dur),env=Math.sin(k*Math.PI); // in-out
 const m=u.model,base=u.modelBase;
 if(m&&base){
  m.position.set(base.x,base.y,base.z);
  m.rotation.set(0,0,0);
  if(e.kind==='dance'){ // big happy spin + bounce, whole character
   m.rotation.y=Math.sin(e.t*5.2)*.85*env;
   m.position.y=base.y+Math.abs(Math.sin(e.t*6.5))*.42*env;
   m.rotation.z=Math.sin(e.t*6.5)*.13*env}
  else if(e.kind==='joy'){ // joy jump with hearts
   m.position.y=base.y+Math.abs(Math.sin(e.t*5.5))*.75*env;
   m.rotation.y=Math.sin(e.t*5.5)*.3*env}
  else if(e.kind==='hug'){ // lean in warmly toward the other
   m.rotation.x=.34*env;
   m.position.y=base.y+Math.sin(e.t*4)*.06*env}
  else if(e.kind==='bow'){ // thank-you bow
   m.rotation.x=.52*Math.sin(Math.min(1,e.t/1.1)*Math.PI)*env}
  else if(e.kind==='clap'){ // happy clapping bounce
   m.position.y=base.y+Math.abs(Math.sin(e.t*9))*.2*env;
   m.rotation.z=Math.sin(e.t*9)*.07*env}
  else if(e.kind==='wave'){ // gentle sway while waving
   m.rotation.z=Math.sin(e.t*3.4)*.08*env}}
 if(u.emoteBubble){
  const sc=1+Math.sin(e.t*6)*.12;
  u.emoteBubble.scale.set(.72*sc,.72*sc,1);
  u.emoteBubble.position.y=(u.height||3)+.38+Math.sin(e.t*3)*.08}
 if(k>=1){
  if(m&&base){m.position.set(base.x,base.y,base.z);m.rotation.set(0,0,0)}
  if(u.emoteBubble){g.remove(u.emoteBubble);u.emoteBubble=null}
  if(u.conceptBubble)u.conceptBubble.visible=true;
  if(typeof player!=='undefined'&&g===player&&typeof playerLabel!=='undefined'&&playerLabel)playerLabel.visible=true;
  u.emote=null;
  if(u.mode!=='walk'&&u.mode!=='run')setCharMode(g,'idle',1)}}
// v9.4 age looks (חיים: דמויות שונות בגילאים שונים — גיל 5 חמוד
// וקטן, לעומת 10, 12, 15, 18): every age has its own height,
// proportions (head size, body width, rosy cheeks), outfit palette,
// hat/head-covering colour and backpack. Free: same Rocketbox
// models, scaled/coloured in code. Modesty kept at every age.
const AGE_LOOK={
5:{h:1.58,head:1.48,full:1.52,cheek:2.2,shirt:0xff7043,pants:0x29b6f6,hat:0xffca28,cover:0xff4081,pack:0xff4081,packScale:.85,hatScale:1.55,acc:'bow',emoji:'🧸'},
7:{h:1.98,head:1.30,full:1.42,cheek:1.9,shirt:0x00bfa5,pants:0xffd54f,hat:0x00bfa5,cover:0x26c6da,pack:0xffca28,packScale:.95,hatScale:1.35,emoji:'🌈'},
9:{h:2.32,head:1.16,full:1.34,cheek:1.6,shirt:0x43a047,pants:0x283593,hat:0x2e7d32,cover:0x66bb6a,pack:0x29b6f6,packScale:1,hatScale:1.2,emoji:'⚽'},
10:{h:2.52,head:1.10,full:1.30,cheek:1.45,shirt:0x1e88e5,pants:0xfb8c00,hat:0x1565c0,cover:0x42a5f5,pack:0xff7043,packScale:1.05,hatScale:1.12,emoji:'🎒'},
11:{h:2.68,head:1.05,full:1.27,cheek:1.3,shirt:0x8e24aa,pants:0x00897b,hat:0x6a1b9a,cover:0xab47bc,pack:0xffca28,packScale:1.1,hatScale:1.05,emoji:'📚'},
12:{h:2.88,head:1.0,full:1.24,cheek:1.15,shirt:0xe53935,pants:0x1e5aa8,hat:0xffd54f,cover:0xef5350,pack:0x1e88e5,packScale:1.1,hatScale:1.15,acc:'helmet',emoji:'🚲'},
13:{h:3.02,head:.98,full:1.20,cheek:1.0,shirt:0x3949ab,pants:0x26a69a,hat:0x283593,cover:0x5c6bc0,pack:0x66bb6a,packScale:1.15,hatScale:1,acc:'headphones',emoji:'🎧'},
15:{h:3.26,head:.95,full:1.14,cheek:.8,shirt:0x0d47a1,pants:0x263238,hat:0x0d47a1,cover:0x1976d2,pack:0,hatScale:.95,acc:'headphones',emoji:'🌟'},
16:{h:3.40,head:.93,full:1.12,cheek:.7,shirt:0x4a148c,pants:0x212121,hat:0x311b92,cover:0x7b1fa2,pack:0,hatScale:.92,emoji:'🎸'},
18:{h:3.62,head:.90,full:1.16,cheek:.55,shirt:0x102a52,pants:0x37474f,hat:0x6d4c2f,cover:0x8e5a7a,pack:0,hatScale:.9,emoji:'💛'}};
function ageLookFor(age){let b=5;for(const a of [5,7,9,10,11,12,13,15,16,18])if(age>=a)b=a;return AGE_LOOK[b]}
function playerHeightForAge(age){return ageLookFor(age).h}
function ageModelFor(char,age){
  const i=CHARS.indexOf(char);
  if(age>=18)return char.girl?['mom','aunt','teacher','librarian'][Math.max(0,i-4)%4]:['dad','neighbor','coach','mayor'][Math.max(0,i)%4];
  if(age>=12)return char.girl?'teen-girl':'teen-boy';
  if(age>=7&&!char.girl)return char.model==='boy1'?'boy2':'boy1';
  return char.model}
function playerCfgForAge(char,age){
  const L=ageLookFor(age);
  const cfg=Object.assign({},char,{
    model:ageModelFor(char,age),
    ageLook:1,ageYears:age,headScale:L.head,full:L.full,cheek:L.cheek,
    shirt:char.shirt,pants:char.pants,hat:char.hat||L.hat,cover:char.cover||L.cover,hatScale:L.hatScale||1,
    acc:char.acc||L.acc,pack:L.pack?char.pack:0,packScale:L.packScale||1,hue:char.hue||0});
  const sk=skinCfg();if(sk.id>0){cfg.shirt=sk.shirt;cfg.pants=sk.pants;cfg.hat=sk.hat;cfg.shoe=sk.shoe;cfg.pack=sk.pack;cfg.acc=sk.skinAcc}
  if(S.shopWear)Object.assign(cfg,S.shopWear);
  return cfg}
function surfaceHeightAt(x,z){if(Math.hypot(x,z)<=17)return .22;
if(Math.abs(x)<=5.5&&z>=6&&z<=31)return .14;
if(Math.abs(x)<=4.5||Math.abs(z)<=4.5||Math.abs(Math.abs(x)-34)<=4||Math.abs(Math.abs(z)-34)<=4)return .13;
return 0}
function characterBaseY(x,z){return surfaceHeightAt(x,z)} // realistic model feet sit at y=0

// v10.0 concept face bubble: the concept portrait floats above the
// player (always facing the camera, visible from behind too), so the
// character reads as the concept art, not a grey Rocketbox face.
function conceptFaceFor(char,age){return 'assets/concept/char-'+(char.idx||0)+'-face.webp?v=10.0'}
function addConceptBubble(g,char,age,height){
 const cv=document.createElement('canvas');cv.width=cv.height=256;
 const x=cv.getContext('2d');
 const tex=new THREE.CanvasTexture(cv);tex.colorSpace=THREE.SRGBColorSpace;
 const spr=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,depthTest:false}));
 spr.name='conceptFaceBubble';spr.scale.set(1.6,1.6,1);
 spr.position.y=height+1.35;spr.renderOrder=30;g.add(spr);g.userData.conceptBubble=spr;
 const img=new Image();
 img.onload=()=>{x.clearRect(0,0,256,256);x.save();
  x.beginPath();x.arc(128,128,118,0,7);x.clip();
  x.drawImage(img,0,0,256,256);x.restore();
  x.beginPath();x.arc(128,128,118,0,7);x.lineWidth=13;x.strokeStyle=skinCfg().ring;x.stroke();x.font='64px serif';x.textAlign='center';if(skinCfg().id>0)x.fillText(skinCfg().emoji,128,58);
  x.beginPath();x.arc(128,128,108,0,7);x.lineWidth=5;x.strokeStyle='#ffffff';x.stroke();
  tex.needsUpdate=true};
 img.src=conceptFaceFor(char,age);
 return spr}
let player=makeKid(playerCfgForAge(CHARS[sel],S.age),playerHeightForAge(S.age));
addConceptBubble(player,CHARS[sel],S.age,playerHeightForAge(S.age));
player.position.set(0,characterBaseY(0,13),13);scene.add(player);
let playerBaseY=player.position.y;
let playerLabel=labelSprite(lang==='he'?'אני':trEn('Me'));
playerLabel.position.y=playerHeightForAge(S.age)+.55;player.add(playerLabel);
function rebuildPlayer(){const pos=player.position.clone(),rot=player.rotation.y;
scene.remove(player);
player=makeKid(playerCfgForAge(CHARS[sel],S.age),playerHeightForAge(S.age));
addConceptBubble(player,CHARS[sel],S.age,playerHeightForAge(S.age));
player.position.copy(pos);player.rotation.y=rot;scene.add(player);
playerLabel=labelSprite(lang==='he'?'אני':trEn('Me'));
playerLabel.position.y=playerHeightForAge(S.age)+.55;player.add(playerLabel);
if(player.userData.loadEntry)player.userData.loadEntry.essential=true;
if(bikeState&&bikeState.riding){bikeState.headHelmet=null;setTimeout(attachBikeHelmet,50)}
updateLoadingUI();if(typeof buildSibling==='function')buildSibling()}
// v9.1 bicycle (חיים: מגיל 12 הוא יכול למצוא אופניים ונוסע במרחב):
// from age 12 the player can find the bicycle at its station, put on
// a helmet and ride fast across the whole city to the more complex
// age-12+ missions (far multi-step delivery routes, gentle timers,
// neighborhood projects). Younger ages see the bike but it stays
// locked with a kind message. Mobile: a big 🚲 button appears near
// the bike / while riding; keyboard B toggles mount/dismount.
const BIKE_AGE=12,BIKE_HOME={x:4,z:19,rot:Math.PI};
let bikeState=null;
function bikeTube(a,b,r,c,parent){
 const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b);
 const d=B.clone().sub(A),len=d.length();
 const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,len,10),M(c,.45));
 m.position.copy(A).addScaledVector(d,.5);
 m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());
 m.castShadow=true;parent.add(m);return m}
function makeBicycle(frameC){
 const g=new THREE.Group();g.name='bicycle';
 const wheels=[];
 [-1,1].forEach(s=>{const w=new THREE.Group();
  w.position.set(0,.62,s*1.0);g.add(w);wheels.push(w);
  const tire=new THREE.Mesh(new THREE.TorusGeometry(.58,.095,12,36),M(0x263238,.8));
  tire.rotation.y=Math.PI/2;tire.castShadow=true;w.add(tire);
  const rim=new THREE.Mesh(new THREE.TorusGeometry(.47,.032,8,32),M(0xcfd8dc,.35));
  rim.rotation.y=Math.PI/2;w.add(rim);
  for(let i=0;i<6;i++){const sp=box(.035,.92,.035,0xb0bec5,0,0,0,w);
   sp.rotation.x=i*Math.PI/6;sp.castShadow=false}
  const hub=cyl(.09,.09,.16,0xffd54f,0,0,0,w,12);hub.rotation.z=Math.PI/2;
  // fender arc over the wheel
  const fen=new THREE.Mesh(new THREE.TorusGeometry(.70,.045,8,24,Math.PI*.85),M(frameC,.5));
  fen.rotation.y=Math.PI/2;fen.rotation.x=Math.PI*.08;fen.position.set(0,.62,s*1.0);
  fen.castShadow=true;g.add(fen)});
 const rear=[0,.62,-1],front=[0,.62,1],seat=[0,1.34,-.28],
  head=[0,1.42,.72],bb=[0,.62,.08];
 bikeTube(rear,seat,.045,frameC,g);bikeTube(rear,bb,.04,frameC,g);
 bikeTube(bb,seat,.05,frameC,g);bikeTube(bb,head,.055,frameC,g);
 bikeTube(seat,head,.05,frameC,g);
 [-1,1].forEach(s=>{bikeTube([s*.07,1.40,.70],[s*.07,.62,1],.035,frameC,g);
  bikeTube([s*.06,.62,-1],[s*.06,1.30,-.30],.03,frameC,g)});
 bikeTube(head,[0,1.66,.62],.045,0x37474f,g); // stem
 const bar=cyl(.04,.04,.78,0x37474f,0,1.66,.62,g,10);bar.rotation.z=Math.PI/2;
 [-1,1].forEach(s=>{const grip=cyl(.055,.055,.20,0x5d4037,s*.36,1.66,.62,g,10);
  grip.rotation.z=Math.PI/2;
  bikeTube([s*.39,1.66,.62],[s*.44,1.60,.50],.032,0x37474f,g)}); // swept grips
 const saddle=sph(.20,0x6d4c41,0,1.40,-.32,g);saddle.scale.set(.85,.42,1.5);
 bikeTube([0,1.34,-.28],[0,1.42,-.30],.04,0x37474f,g);
 // pedals + cranks (spin while riding, feet follow via IK pose)
 const crank=new THREE.Group();crank.position.set(0,.62,.08);g.add(crank);
 [-1,1].forEach(s=>{const arm=box(.05,.56,.05,0x37474f,s*.13,0,0,crank);
  arm.rotation.x=s>0?0:Math.PI;
  const ped=box(.24,.06,.30,0x263238,s*.20,s*.28,0,crank);ped.name='pedal'});
 const guard=cyl(.30,.30,.05,0xffd54f,.10,.62,.08,g,24);guard.rotation.z=Math.PI/2;
 // front basket with a heart — kindness deliveries ride here
 const basket=box(.66,.44,.48,0xc98a4b,0,1.16,1.06,g);
 box(.72,.09,.54,0x8d6e63,0,1.40,1.06,g);
 const bh=sph(.17,0xff4081,0,1.18,1.32,g);bh.scale.set(1,1.12,.4);
 bh.material=new THREE.MeshBasicMaterial({color:0xff4081});
 bikeTube([-.24,1.38,.88],[-.10,1.55,.66],.03,0x37474f,g);
 bikeTube([.24,1.38,.88],[.10,1.55,.66],.03,0x37474f,g);
 const lampM=sph(.11,0xfff59d,0,1.30,.86,g);
 lampM.material=new THREE.MeshBasicMaterial({color:0xfff59d});
 const refl=box(.16,.10,.05,0xff1744,0,.95,-1.52,g);
 refl.material=new THREE.MeshBasicMaterial({color:0xff1744});
 const bell=sph(.07,0xffd54f,.18,1.72,.62,g);bell.scale.y=.65;
 const stand=bikeTube([-.08,.55,-.55],[-.42,.02,-.72],.035,0x37474f,g);
 stand.name='kickstand';
 g.userData={wheels,crank,stand};
 return g}
function bikeStation(x,z,rot,decorColor){
 const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rot;scene.add(g);
 // rack: three U-bars + a friendly sign
 [-1.1,0,1.1].forEach(dx=>{const u=new THREE.Mesh(
   new THREE.TorusGeometry(.55,.055,8,20,Math.PI),M(0x00897b,.5));
  u.position.set(dx,.06,0);u.castShadow=true;g.add(u)});
 cyl(.07,.09,3.1,0x37474f,-2.1,1.55,0,g,10);
 const sign=new THREE.Mesh(new THREE.PlaneGeometry(2.5,.62),
  new THREE.MeshBasicMaterial({map:signTexture('🚲 תחנת אופניים','Bike Station','#00897b'),
   transparent:true,polygonOffset:true,polygonOffsetFactor:-2}));
 sign.position.set(-2.1,3.15,0);sign.renderOrder=4;g.add(sign);
 signMeshes.push({mesh:sign,he:'🚲 תחנת אופניים',en:'Bike Station',bg:'#00897b'});
 addCollider(x-2.1*Math.cos(rot),z+2.1*Math.sin(rot),.4,3.6,g);
 if(decorColor){const b=makeBicycle(decorColor);
  b.position.set(.55,0,.55);b.rotation.y=Math.PI/2;g.add(b);
  addCollider(x,z,1.15,1.9,g)}
 return g}
bikeStation(BIKE_HOME.x+1.8,BIKE_HOME.z-1.6,0,0);
bikeStation(-36,24,.6,0x42a5f5);
bikeStation(36,-24,-.6,0xff7043);
bikeStation(-24,-36,2.8,0xab47bc);
{const g=makeBicycle(0xe91e63);
 g.position.set(BIKE_HOME.x,characterBaseY(BIKE_HOME.x,BIKE_HOME.z),BIKE_HOME.z);
 g.rotation.y=BIKE_HOME.rot;scene.add(g);
 const ringB=new THREE.Mesh(new THREE.TorusGeometry(1.85,.10,8,40),
  new THREE.MeshBasicMaterial({color:0xffd54f,transparent:true,opacity:.9}));
 ringB.rotation.x=Math.PI/2;ringB.position.y=.14;g.add(ringB);
 const lab=labelSprite('🚲 '+(lang==='he'?'אופניים':trEn('Bicycle')));
 lab.position.y=2.85;g.add(lab);
 // helmet waiting on the handlebar until it goes on the head
 const helmet=new THREE.Group();helmet.name='bikeHelmetOnBar';
 const dome=sph(.30,0xffd54f,0,0,0,helmet);dome.scale.set(1,.78,1.08);
 const stripe=box(.12,.10,.58,0xe91e63,0,.17,0,helmet);
 helmet.position.set(-.30,1.78,.60);g.add(helmet);
 bikeState={g,ring:ringB,label:lab,barHelmet:helmet,riding:false,
  pedal:0,lean:0,prevRot:g.rotation.y,slowToastAt:0,lockedToastAt:0,
  headHelmet:null,home:{...BIKE_HOME}}}
function bikeAgeOk(){return S.age>=BIKE_AGE}
function bikeDist(){return bikeState?Math.hypot(
 player.position.x-bikeState.g.position.x,
 player.position.z-bikeState.g.position.z):1e9}
function attachBikeHelmet(){
 if(!bikeState||bikeState.headHelmet)return;
 const B=player.userData.bones,head=B&&B.head;if(!head)return;
 bikeState.headHelmet=attachToBone(player.userData.model,head,g=>{
  const mat=c=>new THREE.MeshStandardMaterial({color:c,roughness:.45});
  const dome=new THREE.Mesh(new THREE.SphereGeometry(.128,24,16,0,Math.PI*2,0,Math.PI*.58),mat(0xffd54f));
  dome.position.set(0,.105,-.012);dome.scale.set(1.02,1,1.10);dome.castShadow=true;
  dome.name='bikeHelmet';g.add(dome);
  const stripe=new THREE.Mesh(new THREE.BoxGeometry(.045,.035,.24),mat(0xe91e63));
  stripe.position.set(0,.215,-.012);stripe.name='bikeHelmet';g.add(stripe);
  [-1,1].forEach(s=>{const strap=new THREE.Mesh(
    new THREE.CapsuleGeometry(.008,.09,3,8),mat(0x37474f));
   strap.position.set(s*.105,.015,.01);strap.name='bikeHelmetStrap';g.add(strap)})});
 bikeState.barHelmet.visible=false}
function removeBikeHelmet(){
 if(bikeState&&bikeState.headHelmet){
  bikeState.headHelmet.parent&&bikeState.headHelmet.parent.remove(bikeState.headHelmet);
  bikeState.headHelmet=null;bikeState.barHelmet.visible=true}}
function mountBike(){
 if(!bikeState||bikeState.riding)return false;
 if(!bikeAgeOk()){toast(T[lang].bikeLocked);sfx('gentle');return false}
 if(bikeDist()>4.2)return false;
 clearMovement();vel.set(0,0,0);
 player.position.x=bikeState.g.position.x;
 player.position.z=bikeState.g.position.z;
 player.rotation.y=bikeState.g.rotation.y;
 bikeState.riding=true;bikeState.prevRot=player.rotation.y;
 bikeState.g.userData.stand.visible=false;
 bikeState.ring.visible=false;bikeState.label.visible=false;
 attachBikeHelmet();
 toast(T[lang].bikeHelmet);speakText(T[lang].bikeHelmet);sfx('success');
 questSig='';updateQuest();updateBikeBtn();return true}
function dismountBike(returnHome=false){
 if(!bikeState)return false;
 const was=bikeState.riding;
 bikeState.riding=false;removeBikeHelmet();
 bikeState.g.userData.stand.visible=true;
 if(returnHome){bikeState.g.position.set(bikeState.home.x,
   characterBaseY(bikeState.home.x,bikeState.home.z),bikeState.home.z);
  bikeState.g.rotation.y=bikeState.home.rot}
 else if(was){ // step off to the side, bike stays where you left it
  bikeState.g.position.x=player.position.x;
  bikeState.g.position.z=player.position.z;
  bikeState.g.position.y=characterBaseY(player.position.x,player.position.z);
  bikeState.g.rotation.y=player.rotation.y;
  const side=new THREE.Vector3(Math.cos(player.rotation.y),0,-Math.sin(player.rotation.y));
  for(const s of [1,-1]){const nx=player.position.x+side.x*1.25*s,
    nz=player.position.z+side.z*1.25*s;
   if(!blockedAt(nx,nz,.62)){player.position.x=nx;player.position.z=nz;break}}
  clearMovement();vel.set(0,0,0);toast(T[lang].bikeOff);sfx('step')}
 bikeState.ring.visible=true;bikeState.label.visible=true;
 questSig='';updateQuest();updateBikeBtn();return was}
function toggleBike(){return bikeState&&bikeState.riding?dismountBike():mountBike()}
function updateBikeBtn(){
 const b=$('bikeBtn');if(!b)return;
 const show=bikeState&&bikeAgeOk()&&!escort&&
  !document.body.classList.contains('start-open')&&
  (bikeState.riding||bikeDist()<4.6);
 b.style.display=show?'block':'none';
 if(show)b.textContent=bikeState.riding?T[lang].bikeDismount:T[lang].bikeMount}
// Seated pedaling pose: two-bone IK in the sagittal plane so the feet
// truly follow the pedals; arms reach the grips, torso leans gently.
// Bone-local +z rotation swings a limb forward (measured on the model).
function applyBikePose(g){
 const B=g.userData.bones;if(!B||!B.lthigh||!bikeState)return;
 const h=playerHeightForAge(S.age),k=h/2.94;
 const phase=bikeState.pedal;
 ['l','r'].forEach((s,i)=>{
  const a=phase+(i?0:Math.PI);
  // foot target relative to hip: crank centre z .08, y hip-0.83k, r .28
  const fz=.08+Math.sin(a)*.28,fy=-.83*k+Math.cos(a)*.28;
  const L1=.65*k,L2=.64*k,d=Math.min(Math.hypot(fz,fy),L1+L2-.02);
  const alpha=Math.atan2(fz,-fy);
  const beta=Math.acos(THREE.MathUtils.clamp(
   (L1*L1+d*d-L2*L2)/(2*L1*d),-1,1));
  const thigh=alpha+beta;
  const kneeZ=Math.sin(thigh)*L1,kneeY=-Math.cos(thigh)*L1;
  const calf=Math.atan2(fz-kneeZ,-(fy-kneeY));
  if(B[s+'thigh'])B[s+'thigh'].rotation.z+=thigh;
  if(B[s+'calf'])B[s+'calf'].rotation.z+=(calf-thigh);
  if(B[s+'foot'])B[s+'foot'].rotation.z+=(0.15-calf);
  // arms forward-down to the handlebar grips, slightly out
  if(B[s+'upperarm']){B[s+'upperarm'].rotation.z+=.72;
   B[s+'upperarm'].rotation.y+=(s==='l'?-.30:.30)}
  if(B[s+'forearm'])B[s+'forearm'].rotation.z+=.05});
 if(B.spine1)B.spine1.rotation.x+=.16;
 if(B.spine2)B.spine2.rotation.x+=.10;
 if(B.neck)B.neck.rotation.x-=.14}
function updateBike(dt,t){
 if(!bikeState)return;
 const bs=bikeState;
 if(bs.riding){
  const spd=vel.length();
  bs.pedal+=dt*(1.2+spd*.85);
  bs.g.position.x=player.position.x;bs.g.position.z=player.position.z;
  bs.g.position.y=characterBaseY(player.position.x,player.position.z);
  bs.g.rotation.y=player.rotation.y;
  // lean into turns
  let dRot=player.rotation.y-bs.prevRot;
  while(dRot>Math.PI)dRot-=Math.PI*2;while(dRot<-Math.PI)dRot+=Math.PI*2;
  bs.prevRot=player.rotation.y;
  const leanGoal=THREE.MathUtils.clamp(-dRot/Math.max(dt,.001)*.028,-.30,.30)*
   Math.min(1,spd/7);
  bs.lean+=(leanGoal-bs.lean)*Math.min(1,dt*6);
  bs.g.rotation.z=bs.lean;
  bs.g.userData.wheels.forEach(w=>w.rotation.x+=dt*spd/.62);
  bs.g.userData.crank.rotation.x=bs.pedal;
  // gentle safety: slow down near people
  let nearNpc=1e9;for(const n of npcs)nearNpc=Math.min(nearNpc,
   Math.hypot(player.position.x-n.g.position.x,player.position.z-n.g.position.z));
  if(nearNpc<4.6&&spd>5.6){vel.multiplyScalar(Math.exp(-2.2*dt));
   if(t-bs.slowToastAt>9){bs.slowToastAt=t;toast(T[lang].bikeSlow)}}
 }else{
  bs.g.rotation.z=.045; // resting on its kickstand
  bs.ring.material.opacity=.55+Math.abs(Math.sin(t*3))*.45;
  const sc=1+Math.sin(t*3)*.07;bs.ring.scale.set(sc,sc,1);
  // younger kids: kind locked message when they reach the bike
  if(!bikeAgeOk()&&bikeDist()<3&&t-bs.lockedToastAt>7&&
   !document.body.classList.contains('start-open')){
   bs.lockedToastAt=t;toast(T[lang].bikeLocked)}
  // never walk through the parked bike
  const dx=player.position.x-bs.g.position.x,dz=player.position.z-bs.g.position.z;
  const d=Math.hypot(dx,dz);
  if(d<1.05&&d>.001){player.position.x=bs.g.position.x+dx/d*1.05;
   player.position.z=bs.g.position.z+dz/d*1.05}}
}
const NPCSTYLE=[
// סבתא Grandma — mature woman, grey-tinted hair, glasses, scarf, gentle stoop
{model:'grandma',height:3.0,cover:0xb39ddb,girl:1,glasses:1,scarf:0xba68c8,stoop:1,greyHead:1,shirt:0x9c27b0,pants:0x37474f,skin:'#f7d7ae',hair:'#b8bcc4',shoe:0x8e24aa},
// אמא Mom — real adult woman
{model:'mom',height:3.18,cover:0xc48b9a,full:1.18,young:1,girl:1,shirt:0xb98a94,pants:0x37474f,skin:'#f2c79b',hair:'#3a2a1c',shoe:0x263238},
// שכן Neighbor — real adult man
{model:'neighbor',height:3.28,full:1.18,young:1,girl:0,hat:0x455a64,shirt:0x37474f,pants:0x263238,skin:'#c98a5a',hair:'#20140c',shoe:0xffffff},
// גננת Gardener — real adult woman
{model:'gardener',height:3.18,cover:0x7a9a7e,full:1.18,young:1,girl:1,shirt:0x6d4c2f,pants:0x4e342e,skin:'#e8b184',hair:'#c9a86a',shoe:0x4e342e},
// דודה Aunt — real adult woman
{model:'aunt',height:3.2,cover:0x9a6aa8,full:1.18,young:1,girl:1,shirt:0x9c27b0,pants:0x263238,skin:'#f7d7ae',hair:'#263238',shoe:0x263238},
// מורה Teacher — real adult woman
{model:'teacher',height:3.2,cover:0x4a6fa5,full:1.18,young:1,girl:1,shirt:0x3f51b5,pants:0x263238,skin:'#e8b184',hair:'#6d4c2f',shoe:0x263238},
// אורי Ben — real child
{model:'boy2',height:2.72,girl:0,hat:0x2e7d32,hue:60,shirt:0x35c759,pants:0x5d4037,skin:'#8a5a3b',hair:'#20140c',shoe:0x4e342e},
// ספרנית Librarian — real adult woman with glasses
{model:'librarian',height:3.18,cover:0x7e6aa8,full:1.18,young:1,girl:1,glasses:1,shirt:0x5e35b1,pants:0x37474f,skin:'#e8b184',hair:'#6d4c2f',shoe:0x4e342e},
// אופה Baker — real chef uniform
{model:'baker',height:3.18,cover:0xe8dcc8,full:1.18,young:1,girl:1,shirt:0xffffff,pants:0x263238,skin:'#c98a5a',hair:'#263238',shoe:0x263238},
// מאמן Coach — real adult man, polo and shorts
{model:'coach',height:3.3,full:1.18,young:1,girl:0,hat:0x00897b,shirt:0x00897b,pants:0x8d6e63,skin:'#e8b184',hair:'#20140c',shoe:0xffffff},
// ראש העיר Mayor — real adult man in a suit
{model:'mayor',height:3.3,full:1.18,young:1,girl:0,hat:0x1a237e,shirt:0x263238,pants:0x263238,skin:'#f2c79b',hair:'#20140c',shoe:0x111111},
// אבא Dad — real adult man
{model:'dad',height:3.32,full:1.18,young:1,girl:0,hat:0x6d4c2f,shirt:0xd7ccc8,pants:0x37474f,skin:'#e8b184',hair:'#20140c',shoe:0x6d4c2f}];
const npcs=MISSIONS.map((m,i)=>{const cfg=NPCSTYLE[i];
const g=makeKid(cfg,cfg.height);
const baseY=characterBaseY(m.x,m.z);
g.position.set(m.x,baseY,m.z);g.rotation.y=Math.atan2(-m.x,-m.z);scene.add(g);
const lab=labelSprite(npcName(i));
lab.position.y=cfg.height+.55;g.add(lab);
// v6.1: NPCs (Grandma!) are NEVER occlusion-faders — reaching Grandma
// must never make her (or the player beside her) disappear.
g.visible=true;
const npc={g,lab,phase:i*1.7,baseY,fader:null};
return npc});
// v9.0 sibling together: a real second child on the same device.
// Arrows move the sibling (WASD/joystick move player 1); with no
// arrow input the sibling follows and helps collect, so touch play
// together works too. Shared missions earn a together bonus.
let sibling=null,siblingLabel=null,siblingVel=new THREE.Vector3();
function siblingCfg(){return CHARS[(sel+4)%CHARS.length]}
function buildSibling(){
 if(sibling){scene.remove(sibling);sibling=null}
 if(!F||!F.get().sibling)return;
 sibling=makeKid(playerCfgForAge(siblingCfg(),S.age),
  playerHeightForAge(S.age)*.96);
 sibling.position.set(player.position.x+2.4,
  characterBaseY(player.position.x+2.4,player.position.z+1),
  player.position.z+1);
 sibling.rotation.y=player.rotation.y;scene.add(sibling);
 siblingLabel=labelSprite(F.t().together+' 👧👦');
 siblingLabel.position.y=playerHeightForAge(S.age)+.55;
 sibling.add(siblingLabel);
 if(sibling.userData.loadEntry&&loadSchedulerStarted)
  activateKid(sibling.userData.loadEntry)}
function parentsCheer(){
 // Mom (npc 1) and Dad (npc 11) visibly celebrate at home/mission.
 [1,11].forEach((i,k)=>{const n=npcs[i];if(n&&n.g.userData.loaded){
  playEmote(n.g,k?'clap':'dance',player)}});
 for(let i=0;i<18;i++){const h=sph(.17,[0xff4081,0xffd54f,0x69f0ae][i%3],
  -20+(Math.random()-.5)*7,2.5+Math.random()*3,-11+(Math.random()-.5)*4);
  h.material=new THREE.MeshBasicMaterial({color:h.material.color});
  setTimeout(()=>scene.remove(h),1800)}}
buildSibling();
const marker=new THREE.Group();scene.add(marker);
const markerCone=cone(.28,.66,0xffd54f,0,-.78,0,marker);markerCone.rotation.x=Math.PI;
markerCone.material=new THREE.MeshBasicMaterial({color:0xffd54f});markerCone.castShadow=false;
const bang=(()=>{const cv=document.createElement('canvas');cv.width=cv.height=192;const x=cv.getContext('2d');
x.beginPath();x.arc(96,96,86,0,7);x.fillStyle='#ff7043';x.fill();x.lineWidth=13;x.strokeStyle='#fff';x.stroke();
x.fillStyle='#ffffff';x.beginPath();if(x.roundRect)x.roundRect(82,30,28,78,14);else x.rect(82,30,28,78);x.fill();
x.beginPath();x.arc(96,140,17,0,7);x.fill();
const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;
const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthTest:true,depthWrite:false,sizeAttenuation:true}));
s.scale.set(1.15,1.15,1);s.position.y=.42;s.renderOrder=21;return s})();marker.add(bang);
const ring=new THREE.Mesh(new THREE.TorusGeometry(1.7,.11,10,36),new THREE.MeshBasicMaterial({color:0xffd54f}));
ring.rotation.x=Math.PI/2;ring.position.y=.12;scene.add(ring);
const stepMarkers=new THREE.Group();scene.add(stepMarkers);let stepTimeLeft=null,questSig='';
let seqShowUntil=0,seqOrder=null,seqStepKey='';
function armSequence(showMs=6000){const st=currentStep();if(!st||st.type!=='sequence')return;
seqOrder=st.sequence.map((_,i)=>i);
for(let i=seqOrder.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[seqOrder[i],seqOrder[j]]=[seqOrder[j],seqOrder[i]]}
seqShowUntil=Date.now()+showMs*currentDifficulty().mem;seqStepKey=S.mission+':'+S.step}
window.__speakQuest=()=>speakMission();
window.__showSequence=()=>{seqShowUntil=Date.now()+Math.max(1500,3000*currentDifficulty().mem);questSig='';updateQuest()};
// Sparkle guidance trail: a dotted line of light from the player toward
// the current mission target, so the next step is always findable.
// v10.0 guide arrows (חיים: במקום הנקודות חצים קטנים זוהרים):
// small glowing arrows along the route to the mission, clearly
// visible, pointing the way. The direction arrow beside the
// character stays too (he said do not remove it).
const guideSparkles=[];for(let i=0;i<16;i++){
 const g=new THREE.Group();g.position.set(0,-5,0);g.renderOrder=18;scene.add(g);
 const col=i%2?0xffd54f:0x69f0ae;
 const mat=new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.95,depthTest:false});
 const halo=new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.28,depthTest:false});
 const head=new THREE.Mesh(new THREE.ConeGeometry(.30,.62,14),mat);
 head.rotation.x=Math.PI/2;head.position.z=.34;head.renderOrder=18;g.add(head);
 const shaft=new THREE.Mesh(new THREE.BoxGeometry(.20,.14,.55),mat);
 shaft.position.z=-.18;shaft.renderOrder=18;g.add(shaft);
 const glow=new THREE.Mesh(new THREE.ConeGeometry(.46,.95,14),halo);
 glow.rotation.x=Math.PI/2;glow.position.z=.30;glow.renderOrder=17;g.add(glow);
 g.userData.mats=[mat,halo];g.name='guideArrow';guideSparkles.push(g)}
// v10.2: in other worlds the mission target is the nearest glowing
// world item — arrows must guide there, not to the home-city mission.
function activeTarget(){const home=!window.__orWorld||window.__orWorld==='home';
 if(home){const m=MISSIONS[S.mission];return m?missionTarget(m):null}
 if(typeof worldItems==='undefined'||!worldItems.length)return null;
 let best=null,bd=1e18;for(const it of worldItems){const d=Math.hypot(it.x-player.position.x,it.z-player.position.z);if(d<bd){bd=d;best=it}}
 return best?{x:best.x,z:best.z}:null}
const tapMarker=new THREE.Mesh(new THREE.TorusGeometry(.85,.1,10,32),new THREE.MeshBasicMaterial({color:0x35c759}));
tapMarker.rotation.x=Math.PI/2;tapMarker.position.y=.18;tapMarker.visible=false;scene.add(tapMarker);
let guideRoute=[],guideRouteKey='',guideRouteAt=0;
function routeToTarget(q){if(!q)return[];
if(target&&pathGoal&&Math.hypot(pathGoal.x-q.x,pathGoal.z-q.z)<.2)
return[[player.position.x,player.position.z],[target.x,target.z],...pathQueue.map(pt=>[pt.x,pt.z])];
const key=[S.mission,S.step,S.gotList.join(','),q.x.toFixed(1),q.z.toFixed(1),
Math.round(player.position.x),Math.round(player.position.z)].join('|'),now=performance.now();
if(key!==guideRouteKey||now-guideRouteAt>450){guideRouteKey=key;guideRouteAt=now;
const path=findPath(player.position.x,player.position.z,q.x,q.z);
guideRoute=path?[[player.position.x,player.position.z],...path]:
[[player.position.x,player.position.z],[q.x,q.z]]}
if(guideRoute.length)guideRoute[0]=[player.position.x,player.position.z];
return guideRoute}
// UI
const charThumbs={};
function renderAgePreview(){const el=$('agePreview');if(!el)return;const L=ageLookFor(S.age);
 el.style.background='linear-gradient(180deg,#bdeaff,#fff7d6)';
 el.innerHTML=`<img alt="" src="assets/concept/char-${sel}.webp?v=10.0"><span class="ageBadge">🎂 ${S.age}</span><span class="ageAcc">${L.emoji}</span><div class="ageName">${pick(CHARS[sel])} · ${L.emoji} ${S.age}</div>`}
function renderChars(){const L=ageLookFor(S.age);
$('chars').innerHTML=CHARS.map((c,i)=>
`<div class="char ${i===sel?'sel':''}" data-i="${i}"><div class="stage"><img class="thumb" alt="" src="assets/concept/char-${i}.webp?v=10.0"></div><b>${pick(c)} ${L.emoji} 🎂${S.age}</b></div>`).join('');
renderAgePreview();
document.querySelectorAll('.char').forEach(el=>el.onclick=()=>{sel=+el.dataset.i;
localStorage.setItem('city-kindness-char',sel);rebuildPlayer();renderChars()})}
// Render each selectable real child large for the character screen.
function buildCharThumbs(only){
  // Previews are renders of the REAL models themselves, built in the
  // background once the selectable models arrive (v7.9: they no
  // longer block Enter; a heart shows until each real preview is in).
  const tr=new THREE.WebGLRenderer({antialias:true,alpha:true,
    preserveDrawingBuffer:true});
  tr.setSize(360,480);tr.outputColorSpace=THREE.SRGBColorSpace;
  tr.toneMapping=THREE.ACESFilmicToneMapping;tr.toneMappingExposure=1.15;
  const ts=new THREE.Scene();
  ts.add(new THREE.HemisphereLight(0xd8f2ff,0x86d65e,1.6));
  const sun2=new THREE.DirectionalLight(0xfff0c2,2.4);
  sun2.position.set(2,3,4);ts.add(sun2);
  const tc=new THREE.PerspectiveCamera(32,360/480,.1,50);
  tc.position.set(0,.8,2.45);tc.lookAt(0,.72,0);
  let made=0;
  CHARS.forEach((c,i)=>{if(only&&!only.includes(i))return;
    const holder=makeKid(playerCfgForAge(c,S.age),1.43);
    if(!holder.userData.loaded)return;
    setCharMode(holder,'idle',1);
    if(holder.userData.mixer)holder.userData.mixer.update(.6);
    ts.add(holder);holder.updateMatrixWorld(true);
    // Frame the FULL body from the actual head bone height, so the
    // preview can never crop to legs only.
    let headY=1.43;
    holder.traverse(o=>{if(o.isBone&&normBone(o.name)==='head')
      headY=o.getWorldPosition(new THREE.Vector3()).y});
    const top=headY+.22,centerY=top/2;
    tc.position.set(0,centerY,Math.max(2.15,top*1.62));
    tc.lookAt(0,centerY,0);
    tr.render(ts,tc);
    charThumbs[i]=tr.domElement.toDataURL('image/png');
    ts.remove(holder);made++});
  tr.dispose();
  renderChars();
  return made}
// v6.2 preload gate: every realistic model + clip + preview must be
// ready before the city can be entered. No character swap-in, ever.
async function preloadCharacters(){
  if(loadSchedulerStarted)return;loadSchedulerStarted=true;
  const missionIdx=Math.min(Math.max(0,S.mission|0),npcs.length-1);
  essentialNpcIdx=[...new Set([0,1,missionIdx])];
  const essentialKids=[player,...essentialNpcIdx.map(i=>npcs[i].g)];
  const eModels=new Set(),eClips=new Set();
  essentialKids.forEach(g=>{const cfg=g.userData.cfg;
    eModels.add(cfg.model);const sex=cfg.girl?'f':'m';
    ['idle','walk','run','wave'].forEach(n=>eClips.add(sex+'-'+n));
    if(g.userData.loadEntry)g.userData.loadEntry.essential=true});
  eModels.forEach(m=>essentialFileKeys.add('m:'+m));
  eClips.forEach(c=>essentialFileKeys.add('c:'+c));
  essentialBytesTotal=[...eModels].reduce((a,m)=>a+(MODEL_SIZES[m]||0),0)+
   [...eClips].reduce((a,c)=>a+(CLIP_SIZES[c]||0),0)||1;
  essentialBytesDone=[...essentialFileKeys]
   .filter(k=>loadedFileKeys.has(k))
   .reduce((a,k)=>a+((k[0]==='m'?MODEL_SIZES[k.slice(2)]
    :CLIP_SIZES[k.slice(2)])||0),0);
  updateLoadingUI();
  try{
    essentialKids.forEach(g=>{
      if(g.userData.loadEntry)activateKid(g.userData.loadEntry)});
    await Promise.all([...[...eModels].map(loadModelFile),
      ...[...eClips].map(loadClipFile)]);
    const deadline=Date.now()+60000;
    while(!(player.userData.loaded&&
     essentialNpcIdx.every(i=>npcs[i].g.userData.loaded))){
      if(Date.now()>deadline)throw new Error('essential build timeout');
      await new Promise(r=>setTimeout(r,60))}
    essentialReady=true;modelsReady=true;
    updateLoadingUI();updateLandscapeGate();
    if(window.__orHalevWantEnter){window.__orHalevWantEnter=false;enterGame()}
  }catch(e){loadFailed=true;updateLoadingUI();renderChars();return}
  renderChars();
  backgroundLoad()} // not awaited: the city is already enterable
async function backgroundLoad(){
  const order=[];
  const addM=m=>{const k='m:'+m;
    if(!loadedFileKeys.has(k)&&!order.includes(k))order.push(k)};
  const addC=c=>{const k='c:'+c;
    if(!loadedFileKeys.has(k)&&!order.includes(k))order.push(k)};
  ['boy1','boy2','girl1'].forEach(addM);
  ['m-idle','m-walk','m-run','m-wave',
   'f-idle','f-walk','f-run','f-wave'].forEach(addC);
  ['teen-boy','teen-girl'].forEach(addM);
  ['f-cheer','m-cheer'].forEach(addC);
  NPCSTYLE.forEach(c=>addM(c.model));
  MODEL_FILES.forEach(addM);CLIP_FILES.forEach(addC);
  const tryKids=()=>pendingKids.forEach(e=>{
    if(!e.activated&&modelTemplates[e.cfg.model]&&
     clipCache[e.sex+'-idle'])activateKid(e)});
  tryKids();
  let idx=0;
  const worker=async()=>{while(idx<order.length){
    const key=order[idx++];
    try{if(key[0]==='m')await loadModelFile(key.slice(2));
        else await loadClipFile(key.slice(2))}catch(e){}
    tryKids()}};
  await Promise.all([worker(),worker(),worker(),worker()]);
  tryKids();
  pendingKids.forEach(e=>{
    if(!e.activated&&!e.g.userData.loaded)activateKid(e)});
  backgroundDone=true;loadDone=loadTotal;
  try{buildCharThumbs()}catch(e){}
  updateLoadingUI();renderChars()}
preloadCharacters();

// v6.1 music & sounds: original gentle procedural WebAudio melody loop
// (low volume, not annoying), tasteful event chimes, 🔊/🔇 mute saved.
// Audio starts only after the first user interaction (browser policy).
let audioCtx=null,masterGain=null,musicGain=null,sfxGain=null,musicTimer=null,musicStep=0,nextNoteAt=0;
let soundMuted=localStorage.getItem('city-kindness-muted')==='1';
function updateSoundBtn(){const b=$('soundBtn');if(b){b.textContent=soundMuted?'🔇':'🔊';
b.title=lang==='he'?(soundMuted?'הפעל מוזיקה':'השתק מוזיקה'):trEn(soundMuted?'Unmute music':'Mute music')}}
function ensureAudio(){if(landscapeBlocked)return false;if(audioCtx){if(audioCtx.state==='suspended')audioCtx.resume();return true}
try{audioCtx=new (window.AudioContext||window.webkitAudioContext)()}catch(e){return false}
masterGain=audioCtx.createGain();masterGain.gain.value=soundMuted?0:1;masterGain.connect(audioCtx.destination);
musicGain=audioCtx.createGain();musicGain.gain.value=.16;musicGain.connect(masterGain);
sfxGain=audioCtx.createGain();sfxGain.gain.value=.5;sfxGain.connect(masterGain);
nextNoteAt=audioCtx.currentTime+.1;startMusicLoop();return true}
function tone(freq,at,dur,vol,dest,type='sine'){if(!audioCtx)return;
const o=audioCtx.createOscillator(),g=audioCtx.createGain();
o.type=type;o.frequency.value=freq;
g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(vol,at+.03);
g.gain.exponentialRampToValueAtTime(.0001,at+dur);
o.connect(g);g.connect(dest||musicGain);o.start(at);o.stop(at+dur+.05)}
// Pleasant original melody in C major pentatonic, soft music-box + warm pad.
const MELODY=[523.25,587.33,659.25,783.99,659.25,587.33,523.25,440,
493.88,523.25,587.33,659.25,587.33,523.25,493.88,392,
440,523.25,587.33,659.25,783.99,880,783.99,659.25,
587.33,659.25,587.33,523.25,493.88,440,392,440];
const CHORDS=[[261.63,329.63,392],[220,261.63,329.63],[174.61,220,261.63],[196,246.94,293.66]];
function scheduleMusic(){if(!audioCtx)return;
while(nextNoteAt<audioCtx.currentTime+1.2){
const i=musicStep%MELODY.length,bar=Math.floor(musicStep/8)%CHORDS.length;
tone(MELODY[i],nextNoteAt,.62,.5,musicGain,'sine');
tone(MELODY[i]*2,nextNoteAt,.3,.07,musicGain,'sine'); // music-box sparkle
if(musicStep%8===0)CHORDS[bar].forEach(f=>tone(f,nextNoteAt,3.6,.16,musicGain,'triangle'));
if(musicStep%4===2)tone(CHORDS[bar][0]/2,nextNoteAt,1.4,.22,musicGain,'sine');
nextNoteAt+=.46;musicStep++}}
function startMusicLoop(){if(musicTimer)return;scheduleMusic();
musicTimer=setInterval(scheduleMusic,400)}
function sfx(name){if(soundMuted||!ensureAudio())return;const t=audioCtx.currentTime+.01;
if(name==='collect'){[880,1174.66,1567.98].forEach((f,i)=>tone(f,t+i*.07,.45,.32,sfxGain,'sine'))}
else if(name==='success'){[523.25,659.25,783.99,1046.5].forEach((f,i)=>tone(f,t+i*.11,.7,.3,sfxGain,'triangle'))}
else if(name==='step'){[659.25,783.99].forEach((f,i)=>tone(f,t+i*.09,.5,.26,sfxGain,'sine'))}
else if(name==='click'){tone(740,t,.14,.16,sfxGain,'sine')}
else if(name==='escort'){[440,523.25,659.25].forEach((f,i)=>tone(f,t+i*.13,.6,.24,sfxGain,'triangle'))}
else if(name==='gentle'){tone(392,t,.4,.18,sfxGain,'sine');tone(493.88,t+.12,.45,.16,sfxGain,'sine')}}
window.__citySfx=sfx;
function toggleSound(){soundMuted=!soundMuted;
localStorage.setItem('city-kindness-muted',soundMuted?'1':'0');updateSoundBtn();
if(!soundMuted&&ensureAudio()){if(masterGain)masterGain.gain.linearRampToValueAtTime(1,audioCtx.currentTime+.25);sfx('click')}
else{if(F)F.stopSpeak();endDialog();duckMusic(false);if(masterGain&&audioCtx)masterGain.gain.linearRampToValueAtTime(0,audioCtx.currentTime+.15)}}
['pointerdown','keydown','touchstart'].forEach(ev=>
addEventListener(ev,()=>{if(!soundMuted)ensureAudio()},{once:false,passive:true}));
function toast(msg){$('toast').dir=lang==='he'?'rtl':'ltr';$('toast').textContent=msg;$('toast').style.opacity=1;setTimeout(()=>$('toast').style.opacity=0,2600)}

let deedTimer=null;
// v6.6: place a banner fully BELOW the mission (#quest) card — its top edge
// clears the card's real bottom (collapsed or expanded) by 12px, clamped to
// stay on screen. CSS top is only a no-JS fallback.
function positionBannerBelowQuest(b){if(!b)return;
 const q=$('quest'),qr=q?q.getBoundingClientRect():null;
 const bh=b.offsetHeight||160;
 const below=(qr&&qr.height?qr.bottom:58)+12+bh/2;
 const maxTop=Math.max(bh/2+8,innerHeight-bh/2-8);
 b.style.top=Math.min(below,maxTop)+'px'}
addEventListener('resize',()=>{['deedBanner','mottoBanner'].forEach(id=>{
 const b=$(id);if(b&&b.classList.contains('show'))positionBannerBelowQuest(b)})});
function showDeed(what,gems,total,isStep){
 const b=$('deedBanner');if(!b)return;
 b.dir=lang==='he'?'rtl':'ltr';
 b.classList.toggle('step',!!isStep);
 b.querySelector('.deedTitle').innerHTML=(isStep?T[lang].deedStep:T[lang].deedTitle)+' <span class="heart">💛</span>';
 b.querySelector('.deedWhat').textContent=what;
 const g=b.querySelector('.deedGems');
 if(gems){g.style.display='';g.textContent='💎 +'+gems+(total!==undefined?'  ·  '+total:'')}
 else g.style.display='none';
 const conf=b.querySelector('.confetti');conf.innerHTML='';
 const pieces=['💛','❤️','⭐','🎉','✨','🌸','💎','🎊'];
 for(let i=0;i<14;i++){const s=document.createElement('span'); // v6.6: fewer, smaller, fainter — never hides the deed line
  s.textContent=pieces[i%pieces.length];
  s.style.left=(Math.random()*96)+'%';
  s.style.animationDelay=(Math.random()*.7)+'s';
  s.style.fontSize=(11+Math.random()*7)+'px';
  conf.appendChild(s)}
 positionBannerBelowQuest(b);
 b.classList.remove('show');void b.offsetWidth;b.classList.add('show');
 try{if(!emoteActive(player))playEmote(player,isStep?'joy':'dance')}catch(e){}
 clearTimeout(deedTimer);
 deedTimer=setTimeout(()=>b.classList.remove('show'),isStep?2400:3600);
}
// v6.5 motto rotation: entrance title cycles, in-game banner appears
// periodically (not too often) and after missions, always non-blocking.
let mottoIdx=0,mottoTimer=null,mottoNextAt=0,mottoEntranceTimer=null;
function mottoText(i){return MOTTOES[((i%MOTTOES.length)+MOTTOES.length)%MOTTOES.length][lang]}
function showMotto(){const b=$('mottoBanner');if(!b)return;
 if(landscapeBlocked||document.body.classList.contains('start-open'))return;
 if($('deedBanner').classList.contains('show')){mottoNextAt=Date.now()+6000;return}
 b.dir=lang==='he'?'rtl':'ltr';
 b.querySelector('.mottoText').textContent=mottoText(mottoIdx);
 mottoIdx=(mottoIdx+1)%MOTTOES.length;
 positionBannerBelowQuest(b);
 b.classList.remove('show');void b.offsetWidth;b.classList.add('show');
 clearTimeout(mottoTimer);
 mottoTimer=setTimeout(()=>b.classList.remove('show'),3400);
 mottoNextAt=Date.now()+75000} // about every 75s of play — a motto, not a nag
function mottoAfterMission(){setTimeout(showMotto,3900)} // right after the deed banner fades
let mottoFadeTimer=null;
function updateEntranceMotto(fade){const el=$('title');if(!el)return;
 const apply=()=>{el.textContent=mottoText(mottoIdx);el.classList.remove('mottoFade')};
 clearTimeout(mottoFadeTimer); // a pending fade must never overwrite a fresh title
 if(fade){el.classList.add('mottoFade');mottoFadeTimer=setTimeout(apply,460)}else apply()}
function startEntranceMotto(){clearInterval(mottoEntranceTimer);clearInterval(window.__entranceMottoTimer);
 updateEntranceMotto(false);
 mottoEntranceTimer=setInterval(()=>{if(!document.body.classList.contains('start-open'))return;
  mottoIdx=(mottoIdx+1)%MOTTOES.length;updateEntranceMotto(true)},4200)}
setInterval(()=>{if(landscapeBlocked){mottoNextAt=Date.now()+25000;return}
 if(document.body.classList.contains('start-open'))return;
 if(mottoNextAt&&Date.now()>=mottoNextAt)showMotto()},1000);

// v6.8 age-switch mode: clear big selector (HUD 🎂 button + start row)
// for ages 5/7/9/11/13/15/18. Switching jumps to that age's first
// mission, resizes the character (teen model from 15) and, after a
// confirm step, restarts mission progress at that age — diamonds stay.
const AGES=[5,7,9,10,11,12,13,15,16,18];
let pendingAge=null;
function missionIndexForAge(age){const i=MISSIONS.findIndex(m=>m.age>=age);return i<0?MISSIONS.length-1:i}
function ageBucket(age){let b=AGES[0];for(const a of AGES)if(age>=a)b=a;return b}
function ageButtonsHTML(){const cur=ageBucket(S.age);
 return AGES.map(a=>`<button type="button" data-age="${a}" class="${a===cur?'current':''} ${a===pendingAge?'pending':''}" aria-pressed="${a===cur}" title="${difficultyLabel(a)}"><bdi>${a}</bdi><small>${ageLookFor(a).emoji} ${'⭐'.repeat(difficultyForAge(a).stars)}${a>=12?' 🚲':''}</small>${a===cur?`<small>${T[lang].ageNow}</small>`:''}</button>`).join('')}
function renderAgeSelectors(){const html=ageButtonsHTML();
 $('startAges').innerHTML=html;$('ageGrid').innerHTML=html;
 document.querySelectorAll('#startAges button,#ageGrid button').forEach(b=>
  b.onclick=()=>selectAge(+b.dataset.age))}
function openAgePanel(){clearMovement();
 if(F&&F.get().ageLock&&F.get().pin){F.openPanel();return}pendingAge=null;
 $('ageConfirm').classList.remove('show');renderAgeSelectors();
 $('agePanel').classList.add('show')}
function closeAgePanel(){pendingAge=null;$('ageConfirm').classList.remove('show');
 $('agePanel').classList.remove('show');renderAgeSelectors()}
function selectAge(age){const idx=missionIndexForAge(age),m=MISSIONS[idx];
 if(idx===S.mission&&age!==S.age){S.age=age;rebuildPlayer();save();
  closeAgePanel();refresh();
  toast(T[lang].ageDone.replace('{age}',age).replace('{mission}',pick(m)));
  sfx('success');return}
 if(idx===S.mission){toast(T[lang].ageAlready.replace('{age}',age));closeAgePanel();return}
 pendingAge=age;renderAgeSelectors();
 $('agePanel').classList.add('show');
 $('ageConfirmText').innerText=T[lang].ageConfirm
  .replaceAll('{age}',age).replace('{mission}',pick(m))
  .replace('{diamonds}',S.diamonds)+'\n'+difficultyLabel(m.age);
 $('ageConfirm').classList.add('show');sfx('click')}
function switchAge(age){const idx=missionIndexForAge(age),m=MISSIONS[idx];
 if(bikeState)dismountBike(true);
 escort=null;completingMission=false;clearMovement();
 // Diamonds are preserved; only mission progress restarts at this age.
 S.mission=idx;S.step=0;S.gotList=[];S.seq=0;S.age=age;
 S.preserveDiamonds=true;stepTimeLeft=null;seqOrder=null;seqShowUntil=0;
 npcs.forEach((n,i)=>{const mm=MISSIONS[i];
  n.baseY=characterBaseY(mm.x,mm.z);n.g.position.set(mm.x,n.baseY,mm.z);
  n.g.rotation.y=Math.atan2(-mm.x,-mm.z);setCharMode(n.g,'idle',1);
  if(n.fader){n.fader.x=mm.x;n.fader.z=mm.z}});
 rebuildPlayer(); // character size for the age; teen model from 15
 player.position.set(0,characterBaseY(0,13),13);player.rotation.y=Math.PI;
 playerBaseY=player.position.y;camYaw=0;camPitch=.30;camResetT=0;
 guideRouteKey='';resetStepProgress();questSig='';save();
 closeAgePanel();refresh();startEntranceMotto(); // start title + age row update now, not on next motto tick
 toast(T[lang].ageDone.replace('{age}',age)
  .replace('{mission}',pick(m)));sfx('success')}
function refresh(){const t=T[lang];document.documentElement.lang=lang==='zh'?'zh-Hans':lang==='tw'?'zh-Hant':lang;document.documentElement.dir=lang==='he'?'rtl':'ltr';
document.title=mottoText(mottoIdx)+' 💛 v10.0';
updateEntranceMotto(false);$('brandLine').textContent='💛 '+(lang==='he'?'אור הלב™':'Or HaLev™');$('subtitle').textContent=t.sub;$('choose').textContent=t.choose;updateLoadingUI();$('hint').textContent=t.hint;
$('logo').textContent='💛 '+(lang==='he'?'אור הלב™':'Or HaLev™');if($('mottoBanner').classList.contains('show')){$('mottoBanner').dir=lang==='he'?'rtl':'ltr';$('mottoBanner').querySelector('.mottoText').textContent=mottoText(mottoIdx-1)}$('act').textContent=t.help;$('langBtn').textContent=$('startLang').textContent='🌐 '+LANG_NAMES[lang]+' ▾';$('credits').textContent=t.credits;$('rightsLine').textContent=t.rights;$('rightsHud').textContent=t.rights;$('termsBtn').textContent=t.termsBtn;$('privacyBtn').textContent=t.privacyBtn;$('legalClose').textContent=t.legalClose;if($('legalPanel').classList.contains('show'))openLegal(legalKind);document.querySelectorAll('#langPanel button').forEach(b=>{b.classList.toggle('current',b.dataset.lang===lang);b.setAttribute('aria-selected',b.dataset.lang===lang?'true':'false');b.textContent=(b.dataset.lang===lang?'✓ ':'')+LANG_NAMES[b.dataset.lang]});
$('diam').textContent='💎 '+S.diamonds;$('age').textContent=T[lang].ageBtn.replace('{age}',S.age);$('agePickLabel').textContent=T[lang].agePick;$('ageTitle').textContent=T[lang].ageTitle;$('ageSub').textContent=T[lang].ageSub;$('ageYes').textContent=T[lang].ageYes;$('ageNo').textContent=T[lang].ageNo;$('ageClose').textContent=T[lang].ageClose;renderAgeSelectors();
$('resetBtn').title=t.reset;updateSoundBtn();$('resetStart').textContent=t.reset;
if(F){$('parentBtn').title=F.t().parents;$('voiceBtn').textContent=F.get().voice?'🎙️':'🔇';$('voiceBtn').title=F.t().voice;$('safetyBadge').textContent=F.safety();$('startParents').textContent=F.t().parents;$('startSibling').textContent=F.t().sibling+': '+(F.get().sibling?F.t().on:F.t().off)}
signMeshes.forEach(s=>{s.mesh.material.map=signTexture(s.he,s.en,s.bg||'#e91e63');s.mesh.material.needsUpdate=true});
npcs.forEach((n,i)=>{const old=n.lab;n.g.remove(old);n.lab=labelSprite(npcName(i));n.lab.position.y=NPCSTYLE[i].height+.55;n.g.add(n.lab)});
player.remove(playerLabel);playerLabel=labelSprite(lang==='he'?'אני':trEn('Me'));playerLabel.position.y=playerHeightForAge(S.age)+.55;player.add(playerLabel);
renderChars();questSig='';buildStepMarkers();updateQuest();updateLandscapeGate();
if(bikeState){const old=bikeState.label;bikeState.g.remove(old);
 bikeState.label=labelSprite('🚲 '+(lang==='he'?'אופניים':trEn('Bicycle')));
 bikeState.label.position.y=2.85;bikeState.label.visible=!bikeState.riding;
 bikeState.g.add(bikeState.label);updateBikeBtn()}}
const HELP_RANGE=3.8; // centre-to-centre in world units; bodies are ~0.65 radius each
const METERS_PER_UNIT=.6; // character height ~3 units, so display metres at this scale
function currentStep(){const m=MISSIONS[S.mission];return m?m.steps[Math.min(S.step,m.steps.length-1)]:null}
function stepPoints(st){return st&&st.points?st.points:[]}
function nextPointIndex(st){if(!st||!st.points)return -1;
if(st.type==='collect'){for(let i=0;i<st.points.length;i++)if(!S.gotList.includes(i))return i;return -1}
return Math.min(S.gotList.length,st.points.length-1)}
function missionTarget(m){const st=currentStep();
if(st&&st.points&&st.points.length){const i=nextPointIndex(st);if(i>=0)return{x:st.points[i][0],z:st.points[i][1]}}
// Person steps track the NPC's actual position (Grandma moves during the
// escort), never a stale fixed coordinate.
if(st&&st.type==='bike'&&bikeState)return{x:bikeState.g.position.x,z:bikeState.g.position.z};
const n=npcs[S.mission];
if(n&&st&&['goto','escort','choice','resource','sequence'].includes(st.type))return{x:n.g.position.x,z:n.g.position.z};
if(st&&st.x!==undefined)return{x:st.x,z:st.z};
return n?{x:n.g.position.x,z:n.g.position.z}:m}
function missionDistance(m){const q=missionTarget(m);return Math.hypot(player.position.x-q.x,player.position.z-q.z)}
function formatDistance(d){const meters=d*METERS_PER_UNIT;return (meters<10?meters.toFixed(1):Math.round(meters))+'m'}
function collectItemMeta(st,i){
if(st&&st.items&&st.items[i])return{icon:st.items[i][0],label:st.items[i][{he:1,en:2,fr:3,es:4,zh:5,tw:6}[lang]]||st.items[i][2]};
if(st&&st.type==='timed')return{icon:'⏱️',label:lang==='he'?'נקודה':trEn('Checkpoint')};
return{icon:'⭐',label:lang==='he'?'נקודה':trEn('Point')}}
function collectLabelSprite(text){const cv=document.createElement('canvas');cv.width=512;cv.height=160;
const x=cv.getContext('2d');x.beginPath();
if(x.roundRect)x.roundRect(56,18,400,112,56);else x.rect(56,18,400,112);
x.fillStyle='rgba(13,42,82,.92)';x.fill();x.lineWidth=8;x.strokeStyle='#ffd54f';x.stroke();
x.font='900 58px "Segoe UI",system-ui,Arial,sans-serif';x.fillStyle='#ffffff';
x.textAlign='center';x.textBaseline='middle';x.fillText(text,256,76,380);
const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;
const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthTest:false,depthWrite:false,sizeAttenuation:true}));
s.scale.set(3.4,1.06,1);s.renderOrder=24;return s}
function buildStepMarkers(){while(stepMarkers.children.length)stepMarkers.remove(stepMarkers.children[0]);
const st=currentStep();if(!st||!st.points)return;
st.points.forEach((pt,i)=>{if(st.type==='collect'&&i>=collectNeed(st))return;const done=st.type==='collect'?S.gotList.includes(i):i<S.gotList.length;
if(done)return;const next=i===nextPointIndex(st);
const meta=collectItemMeta(st,i);
const g=new THREE.Group();g.position.set(pt[0],0,pt[1]);
// Tall glowing beam so the target is visible from far / behind scenery.
const beam=new THREE.Mesh(new THREE.CylinderGeometry(next?.34:.24,next?.55:.4,7.5,18,1,true),
new THREE.MeshBasicMaterial({color:next?0xffd54f:0x69f0ae,transparent:true,opacity:next?.34:.22,depthWrite:false,side:THREE.DoubleSide}));
beam.position.y=3.75;beam.castShadow=false;beam.renderOrder=15;g.add(beam);
const orb=sph(next?.62:.44,next?0xffd54f:0x69f0ae,0,1.65,0,g);
orb.material=new THREE.MeshBasicMaterial({color:next?0xffd54f:0x69f0ae,depthTest:false,transparent:true,opacity:.96});
orb.castShadow=false;orb.renderOrder=16;
const halo=new THREE.Mesh(new THREE.TorusGeometry(next?1.45:1.05,.12,8,36),new THREE.MeshBasicMaterial({color:next?0xff8a3d:0x00bcd4}));
halo.rotation.x=Math.PI/2;halo.position.y=.18;g.add(halo);
// Icon + name label: exactly WHAT to collect, floating above the item.
const lab=collectLabelSprite(meta.icon+' '+meta.label);
lab.position.y=next?3.55:3.15;if(!next)lab.scale.multiplyScalar(.82);g.add(lab);
g.userData.phase=i*1.3;g.userData.next=next;stepMarkers.add(g)})}
function resetStepProgress(){S.gotList=[];S.seq=0;armSequence();const st=currentStep();stepTimeLeft=stepTime(st);buildStepMarkers();save()}
function advanceStep(){const m=MISSIONS[S.mission];if(!m)return;
if(S.step>=m.steps.length-1){completeMission(m);return}
const doneStep=currentStep();
S.step++;resetStepProgress();sfx('step');
showDeed(doneStep?pick(doneStep):'',0,undefined,true);setTimeout(speakMission,900);
toast(T[lang].stepDone);questSig='';updateQuest()}
window.__missionChoice=function(i){const st=currentStep();if(!st)return;
if(st.type==='sequence'){if(i===S.seq){S.seq++;save();sfx('collect');
if(S.seq>=st.sequence.length){advanceStep();return}toast('⭐ '+S.seq+'/'+st.sequence.length)}
else{S.seq=0;save();armSequence(3500);toast(T[lang].tryAgain)}questSig='';updateQuest();return}
if(st.type==='choice'||st.type==='resource'){
if(i===st.answer)advanceStep();else{sfx('gentle');toast(T[lang].tryAgain)}}}
function updateMissionPlay(dt,t){const st=currentStep();if(!st||escort||familyPaused||document.body.classList.contains('start-open'))return;
stepMarkers.children.forEach(g=>{g.position.y=Math.sin(t*3+g.userData.phase)*.18;g.rotation.y+=dt*1.6});
if(st.time){if(stepTimeLeft===null)stepTimeLeft=stepTime(st);stepTimeLeft-=dt;
if(stepTimeLeft<=0){resetStepProgress();toast(T[lang].timeUp);questSig='';updateQuest();return}}
if(st.points&&st.points.length){const i=nextPointIndex(st);if(i<0)return;
const pt=st.points[i];let d=Math.hypot(player.position.x-pt[0],player.position.z-pt[1]);
if(sibling&&sibling.userData.loaded)d=Math.min(d,Math.hypot(sibling.position.x-pt[0],sibling.position.z-pt[1])); // sibling helps collect
const radius=pointRadius(st);
if(d<=radius){if(st.type==='collect'){if(!S.gotList.includes(i))S.gotList.push(i)}
else if(S.gotList.length===i)S.gotList.push(i);
sfx('collect');save();buildStepMarkers();if(window.__cheer)__cheer();
toast('✨ '+S.gotList.length+'/'+collectNeed(st));questSig='';
if(S.gotList.length>=collectNeed(st))advanceStep();else updateQuest()}}}
function updateQuest(){const t=T[lang],m=MISSIONS[S.mission];
// v10.2: in other worlds the world-mission banner replaces the home
// quest card (which pointed at a hidden city mission).
if(window.__orWorld&&window.__orWorld!=='home'){$('quest').style.display='none';$('act').style.display='none';return}
$('quest').style.display='';
if(!m){$('quest').innerHTML=`<b>🏆 ${t.all}</b><br><button onclick="window.__resetProgress()">${t.replay}</button>`;marker.visible=ring.visible=false;stepMarkers.visible=false;$('act').style.display='none';return}
const st=currentStep(),d=missionDistance(m),q=missionTarget(m);
const escortStage=typeof escort!=='undefined'&&escort?(escort.phase==='greet'?t.greet:escort.phase==='walk'?t.crossing:t.thanks):'';
const near=d<=helpRange();
let extra='';
if(st.points){const ni=nextPointIndex(st),meta=ni>=0?collectItemMeta(st,ni):null;
extra+=`<br>✨ ${t.collected}: <b><bdi>${S.gotList.length}/${collectNeed(st)}</bdi></b>`+
(meta?`<br><span class="collectWhat">${meta.icon} ${lang==='he'?'לאסוף':trEn('Collect')}: ${meta.label}</span>`:'')}
if(st.time)extra+=`<br><span class="timer">⏱️ ${Math.max(0,Math.ceil(stepTimeLeft===null?stepTime(st):stepTimeLeft))}s</span>`;
const seqVisible=st.type==='sequence'&&Date.now()<seqShowUntil;
if(st.type==='sequence')extra+=seqVisible?`<br>${t.memorize}<br><span dir="ltr">${st.sequence.join(' ')}</span><br>⭐ <bdi>${S.seq}/${st.sequence.length}</bdi>`
:`<br>${t.hiddenOrder}<br>⭐ <bdi>${S.seq}/${st.sequence.length}</bdi> <button onclick="window.__showSequence()">${t.showAgain}</button>`;
const canChoose=near&&(st.type==='choice'||st.type==='resource'||st.type==='sequence');
if(canChoose){if(st.type==='sequence'&&(!seqOrder||seqStepKey!==S.mission+':'+S.step))armSequence();
const opts=st.type==='sequence'?(seqOrder||st.sequence.map((_,i)=>i)).map(i=>({he:st.sequence[i],en:st.sequence[i],i})):st.choices.map((c,i)=>({...c,i}));
extra+=(currentDifficulty().hint?`<br>${t.diffHint}`:'')+`<br>${t.answer}<div class="choices">`+opts.map(c=>`<button onclick="window.__missionChoice(${c.i})">${pick(c)}</button>`).join('')+'</div>'}
else if(st.type==='bike')extra+=`<br>${near?t.bikeMount:t.follow}`;
else if(st.type==='collect')extra+=`<br>${d<=pointRadius(st)?t.collecting:t.follow}`;
else if(st.type==='route'||st.type==='timed')extra+=`<br>${d<=pointRadius(st)?t.checkpoint:t.follow}`;
else if(near&&!escortStage)extra+=`<br>${t.ready}`;
else if(!escortStage)extra+=`<br>${t.follow} · ${t.far}`;
if(bikeAgeOk())extra+=`<br>${bikeState&&bikeState.riding?t.bikeRiding:t.bikeHint}`;
extra+=familyStoryLine()+`<br><button onclick="window.__speakQuest()">🎙️ ${F?F.t().listen:''}</button>`;
const dots=m.steps.map((_,i)=>i<S.step?'●':i===S.step?'◉':'○').join(' ');
const sig=[lang,S.mission,S.step,S.gotList.join(','),S.seq,seqVisible,canChoose,Math.ceil(stepTimeLeft||0),escortStage,near,d.toFixed(1),S.diamonds,m.d].join('|');
if(sig!==questSig){questSig=sig;
$('quest').classList.toggle('expanded',!!canChoose||st.type==='sequence');
$('quest').innerHTML=`<div class="qhead"><b>💛 ${pick(m)}</b><button class="qtoggle" aria-label="toggle">${$('quest').classList.contains('collapsed')?'▾':'▴'}</button></div><div class="qbody"><span class="steps">${dots}</span> ${t.step} <bdi>${S.step+1}/${m.steps.length}</bdi> · 🎂 <bdi>${m.age}</bdi> · ${difficultyLabel(m.age)}<br>${st.type==='collect'?pick(st).replace(/\d+/,collectNeed(st)):pick(st)}<br><span class="dist" dir="ltr">${formatDistance(d)}</span> · 🎁 ${t.reward} <bdi>+${missionReward(m)}💎</bdi>${escortStage?'<br>'+escortStage:''}${extra}</div>`}
const act=$('act');
const personStep=['goto','escort','choice','resource','sequence','bike'].includes(st.type);
act.textContent=escort?t.crossing:canChoose?(st.type==='sequence'?t.helpOrder:t.helpChoose):
personStep?(near?t.help:t.helpGo):
st.type==='collect'?(d<=pointRadius(st)?t.helpCollect:t.helpFollow):
(d<=pointRadius(st)?t.helpRoute:t.helpFollow);
act.classList.toggle('ready',!escort&&((near&&(st.type==='goto'||st.type==='escort'||st.type==='bike'))||(st.points&&d<=pointRadius(st))));
act.disabled=!!escort;act.style.opacity=escort?.45:1;act.style.display='';
stepMarkers.visible=true;
marker.visible=personStep;ring.visible=true;
ring.material.color.setHex(personStep?0xffd54f:st.type==='collect'?0x35c759:0x29b6f6);
$('edgeIcon').textContent=personStep?'!':'✨';
marker.position.set(q.x,5.45+Math.sin(performance.now()/300)*.18,q.z);ring.position.set(q.x,.12,q.z)}
function resetJoystick(){joyId=null;joyVec={x:0,y:0};const st=$('stick');
if(st){st.style.transition='transform .14s ease-out';st.style.transform='translate(-50%,-50%)'}}
function clearMovement(){target=null;pathQueue=[];tapMarker.visible=false;vel.set(0,0,0);resetJoystick()}
function setLang(l){if(!LANGS.includes(l))return;clearMovement();lang=l;
 localStorage.setItem('city-kindness-lang',lang);
 closeLangPanel();refresh()}
function setLangExpanded(open){$('startLang').setAttribute('aria-expanded',open?'true':'false');$('langBtn').setAttribute('aria-expanded',open?'true':'false')}
function closeLangPanel(){$('langPanel').classList.remove('show');setLangExpanded(false)}
function openLangPanel(){clearMovement();
 if(F&&F.get().langLock&&F.get().pin){F.openPanel();return}
 document.querySelectorAll('#langPanel button').forEach(b=>{b.classList.toggle('current',b.dataset.lang===lang);b.setAttribute('aria-selected',b.dataset.lang===lang?'true':'false');b.textContent=(b.dataset.lang===lang?'✓ ':'')+LANG_NAMES[b.dataset.lang]});
 $('langPanel').classList.add('show')}
$('langBtn').onclick=openLangPanel;$('startLang').onclick=openLangPanel;
document.querySelectorAll('#langPanel button').forEach(b=>b.onclick=()=>setLang(b.dataset.lang));
$('langPanel').addEventListener('click',e=>{if(e.target.id==='langPanel')closeLangPanel()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLangPanel()});
// v7.4 rights: internal terms/privacy pages in all 6 languages
let legalKind='terms';
function openLegal(kind){legalKind=kind;const t=T[lang];$('legalPanel').dir=lang==='he'?'rtl':'ltr';$('legalTitle').textContent=kind==='terms'?t.termsTitle:t.privacyTitle;$('legalBody').textContent=kind==='terms'?t.termsBody:t.privacyBody;$('legalClose').textContent=t.legalClose;$('legalPanel').classList.add('show')}
$('termsBtn').onclick=()=>openLegal('terms');$('privacyBtn').onclick=()=>openLegal('privacy');
$('legalClose').onclick=()=>$('legalPanel').classList.remove('show');
$('legalPanel').addEventListener('click',e=>{if(e.target.id==='legalPanel')$('legalPanel').classList.remove('show')});
function openStart(){pendingEnter=false;clearMovement();
 $('start').style.display='flex';document.body.classList.add('start-open');
 refresh();startEntranceMotto(); // title, age row and difficulty current immediately
 updateLoadingUI();updateLandscapeGate()}
$('charBtn').onclick=openStart;
$('loadRetry').onclick=()=>location.reload();
function completeEnter(){if(!canEnter())return false;
 if(gameEntered&&!document.body.classList.contains('start-open'))return true;
 pendingEnter=false;gameEntered=true;
 if(!soundMuted)ensureAudio();sfx('step');clearMovement();
 $('start').style.display='none';document.body.classList.remove('start-open');
 mottoIdx=(mottoIdx+1)%MOTTOES.length;mottoNextAt=Date.now()+25000;
 updateLandscapeGate();setTimeout(()=>{const v=CHAR_VOICE[lang]||CHAR_VOICE.en;speakAsChar(v.greet)},700);return true}
async function enterGame(){if(!canEnter())return;
 if(landscapeRequiredDevice()){landscapeGateArmed=true;pendingEnter=true;
  if(isPortraitViewport())updateLandscapeGate();
  await requestLandscapeMode();
  if(isPortraitViewport()){pendingEnter=true;updateLandscapeGate();return}}
 completeEnter()}
$('enter').onclick=enterGame;
function resetCamera(){camResetT=1;toast(T[lang].camReset)}
$('camBtn').onclick=()=>{sfx('click');resetCamera()};
$('soundBtn').onclick=()=>toggleSound();updateSoundBtn();
{const db=$('dialogBubble');if(db){db.onclick=e=>{if(e.target.id==='dlgClose')endDialog();else skipDialogLine()}}}
let resetArmUntil=0;
function resetProgress(){if(Date.now()>resetArmUntil){resetArmUntil=Date.now()+4000;toast(T[lang].resetConfirm);return}
resetArmUntil=0;escort=null;completingMission=false;endDialog();dialogOpenDone.clear();dialogCloseDone.clear();clearMovement();
if(bikeState)dismountBike(true);
S={diamonds:0,bonusDiamonds:0,age:5,mission:0,step:0,gotList:[],seq:0};
if(F)F.resetFamilyProgress();refreshStoryWorld();stepTimeLeft=null;seqOrder=null;seqShowUntil=0;save();
npcs.forEach((n,i)=>{const m=MISSIONS[i];
n.baseY=characterBaseY(m.x,m.z);n.g.position.set(m.x,n.baseY,m.z);
n.g.rotation.y=Math.atan2(-m.x,-m.z);setCharMode(n.g,'idle',1);
if(n.fader){n.fader.x=m.x;n.fader.z=m.z}});
rebuildPlayer();
player.position.set(0,characterBaseY(0,13),13);player.rotation.y=Math.PI;
playerBaseY=player.position.y;camYaw=0;camPitch=.30;camResetT=0;
guideRouteKey='';buildStepMarkers();questSig='';
if(canEnter()&&!((landscapeGateArmed||landscapeRequiredDevice())&&isPortraitViewport()))completeEnter();
else{if(canEnter())pendingEnter=true;
openStart()}
refresh();toast(T[lang].resetDone)}
window.__resetProgress=resetProgress;
$('resetBtn').onclick=resetProgress;$('resetStart').onclick=resetProgress;
$('age').onclick=openAgePanel;$('ageClose').onclick=closeAgePanel;$('ageNo').onclick=closeAgePanel;$('ageYes').onclick=()=>{if(pendingAge!==null)switchAge(pendingAge)};$('agePanel').addEventListener('click',e=>{if(e.target.id==='agePanel')closeAgePanel()});
// HUD taps must never reach the canvas click-to-move / camera drag
$('quest').addEventListener('click',e=>{if(e.target.closest('.choices button'))return;
if(e.target.closest('.qtoggle')||e.target.closest('.qhead')){$('quest').classList.toggle('collapsed');questSig='';updateQuest()}});
document.querySelectorAll('.hud,#start,#agePanel,#legalPanel').forEach(el=>{['pointerdown','pointerup','pointercancel'].forEach(ev=>
el.addEventListener(ev,e=>e.stopPropagation()))});
let escort=null,completingMission=false;
function completeMission(m){if(completingMission)return;completingMission=true;const deedIdx=S.mission;const n=npcs[S.mission],q=n?{x:n.g.position.x,z:n.g.position.z}:m;
const shared=!!(F&&F.get().sibling);
const reward=missionReward(m)+(shared?5:0);
const chapterBefore=F?F.chapterFor(S.mission):0;
S.diamonds+=reward;S.mission++;S.doneCount=(S.doneCount||0)+1;S.step=0;S.gotList=[];S.seq=0;stepTimeLeft=null;
if(F)F.recordMission(deedIdx,DEEDS[deedIdx]?pick(DEEDS[deedIdx]):pick(m),shared);
refreshStoryWorld();parentsCheer();
const prevAge=S.age;if(MISSIONS[S.mission])S.age=MISSIONS[S.mission].age;
rebuildPlayer();if(S.age!==prevAge)setTimeout(()=>toast(T[lang].ageDone.replace('{age}',S.age).replace('{mission}',pick(MISSIONS[S.mission]))),4200);if(bikeState&&bikeState.riding){bikeState.headHelmet=null;attachBikeHelmet()}
save();buildStepMarkers();questSig=''; // grows taller with age; teen model from 15
$('diam').textContent='💎 '+S.diamonds;
sfx('success');if(window.__cheer)__cheer();
showDeed(DEEDS[deedIdx]?pick(DEEDS[deedIdx]):pick(m),reward,S.diamonds,false);
try{if([0,1,11].includes(deedIdx)&&n){playEmote(player,'hug',n.g);playEmote(n.g,'hug',player)}else if(n)playEmote(n.g,'bow',player)}catch(e){}
if(!playMissionDialog(deedIdx,'close'))speakAsChar((CHAR_VOICE[lang]||CHAR_VOICE.en).done);
if(F&&F.chapterFor(S.mission)>chapterBefore)
 setTimeout(()=>{toast('📖 '+F.t().chapter+' '+(F.chapterFor(S.mission)+1)+': '+F.chapterName(S.mission)+' · 🏡 '+F.homeName(S.mission));
  speakText(F.chapterName(S.mission))},3900);
if(F)setTimeout(()=>{if(!document.body.classList.contains('start-open'))F.showReal()},4600);
mottoAfterMission();if(window.__checkUnlocks)setTimeout(window.__checkUnlocks,5200);
toast(`💎 ${T[lang].done} +${reward} ${T[lang].gems} · ${T[lang].total}: ${S.diamonds}`);refresh();completingMission=false;
for(let i=0;i<24;i++){const h=sph(.16,[0xff4081,0xffd54f,0x69f0ae][i%3],q.x+(Math.random()-.5)*3,2+Math.random()*2,q.z+(Math.random()-.5)*3);
h.material=new THREE.MeshBasicMaterial({color:h.material.color});setTimeout(()=>scene.remove(h),1400)}}
function startEscort(m){clearMovement();
const gn=npcs[0].g.position;
escort={phase:'greet',t:0,seg:0,lastDist:1e9,stuckT:0,onRoad:false,safeSide:false,path:[[gn.x,gn.z],[8.2,5.2],[9,2.5],[9,-5.2],[7.5,-7]]};
sfx('escort');toast(T[lang].greet);updateQuest()}
let lastHelpAt=0;
function doHelp(){if(landscapeBlocked)return false;const now=performance.now();
if(now-lastHelpAt<450)return false; // pointerdown+click / double-tap = one help
const m=MISSIONS[S.mission],st=currentStep();if(!m||!st||escort)return false;
const q=missionTarget(m),d=missionDistance(m);
const personStep=['goto','escort','choice','resource','sequence','bike'].includes(st.type);
if(st.type==='bike'&&d<=helpRange()+.6){lastHelpAt=now;
if(mountBike())advanceStep();return 'clear'}
if(bikeState&&bikeState.riding&&personStep&&d<=helpRange()){
lastHelpAt=now;toast(T[lang].bikeDismount);return 'clear'}
if(personStep&&d<=helpRange()){lastHelpAt=now;
if(st.type==='escort'){playMissionDialog(S.mission,'open');startEscort(m);return 'clear'}
if(st.type==='goto'){playMissionDialog(S.mission,'open');advanceStep();return 'clear'}
playMissionDialog(S.mission,'open');toast(T[lang].answer);questSig='';updateQuest();return 'clear'}
if(st.points&&d<=pointRadius(st)){lastHelpAt=now;
toast(st.type==='collect'?T[lang].collecting:T[lang].checkpoint);return 'clear'}
// Far away: the button, quest text and sparkles all say the same thing —
// follow the sparkles — and pressing it walks that exact route.
lastHelpAt=now;
if(setTapTarget(q.x,q.z,personStep?helpRange():pointRadius(st))){
toast(T[lang].follow);return 'walk'}
return false}
function escortProgress(){if(!escort)return 0;const n=npcs[0];let total=0,done=0;
for(let i=1;i<escort.path.length;i++){const seg=Math.hypot(escort.path[i][0]-escort.path[i-1][0],escort.path[i][1]-escort.path[i-1][1]);total+=seg;
if(i<=escort.seg)done+=seg;else if(i===escort.seg+1)done+=seg-Math.hypot(escort.path[i][0]-n.g.position.x,escort.path[i][1]-n.g.position.z)}
return total?THREE.MathUtils.clamp(done/total,0,1):0}
function updateCrossingBanner(){const el=$('crossing');
if(!escort){el.style.display='none';return}
el.style.display='flex';
const pct=escort.phase==='greet'?0:escort.phase==='thanks'?100:Math.round(escortProgress()*100);
$('crossFill').style.width=pct+'%';
$('crossText').textContent=(escort.phase==='greet'?T[lang].lookBoth:
escort.phase==='thanks'?T[lang].safeSide:
npcs[0].g.position.z<4.5&&npcs[0].g.position.z>-4.5?T[lang].onRoad:T[lang].crossing)+' · '+pct+'%'}
function updateEscort(dt,t){updateCrossingBanner();if(!escort)return;const m=MISSIONS[0],n=npcs[0];escort.t+=dt;
const face=(o,x,z)=>o.rotation.y=Math.atan2(x-o.position.x,z-o.position.z);
if(escort.phase==='greet'){face(player,n.g.position.x,n.g.position.z);face(n.g,player.position.x,player.position.z);
setCharMode(n.g,'wave',1);setCharMode(player,'idle',1);
if(escort.t>1.25){escort.phase='walk';escort.t=0;toast(T[lang].lookBoth);updateQuest()}return}
if(escort.phase==='walk'){let target=escort.path[escort.seg+1];
if(!target){escort.phase='thanks';escort.t=0;toast(T[lang].thanks);updateQuest();return}
let dx=target[0]-n.g.position.x,dz=target[1]-n.g.position.z,d=Math.hypot(dx,dz);
// Stall watchdog: if progress stops (collision/tab hitch), nudge onward.
if(d<escort.lastDist-.01){escort.lastDist=d;escort.stuckT=0}else escort.stuckT+=dt;
if(escort.stuckT>2&&d<1.6){escort.seg++;escort.stuckT=0;escort.lastDist=1e9;
target=escort.path[escort.seg+1];if(!target){escort.phase='thanks';escort.t=0;updateQuest();return}
dx=target[0]-n.g.position.x;dz=target[1]-n.g.position.z;d=Math.hypot(dx,dz)}
if(!escort.onRoad&&n.g.position.z<4.5&&n.g.position.z>-4.5){escort.onRoad=true;toast(T[lang].onRoad)}
if(escort.onRoad&&!escort.safeSide&&n.g.position.z<=-4.5){escort.safeSide=true;toast(T[lang].safeSide);if(window.__cheer)__cheer()}
const step=Math.min(d,dt*1.55),ux=d>.001?dx/d:0,uz=d>.001?dz/d:0;
n.g.position.x+=ux*step;n.g.position.z+=uz*step;
n.baseY=characterBaseY(n.g.position.x,n.g.position.z);
n.g.position.y=n.baseY;face(n.g,target[0],target[1]);
// Player walks beside Grandma (1.5 units away: no character overlap).
const px=n.g.position.x+uz*1.65,pz=n.g.position.z-ux*1.65;
player.position.x+=(px-player.position.x)*Math.min(1,dt*3.2);
player.position.z+=(pz-player.position.z)*Math.min(1,dt*3.2);
playerBaseY=characterBaseY(player.position.x,player.position.z);
player.position.y=playerBaseY;face(player,target[0],target[1]);
setCharMode(player,'walk',3.2);setCharMode(n.g,'walk',3.2);
vel.set(0,0,0);
// Arrive at each waypoint before advancing; finish only at the final
// point, after actually crossing the road (z<-4.5).
if(d<=Math.max(.12,step)){n.g.position.x=target[0];n.g.position.z=target[1];
escort.seg++;escort.lastDist=1e9;escort.stuckT=0}
if(escort.seg>=escort.path.length-1&&n.g.position.z<-4.5){
escort.phase='thanks';escort.t=0;toast(T[lang].thanks);updateQuest()}
return}
if(escort.phase==='thanks'){face(player,n.g.position.x,n.g.position.z);face(n.g,player.position.x,player.position.z);
setCharMode(n.g,'cheer',1);setCharMode(player,'cheer',1);
if(escort.t>1.5){escort=null;updateCrossingBanner();advanceStep()}}
}
const helpTap=e=>{e.preventDefault();e.stopPropagation();if(doHelp()==='clear')clearMovement()};
$('act').addEventListener('pointerdown',helpTap);$('act').addEventListener('click',helpTap);
addEventListener('keydown',e=>{if(e.code==='Space'||e.code==='KeyE'){if(doHelp()==='clear')clearMovement()}
if(e.code==='KeyB'&&!document.body.classList.contains('start-open'))toggleBike()});
$('bikeBtn').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();toggleBike()});
// --- Tap-to-move pathfinding (grid A* around every collider) ---
let pathQueue=[],pathGoal=null,pathReplans=0,stuckCheck={x:0,z:0,t:0};
let pathBestDist=1e9,pathStuckT=0,pathSide=1,pathReach=0;
function blockedAt(x,z,pad=.74){if(Math.abs(x)>PLAYER_BOUND||Math.abs(z)>PLAYER_BOUND)return true;
for(const c of colliders){if(typeof window!=='undefined'&&window.__orWorld&&window.__orWorld!=='home'&&!c.world)continue;const dx=x-c.x,dz=z-c.z;
if(c.box){const cs=Math.cos(c.box.rot),sn=Math.sin(c.box.rot);
if(Math.abs(cs*dx-sn*dz)<c.box.hw+pad&&Math.abs(sn*dx+cs*dz)<c.box.hd+pad)return true}
else if(dx*dx+dz*dz<(c.r+pad)*(c.r+pad))return true}return false}
function lineClear(x0,z0,x1,z1){const d=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.ceil(d/.5));
for(let i=1;i<n;i++){const t=i/n;if(blockedAt(x0+(x1-x0)*t,z0+(z1-z0)*t,.74))return false}return true}
function nearestFree(x,z){if(!blockedAt(x,z))return[x,z];
for(let r=1;r<=14;r+=.7)for(let a=0;a<16;a++){const nx=x+Math.cos(a/16*6.283)*r,nz=z+Math.sin(a/16*6.283)*r;
if(!blockedAt(nx,nz))return[nx,nz]}return null}
function nearestFreeWithin(x,z,maxR){if(!blockedAt(x,z))return[x,z];
for(let r=.4;r<=maxR;r+=.4)for(let a=0;a<24;a++){
const nx=x+Math.cos(a/24*6.283)*r,nz=z+Math.sin(a/24*6.283)*r;
if(!blockedAt(nx,nz))return[nx,nz]}return null}
function findPath(sx,sz,gx,gz,reach=0){const start=nearestFree(sx,sz);
const goal=reach?nearestFreeWithin(gx,gz,reach)||nearestFree(gx,gz):nearestFree(gx,gz);
if(!start||!goal)return null;
const shifted=Math.hypot(start[0]-sx,start[1]-sz)>.3;
if(lineClear(start[0],start[1],goal[0],goal[1]))
return shifted?[start,[goal[0],goal[1]]]:[[goal[0],goal[1]]];
const CELL=1.6,MIN=-56,N=Math.floor((56-MIN)/CELL)+1;
const key=(i,j)=>j*N+i,open=new Map(),came=new Map(),gs=new Map();
const si=Math.round((start[0]-MIN)/CELL),sj=Math.round((start[1]-MIN)/CELL);
const gi=Math.round((goal[0]-MIN)/CELL),gj=Math.round((goal[1]-MIN)/CELL);
const hcost=(i,j)=>Math.hypot(i-gi,j-gj);
open.set(key(si,sj),[si,sj]);gs.set(key(si,sj),0);let guard=0;
while(open.size&&guard++<6000){let bestK=null,bestF=1e18,best=null;
for(const[k,v]of open){const f=(gs.get(k)??1e18)+hcost(v[0],v[1]);if(f<bestF){bestF=f;bestK=k;best=v}}
open.delete(bestK);const[ci,cj]=best;
if(ci===gi&&cj===gj){const pts=[];let k=bestK;
while(k!==undefined){const i=k%N,j=Math.floor(k/N);pts.push([MIN+i*CELL,MIN+j*CELL]);k=came.get(k)}
pts.reverse();pts.push(goal);
// Smooth: skip waypoints with a clear straight line.
const smooth=shifted?[start]:[];let cur=start;
for(let i=0;i<pts.length;i++){if(i===pts.length-1||!lineClear(cur[0],cur[1],pts[i+1][0],pts[i+1][1])){smooth.push(pts[i]);cur=pts[i]}}
return smooth}
for(let di=-1;di<=1;di++)for(let dj=-1;dj<=1;dj++){if(!di&&!dj)continue;
const ni=ci+di,nj=cj+dj;if(ni<0||nj<0||ni>=N||nj>=N)continue;
const nx=MIN+ni*CELL,nz=MIN+nj*CELL;
if(blockedAt(nx,nz)&&!(ni===gi&&nj===gj))continue;
if(di&&dj&&(blockedAt(MIN+(ci+di)*CELL,MIN+cj*CELL)||blockedAt(MIN+ci*CELL,MIN+(cj+dj)*CELL)))continue;
const nk=key(ni,nj),ng=(gs.get(bestK)??1e18)+Math.hypot(di,dj);
if(ng<(gs.get(nk)??1e18)){gs.set(nk,ng);came.set(nk,bestK);open.set(nk,[ni,nj])}}}
return null}
function setTapTarget(x,z,reach=0){
const path=findPath(player.position.x,player.position.z,x,z,reach);
if(!path||!path.length){toast(T[lang].tapBlocked);return false}
pathQueue=path.map(pt=>new THREE.Vector3(pt[0],0,pt[1]));
pathGoal=pathQueue[pathQueue.length-1].clone();pathReplans=0;pathReach=reach;
target=pathQueue.shift();targetAge=0;pathBestDist=1e9;pathStuckT=0;
stuckCheck={x:player.position.x,z:player.position.z,t:0};
tapMarker.position.set(pathGoal.x,.18,pathGoal.z);tapMarker.visible=true;
toast(T[lang].tapGo);return true}
function replanPath(){if(!pathGoal)return false;
const goalDist=Math.hypot(pathGoal.x-player.position.x,pathGoal.z-player.position.z);
if(pathReach&&goalDist<=pathReach){target=null;pathQueue=[];tapMarker.visible=false;return true} // already in interaction range: arrived, not stuck
if(pathReplans>=4)return false;
pathReplans++;pathSide*=-1;
const replan=findPath(player.position.x,player.position.z,pathGoal.x,pathGoal.z,pathReach);
if(!replan||!replan.length)return false;
pathQueue=replan.map(pt=>new THREE.Vector3(pt[0],0,pt[1]));
const escape=nearestFree(player.position.x-(target?target.z-player.position.z:0)*.12*pathSide,
player.position.z+(target?target.x-player.position.x:0)*.12*pathSide);
if(escape&&Math.hypot(escape[0]-player.position.x,escape[1]-player.position.z)>.8)
pathQueue.unshift(new THREE.Vector3(escape[0],0,escape[1]));
target=pathQueue.shift()||null;targetAge=0;pathBestDist=1e9;pathStuckT=0;
return !!target}
// movement: keys, joystick, click-to-move, camera drag
const keys={},vel=new THREE.Vector3();let target=null,targetAge=0,camYaw=0,camPitch=.30,camResetT=0,joyVec={x:0,y:0};camera.position.set(0,10.6,31.5);camera.lookAt(0,1.8,10.4);
addEventListener('keydown',e=>keys[e.code]=1);addEventListener('keyup',e=>keys[e.code]=0);
addEventListener('blur',()=>{Object.keys(keys).forEach(k=>keys[k]=0);joyEnd()});
const joy=$('joy'),stick=$('stick');let joyId=null;
function joyUpdate(e){const r=joy.getBoundingClientRect(),max=r.width/2-26;
let dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);
const l=Math.hypot(dx,dy)||1,m=Math.min(l,max);dx*=m/l;dy*=m/l;
stick.style.transition='none';
stick.style.transform=`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px))`;
joyVec=Math.hypot(dx,dy)<4?{x:0,y:0}:{x:dx/max,y:dy/max}}
joy.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(joyId!==null)return;joyId=e.pointerId;
try{joy.setPointerCapture(e.pointerId)}catch(_){}joyUpdate(e)});
joy.addEventListener('pointermove',e=>{if(e.pointerId!==joyId)return;e.preventDefault();joyUpdate(e)});
const joyEnd=()=>resetJoystick();
joy.addEventListener('pointerup',joyEnd);joy.addEventListener('pointercancel',joyEnd);
joy.addEventListener('lostpointercapture',joyEnd);
addEventListener('pointerup',e=>{if(e.pointerId===joyId)joyEnd()});
addEventListener('pointercancel',e=>{if(e.pointerId===joyId)joyEnd()});
addEventListener('touchend',joyEnd);addEventListener('touchcancel',joyEnd);
const ray=new THREE.Raycaster(),groundPlane=new THREE.Plane(new THREE.Vector3(0,1,0),0);
let drag=null,moved=0;
$('c').addEventListener('dblclick',()=>resetCamera());
$('c').addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY};moved=0});
$('c').addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
moved+=Math.abs(dx)+Math.abs(dy);if(moved>8){camYaw-=dx*.006;camPitch=THREE.MathUtils.clamp(camPitch+dy*.0035,.10,.42);camResetT=0}drag={x:e.clientX,y:e.clientY}});
$('c').addEventListener('pointerup',e=>{if(drag&&moved<=8){const ndc=new THREE.Vector2(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1);
ray.setFromCamera(ndc,camera);const p=new THREE.Vector3();ray.ray.intersectPlane(groundPlane,p);
if(p){let tx=THREE.MathUtils.clamp(p.x,-PLAYER_BOUND,PLAYER_BOUND),tz=THREE.MathUtils.clamp(p.z,-PLAYER_BOUND,PLAYER_BOUND);
const m=MISSIONS[S.mission];
let reach=0;
if(m){const q=missionTarget(m);if(Math.hypot(tx-q.x,tz-q.z)<4.5){tx=q.x;tz=q.z;
const st=currentStep();reach=st&&st.points?pointRadius(st):helpRange()}}
setTapTarget(tx,tz,reach)}}drag=null});
function resize(){renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;
camera.fov=innerWidth<innerHeight?70:58;camera.updateProjectionMatrix();
updateLandscapeGate()}
addEventListener('resize',resize);resize();refresh();startEntranceMotto();
const clock=new THREE.Clock();let walkT=0,cheerT=0;window.__cheer=()=>cheerT=1.1;
function animate(){requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.066),t=clock.elapsedTime; // low-FPS devices still move at full speed
if(landscapeBlocked)return; // paused behind the rotate overlay; auto-resumes in landscape
if(familyPaused){if(!document.body.classList.contains('start-open'))
 renderer.render(scene,camera);return}
if(F&&gameEntered&&!document.body.classList.contains('start-open')){
 familySecond+=dt;
 if(familySecond>=1){familySecond-=1;F.addPlaySecond();
  const left=F.timeLeft();
  if(left<=60&&left>0&&!familyWarned){familyWarned=true;
   toast(F.t().warnMinute);speakText(F.t().warnMinute)}
  if(left<=0){clearMovement();F.showTimeUp();return}}}
const sibOn=!!(F&&F.get().sibling&&sibling);
const input=escort?new THREE.Vector3():new THREE.Vector3(
 (keys.KeyD||(!sibOn&&keys.ArrowRight)?1:0)-
 (keys.KeyA||(!sibOn&&keys.ArrowLeft)?1:0)+joyVec.x,0,
 (keys.KeyS||(!sibOn&&keys.ArrowDown)?1:0)-
 (keys.KeyW||(!sibOn&&keys.ArrowUp)?1:0)+joyVec.y);
if(input.lengthSq()>0){target=null;pathQueue=[];tapMarker.visible=false;input.normalize().applyAxisAngle(new THREE.Vector3(0,1,0),camYaw)}
else if(target){targetAge+=dt;input.subVectors(target,player.position);input.y=0;
const wpDist=input.length();
const passed=wpDist<1.7&&wpDist>pathBestDist+.38;
// A person target is reached at body distance: NPC separation rightly
// prevents walking into their centre, so do not stall against them.
const arriveDist=Math.max(pathQueue.length?.9:Math.max(.9,Math.min(pathReach||0,1.7)),vel.length()*dt*1.6);
if(wpDist<arriveDist||passed){target=pathQueue.shift()||null;targetAge=0;pathBestDist=1e9;pathStuckT=0;
if(!target){tapMarker.visible=false;input.set(0,0,0)}
else{input.subVectors(target,player.position);input.y=0;input.normalize()}}
else{input.normalize();
// Progress watchdog: grinding along a hedge still moves, so measure
// progress toward the waypoint itself, not raw movement.
if(wpDist<pathBestDist-.06){pathBestDist=wpDist;pathStuckT=0}else pathStuckT+=dt;
if((pathStuckT>.9||targetAge>7)&&pathGoal){
if(replanPath()&&target){input.subVectors(target,player.position);input.y=0;input.normalize()}
else{target=null;pathQueue=[];tapMarker.visible=false;input.set(0,0,0);
if(!(pathReach&&Math.hypot(pathGoal.x-player.position.x,pathGoal.z-player.position.z)<=pathReach))toast(T[lang].tapBlocked)}}}}
const riding=!!(bikeState&&bikeState.riding);
const speed=riding?(keys.ShiftLeft?18:15.5):(keys.ShiftLeft?13:8.8); // faster movement
if(input.lengthSq()>0)vel.lerp(input.multiplyScalar(speed),1-Math.exp(-dt*(riding?7:11))); // snappy, frame-rate independent
else{vel.multiplyScalar(Math.exp((riding?-3.6:-14)*dt));if(vel.length()<.05)vel.set(0,0,0)}
player.position.addScaledVector(vel,dt);
// Iterative depenetration with wall sliding: overlapping colliders and
// corners can no longer trap or oscillate the player.
for(let iter=0;iter<3;iter++){
for(const c of colliders){if((window.__jumpOffset||0)>1.0&&c.h<=2.4)continue;const dx=player.position.x-c.x,dz=player.position.z-c.z;
if(c.box){const cs=Math.cos(c.box.rot),sn=Math.sin(c.box.rot);
let lx=cs*dx-sn*dz,lz=sn*dx+cs*dz;const ew=c.box.hw+.62,ed=c.box.hd+.62;
if(Math.abs(lx)<ew&&Math.abs(lz)<ed){const px=ew-Math.abs(lx),pz=ed-Math.abs(lz);
let nlx=0,nlz=0;
if(px<pz){nlx=lx<0?-1:1;lx=nlx*ew}else{nlz=lz<0?-1:1;lz=nlz*ed}
player.position.x=c.x+cs*lx+sn*lz;player.position.z=c.z-sn*lx+cs*lz;
const nx=cs*nlx+sn*nlz,nz=-sn*nlx+cs*nlz,vn=vel.x*nx+vel.z*nz;
if(vn<0){vel.x-=vn*nx;vel.z-=vn*nz}}continue}
const d=Math.hypot(dx,dz),min=c.r+.68;
if(d<min){const ux=d>.001?dx/d:(vel.x>0?-1:1),uz=d>.001?dz/d:0;
player.position.x=c.x+ux*min;player.position.z=c.z+uz*min;
const vn=vel.x*ux+vel.z*uz;if(vn<0){vel.x-=vn*ux;vel.z-=vn*uz}}}
// Characters never overlap: keep a clear body-width gap from every
// NPC (v6.3: 1.65 units; escort side-walking holds 1.65 from Grandma,
// other NPCs still separate during the escort).
for(let pass=0;pass<2;pass++)for(let ni=0;ni<npcs.length;ni++){const n=npcs[ni];
if(escort&&ni===0)continue;if(!n.g.userData.loaded)continue;
const dx=player.position.x-n.g.position.x,dz=player.position.z-n.g.position.z;
const d=Math.hypot(dx,dz),min=1.65;
if(d<min){const ux=d>.01?dx/d:1,uz=d>.01?dz/d:0;
player.position.x=n.g.position.x+ux*min;player.position.z=n.g.position.z+uz*min;
const vn=vel.x*ux+vel.z*uz;if(vn<0){vel.x-=vn*ux;vel.z-=vn*uz}}}}
const hitBound=Math.abs(player.position.x)>PLAYER_BOUND||Math.abs(player.position.z)>PLAYER_BOUND;
player.position.x=THREE.MathUtils.clamp(player.position.x,-PLAYER_BOUND,PLAYER_BOUND);
player.position.z=THREE.MathUtils.clamp(player.position.z,-PLAYER_BOUND,PLAYER_BOUND);
if(hitBound&&(vel.x||vel.z)){if(Math.abs(player.position.x)>=PLAYER_BOUND)vel.x=0;
if(Math.abs(player.position.z)>=PLAYER_BOUND)vel.z=0;target=null;
if(t-(animate.edgeT||-9)>4){animate.edgeT=t;toast(T[lang].edge)}}
if(joyId===null&&(joyVec.x||joyVec.y))resetJoystick();
updateEscort(dt,t);updateMissionPlay(dt,t);updateBike(dt,t);if(window.__updateTraffic)__updateTraffic(dt,t);if(window.__updateWorldPlay)__updateWorldPlay(dt,t);if(window.__updateJump)__updateJump(dt);if(window.__updateBlitz)__updateBlitz(dt,t);if(window.__updateAction)__updateAction(dt,t);if(window.__updateMp)__updateMp(dt,t);
for(let i=0;i<npcs.length;i++)for(let j=i+1;j<npcs.length;j++){
const A=npcs[i].g.position,B=npcs[j].g.position,dx=B.x-A.x,dz=B.z-A.z,d=Math.hypot(dx,dz),min=1.9;
if(d<min&&d>.001){const push=(min-d)/2,ux=dx/d,uz=dz/d;
if(!(escort&&i===0)){A.x-=ux*push;A.z-=uz*push}
if(!(escort&&j===0)){B.x+=ux*push;B.z+=uz*push}}}
const moving=!escort&&vel.length()>.6;
if(moving){walkT+=dt*vel.length()*1.55;
 const wantRot=Math.atan2(vel.x,vel.z);
 let dr=wantRot-player.rotation.y;
 while(dr>Math.PI)dr-=Math.PI*2;while(dr<-Math.PI)dr+=Math.PI*2;
 player.rotation.y+=dr*(1-Math.exp(-dt*14))} // smooth turning, no snap
if(!escort){
  if(bikeState&&bikeState.riding)setCharMode(player,'idle',1);
  else if(emoteActive(player)){}
  else if(cheerT>0)setCharMode(player,'cheer',1);
  else if(moving)setCharMode(player,vel.length()>5.2?'run':'walk',vel.length());
  else setCharMode(player,'idle',1)}
animateKid(player,t,dt);updateEmote(player,dt);
cheerT=Math.max(0,cheerT-dt);
playerBaseY+=(characterBaseY(player.position.x,player.position.z)-playerBaseY)*Math.min(1,dt*10);
player.position.y=playerBaseY+(window.__jumpOffset||0);
npcs.forEach((n,i)=>{if(escort&&i===0){animateKid(n.g,t,dt);
if(n.fader){n.fader.x=n.g.position.x;n.fader.z=n.g.position.z}return}
n.g.position.y=n.baseY;
if(n.fader){n.fader.x=n.g.position.x;n.fader.z=n.g.position.z}
if((!escort||i!==0)&&!emoteActive(n.g))setCharMode(n.g,'idle',1);
animateKid(n.g,t+n.phase,dt);updateEmote(n.g,dt);
n.g.rotation.y+=Math.sin(t*.5+n.phase)*.0016});
if(sibling&&F&&F.get().sibling){
 const si=new THREE.Vector3((keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0),0,
  (keys.ArrowDown?1:0)-(keys.ArrowUp?1:0));
 let want=null;
 if(si.lengthSq()>0){si.normalize().applyAxisAngle(new THREE.Vector3(0,1,0),camYaw);
  want=si.multiplyScalar(6.4)}
 else{const dx=player.position.x-sibling.position.x,
  dz=player.position.z-sibling.position.z,d=Math.hypot(dx,dz);
  if(d>3.4)want=new THREE.Vector3(dx/d,0,dz/d)
   .multiplyScalar(Math.min(bikeState&&bikeState.riding?10.5:7.5,d*1.8))}
 if(Math.hypot(player.position.x-sibling.position.x,player.position.z-sibling.position.z)>30){sibling.position.x=player.position.x+2;sibling.position.z=player.position.z+2}
 if(want)siblingVel.lerp(want,1-Math.pow(.001,dt));
 else siblingVel.multiplyScalar(Math.exp(-11*dt));
 const nx=sibling.position.x+siblingVel.x*dt,
  nz=sibling.position.z+siblingVel.z*dt;
 if(!blockedAt(nx,sibling.position.z,.62))sibling.position.x=nx;
 if(!blockedAt(sibling.position.x,nz,.62))sibling.position.z=nz;
 sibling.position.x=THREE.MathUtils.clamp(sibling.position.x,-PLAYER_BOUND,PLAYER_BOUND);
 sibling.position.z=THREE.MathUtils.clamp(sibling.position.z,-PLAYER_BOUND,PLAYER_BOUND);
 sibling.position.y=characterBaseY(sibling.position.x,sibling.position.z);
 const sm=siblingVel.length()>.6;
 if(sm)sibling.rotation.y=Math.atan2(siblingVel.x,siblingVel.z);
 if(!emoteActive(sibling))setCharMode(sibling,cheerT>0?'cheer':sm?(siblingVel.length()>5.2?'run':'walk'):'idle',
  Math.max(1,siblingVel.length()));
 animateKid(sibling,t+2,dt);updateEmote(sibling,dt);
 if(siblingLabel){siblingLabel.visible=!!sibling.userData.loaded;
  siblingLabel.material.opacity=.98}}
clouds.forEach((c,i)=>{c.position.x+=dt*(.7+i%3*.25);if(c.position.x>150)c.position.x=-150});
balloons.forEach((b,i)=>{b.position.y=b.userData.baseY+Math.sin(t*.7+i*1.7)*.8;b.position.x+=dt*.55;if(b.position.x>82)b.position.x=-82});
birds.forEach((b,i)=>{b.position.x+=dt*(2.2+i%3);b.position.y+=Math.sin(t*5+i)*dt*.8;if(b.position.x>92)b.position.x=-92});
sparkles.forEach((s,i)=>{s.material.opacity=.35+Math.abs(Math.sin(t*2.4+i))*.6;s.position.y+=Math.sin(t*1.8+i)*dt*.35});
__jets.forEach((j,i)=>j.scale.y=1+Math.sin(t*7+i)*.18);
__drops.forEach(d=>{const p=(d.userData.p+t*.55)%1,a=d.userData.a;
d.position.set(Math.cos(a)*(0.5+p*3.4),5.6+p*1.1-p*p*3.4,Math.sin(a)*(0.5+p*3.4))});
heart.scale.setScalar(1+Math.sin(t*3)*.07);
const camDist=(window.__camDistOverride||(innerWidth<innerHeight?10.5:7.6))+((bikeState&&bikeState.riding)?2.2:0) /* מבט אחורי נמוך, הדמות גדולה וברורה */ /* v9.5 closer camera so faces are seen: camDist=(innerWidth<innerHeight?15:11.5)+bike 2.6 */,head=new THREE.Vector3(player.position.x,player.position.y+playerHeightForAge(S.age)*.92,player.position.z);
// v10.1 emote close-up (חיים: זה לא דמות — the character was tiny and
// far, mostly an emoji bubble): while the player waves/dances/hugs/
// celebrates, the camera glides in FRONT-side of the character, close
// enough that face, body and the moving arm fill the frame, then
// glides back to the normal follow camera when the emote ends.
window.__emoteCamBlend=window.__emoteCamBlend||0;
const emoteCamOn=emoteActive(player)&&!(bikeState&&bikeState.riding);
window.__emoteCamBlend+= ((emoteCamOn?1:0)-window.__emoteCamBlend)*Math.min(1,dt*3.2);
const ecb=window.__emoteCamBlend,ecbS=ecb*ecb*(3-2*ecb);
let effYaw=camYaw,effPitch=camPitch,effDist=camDist;
let emoteMid=null;
if(ecbS>.001){
 // hug/wave with a partner: side-on to the pair so BOTH characters
 // are in frame face-to-face, neither cropped huge by the camera
 const et=player.userData.emote&&player.userData.emote.target;
 let faceYaw=player.rotation.y+.75; // front three-quarter: face + waving arm
 if(et&&et.position){
  const axis=Math.atan2(et.position.x-player.position.x,et.position.z-player.position.z);
  const sideA=axis+Math.PI/2,sideB=axis-Math.PI/2;
  const dA=Math.abs(Math.atan2(Math.sin(sideA-camYaw),Math.cos(sideA-camYaw)));
  const dB=Math.abs(Math.atan2(Math.sin(sideB-camYaw),Math.cos(sideB-camYaw)));
  faceYaw=dA<dB?sideA:sideB;
  emoteMid={x:(player.position.x+et.position.x)/2,z:(player.position.z+et.position.z)/2}}
 let dy=faceYaw-camYaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));
 effYaw=camYaw+dy*ecbS;
 effPitch=camPitch+(.10-camPitch)*ecbS;
 const closeDist=THREE.MathUtils.clamp(playerHeightForAge(S.age)*1.38*(emoteMid?1.25:1),2.6,5.6);
 effDist=camDist+(closeDist-camDist)*ecbS}
const camFocusX=emoteMid?player.position.x+(emoteMid.x-player.position.x)*ecbS:player.position.x;
const camFocusZ=emoteMid?player.position.z+(emoteMid.z-player.position.z)*ecbS:player.position.z;
let camPos=new THREE.Vector3(
camFocusX+Math.sin(effYaw)*Math.cos(effPitch)*effDist,
player.position.y+Math.sin(effPitch)*effDist+.85*(1-ecbS)+playerHeightForAge(S.age)*.18*ecbS,
camFocusZ+Math.cos(effYaw)*Math.cos(effPitch)*effDist);
const seg=camPos.clone().sub(head);
// Camera collision with real heights: sample head->camera; if a building /
// tree / stall blocks it, lift over the obstacle when possible, else pull
// in before it — the camera never sits inside geometry or under the ground.
function camBlockedAt(x,z,y){for(const c of colliders){if(y>=c.h+.35)continue;
const dx=x-c.x,dz=z-c.z;
if(c.box){const cs=Math.cos(c.box.rot),sn=Math.sin(c.box.rot);
if(Math.abs(cs*dx-sn*dz)<c.box.hw+.45&&Math.abs(sn*dx+cs*dz)<c.box.hd+.45)return c}
else if(dx*dx+dz*dz<(c.r+.45)*(c.r+.45))return c}return null}
let blockT=1,blockH=0;const camSteps=28;
for(let i=2;i<=camSteps;i++){const tt=i/camSteps;
const bx=head.x+seg.x*tt,by=head.y+seg.y*tt,bz=head.z+seg.z*tt;
const hit=camBlockedAt(bx,bz,by);
if(hit){blockT=tt;blockH=Math.max(blockH,hit.h);break}}
if(blockT<1){
if(blockH+1.1<=head.y+9.2)camPos.y=Math.max(camPos.y,blockH+1.1);
else{const pull=Math.max(.38,blockT-.04);camPos=head.clone().addScaledVector(seg,pull);
camPos.y=Math.max(camPos.y,head.y+3.4)}}
const horiz=Math.hypot(camPos.x-head.x,camPos.z-head.z);
if(horiz<6.2&&ecbS<.5){const back=seg.clone();back.y=0;
if(back.lengthSq()<.01)back.set(0,0,1);back.normalize();
const bx=head.x+back.x*6.2,bz=head.z+back.z*6.2;
if(!camBlockedAt(bx,bz,Math.max(camPos.y,head.y+4.2))){camPos.x=bx;camPos.z=bz}
camPos.y=Math.max(camPos.y,head.y+2.4)}
camPos.y=THREE.MathUtils.clamp(camPos.y,surfaceHeightAt(camPos.x,camPos.z)+1.7,head.y+9.2);
camPos.x=THREE.MathUtils.clamp(camPos.x,-62,62);camPos.z=THREE.MathUtils.clamp(camPos.z,-62,62);
// v6.3 camera vs characters: the camera must never sit inside an NPC's
// clothes. If the head->camera segment passes through an NPC capsule,
// lift over their head; if the endpoint itself is inside, push it out.
for(const n of npcs){const np=n.g.position,top=np.y+(n.g.userData.height||3.3);
const sx=camPos.x-head.x,sz=camPos.z-head.z,len2=sx*sx+sz*sz||1;
const tt=THREE.MathUtils.clamp(((np.x-head.x)*sx+(np.z-head.z)*sz)/len2,0,1);
const qx=head.x+sx*tt,qz=head.z+sz*tt,qy=head.y+(camPos.y-head.y)*tt;
if(tt>.04&&tt<.98&&Math.hypot(np.x-qx,np.z-qz)<1.05&&qy<top+.55)
camPos.y=Math.min(Math.max(camPos.y,top+1.35),head.y+9.2);
const ex=camPos.x-np.x,ez=camPos.z-np.z,ed=Math.hypot(ex,ez);
if(ed<1.6&&camPos.y<top+.8){const ux=ed>.01?ex/ed:1,uz=ed>.01?ez/ed:0;
camPos.x=np.x+ux*1.6;camPos.z=np.z+uz*1.6;
camPos.y=Math.max(camPos.y,Math.min(top+.8,head.y+9.2))}}
camera.position.lerp(camPos,1-Math.exp(-dt*9.5)); // camera keeps up smoothly
camera.position.y=Math.max(camera.position.y,surfaceHeightAt(camera.position.x,camera.position.z)+1.45);
const camHit=camBlockedAt(camera.position.x,camera.position.z,camera.position.y);
if(camHit)camera.position.y=Math.max(camera.position.y,Math.min(camHit.h+1.0,head.y+9.2));
camera.lookAt(
camFocusX-Math.sin(effYaw)*1.4*(1-ecbS),
player.position.y+playerHeightForAge(S.age)*.58*(1-ecbS)+playerHeightForAge(S.age)*.52*ecbS,
camFocusZ-Math.cos(effYaw)*1.4*(1-ecbS));
// v6.3: an NPC standing between camera and player, close to the camera,
// fades to a ghost instead of filling the screen with clothes. This is
// camera-proximity only -- reaching Grandma never fades her (v6.1 rule),
// because then the camera is metres away and she is beside the player.
for(const n of npcs){const u=n.g.userData;if(!u.materials)continue;
const np=n.g.position;
const sx=head.x-camera.position.x,sz=head.z-camera.position.z,len2=sx*sx+sz*sz||1;
const tt=((np.x-camera.position.x)*sx+(np.z-camera.position.z)*sz)/len2;
const qx=camera.position.x+sx*tt,qz=camera.position.z+sz*tt;
const qy=camera.position.y+(head.y-camera.position.y)*tt;
const camDistNpc=Math.hypot(np.x-camera.position.x,np.z-camera.position.z);
const blocking=tt>.03&&tt<.94&&Math.hypot(np.x-qx,np.z-qz)<1.15&&
qy<np.y+(u.height||3.3)+.4&&camDistNpc<7.5;
const goal=blocking?.14:1;
u.fadeOpacity=(u.fadeOpacity??1)+(goal-(u.fadeOpacity??1))*Math.min(1,dt*10);
if(Math.abs(u.fadeOpacity-goal)<.01)u.fadeOpacity=goal;
for(const m of u.materials){m.transparent=u.fadeOpacity<.99;
m.opacity=u.fadeOpacity;m.depthWrite=u.fadeOpacity>.5}}
// Fade anything between camera and player: 3D segment vs occluder sphere,
// extended slightly past the camera so canopies/roofs over the camera fade too.
const _ab=camera.position.clone().sub(head),_len2=_ab.lengthSq()||1;
const occlusionRay=new THREE.Raycaster();
const _right=new THREE.Vector3(Math.cos(camYaw),0,-Math.sin(camYaw));
const occTargets=[head,
new THREE.Vector3(player.position.x,player.position.y+1.15,player.position.z),
new THREE.Vector3(player.position.x,player.position.y+.3,player.position.z),
head.clone().addScaledVector(_right,.55),head.clone().addScaledVector(_right,-.55),
new THREE.Vector3(player.position.x,player.position.y+1.35,player.position.z).addScaledVector(_right,.62),
new THREE.Vector3(player.position.x,player.position.y+1.35,player.position.z).addScaledVector(_right,-.62),
new THREE.Vector3(player.position.x,player.position.y+.55,player.position.z).addScaledVector(_right,.45),
new THREE.Vector3(player.position.x,player.position.y+.55,player.position.z).addScaledVector(_right,-.45)];
const camHeadDist=camera.position.distanceTo(head);
const playerNDC=new THREE.Vector3(player.position.x,player.position.y+1.35,player.position.z).project(camera);
for(const [fi,f] of faders.entries()){if(window.__orWorld&&window.__orWorld!=='home'){f.group.visible=false;continue}if(!f.meshes.length)refreshFader(f);
const cyC=Math.min(f.h*.62,5.2);
const cx=f.x-head.x,cy=cyC-head.y,cz=f.z-head.z;
const uRaw=(cx*_ab.x+cy*_ab.y+cz*_ab.z)/_len2;
const u=THREE.MathUtils.clamp(uRaw,0,1.3);
const px=head.x+_ab.x*u-f.x,py=head.y+_ab.y*u-cyC,pz=head.z+_ab.z*u-f.z;
const radius=Math.max(f.r*.98,Math.min(f.h*.68,f.r+2.6));
const nearCam=Math.hypot(camera.position.x-f.x,camera.position.z-f.z)<f.r+3.2&&camera.position.y<f.h+2.5;
// Screen-space test: a canopy/roof whose centre projects near the player and
// sits closer to the camera blocks the view even if the 3D segment misses it.
const occ=new THREE.Vector3(f.x,cyC,f.z),occDist=camera.position.distanceTo(occ);
let screenBlock=false;
if(occDist<camHeadDist-.3){const pr=occ.clone().project(camera);
if(pr.z<1&&pr.z>-1){const sd=Math.hypot(pr.x-playerNDC.x,(pr.y-playerNDC.y)*.8);
screenBlock=sd<THREE.MathUtils.clamp((f.r+1.2)/occDist,.34,1.05)}}
let rayBlock=false;
const rayCandidate=nearCam||screenBlock||f.opacity<.98||
(uRaw>-.02&&uRaw<1.3&&(px*px+py*py+pz*pz)<radius*radius);
// Raycast only likely blockers, staggered across frames: smooth movement
// on weaker phones instead of auto-walk stalls.
if(rayCandidate&&((animate.f||0)+fi)%2===0&&f.meshes&&f.meshes.length&&occDist<camHeadDist+f.r+3){
for(const target of occTargets){const dir=target.clone().sub(camera.position),dist=dir.length();
occlusionRay.set(camera.position,dir.normalize());occlusionRay.far=Math.max(.1,dist-.35);
if(occlusionRay.intersectObjects(f.meshes,false).length){rayBlock=true;break}}}
let pointBlock=false;
if(f.points){for(const pt of f.points){const vx=pt.x-head.x,vy=pt.y-head.y,vz=pt.z-head.z;
const uu=(vx*_ab.x+vy*_ab.y+vz*_ab.z)/_len2;
if(uu>.02&&uu<1.08){const qx=head.x+_ab.x*uu-pt.x,qy=head.y+_ab.y*uu-pt.y,qz=head.z+_ab.z*uu-pt.z;
if(qx*qx+qy*qy+qz*qz<2.6){pointBlock=true;break}}
const pd=camera.position.distanceTo(pt);
if(pd<camHeadDist){const pr=pt.clone().project(camera);
if(pr.z<1&&pr.z>-1&&Math.hypot(pr.x-playerNDC.x,(pr.y-playerNDC.y)*.8)<.68){pointBlock=true;break}
if(f.isBunting&&pr.z<1&&pr.z>-1&&pr.y>.55&&Math.abs(pr.x)<1.05){pointBlock=true;break}}}}
const blocking=pointBlock||rayBlock||(uRaw>-.02&&uRaw<1.3&&(px*px+py*py+pz*pz)<radius*radius)||nearCam||screenBlock;
const goal=blocking?0:1;
// Snap most of the way immediately so a canopy/cone never stays opaque
// for several frames while the camera is behind it.
const next=blocking?Math.min(f.opacity,.04)+(goal-Math.min(f.opacity,.04))*Math.min(1,dt*60)
:f.opacity+(goal-f.opacity)*Math.min(1,dt*5);
setFaderOpacity(f,next)}
const _camDir=camera.getWorldDirection(new THREE.Vector3());
function labelOpacity(sprite,maxDist){const wp=sprite.getWorldPosition(new THREE.Vector3());
const dist=camera.position.distanceTo(wp);
if(wp.clone().sub(camera.position).dot(_camDir)<=0)return 0;
const pr=wp.project(camera);
const edge=Math.max(Math.abs(pr.x),Math.abs(pr.y)*1.05);
let o=THREE.MathUtils.clamp((1.06-edge)/.24,0,1);
if(dist>maxDist)o*=THREE.MathUtils.clamp(1-(dist-maxDist)/12,0,1);
return o}
function applyLabel(sprite,maxDist){const o=labelOpacity(sprite,maxDist);
sprite.visible=o>.03;sprite.material.opacity=o*.98}
applyLabel(playerLabel,999);if(!player.userData.loaded)playerLabel.visible=false;
if(camera.position.distanceTo(head)<9.5)playerLabel.visible=false;
npcs.forEach((n,i)=>{applyLabel(n.lab,30);if(!n.g.userData.loaded)n.lab.visible=false;if(n.fader)
for(let j=0;j<npcs.length;j++){if(j===i)continue;const o=npcs[j];
if(Math.hypot(o.g.position.x-n.g.position.x,o.g.position.z-n.g.position.z)<4.6&&
camera.position.distanceTo(o.g.position)<camera.position.distanceTo(n.g.position)-.4)
n.lab.material.opacity*=.28}});
if((animate.f=(animate.f||0)+1)%12===0){updateQuest();updateBikeBtn()}
{const m=MISSIONS[S.mission],ar=$('arrow'),em=$('edgeMarker');
const q0=activeTarget();
if(!q0||document.body.classList.contains('start-open')){ar.style.display='none';em.style.display='none'}
else{ar.style.display='flex';
const q=q0,d=Math.hypot(q.x-player.position.x,q.z-player.position.z);
const route=(!window.__orWorld||window.__orWorld==='home')?routeToTarget(q):[[player.position.x,player.position.z],[q.x,q.z]];let lookX=q.x,lookZ=q.z,acc=0;
for(let i=1;i<route.length;i++){const seg=Math.hypot(route[i][0]-route[i-1][0],route[i][1]-route[i-1][1]);
if(acc+seg>=2.8){const f=seg?(2.8-acc)/seg:0;
lookX=route[i-1][0]+(route[i][0]-route[i-1][0])*f;
lookZ=route[i-1][1]+(route[i][1]-route[i-1][1])*f;break}
acc+=seg;lookX=route[i][0];lookZ=route[i][1]}
const dx=lookX-player.position.x,dz=lookZ-player.position.z,ld=Math.hypot(dx,dz)||1;
const fx=-Math.sin(camYaw),fz=-Math.cos(camYaw),rx=Math.cos(camYaw),rz=-Math.sin(camYaw);
const ang=d<2.5?0:Math.atan2((dx*rx+dz*rz)/ld,(dx*fx+dz*fz)/ld)*180/Math.PI;
$('arrowGlyph').style.transform='rotate('+ang.toFixed(1)+'deg)';
ar.style.opacity=d<=2.3?.35:1;
// Edge marker: a far or off-screen mission stays findable at the screen edge.
const mp=new THREE.Vector3(q.x,5.4,q.z);
const behind=mp.clone().sub(camera.position).dot(_camDir)<=0;
const pr=mp.project(camera);if(behind){pr.x*=-1;pr.y*=-1}
const off=behind||Math.abs(pr.x)>.86||Math.abs(pr.y)>.78||d>42;
if(off&&d>4){em.style.display='flex';
const ex=THREE.MathUtils.clamp((pr.x*.5+.5)*innerWidth,56,innerWidth-56);
const minY=innerWidth<560?158:98;
const ey=THREE.MathUtils.clamp((-pr.y*.5+.5)*innerHeight,minY,Math.max(minY,innerHeight-152));
em.style.left=ex.toFixed(0)+'px';em.style.top=ey.toFixed(0)+'px';
$('edgeDist').textContent=formatDistance(d);
$('edgeArrow').style.transform='rotate('+(Math.atan2(ey-innerHeight/2,ex-innerWidth/2)*180/Math.PI).toFixed(0)+'deg)'}
else em.style.display='none'}}
// Camera reset eases yaw/pitch home; sky dome follows the camera so the
// sky is never lost at the world bounds.
if(camResetT>0){camYaw+=(0-camYaw)*Math.min(1,dt*4);camPitch+=(.30-camPitch)*Math.min(1,dt*4);
if(Math.abs(camYaw)<.01&&Math.abs(camPitch-.30)<.01){camYaw=0;camPitch=.30;camResetT=0}}
sky.position.set(camera.position.x,0,camera.position.z);
// Sparkle guidance trail follows the obstacle-avoiding route to the
// mission target (hidden only inside the interaction radius).
{const inW=window.__orWorld&&window.__orWorld!=='home';
const m=MISSIONS[S.mission],show=(inW||m)&&!escort&&!document.body.classList.contains('start-open');
const q=show?activeTarget():null,st=show&&!inW?currentStep():null;
const dist=q?Math.hypot(q.x-player.position.x,q.z-player.position.z):0;
const hideDist=inW?2.3:(st&&st.points?pointRadius(st):helpRange());
const route=q&&dist>=hideDist?(inW?[[player.position.x,player.position.z],[q.x,q.z]]:routeToTarget(q)):[];
const segLens=[];let total=0;
for(let i=1;i<route.length;i++){const len=Math.hypot(route[i][0]-route[i-1][0],route[i][1]-route[i-1][1]);
segLens.push(len);total+=len}
guideSparkles.forEach((s,i)=>{if(!q||dist<hideDist||total<.5||i>=(inW?Math.min(guideSparkles.length,Math.max(3,Math.floor(dist/1.6))):currentDifficulty().guide)){s.visible=false;return}
s.visible=true;
const frac=((i+1)/(guideSparkles.length+1)+(t*.14)%(1/(guideSparkles.length+1)));
let want=Math.min(total,22)*frac,px=q.x,pz=q.z,dx=0,dz=1;
for(let j=0;j<segLens.length;j++){if(want<=segLens[j]){const f=segLens[j]?want/segLens[j]:0;
px=route[j][0]+(route[j+1][0]-route[j][0])*f;
pz=route[j][1]+(route[j+1][1]-route[j][1])*f;
dx=route[j+1][0]-route[j][0];dz=route[j+1][1]-route[j][1];break}want-=segLens[j]}
s.position.set(px,.95+Math.sin(t*4+i*1.3)*.16,pz);
s.rotation.y=Math.atan2(dx,dz);
const pulse=.9+Math.abs(Math.sin(t*5+i))*.45;s.scale.setScalar(pulse);
if(s.userData.mats){s.userData.mats[0].opacity=.75+Math.abs(Math.sin(t*5+i))*.25;
 s.userData.mats[1].opacity=.18+Math.abs(Math.sin(t*5+i))*.22}})}
if(tapMarker.visible){const pulse=1+Math.sin(t*6)*.16;tapMarker.scale.set(pulse,pulse,1)}
zebraStripes.forEach((s,i)=>{s.material.color.setHex(escort&&escort.phase==='walk'?
(Math.sin(t*7+i)>.15?0xffe082:0xffffff):0xffffff)});
player.visible=true;if(player.userData.model)player.userData.model.visible=true;
const inHomeWorld=!window.__orWorld||window.__orWorld==='home';
npcs.forEach(n=>{n.g.visible=inHomeWorld;if(n.g.userData.model)n.g.userData.model.visible=inHomeWorld});
if(!inHomeWorld){stepMarkers.visible=false;const qt=activeTarget();
 if(qt){marker.visible=true;ring.visible=true;marker.position.set(qt.x,3.4+Math.sin(t*3)*.3,qt.z);
  ring.position.set(qt.x,.14,qt.z);const rp=1+Math.sin(t*4)*.15;ring.scale.set(rp,rp,1)}
 else{marker.visible=false;ring.visible=false}}
if(!document.body.classList.contains('start-open'))renderer.render(scene,camera)}
// ================= v10.0 (חיים) =================
// 1) אחרי 4 משימות: סקינים. 2) אחרי 6 משימות: 3 עולמות חדשים
// (ניו יורק, כדור הארץ הגדול, אי טרופי) עם משימות מעשים טובים.
// 3) מכוניות חוצות בכבישים — מאטות ועוצרות בעדינות, בלי פגיעה.
// 4) בנות/נשים: שיער יפה פשוט, בלי כיסוי ראש (בגדים צנועים נשמרים).
if(S.doneCount===undefined)S.doneCount=S.mission|0;
S.skin=Math.min(Math.max(0,S.skin|0),SKINS.length-1);
S.world=['home','nyc','earth','island','jungle','beach','desert','farm','snow','underwater','space','russia','africa','jerusalem','airport'].includes(S.world)?S.world:'home';
S.worldProg=S.worldProg||{};
// ---- v10.1 worlds (חיים): every world is a completely different screen —
// different sky, fog, floor, buildings, nature and light. The home city
// is hidden inside other worlds, and a full-screen transition announces
// the move. Worlds unlock gradually as missions are completed.
const WORLDS=[
{id:'home',he:'העיר שלנו',en:'Our City',fr:'Notre ville',es:'Nuestra ciudad',zh:'我们的城市',tw:'我們的城市',emoji:'🏡',sky:0x8fd3f7,fog:0xcfeaff,fogNear:95,fogFar:245,ground:0x69c24a,sun:0xfff0c2,sunI:2.7,need:0,grad:'linear-gradient(160deg,#7ed957,#29b6f6)'},
{id:'nyc',he:'ניו יורק',en:'New York',fr:'New York',es:'Nueva York',zh:'纽约',tw:'紐約',emoji:'🗽',sky:0x5b6fb8,fog:0x9aa8d8,fogNear:70,fogFar:210,ground:0x4a5568,sun:0xffd9a0,sunI:2.2,need:6,grad:'linear-gradient(160deg,#2b3a67,#7e57c2 55%,#ff9800)',
 missions:[{he:'אספו 5 כוכבי עזרה בניו יורק',en:'Collect 5 help stars in New York',icon:'⭐'},
           {he:'חלקו 5 ארוחות חמות ליד גורדי השחקים',en:'Share 5 warm meals by the skyscrapers',icon:'🍲'},
           {he:'הדליקו 5 פנסי לב בעיר הגדולה',en:'Light 5 heart lamps in the big city',icon:'💛'}]},
{id:'earth',he:'כדור הארץ הגדול',en:'Big Planet Earth',fr:'Grande planète Terre',es:'Gran planeta Tierra',zh:'大大的地球',tw:'大大的地球',emoji:'🌍',sky:0x123a6d,fog:0x2a5a8a,fogNear:80,fogFar:230,ground:0x2e7d32,sun:0xffffff,sunI:2.6,need:6,grad:'linear-gradient(160deg,#0d2a52,#1e88e5 55%,#43a047)',
 missions:[{he:'אספו 5 טיפות מים נקיות לעולם',en:'Collect 5 clean water drops for the world',icon:'💧'},
           {he:'שתלו 5 עצים ביבשות',en:'Plant 5 trees across the continents',icon:'🌳'},
           {he:'אספו 5 לבבות שלום מכל העולם',en:'Collect 5 peace hearts from around the world',icon:'🕊️'}]},
{id:'island',he:'האי הטרופי',en:'Tropical Island',fr:'Île tropicale',es:'Isla tropical',zh:'热带小岛',tw:'熱帶小島',emoji:'🏝️',sky:0xffb37a,fog:0xffd9b0,fogNear:75,fogFar:220,ground:0xf2d492,sun:0xffc98a,sunI:2.5,need:6,grad:'linear-gradient(160deg,#ff8a65,#ffb74d 50%,#26c6da)',
 missions:[{he:'אספו 5 צדפים יפים מהחוף',en:'Collect 5 pretty shells from the beach',icon:'🐚'},
           {he:'חלקו 5 קוקוסים לחברים באי',en:'Share 5 coconuts with island friends',icon:'🥥'},
           {he:'אספו 5 כוכבי ים זוהרים',en:'Collect 5 glowing starfish',icon:'⭐'}]},
{id:'jungle',he:'הג׳ונגל',en:'The Jungle',fr:'La jungle',es:'La selva',zh:'丛林',tw:'叢林',emoji:'🌴',sky:0x7fc98a,fog:0x5da86e,fogNear:45,fogFar:170,ground:0x2e6b34,sun:0xe8ffb0,sunI:2.1,need:7,grad:'linear-gradient(160deg,#1b5e20,#43a047 55%,#aed581)',
 missions:[{he:'אספו 5 פרחי ג׳ונגל צבעוניים',en:'Collect 5 colorful jungle flowers',icon:'🌺'},
           {he:'הביאו 5 בננות לקופים החברים',en:'Bring 5 bananas to the monkey friends',icon:'🍌'},
           {he:'אספו 5 טיפות מהמפל',en:'Collect 5 drops from the waterfall',icon:'💧'}]},
{id:'beach',he:'עיר החוף',en:'Beach City',fr:'Ville de plage',es:'Ciudad de playa',zh:'海滨城市',tw:'海濱城市',emoji:'🏖️',sky:0x6fd3f2,fog:0xc8f2fb,fogNear:85,fogFar:240,ground:0xf6e2ac,sun:0xfff3c2,sunI:2.8,need:7,grad:'linear-gradient(160deg,#29b6f6,#4dd0e1 50%,#ffe082)',
 missions:[{he:'אספו 5 גלידות לחברים בטיילת',en:'Collect 5 ice creams for friends on the promenade',icon:'🍦'},
           {he:'חלקו 5 מטריות צל על החוף',en:'Share 5 shade umbrellas on the beach',icon:'⛱️'},
           {he:'אספו 5 כדורי חוף צבעוניים',en:'Collect 5 colorful beach balls',icon:'🏐'}]},
{id:'desert',he:'מדבר ונווה מדבר',en:'Desert Oasis',fr:'Oasis du désert',es:'Oasis del desierto',zh:'沙漠绿洲',tw:'沙漠綠洲',emoji:'🏜️',sky:0xffc46b,fog:0xffe0ae,fogNear:80,fogFar:235,ground:0xf0c978,sun:0xffdf9e,sunI:2.9,need:8,grad:'linear-gradient(160deg,#e65100,#ffb300 55%,#ffe082)',
 missions:[{he:'הביאו 5 כדי מים לנווה המדבר',en:'Bring 5 water jugs to the oasis',icon:'🏺'},
           {he:'אספו 5 תמרים מתוקים מהדקלים',en:'Collect 5 sweet dates from the palms',icon:'🌴'},
           {he:'הדליקו 5 פנסים למטיילים במדבר',en:'Light 5 lanterns for desert travelers',icon:'🏮'}]},
{id:'farm',he:'כפר וחווה',en:'Farm Village',fr:'Village et ferme',es:'Pueblo y granja',zh:'农场村庄',tw:'農場村莊',emoji:'🚜',sky:0x9fdcf7,fog:0xe2f6d8,fogNear:90,fogFar:245,ground:0x7cb342,sun:0xfff0c2,sunI:2.7,need:8,grad:'linear-gradient(160deg,#558b2f,#9ccc65 55%,#ffecb3)',
 missions:[{he:'אספו 5 ביצים מהלול',en:'Collect 5 eggs from the coop',icon:'🥚'},
           {he:'חלקו 5 חבילות חציר לפרות',en:'Share 5 hay bales with the cows',icon:'🌾'},
           {he:'אספו 5 חמניות מהשדה',en:'Collect 5 sunflowers from the field',icon:'🌻'}]},
{id:'snow',he:'עולם השלג',en:'Snow World',fr:'Monde de neige',es:'Mundo de nieve',zh:'雪世界',tw:'雪世界',emoji:'❄️',sky:0xbfe3f7,fog:0xeaf7ff,fogNear:60,fogFar:200,ground:0xffffff,sun:0xeaf6ff,sunI:2.3,need:9,grad:'linear-gradient(160deg,#4a7fb8,#90caf9 55%,#ffffff)',
 missions:[{he:'בנו 5 כדורי שלג לחבר השלג',en:'Make 5 snowballs for the snow friend',icon:'⛄'},
           {he:'חלקו 5 כוסות שוקו חם',en:'Share 5 cups of hot cocoa',icon:'☕'},
           {he:'הדליקו 5 פנסי קרח זוהרים',en:'Light 5 glowing ice lanterns',icon:'🧊'}]},
{id:'underwater',he:'מתחת למים',en:'Under the Sea',fr:'Sous la mer',es:'Bajo el mar',zh:'海底世界',tw:'海底世界',emoji:'🐠',sky:0x0b5a7a,fog:0x0e6e94,fogNear:35,fogFar:160,ground:0xd9c98f,sun:0xbfefff,sunI:2.0,need:10,grad:'linear-gradient(160deg,#063a5e,#0288d1 55%,#4dd0e1)',
 missions:[{he:'אספו 5 פנינים מהצדפות',en:'Collect 5 pearls from the clams',icon:'🦪'},
           {he:'האכילו 5 דגים צבעוניים',en:'Feed 5 colorful fish',icon:'🐠'},
           {he:'אספו 5 מטבעות זהב מהאוצר',en:'Collect 5 gold coins from the treasure',icon:'🪙'}]},
{id:'space',he:'חלל וירח',en:'Space and Moon',fr:'Espace et Lune',es:'Espacio y Luna',zh:'太空和月亮',tw:'太空和月亮',emoji:'🚀',sky:0x0a0a2e,fog:0x1a1a4a,fogNear:90,fogFar:260,ground:0xb8bcc4,sun:0xffffff,sunI:2.4,need:11,grad:'linear-gradient(160deg,#0a0a2e,#4527a0 55%,#7e57c2)',
 missions:[{he:'אספו 5 אבני ירח זוהרות',en:'Collect 5 glowing moon stones',icon:'🌙'},
           {he:'שתלו 5 דגלי לב על הירח',en:'Plant 5 heart flags on the Moon',icon:'💛'},
           {he:'אספו 5 כוכבים נופלים',en:'Collect 5 falling stars',icon:'⭐'}]},
{id:'russia',he:'רוסיה',en:'Russia',fr:'Russie',es:'Rusia',zh:'俄罗斯',tw:'俄羅斯',emoji:'🇷🇺',flag:'🇷🇺',welcomeHe:'ברוכים הבאים לרוסיה',welcomeEn:'WELCOME TO RUSSIA',sky:0xa8c8e8,fog:0xdcecf7,fogNear:55,fogFar:200,ground:0xf2f7fc,sun:0xffe3b3,sunI:2.2,need:6,grad:'linear-gradient(160deg,#1a3a6b,#2e6db4 55%,#e8f2fb)',
 words:[['קר','cold','קולד'],['חם','hot','הוט'],['שמשי','sunny','סאני'],['גשום','rainy','רייני'],['מעונן','cloudy','קלאודי']],
 missions:[{he:'חלקו 5 כוסות תה חם ברחוב המושלג',en:'Share 5 cups of hot tea on the snowy street',icon:'☕'},
           {he:'אספו 5 פנסי חורף זוהרים',en:'Collect 5 glowing winter lanterns',icon:'🏮'},
           {he:'בנו 5 כדורי שלג לילדי רוסיה',en:'Make 5 snowballs for the children of Russia',icon:'⛄'}]},
{id:'africa',he:'אפריקה',en:'Africa',fr:'Afrique',es:'África',zh:'非洲',tw:'非洲',emoji:'🦓',flag:'🇿🇦',welcomeHe:'ברוכים הבאים לאפריקה',welcomeEn:'WELCOME TO AFRICA',sky:0x8fd0f2,fog:0xd8ecc8,fogNear:70,fogFar:230,ground:0xd9b978,sun:0xfff0c2,sunI:2.8,need:6,grad:'linear-gradient(160deg,#1b5e20,#7cb342 55%,#ffd54f)',
 words:[['נחש','snake','סנייק'],['דב','bear','ביר'],['קוף','monkey','מאנקי'],['פיל','elephant','אלפנט'],['כלב','dog','דוג']],
 missions:[{he:'הביאו 5 דליי מים לזברות',en:'Bring 5 buckets of water to the zebras',icon:'🪣'},
           {he:'אספו 5 בננות לקופים',en:'Collect 5 bananas for the monkeys',icon:'🍌'},
           {he:'שתלו 5 עצי צל בספארי',en:'Plant 5 shade trees in the safari',icon:'🌳'}]},
{id:'jerusalem',he:'ירושלים',en:'Jerusalem',fr:'Jérusalem',es:'Jerusalén',zh:'耶路撒冷',tw:'耶路撒冷',emoji:'🕊️',flag:'🇮🇱',welcomeHe:'עולים לירושלים',welcomeEn:'VISITING JERUSALEM',sky:0x8fd3f7,fog:0xf2e3c2,fogNear:80,fogFar:240,ground:0xd9c49a,sun:0xfff0c2,sunI:2.7,need:7,grad:'linear-gradient(160deg,#8a6a2f,#d9b96a 55%,#fff3d6)',
 words:[['עצוב','sad','סד'],['מפוחד','scared','סקירד'],['ישנוני','sleepy','סליפי'],['שמח','happy','הפי'],['כועס','angry','אנגרי']],
 missions:[{he:'חלקו 5 פרחים בעיר העתיקה',en:'Share 5 flowers in the Old City',icon:'🌸'},
           {he:'עזרו ל־5 מבקרים למצוא את הדרך',en:'Help 5 visitors find their way',icon:'🧭'},
           {he:'אספו 5 לבבות שלום בירושלים',en:'Collect 5 peace hearts in Jerusalem',icon:'🕊️'}]},
{id:'airport',he:'שדה התעופה',en:'The Airport',fr:"L'aéroport",es:'El aeropuerto',zh:'机场',tw:'機場',emoji:'✈️',flag:'🛫',welcomeHe:'ימות השבוע',welcomeEn:'THE WEEK',sky:0xbfe6f7,fog:0xe2f2fb,fogNear:85,fogFar:245,ground:0xcfd8e2,sun:0xffffff,sunI:2.6,need:7,grad:'linear-gradient(160deg,#1a3a6b,#29b6f6 55%,#ffe0ae)',
 words:[['ראשון','Sunday','סאנדיי'],['שני','Monday','מאנדיי'],['שלישי','Tuesday','טיוזדיי'],['רביעי','Wednesday','וונזדיי'],['שישי','Friday','פריידיי']],
 missions:[{he:'עזרו ל־5 נוסעים עם המזוודות',en:'Help 5 travelers with their suitcases',icon:'🧳'},
           {he:'אספו 5 כרטיסי טיסה אבודים',en:'Collect 5 lost flight tickets',icon:'🎫'},
           {he:'חלקו 5 חיוכים בשדה התעופה',en:'Share 5 smiles at the airport',icon:'😊'}]}];
const worldDef=id=>WORLDS.find(w=>w.id===id)||WORLDS[0];
const skinsUnlocked=()=>S.doneCount>=4;
const worldsUnlocked=()=>S.doneCount>=6;
const L10={he:{skinTitle:'🎨 כל הכבוד! פתחת סקינים!',skinSub:'עשית 4 משימות — בחרו כובע, חליפה ונעליים חדשים 💛',skinLocked:'🔒 סקינים נפתחים אחרי 4 משימות',skinBtn:'🎨 סקינים',worldTitle:'🌍 כל הכבוד! נפתחו עולמות חדשים!',worldSub:'לאיזה עולם עוברים? כל עולם הוא מסך אחר לגמרי!',worldLocked:'🔒 עולמות חדשים נפתחים אחרי 6 משימות',worldBtn:'🌍 עולמות',close:'סגירה ✖',now:'עכשיו כאן',locked:'🔒 אחרי {n} משימות',carWarn:'🚗 שים לב למכוניות! חצו רק במעבר החציה 👀',carStop:'🚗 המכוניות עוצרות — חוצים בבטחה 💛',worldDone:'יופי! סיימת משימת עולם',choose:'בחרו',wearing:'לובשים עכשיו ✓',travel:'עוברים ל{world}…'},
en:{skinTitle:'🎨 Well done! You unlocked skins!',skinSub:'You did 4 missions — pick a new hat, outfit and shoes 💛',skinLocked:'🔒 Skins unlock after 4 missions',skinBtn:'🎨 Skins',worldTitle:'🌍 Well done! New worlds unlocked!',worldSub:'Which world shall we visit? Every world is a different screen!',worldLocked:'🔒 New worlds unlock after 6 missions',worldBtn:'🌍 Worlds',close:'Close ✖',now:'You are here',locked:'🔒 After {n} missions',carWarn:'🚗 Watch out for cars! Cross only at the crosswalk 👀',carStop:'🚗 The cars are stopping — cross safely 💛',worldDone:'Great! World mission complete',choose:'Choose',wearing:'Wearing now ✓',travel:'Traveling to {world}…'}};
const t10=()=>L10[lang]||L10.en;

// The whole home city (everything built before this section except the
// player, NPCs, markers and lights) hides inside other worlds.
const homeScenery=scene.children.filter(o=>{
 if(o.isLight||o===player||o===marker||o===stepMarkers||o===tapMarker||o===ring)return false;
 if(npcs.some(n=>n.g===o))return false;
 if(guideSparkles.includes(o))return false;
 if(typeof bikeState!=='undefined'&&bikeState&&bikeState.g===o)return false;
 if(typeof sibling!=='undefined'&&sibling&&sibling===o)return false;
 return true});

// ---- world scenery helpers ----
const worldGroups={};
function wTex(w,h,draw,rep){const cv=document.createElement('canvas');cv.width=w;cv.height=h;
 draw(cv.getContext('2d'),w,h);const t=new THREE.CanvasTexture(cv);
 t.colorSpace=THREE.SRGBColorSpace;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep,rep)}return t}
function wFloor(g,color,tex,r=82){const m=new THREE.Mesh(new THREE.CircleGeometry(r,56),
 new THREE.MeshStandardMaterial(tex?{map:tex,roughness:.95}:{color,roughness:.95}));
 m.rotation.x=-Math.PI/2;m.position.y=.24;m.receiveShadow=true;g.add(m);return m}
function wSign(g,w,bg,x=0,y=7,z=-30,wid=15){const sm=new THREE.Mesh(new THREE.PlaneGeometry(wid,wid*.16),
 new THREE.MeshBasicMaterial({map:signTexture(w.he+' '+w.emoji,w.en+' '+w.emoji,bg),transparent:true}));
 sm.position.set(x,y,z);g.add(sm);signMeshes.push({mesh:sm,he:w.he+' '+w.emoji,en:w.en+' '+w.emoji,bg});return sm}
function wBall(r,c,x,y,z,parent,sx=1,sy=1,sz=1){const m=sph(r,c,x,y,z,parent);m.scale.set(sx,sy,sz);return m}
function wTor(r,t,c,x,y,z,parent){const m=new THREE.Mesh(new THREE.TorusGeometry(r,t,10,26),M(c,.8));m.position.set(x,y,z);m.castShadow=true;parent.add(m);return m}
function wGlow(r,c,x,y,z,g){const m=sph(r,c,x,y,z,g);m.material=new THREE.MeshBasicMaterial({color:c});m.castShadow=false;return m}
function wAnim(g,o,kind,speed=1){(g.userData.anims=g.userData.anims||[]).push({o,kind,speed,baseY:o.position.y,ph:Math.random()*6.28});return o}
function wStars(g,n=140,r=150,y0=35,y1=95,c=0xffffff){for(let i=0;i<n;i++){const a=Math.random()*6.28;
 const s=wGlow(.28+Math.random()*.4,c,Math.cos(a)*r,y0+Math.random()*(y1-y0),Math.sin(a)*r,g)}}
function wClouds(g,n=10,c=0xffffff,y=42){for(let i=0;i<n;i++){const cl=new THREE.Group();
 const a=i/n*6.28+Math.random()*.4;cl.position.set(Math.cos(a)*(70+Math.random()*50),y+Math.random()*16,Math.sin(a)*(70+Math.random()*50));g.add(cl);
 for(let j=0;j<4;j++){const s=sph(3+Math.random()*3,c,j*3.6-5,Math.random(),Math.random()*2,cl);s.castShadow=false}
 wAnim(g,cl,'drift',.25+Math.random()*.3)}}
function wPalm(g,x,z,s=1){const p=new THREE.Group();p.position.set(x,.24,z);p.scale.setScalar(s);g.add(p);
 const trunk=cyl(.24,.38,7,0x8d6e63,0,3.5,0,p);trunk.rotation.z=.15;
 for(let i=0;i<7;i++){const a=i/7*6.28;
  const leaf=cone(.55,5,0x2e9e4f,1.05+Math.cos(a)*2,7.6,Math.sin(a)*2,p);
  leaf.rotation.set(Math.sin(a)*1.15,0,-Math.cos(a)*1.15)}
 sph(.45,0x6d4c41,.8,6.8,.3,p);sph(.45,0x6d4c41,1.35,6.8,-.3,p);return p}
function wPine(g,x,z,s=1,snow=0){const p=new THREE.Group();p.position.set(x,.24,z);p.scale.setScalar(s);g.add(p);
 cyl(.3,.45,2.6,0x6d4c41,0,1.3,0,p);
 cone(2.6,4.6,0x1e6b3a,0,4.4,0,p);cone(1.9,3.8,0x25804a,0,6.8,0,p);cone(1.2,3,0x2e9e5b,0,9,0,p);
 if(snow){cone(1.35,1.6,0xffffff,0,9.9,0,p);cone(2,1.4,0xffffff,0,7.6,0,p)}return p}
function wTree(g,x,z,s=1,c=0x2e9e4f){const p=new THREE.Group();p.position.set(x,.24,z);p.scale.setScalar(s);g.add(p);
 cyl(.34,.5,3.6,0x6d4c41,0,1.8,0,p);
 [[0,5.6,0,2.7],[-1.7,4.5,0,1.9],[1.7,4.6,0,2],[0,4.7,1.5,1.8]].forEach(q=>sph(q[3],c,q[0],q[1],q[2],p));return p}
function wCollider(id,x,z,r){colliders.push({x,z,r,h:30,world:id})}
function windowTexture(base,lit='#ffe082'){return wTex(128,256,x=>{
 x.fillStyle=base;x.fillRect(0,0,128,256);
 for(let r=0;r<12;r++)for(let c=0;c<5;c++){x.fillStyle=Math.random()<.45?lit:'#b3e5fc';x.fillRect(8+c*24,10+r*20,15,12)}})}

// 🗽 NEW YORK — dusk skyline, asphalt streets, glowing windows, taxis
function buildNYC(){const g=new THREE.Group(),w=worldDef('nyc');
 wFloor(g,0x46536b,wTex(512,512,x=>{x.fillStyle='#46536b';x.fillRect(0,0,512,512);
  x.strokeStyle='rgba(255,255,255,.16)';x.lineWidth=3;
  for(let i=0;i<=512;i+=64){x.beginPath();x.moveTo(i,0);x.lineTo(i,512);x.stroke();x.beginPath();x.moveTo(0,i);x.lineTo(512,i);x.stroke()}
  x.fillStyle='#ffd54f';for(let i=0;i<512;i+=64)x.fillRect(i+8,250,36,10)},7));
 const cols=['#37474f','#4a3a6b','#274b73','#5d4a2f','#2f5d50','#6b2f4a'];
 for(let i=0;i<30;i++){const a=i/30*6.28,r=44+((i*7)%14),h=20+((i*13)%24);
  if(Math.abs(Math.sin(a))<.16&&Math.cos(a)>0)continue; // keep south entry open
  const b=new THREE.Mesh(new THREE.BoxGeometry(8,h,8),
   new THREE.MeshStandardMaterial({map:windowTexture(cols[i%6]),roughness:.85}));
  b.position.set(Math.cos(a)*r,h/2,Math.sin(a)*r);b.rotation.y=-a;b.castShadow=true;g.add(b);
  box(8.5,.9,8.5,0x263238,b.position.x,h+.45,b.position.z,g).rotation.y=-a;
  if(i%5===0)wGlow(.35,0xff5252,b.position.x,h+1.6,b.position.z,g)}
 // Empire-State-like spire, centre back
 const es=new THREE.Group();es.position.set(0,0,-52);g.add(es);
 const esb=new THREE.Mesh(new THREE.BoxGeometry(11,38,11),new THREE.MeshStandardMaterial({map:windowTexture('#8a7a5d'),roughness:.8}));
 esb.position.y=19;esb.castShadow=true;es.add(esb);
 box(7,9,7,0xa08a68,0,42.5,0,es);cone(2.2,10,0xffd54f,0,52,0,es);wGlow(.7,0xfff59d,0,57.5,0,es);
 // Statue of Liberty, left
 const st=new THREE.Group();st.position.set(-34,0,-32);st.rotation.y=.6;g.add(st);
 box(7,6,7,0x9e9e9e,0,3,0,st);cone(2.6,11,0x4db6a0,0,11.5,0,st);sph(1.4,0x4db6a0,0,17.8,0,st);
 for(let i=0;i<7;i++){const a=(i-3)*.32;cone(.2,1.9,0x4db6a0,Math.sin(a)*1.3,19.4,Math.cos(a)*.5,st)}
 const arm=cyl(.34,.42,5.6,0x4db6a0,2.6,17.8,0,st);arm.rotation.z=-.7;
 wGlow(.8,0xffca28,4.4,20.6,0,st);cone(.6,2,0xff9800,4.4,21.7,0,st);
 wCollider('nyc',-34,-32,5);wCollider('nyc',0,-52,8);
 // Brooklyn bridge, right
 const br=new THREE.Group();br.position.set(38,0,-36);br.rotation.y=-.7;g.add(br);
 [-9,9].forEach(x=>{box(2.4,20,2.4,0x8d9db0,x,10,0,br);box(6,2.4,3,0x8d9db0,x,19,0,br)});
 box(30,.8,5,0x546e7a,0,7,0,br);
 for(let i=-4;i<=4;i++){const c=cyl(.07,.07,13,0xcfd8dc,i*3.2,13.5,0,br,6);c.rotation.z=i*.14}
 // glowing street lamps + billboards
 [[-14,16],[14,16],[-20,-6],[20,-6],[-12,-22],[12,-22]].forEach(p=>{
  cyl(.14,.18,6,0x263238,p[0],3,p[1],g);wGlow(.55,0xfff59d,p[0],6.3,p[1],g)});
 [[-24,-18,'💛','#e91e63'],[24,-18,'⭐','#1565c0'],[-28,6,'🍲','#2e7d32'],[28,6,'🗽','#6a1b9a']].forEach(b=>{
  const sm=new THREE.Mesh(new THREE.PlaneGeometry(7,3.4),
   new THREE.MeshBasicMaterial({map:signTexture(b[2],b[2],b[3]),transparent:true}));
  sm.position.set(b[0],8,b[1]);sm.lookAt(0,8,20);g.add(sm);
  cyl(.16,.16,6.4,0x37474f,b[0],3.2,b[1],g)});
 wStars(g,60,160,60,110);wClouds(g,6,0xb8c4e8,58);
 wSign(g,w,'#2b3a67',0,9,-36,19);return g}

// 🌍 BIG PLANET EARTH — space-blue sky, giant rotating globe, continents
function buildEarth(){const g=new THREE.Group(),w=worldDef('earth');
 const mapTex=wTex(512,256,x=>{x.fillStyle='#1e88e5';x.fillRect(0,0,512,256);x.fillStyle='#43a047';
  const blob=(cx,cy,r)=>{for(let i=0;i<16;i++){x.beginPath();
   x.arc(cx+(Math.random()-.5)*r*1.8,cy+(Math.random()-.5)*r,r*(.35+Math.random()*.5),0,7);x.fill()}};
  blob(90,80,44);blob(140,170,32);blob(265,70,38);blob(290,145,36);blob(395,85,50);blob(435,180,26);
  x.fillStyle='#fff';x.fillRect(0,0,512,15);x.fillRect(0,241,512,15)});
 wFloor(g,0x2e7d32,wTex(512,512,x=>{x.fillStyle='#2e8b47';x.fillRect(0,0,512,512);
  x.fillStyle='#1b7a38';for(let i=0;i<90;i++){x.beginPath();x.arc((i*67)%512,(i*113)%512,18+(i%5)*9,0,7);x.fill()}
  x.strokeStyle='#29b6f6';x.lineWidth=26;x.beginPath();x.arc(256,256,205,0,7);x.stroke();
  x.strokeStyle='#ffd54f';x.lineWidth=5;x.beginPath();x.arc(256,256,150,0,7);x.stroke()}));
 const globe=new THREE.Mesh(new THREE.SphereGeometry(11,44,30),
  new THREE.MeshStandardMaterial({map:mapTex,roughness:.5}));
 globe.position.set(0,12.5,-42);globe.castShadow=true;g.add(globe);wAnim(g,globe,'spinY',.12);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(14.5,.3,10,72),M(0xffd54f,.4));
 ring.position.copy(globe.position);ring.rotation.x=Math.PI/2.4;g.add(ring);wAnim(g,ring,'spinZ',.2);
 cyl(1.6,3,5,0x8d6e63,0,2.5,-42,g);wCollider('earth',0,-42,6);
 const moon=sph(4,0xe8ecf2,42,34,-80,g);moon.material=new THREE.MeshBasicMaterial({color:0xe8ecf2});
 wGlow(5.5,0xfff59d,-58,42,-90,g);
 [0xff5252,0xff9800,0xffeb3b,0x35c759,0x2196f3,0x9c27b0].forEach((c,i)=>{
  const arc=new THREE.Mesh(new THREE.TorusGeometry(52-i*2.4,1,8,56,Math.PI),
   new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.8}));
  arc.position.set(0,0,-58);g.add(arc)});
 for(let i=0;i<14;i++){const a=i/14*6.28;if(Math.sin(a)>.75)continue;
  wTree(g,Math.cos(a)*40,Math.sin(a)*40,.9+(i%3)*.25,i%4===0?0xf8bbd0:0x2e9e4f)}
 // flags of the world around the plaza
 const flagCols=[0xe53935,0x1e88e5,0x43a047,0xfb8c00,0x8e24aa,0x00acc1,0xfdd835,0xec407a];
 flagCols.forEach((c,i)=>{const a=i/8*6.28;if(Math.sin(a)>.7)return;
  const x=Math.cos(a)*31,z=Math.sin(a)*31-6;
  cyl(.09,.09,6,0xffffff,x,3,z,g,8);box(1.7,1.05,.12,c,x+.9,5.4,z,g)});
 wStars(g,160,170,40,110);wClouds(g,8,0xffffff,48);
 wSign(g,w,'#1565c0',0,8,-33,19);return g}

// 🏝️ TROPICAL ISLAND — sunset, sand, turquoise sea, huts, boat
function buildIsland(){const g=new THREE.Group(),w=worldDef('island');
 const sea=new THREE.Mesh(new THREE.CircleGeometry(190,48),
  new THREE.MeshStandardMaterial({color:0x12b5c9,roughness:.25,transparent:true,opacity:.92}));
 sea.rotation.x=-Math.PI/2;sea.position.y=.1;g.add(sea);
 const foam=new THREE.Mesh(new THREE.TorusGeometry(63,1.1,8,72),
  new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.85}));
 foam.rotation.x=Math.PI/2;foam.position.y=.26;foam.scale.z=.35;g.add(foam);wAnim(g,foam,'pulse',1);
 wFloor(g,0xf2d492,wTex(512,512,x=>{x.fillStyle='#f6dc9e';x.fillRect(0,0,512,512);
  for(let i=0;i<700;i++){x.fillStyle=['#e8c87e','#fff3cf','#f2b8c6'][(i*7)%3];
   x.fillRect((i*61)%512,(i*97)%512,4,3)}},5),57);
 [[-30,24,1.25],[32,22,1.05],[-40,-14,1.15],[40,-18,1.3],[-18,40,1],[20,42,1.1],[46,6,.95],[-46,2,1.05],[-24,-34,1.2],[26,-36,1]].forEach(p=>wPalm(g,p[0],p[1],p[2]));
 // beach huts with thatch roofs
 [[-20,-26,.5],[22,-28,-.5],[0,-42,0]].forEach(hp=>{const h=new THREE.Group();
  h.position.set(hp[0],.24,hp[1]);h.rotation.y=hp[2];g.add(h);
  box(7,4.4,6,0xd7a86b,0,2.2,0,h);cone(6.4,3.6,0xa9743f,0,6.2,0,h).scale.z=.85;
  box(1.8,3,.2,0x6d4c41,0,1.5,3.05,h);
  [-2.2,2.2].forEach(x=>box(1.4,1.4,.16,0xfff59d,x,2.9,3.05,h));
  wCollider('island',hp[0],hp[1],5)});
 // boat on the water + surfboards + umbrellas
 const boat=new THREE.Group();boat.position.set(-30,.4,-46);boat.rotation.y=.7;g.add(boat);
 box(9,1.8,3.4,0xe53935,0,1,0,boat);cone(1.7,3.4,0xe53935,6,1,0,boat).rotation.z=-Math.PI/2;
 cyl(.14,.14,7,0x8d6e63,0,5,0,boat);const sail=cone(2.6,6,0xffffff,1.4,5.4,0,boat);sail.scale.z=.18;
 wAnim(g,boat,'bob',1.1);
 [[-14,28,0xff4081],[16,30,0xff9800],[-28,-6,0x29b6f6],[30,-8,0xab47bc]].forEach(u=>{
  cyl(.09,.09,3.6,0xffffff,u[0],1.8,u[1],g,8);cone(2.8,1.2,u[2],u[0],4,u[1],g)});
 [[-10,20,0xffeb3b],[12,18,0x26c6da]].forEach(sb=>{
  const b=box(.9,3.6,.18,sb[2],sb[0],1.9,sb[1],g);b.rotation.z=.28});
 for(let i=0;i<16;i++){const a=i/16*6.28;
  sph(.4,[0xffb8c6,0xffffff,0xff9800][i%3],Math.cos(a)*34,.45,Math.sin(a)*34,g).scale.y=.45}
 wGlow(7,0xffab40,-70,26,-110,g);wClouds(g,7,0xffe0c2,46);
 wSign(g,w,'#00838f',0,8.5,-34,16);return g}

// 🌴 JUNGLE — deep green mist, giant canopy, waterfall, parrots, temple
function buildJungle(){const g=new THREE.Group(),w=worldDef('jungle');
 wFloor(g,0x2e6b34,wTex(512,512,x=>{x.fillStyle='#2e6b34';x.fillRect(0,0,512,512);
  for(let i=0;i<260;i++){x.fillStyle=['#388e3c','#1b5e20','#66bb6a','#8bc34a'][(i*11)%4];
   x.beginPath();x.ellipse((i*73)%512,(i*109)%512,16,7,(i%7),0,7);x.fill()}},5));
 // giant canopy trees + hanging vines
 for(let i=0;i<16;i++){const a=i/16*6.28,r=40+((i*9)%14);
  if(Math.sin(a)>.82)continue;const x=Math.cos(a)*r,z=Math.sin(a)*r;
  const t=new THREE.Group();t.position.set(x,.24,z);g.add(t);
  cyl(.55,.85,13,0x5d4037,0,6.5,0,t);
  [[0,15,0,6],[-4,12.5,0,4.2],[4,13,0,4.4],[0,13,3.6,4]].forEach(q=>
   sph(q[3],[0x1e7d32,0x2e9e4f,0x43a047][i%3],q[0],q[1],q[2],t));
  for(let v=0;v<3;v++){const vx=(v-1)*3.4;
   cyl(.07,.07,7,0x43a047,vx,8.5,1.5,t,6);
   for(let l=0;l<4;l++)sph(.5,0x66bb6a,vx,11-l*1.8,1.5,t).scale.y=.6}}
 // waterfall cliff, centre back
 const wf=new THREE.Group();wf.position.set(0,0,-40);g.add(wf);
 box(26,17,8,0x6d7c6a,0,8.5,-4,wf);box(20,12,7,0x7d8c7a,-8,6,-1,wf);box(18,13,7,0x5d6c5a,9,6.5,-1,wf);
 const fall=box(7,15,.5,0x4fc3f7,0,8,1.2,wf);
 fall.material=new THREE.MeshStandardMaterial({color:0x4fc3f7,transparent:true,opacity:.75,roughness:.2});
 wAnim(g,fall,'fall',1);
 const pool=new THREE.Mesh(new THREE.CircleGeometry(11,36),
  new THREE.MeshStandardMaterial({color:0x29b6f6,transparent:true,opacity:.85,roughness:.2}));
 pool.rotation.x=-Math.PI/2;pool.position.set(0,.3,7);wf.add(pool);
 for(let i=0;i<8;i++)wGlow(.4,0xe1f5fe,(i-3.5)*1.6,1.2,3.4,wf);
 wCollider('jungle',0,-42,12);
 // ancient temple stones + wooden bridge
 [[-30,-28],[30,-28]].forEach(p=>{box(5,9,5,0x9e9e8e,p[0],4.5,p[1],g);
  cone(4,3.4,0x7d7d6d,p[0],10.7,p[1],g);wGlow(.6,0xffd54f,p[0],12.8,p[1],g);
  wCollider('jungle',p[0],p[1],4)});
 const bridge=new THREE.Group();bridge.position.set(0,.3,-24);g.add(bridge);
 for(let i=0;i<9;i++)box(4.4,.3,1.5,0x8d6e63,0,.6+Math.sin(i/8*3.14)*.8,-6+i*1.5,bridge);
 [-2.2,2.2].forEach(x=>{const r=cyl(.09,.09,13,0x6d4c41,x,2,0,bridge,6);r.rotation.x=Math.PI/2});
 // parrots + giant flowers + monkeys on branches
 [[-16,10,0xe53935],[18,6,0x1e88e5],[-24,-12,0xfdd835],[26,-16,0x43a047]].forEach(p=>{
  const par=new THREE.Group();par.position.set(p[0],7.5,p[1]);g.add(par);
  sph(.75,p[2],0,0,0,par).scale.y=1.25;sph(.5,p[2],0,1.05,.25,par);
  cone(.24,.7,0xff9800,0,.95,.8,par).rotation.x=Math.PI/2;
  cone(.4,2.2,0x1565c0,0,-1.6,-.3,par).rotation.x=.4;wAnim(g,par,'bob',1.6)});
 for(let i=0;i<22;i++){const a=i/22*6.28,r=20+(i%4)*6;
  const x=Math.cos(a)*r,z=Math.sin(a)*r;if(Math.abs(x)<7&&z>4)continue;
  cyl(.07,.07,1.6,0x2e9e4f,x,1,z,g,6);
  for(let pt=0;pt<5;pt++){const pa=pt/5*6.28;
   sph(.42,[0xff4081,0xff9800,0xba68c8,0xffeb3b][i%4],x+Math.cos(pa)*.55,2,z+Math.sin(pa)*.55,g).scale.y=.5}
  wGlow(.3,0xfff59d,x,2.1,z,g)}
 wClouds(g,5,0xd8f2d8,50);
 wSign(g,w,'#1b5e20',0,9,-36,15);return g}

// 🏖️ BEACH CITY — promenade, sea, lighthouse, hotels, ferris wheel
function buildBeach(){const g=new THREE.Group(),w=worldDef('beach');
 const sea=new THREE.Mesh(new THREE.PlaneGeometry(260,90),
  new THREE.MeshStandardMaterial({color:0x12b5c9,roughness:.22,transparent:true,opacity:.94}));
 sea.rotation.x=-Math.PI/2;sea.position.set(0,.2,-72);g.add(sea);
 for(let i=0;i<4;i++){const foam=box(150,.1,.9,0xffffff,0,.3,-31-i*6,g);
  foam.material=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.8-i*.15});
  foam.castShadow=false;wAnim(g,foam,'wave',.7+i*.15)}
 wFloor(g,0xf6e2ac,wTex(512,512,x=>{x.fillStyle='#f6e2ac';x.fillRect(0,0,512,512);
  x.fillStyle='#c98d5a';x.fillRect(0,150,512,90); // boardwalk
  x.strokeStyle='rgba(90,50,20,.5)';x.lineWidth=4;
  for(let i=0;i<=512;i+=42){x.beginPath();x.moveTo(i,150);x.lineTo(i,240);x.stroke()}
  x.fillStyle='#546e7a';x.fillRect(0,330,512,80); // promenade road
  x.fillStyle='#ffd54f';for(let i=0;i<512;i+=64)x.fillRect(i+8,364,36,9);
  for(let i=0;i<400;i++){x.fillStyle='#ecd28e';x.fillRect((i*61)%512,(i*97)%140,4,3)}},3));
 // pastel beach hotels, left and right back
 const hotelCols=[0xffc9d6,0xbdeee8,0xfff0c9,0xd6c9ff,0xc9e8ff];
 [[-38,-26,.5],[-46,-6,.9],[38,-26,-.5],[46,-6,-.9],[-30,-40,.3],[30,-40,-.3]].forEach((hp,i)=>{
  const h=new THREE.Group();h.position.set(hp[0],.24,hp[1]);h.rotation.y=hp[2];g.add(h);
  const hh=13+(i%3)*4;
  const b=new THREE.Mesh(new THREE.BoxGeometry(11,hh,9),
   new THREE.MeshStandardMaterial({map:windowTexture('#'+hotelCols[i%5].toString(16).padStart(6,'0'),'#fff9c4'),roughness:.85}));
  b.position.y=hh/2;b.castShadow=true;h.add(b);
  box(11.6,.8,9.6,0xffffff,0,hh+.4,0,h);
  for(let f=0;f<3;f++)box(9,.35,1.6,0xffffff,0,3.4+f*4,5.1,h);
  wCollider('beach',hp[0],hp[1],8)});
 // lighthouse, right back on the water edge
 const lh=new THREE.Group();lh.position.set(24,0,-44);g.add(lh);
 for(let i=0;i<5;i++)cyl(2.6-i*.28,2.9-i*.28,4.4,i%2?0xffffff:0xe53935,0,2.2+i*4.4,0,lh,20);
 cyl(2,2,2.6,0x37474f,0,23.4,0,lh,16);wGlow(1.3,0xfff59d,0,23.4,0,lh);
 cone(2.6,2.6,0xe53935,0,26,0,lh);wCollider('beach',24,-44,4);
 // ferris wheel, left back
 const fw=new THREE.Group();fw.position.set(-26,0,-46);g.add(fw);
 [-4,4].forEach(x=>{const leg=cyl(.35,.35,17,0x546e7a,x*.6,8,0,fw,8);leg.rotation.z=x>0?-.24:.24});
 const wheel=new THREE.Group();wheel.position.set(0,16,0);fw.add(wheel);
 const rimT=new THREE.Mesh(new THREE.TorusGeometry(11,.35,8,48),M(0xec407a,.5));wheel.add(rimT);
 for(let i=0;i<8;i++){const a=i/8*6.28;
  const spoke=cyl(.12,.12,21,0x90a4ae,0,0,0,wheel,6);spoke.rotation.z=a;
  const cab=box(2.4,2.2,2.2,[0xffd54f,0x40c4ff,0x69f0ae,0xff8fab][i%4],
   Math.cos(a)*11,Math.sin(a)*11,0,wheel);cab.rotation.z=-a}
 wAnim(g,wheel,'spinZ',.16);wCollider('beach',-26,-46,6);
 // lifeguard tower, ice-cream cart, palms, umbrellas
 const lg=new THREE.Group();lg.position.set(14,.24,-26);g.add(lg);
 [[-1.4,-1.4],[1.4,-1.4],[-1.4,1.4],[1.4,1.4]].forEach(p=>cyl(.16,.16,5,0xffffff,p[0],2.5,p[1],lg,8));
 box(4.4,3,4.4,0xe53935,0,6.4,0,lg);cone(3.8,2,0xffffff,0,8.9,0,lg);
 const cart=new THREE.Group();cart.position.set(-14,.24,18);cart.rotation.y=.4;g.add(cart);
 box(4.6,2.4,2.6,0xffffff,0,1.7,0,cart);cone(3.4,1.6,0xff8fab,0,4.4,0,cart);
 sph(.8,0xfff3e0,0,5.6,0,cart);cone(.55,1.5,0xd7a86b,0,4.7,0,cart).rotation.x=Math.PI;
 [[-34,18,1.1],[34,18,1.15],[-20,34,1],[20,34,1.05]].forEach(p=>wPalm(g,p[0],p[1],p[2]));
 [[-18,-14,0xff4081],[18,-16,0xff9800],[-8,-20,0x29b6f6],[8,-22,0xffeb3b]].forEach(u=>{
  cyl(.09,.09,3.6,0xffffff,u[0],1.8,u[1],g,8);cone(2.9,1.2,u[2],u[0],4,u[1],g);
  sph(.85,u[2],u[0]+2.4,.9,u[1]+1,g)});
 wGlow(6,0xfff59d,66,44,-110,g);wClouds(g,8,0xffffff,50);
 wSign(g,w,'#0277bd',0,9,-34,16);return g}

// 🏜️ DESERT OASIS — dunes, pyramids, camel, oasis pool, tents
function buildDesert(){const g=new THREE.Group(),w=worldDef('desert');
 wFloor(g,0xf0c978,wTex(512,512,x=>{x.fillStyle='#f2cd82';x.fillRect(0,0,512,512);
  x.strokeStyle='rgba(190,130,50,.45)';x.lineWidth=7;
  for(let r=0;r<9;r++){x.beginPath();
   for(let i=0;i<=512;i+=16)x.lineTo(i,r*64+Math.sin(i/46+r)*15);x.stroke()}},5));
 for(let i=0;i<12;i++){const a=i/12*6.28,r=52+((i*11)%18);
  if(Math.sin(a)>.8)continue;
  const dune=sph(13+(i%4)*4,0xecc078,Math.cos(a)*r,-4,Math.sin(a)*r,g);
  dune.scale.y=.42;dune.castShadow=false}
 // pyramids, back left
 [[-36,-44,15],[-18,-52,20],[2,-58,12]].forEach(p=>{
  const py=cone(p[2],p[2]*.95,0xe3b96e,p[0],p[2]*.48,p[1],g);
  py.rotation.y=Math.PI/4;py.scale.z=.9;wCollider('desert',p[0],p[1],p[2]*.8)});
 // oasis pool + palms, right back
 const pool=new THREE.Mesh(new THREE.CircleGeometry(13,40),
  new THREE.MeshStandardMaterial({color:0x26c6da,roughness:.2,transparent:true,opacity:.92}));
 pool.rotation.x=-Math.PI/2;pool.position.set(28,.3,-34);g.add(pool);
 const poolRim=new THREE.Mesh(new THREE.TorusGeometry(13,.7,8,48),M(0x8bc34a,.9));
 poolRim.rotation.x=Math.PI/2;poolRim.position.set(28,.32,-34);poolRim.scale.z=.4;g.add(poolRim);
 [[16,-42,1.2],[40,-42,1.1],[14,-26,1],[42,-26,1.25],[28,-48,1.05]].forEach(p=>wPalm(g,p[0],p[1],p[2]));
 // friendly camel
 const cam=new THREE.Group();cam.position.set(-16,.24,-18);cam.rotation.y=.8;g.add(cam);
 box(4.6,2.2,2,0xd7a86b,0,3.4,0,cam);
 sph(1.05,0xc9985a,-.9,4.9,0,cam);sph(1.05,0xc9985a,1,4.9,0,cam);
 const neck=cyl(.42,.55,3.4,0xd7a86b,2.9,5.2,0,cam);neck.rotation.z=-.55;
 box(1.7,.9,.95,0xd7a86b,4.1,6.8,0,cam);
 [[-1.7,-.7],[1.7,-.7],[-1.7,.7],[1.7,.7]].forEach(p=>cyl(.3,.36,2.6,0xc9985a,p[0],1.3,p[1],cam,10));
 box(2.2,.5,2.3,0xe91e63,0,5.15,0,cam);wAnim(g,cam,'bob',.8);
 // cacti, tents, rocks, lanterns
 [[-30,14],[30,16],[-42,-8],[44,-4],[18,32]].forEach(p=>{
  cyl(.65,.8,4.6,0x2e9e4f,p[0],2.5,p[1],g,12);
  cyl(.42,.5,2.2,0x2e9e4f,p[0]+1.15,3.4,p[1],g,10);
  cyl(.42,.5,1.8,0x2e9e4f,p[0]-1.15,3,p[1],g,10);
  sph(.4,0xff4081,p[0],5,p[1],g)});
 [[-26,26,.5],[26,28,-.5]].forEach(tp=>{const t=new THREE.Group();
  t.position.set(tp[0],.24,tp[1]);t.rotation.y=tp[2];g.add(t);
  cone(5,4.6,0xfff3e0,0,2.3,0,t);box(1.8,2.6,.2,0x6d4c41,0,1.3,3.4,t);
  wGlow(.45,0xffca28,2.6,1.6,3.2,t)});
 for(let i=0;i<14;i++){const a=i/14*6.28;
  sph(.8+(i%3)*.5,0xb08968,Math.cos(a)*36,.6,Math.sin(a)*36,g).scale.y=.65}
 wGlow(9,0xffb74d,0,30,-150,g);wClouds(g,4,0xffe8c8,56);
 wSign(g,w,'#e65100',0,9,-36,17);return g}

// 🚜 FARM VILLAGE — patchwork fields, red barn, windmill, tractor, cow
function buildFarm(){const g=new THREE.Group(),w=worldDef('farm');
 wFloor(g,0x7cb342,wTex(512,512,x=>{
  const cols=['#8bc34a','#cddc39','#a1887f','#66bb6a','#f2d492','#7cb342'];
  for(let r=0;r<4;r++)for(let c=0;c<4;c++){x.fillStyle=cols[(r*4+c)%6];
   x.fillRect(c*128,r*128,128,128)}
  x.strokeStyle='rgba(90,60,20,.35)';x.lineWidth=3;
  for(let i=0;i<=512;i+=32){x.beginPath();x.moveTo(i,0);x.lineTo(i,512);x.stroke()}
  x.fillStyle='#d7b98a';x.fillRect(226,0,60,512)},2));
 // red barn + silo, centre back
 const barn=new THREE.Group();barn.position.set(0,.24,-44);g.add(barn);
 box(18,11,12,0xc62828,0,5.5,0,barn);
 const roof=cone(13.5,7,0x6d4c41,0,14.5,0,barn);roof.rotation.y=Math.PI/4;roof.scale.set(1,1,.72);
 box(6,7,.4,0xffffff,0,3.5,6.1,barn);box(5,6,.3,0x8e1414,0,3.4,6.25,barn);
 [-5.5,5.5].forEach(x=>box(2.6,2.6,.3,0xfff59d,x,7.6,6.1,barn));
 cyl(3,3,17,0xb0bec5,13,8.5,-2,barn,20);cone(3.5,3.4,0x78909c,13,18.7,-2,barn);
 wCollider('farm',0,-44,11);wCollider('farm',13,-46,4);
 // windmill, left
 const wm=new THREE.Group();wm.position.set(-34,.24,-30);g.add(wm);
 cyl(.5,.9,15,0x8d6e63,0,7.5,0,wm,10);
 const blades=new THREE.Group();blades.position.set(0,15.5,1.2);wm.add(blades);
 for(let i=0;i<4;i++){const bl=box(1.5,7.5,.18,0xffffff,0,3.9,0,blades);
  const holder=new THREE.Group();holder.rotation.z=i*Math.PI/2;blades.add(holder);holder.add(bl)}
 wGlow(.8,0xffd54f,0,15.5,1.6,wm);wAnim(g,blades,'spinZ',.55);
 // tractor, right
 const tr=new THREE.Group();tr.position.set(28,.24,-20);tr.rotation.y=-.7;g.add(tr);
 box(6.4,2.2,3,0x43a047,0,2.2,0,tr);box(3,3.4,2.8,0x2e7d32,-1.2,4.6,0,tr);
 box(2.7,2.2,2.9,0xb3e5fc,-1.2,5,0,tr);
 [[2.3,1.6,1.25],[2.3,-1.6,1.25],[-2.2,1.7,1.7],[-2.2,-1.7,1.7]].forEach(p=>{
  const wh=cyl(p[2],p[2],.7,0x263238,p[0],p[2],p[1],tr,20);wh.rotation.x=Math.PI/2;
  const hub=cyl(p[2]*.45,p[2]*.45,.8,0xffd54f,p[0],p[2],p[1],tr,14);hub.rotation.x=Math.PI/2});
 cyl(.22,.22,3,0x37474f,2.4,4.6,-1,tr,8);
 // friendly cow + fence + hay bales + sunflowers + crops
 const cow=new THREE.Group();cow.position.set(-20,.24,-12);cow.rotation.y=.9;g.add(cow);
 box(4.8,2.6,2.4,0xffffff,0,2.9,0,cow);
 [[-1.2,.8],[1.1,-.6],[.2,1]].forEach(p=>sph(.85,0x4e342e,p[0],3.4,p[1],cow).scale.z=.5);
 box(1.9,1.9,1.9,0xffffff,3.3,3.6,0,cow);box(1.1,.9,1.5,0xf8bbd0,4.4,3.1,0,cow);
 [-.8,.8].forEach(z=>{sph(.42,0xf8bbd0,3.1,4.7,z,cow).scale.set(1,.5,.7);
  cone(.18,.9,0xffe0b2,3.5,5,z*.7,cow)});
 [[-1.8,-.8],[1.8,-.8],[-1.8,.8],[1.8,.8]].forEach(p=>cyl(.34,.4,1.9,0xffffff,p[0],.95,p[1],cow,10));
 wAnim(g,cow,'bob',.7);
 for(let i=0;i<13;i++){const x=-30+i*5;
  if(Math.abs(x)<5)continue;box(.24,1.5,.24,0xffffff,x,.95,-30,g);
  box(5,.22,.16,0xffffff,x+2.5,1.35,-30,g);box(5,.22,.16,0xffffff,x+2.5,.7,-30,g)}
 [[-14,22],[16,24],[34,8],[-36,4]].forEach(p=>{
  const hay=cyl(1.7,1.7,2.4,0xf2d492,p[0],1.9,p[1],g,18);hay.rotation.x=Math.PI/2});
 for(let i=0;i<18;i++){const x=-42+(i%6)*4.2,z=12+Math.floor(i/6)*6;
  cyl(.08,.08,3,0x2e9e4f,x,1.7,z,g,6);
  const head=cyl(1,1,.35,0xffca28,x,3.5,z,g,18);head.rotation.x=Math.PI/2.4;
  const core=cyl(.55,.55,.4,0x6d4c41,x,3.62,z+.22,g,14);core.rotation.x=Math.PI/2.4}
 for(let r=0;r<4;r++)for(let c=0;c<6;c++)
  cone(.8,2,0x66bb6a,24+c*3.4,1.2,14+r*4.4,g);
 [[-44,-18],[44,-34],[-46,26],[46,28]].forEach((p,i)=>wTree(g,p[0],p[1],1.15,i%2?0xf8bbd0:0x2e9e4f));
 wGlow(6,0xfff59d,-66,46,-110,g);wClouds(g,9,0xffffff,50);
 wSign(g,w,'#558b2f',0,9,-34,16);return g}

// ❄️ SNOW WORLD — white floor, pines, igloo, snowman, aurora, cabin
function buildSnow(){const g=new THREE.Group(),w=worldDef('snow');
 wFloor(g,0xffffff,wTex(512,512,x=>{x.fillStyle='#f4faff';x.fillRect(0,0,512,512);
  for(let i=0;i<500;i++){x.fillStyle=['#ffffff','#d9eefb','#bfe3f7'][(i*7)%3];
   x.beginPath();x.arc((i*61)%512,(i*97)%512,3+(i%4)*2,0,7);x.fill()}},5));
 const lake=new THREE.Mesh(new THREE.CircleGeometry(15,40),
  new THREE.MeshStandardMaterial({color:0xa8dcf5,roughness:.15,transparent:true,opacity:.95}));
 lake.rotation.x=-Math.PI/2;lake.position.set(26,.3,-30);g.add(lake);
 for(let i=0;i<18;i++){const a=i/18*6.28,r=40+((i*9)%14);
  if(Math.sin(a)>.82)continue;wPine(g,Math.cos(a)*r,Math.sin(a)*r,.95+(i%4)*.22,1)}
 // snowy mountains, back
 [[-52,-78,30],[-16,-88,38],[24,-84,33],[58,-74,27]].forEach(p=>{
  cone(p[2],p[2]*1.05,0x9fc4e0,p[0],p[2]*.5,p[1],g);
  cone(p[2]*.42,p[2]*.45,0xffffff,p[0],p[2]*.86,p[1],g)});
 // igloo, left
 const ig=new THREE.Group();ig.position.set(-26,.24,-26);g.add(ig);
 const dome=sph(7,0xeaf7ff,0,1.2,0,ig);dome.scale.y=.72;
 box(3.4,3.2,4.4,0xd9eefb,0,1.6,6.4,ig);box(2,2.4,.3,0x546e7a,0,1.2,8.7,ig);
 wGlow(.5,0xffca28,0,3.6,7.6,ig);wCollider('snow',-26,-26,8);
 // big friendly snowman, centre back
 const sm=new THREE.Group();sm.position.set(0,.24,-40);g.add(sm);
 sph(4.6,0xffffff,0,3.6,0,sm);sph(3.2,0xffffff,0,9.2,0,sm);sph(2.2,0xffffff,0,13.6,0,sm);
 cone(.5,2.4,0xff9800,0,13.4,2.6,sm).rotation.x=Math.PI/2;
 [-.75,.75].forEach(x=>wGlow(.3,0x263238,x,14.2,1.95,sm));
 cyl(1.7,1.7,.35,0x263238,0,15.7,0,sm,20);cyl(1.15,1.15,2,0x263238,0,16.8,0,sm,20);
 [-1,1].forEach(s=>{const a=cyl(.16,.22,5.4,0x6d4c41,s*4.4,10,0,sm,8);a.rotation.z=s*.85});
 const scarf=new THREE.Mesh(new THREE.TorusGeometry(2,.55,8,28),M(0xe53935,.8));
 scarf.rotation.x=Math.PI/2;scarf.position.y=11.9;sm.add(scarf);
 wAnim(g,sm,'bob',.8);wCollider('snow',0,-40,6);
 // warm wooden cabin, right
 const cab=new THREE.Group();cab.position.set(34,.24,-6);cab.rotation.y=-.6;g.add(cab);
 box(11,6.5,9,0x8d6e63,0,3.25,0,cab);
 const croof=cone(9,4.6,0xffffff,0,8.8,0,cab);croof.rotation.y=Math.PI/4;croof.scale.z=.8;
 box(2.2,4,.3,0x5d4037,0,2,4.6,cab);
 [-3.4,3.4].forEach(x=>box(2,2,.25,0xffca28,x,3.8,4.6,cab));
 cyl(.6,.6,3.4,0x78909c,3.4,9.4,-2,cab,12);
 for(let i=0;i<3;i++)wAnim(g,sph(.8+i*.35,0xffffff,3.4,11.6+i*1.5,-2,cab),'bob',.6+i*.2);
 wCollider('snow',34,-6,8);
 // aurora ribbons + falling snow sparkles
 [0x69f0ae,0x40c4ff,0xba68c8].forEach((c,i)=>{
  const arc=new THREE.Mesh(new THREE.TorusGeometry(95-i*9,2.6,8,64,Math.PI*.85),
   new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.34-i*.07}));
  arc.position.set(0,18,-105);arc.rotation.z=.25;g.add(arc);wAnim(g,arc,'pulse',.5+i*.2)});
 for(let i=0;i<90;i++){const a=Math.random()*6.28,r=Math.random()*55;
  const fl=wGlow(.16+Math.random()*.2,0xffffff,Math.cos(a)*r,2+Math.random()*16,Math.sin(a)*r,g);
  wAnim(g,fl,'snow',.7+Math.random())}
 wSign(g,w,'#4a7fb8',0,9,-32,16);return g}

// 🐠 UNDERWATER — teal depths, corals, fish, bubbles, treasure ship
function buildUnderwater(){const g=new THREE.Group(),w=worldDef('underwater');
 wFloor(g,0xd9c98f,wTex(512,512,x=>{x.fillStyle='#cdbb85';x.fillRect(0,0,512,512);
  for(let i=0;i<420;i++){x.fillStyle=['#e3d3a3','#b8a26e','#7fc8bc'][(i*7)%3];
   x.beginPath();x.arc((i*61)%512,(i*97)%512,3+(i%5)*2.4,0,7);x.fill()}},5));
 // light rays from the surface
 for(let i=0;i<6;i++){const ray=cone(4.5,55,0xbfefff,-40+i*16,28,-55+(i%3)*14,g);
  ray.material=new THREE.MeshBasicMaterial({color:0xbfefff,transparent:true,opacity:.13});
  ray.rotation.x=Math.PI;ray.rotation.z=.22;ray.castShadow=false}
 // coral formations
 const coralCols=[0xff6b9d,0xff8a50,0xba68c8,0xffd54f,0x4dd0e1];
 for(let i=0;i<16;i++){const a=i/16*6.28,r=34+((i*9)%16);
  if(Math.sin(a)>.8)continue;const x=Math.cos(a)*r,z=Math.sin(a)*r,c=coralCols[i%5];
  const cg=new THREE.Group();cg.position.set(x,.24,z);g.add(cg);
  sph(1.7,c,0,1,0,cg).scale.y=.75;
  for(let b=0;b<5;b++){const ba=b/5*6.28;
   const br=cyl(.24,.42,3.4+(b%3),c,Math.cos(ba)*1.2,2.4,Math.sin(ba)*1.2,cg,8);
   br.rotation.set(Math.sin(ba)*.5,0,-Math.cos(ba)*.5);
   sph(.5,c,Math.cos(ba)*2.1,4.3+(b%3),Math.sin(ba)*2.1,cg)}}
 // seaweed ribbons
 for(let i=0;i<20;i++){const a=i/20*6.28,r=24+(i%4)*7;
  if(Math.sin(a)>.85)continue;const x=Math.cos(a)*r,z=Math.sin(a)*r;
  const sw=cone(.65,7+(i%4)*1.6,0x2e9e6b,x,3.8,z,g);sw.scale.z=.32;
  wAnim(g,sw,'sway',.8+(i%3)*.25)}
 // sunken treasure ship, back
 const ship=new THREE.Group();ship.position.set(0,.24,-48);ship.rotation.z=.1;g.add(ship);
 box(24,6,8,0x6d4c41,0,3.4,0,ship);
 const bow=cone(4.2,10,0x6d4c41,16,3.4,0,ship);bow.rotation.z=-Math.PI/2;bow.scale.z=.85;
 [-6,4].forEach(x=>{cyl(.35,.45,15,0x5d4037,x,12,0,ship,10);
  const sail=box(6.5,7,.25,0xe8e0cc,x+1.6,13.5,0,ship);sail.rotation.z=.12});
 box(5,3,4,0x8d6e63,-2,7.6,0,ship);
 wGlow(.7,0xffca28,8,7.4,2,ship);wGlow(.7,0xffca28,-9,7,2,ship);
 wCollider('underwater',0,-48,13);
 // treasure chest + giant clam with pearl
 const chest=new THREE.Group();chest.position.set(18,.24,-22);chest.rotation.y=-.5;g.add(chest);
 box(4.6,2.4,3.2,0x795548,0,1.2,0,chest);
 const lid=box(4.6,.7,3.2,0x8d6e63,0,2.9,-1.2,chest);lid.rotation.x=-.75;
 for(let i=0;i<7;i++)wGlow(.42,0xffd54f,-1.6+i*.55,2.7,(i%3-1)*.7,chest);
 const clam=new THREE.Group();clam.position.set(-20,.24,-20);g.add(clam);
 sph(3.2,0xf2b8c6,0,.8,0,clam).scale.y=.5;
 const top=sph(3.2,0xe88cae,0,2.2,-1.4,clam);top.scale.y=.5;top.rotation.x=-.65;
 wGlow(1.05,0xffffff,0,2,0,clam);wAnim(g,clam,'bob',.6);
 // colourful fish swimming in circles + bubbles
 for(let i=0;i<12;i++){const a=i/12*6.28,r=20+(i%4)*7;
  const fish=new THREE.Group();
  fish.position.set(Math.cos(a)*r,5.5+(i%4)*1.8,Math.sin(a)*r);g.add(fish);
  const c=coralCols[i%5];
  sph(.85,c,0,0,0,fish).scale.set(1.5,.85,.55);
  cone(.7,1.3,c,-1.7,0,0,fish).rotation.z=Math.PI/2;
  wGlow(.16,0x263238,.95,.25,.42,fish);wGlow(.16,0x263238,.95,.25,-.42,fish);
  fish.userData.orbit={r,h:fish.position.y,a,sp:.14+(i%3)*.05};
  wAnim(g,fish,'orbit',1)}
 for(let i=0;i<46;i++){const a=Math.random()*6.28,r=Math.random()*48;
  const bub=sph(.22+Math.random()*.4,0xd9f5ff,Math.cos(a)*r,1+Math.random()*13,Math.sin(a)*r,g);
  bub.material=new THREE.MeshBasicMaterial({color:0xd9f5ff,transparent:true,opacity:.55});
  bub.castShadow=false;wAnim(g,bub,'rise',.8+Math.random())}
 // starfish + shells on the sand
 for(let i=0;i<14;i++){const a=i/14*6.28;
  sph(.55,[0xff9800,0xff6b9d,0xffd54f][i%3],Math.cos(a)*28,.45,Math.sin(a)*28,g).scale.y=.4}
 wSign(g,w,'#0277bd',0,9,-34,16);return g}

// 🚀 SPACE & MOON — starfield, crater floor, Earth in the sky, rocket
function buildSpace(){const g=new THREE.Group(),w=worldDef('space');
 wFloor(g,0xb8bcc4,wTex(512,512,x=>{x.fillStyle='#b8bcc4';x.fillRect(0,0,512,512);
  for(let i=0;i<60;i++){const cx=(i*83)%512,cy=(i*127)%512,r=12+(i%5)*9;
   x.fillStyle='#9aa0ab';x.beginPath();x.arc(cx,cy,r,0,7);x.fill();
   x.fillStyle='#c9ced8';x.beginPath();x.arc(cx-r*.18,cy-r*.18,r*.72,0,7);x.fill()}
  for(let i=0;i<300;i++){x.fillStyle='#a8adb8';x.fillRect((i*61)%512,(i*97)%512,3,3)}},4));
 wStars(g,260,185,12,120);
 // Earth in the sky + small Mars + Saturn
 const earthTex=wTex(256,128,x=>{x.fillStyle='#1e88e5';x.fillRect(0,0,256,128);x.fillStyle='#43a047';
  [[45,40,24],[80,85,17],[140,36,20],[155,78,18],[205,45,27]].forEach(b=>{
   x.beginPath();x.arc(b[0],b[1],b[2],0,7);x.fill()});
  x.fillStyle='rgba(255,255,255,.85)';
  for(let i=0;i<14;i++){x.beginPath();x.ellipse((i*41)%256,(i*29)%128,17,5,0,0,7);x.fill()}});
 const earth=new THREE.Mesh(new THREE.SphereGeometry(13,36,24),
  new THREE.MeshBasicMaterial({map:earthTex}));
 earth.position.set(-38,30,-95);g.add(earth);wAnim(g,earth,'spinY',.05);
 wGlow(5,0xff8a50,58,34,-125,g);
 const saturn=sph(6,0xf2d492,30,52,-135,g);saturn.material=new THREE.MeshBasicMaterial({color:0xf2d492});
 const sring=new THREE.Mesh(new THREE.TorusGeometry(9.5,1.1,8,48),
  new THREE.MeshBasicMaterial({color:0xffe0ae,transparent:true,opacity:.85}));
 sring.position.copy(saturn.position);sring.rotation.x=Math.PI/2.5;g.add(sring);
 // rocket, back right
 const rk=new THREE.Group();rk.position.set(26,.24,-36);g.add(rk);
 cyl(3,3.4,15,0xf5f7fa,0,9.5,0,rk,24);cone(3,6,0xe53935,0,20,0,rk);
 cyl(1.15,1.15,.5,0x29b6f6,0,13,3.15,rk,18).rotation.x=Math.PI/2;
 [0,1,2].forEach(i=>{const a=i/3*6.28;
  const fin=box(.5,5.4,3,0xe53935,Math.cos(a)*3.6,3.4,Math.sin(a)*3.6,rk);fin.rotation.y=-a});
 const flame=cone(2.1,6,0xff9800,0,-1.2,0,rk);flame.rotation.x=Math.PI;
 flame.material=new THREE.MeshBasicMaterial({color:0xff9800,transparent:true,opacity:.9});
 wAnim(g,flame,'pulse',2.2);wCollider('space',26,-36,6);
 // lunar lander + heart flag, back left
 const lander=new THREE.Group();lander.position.set(-28,.24,-34);g.add(lander);
 box(7,4.6,7,0xd7b96a,0,5.4,0,lander);box(4.6,3,4.6,0xb8bcc4,0,9.2,0,lander);
 [[-3.4,-3.4],[3.4,-3.4],[-3.4,3.4],[3.4,3.4]].forEach(p=>{
  const leg=cyl(.22,.22,5.6,0x90a4ae,p[0],2.2,p[1],lander,8);
  leg.rotation.set(p[1]>0?.4:-.4,0,p[0]>0?-.4:.4);
  cyl(1.1,1.3,.35,0xffd54f,p[0]*1.35,.35,p[1]*1.35,lander,14)});
 wGlow(.7,0x69f0ae,0,9.4,2.45,lander);wCollider('space',-28,-34,7);
 const flagPole=cyl(.1,.1,8,0xffffff,-14,4.2,-26,g,8);
 const flag=box(4.4,2.7,.16,0xe91e63,-11.7,7,-26,g);wAnim(g,flag,'sway',1.4);
 // moon hills, craters, glowing crystals, satellite
 for(let i=0;i<10;i++){const a=i/10*6.28,r=50+((i*13)%16);
  if(Math.sin(a)>.8)continue;
  const hill=sph(10+(i%4)*4,0xa8adb8,Math.cos(a)*r,-3.5,Math.sin(a)*r,g);hill.scale.y=.45}
 [[-18,16],[20,20],[-36,-8],[40,-12],[8,-30]].forEach(p=>{
  const cr=new THREE.Mesh(new THREE.TorusGeometry(3.2,.8,8,30),M(0x9aa0ab,.95));
  cr.rotation.x=Math.PI/2;cr.position.set(p[0],.35,p[1]);cr.scale.z=.4;g.add(cr)});
 for(let i=0;i<14;i++){const a=i/14*6.28,r=22+(i%4)*7;
  if(Math.sin(a)>.85)continue;
  const cry=cone(.7,3+(i%3),[0x69f0ae,0x40c4ff,0xba68c8][i%3],Math.cos(a)*r,1.7,Math.sin(a)*r,g);
  cry.material=new THREE.MeshBasicMaterial({color:[0x69f0ae,0x40c4ff,0xba68c8][i%3]});
  cry.rotation.z=(i%3-1)*.3;wAnim(g,cry,'pulse',1.2+(i%3)*.4)}
 const sat=new THREE.Group();sat.position.set(36,26,-70);g.add(sat);
 box(3.4,2.2,2.2,0xd7dde6,0,0,0,sat);
 box(9,.25,3,0x1565c0,-6.4,0,0,sat);box(9,.25,3,0x1565c0,6.4,0,0,sat);
 wGlow(.5,0xff5252,0,1.7,0,sat);sat.userData.orbit={r:78,h:26,a:.6,sp:.05};
 wAnim(g,sat,'orbit',1);
 wSign(g,w,'#4527a0',0,9,-34,16);return g}


// 🇷🇺 RUSSIA in snow (reference card) — snowy street, warm lamps, onion domes
function buildRussia(){const g=new THREE.Group(),w=worldDef('russia');
 wFloor(g,0xf2f7fc,wTex(512,512,x=>{x.fillStyle='#eef5fb';x.fillRect(0,0,512,512);
  x.fillStyle='#d9e6f2';x.fillRect(196,0,120,512); // snowy street
  x.strokeStyle='rgba(120,150,180,.5)';x.lineWidth=4;x.strokeRect(196,0,120,512);
  for(let i=0;i<500;i++){x.fillStyle=['#ffffff','#dfeefb','#c9ddef'][(i*7)%3];
   x.beginPath();x.arc((i*61)%512,(i*97)%512,3+(i%4)*2,0,7);x.fill()}},3));
 const cols=[0xf2c9a0,0xe8a87c,0xd98c6a,0xf7e0b8,0xc98a7a,0xe8d0a8];
 [-1,1].forEach(sd=>{for(let i=0;i<5;i++){const z=-44+i*17,x=sd*(26+(i%2)*7),h=13+(i*5)%9;
  const b=new THREE.Mesh(new THREE.BoxGeometry(13,h,12),
   new THREE.MeshStandardMaterial({map:windowTexture('#'+cols[(i+(sd>0?3:0))%6].toString(16).padStart(6,'0'),'#ffca28'),roughness:.9}));
  b.position.set(x,h/2,z);b.castShadow=true;g.add(b);
  const roof=cone(10.5,5,0xffffff,x,h+2.4,z,g);roof.rotation.y=Math.PI/4;roof.scale.z=.85;
  box(4.5,3,.3,0x8a5a2a,x-sd*6.6,4.6,z,g); // shop awning side
  wCollider('russia',x,z,8)}});
 // onion-dome cathedral, centre back
 const cat=new THREE.Group();cat.position.set(0,0,-44);g.add(cat);
 box(16,15,13,0xf7ead2,0,7.5,0,cat);
 [[0,20,0,4.6,0xffc107],[-7.5,16.5,0,3.2,0x29b6f6],[7.5,16.5,0,3.2,0x35c759],[-4,18,-4,2.6,0xec407a],[4,18,-4,2.6,0xab47bc]].forEach(d=>{
  cyl(d[3]*.72,d[3]*.8,4.5,0xffffff,d[0],d[1]-3.4,d[2],cat,18);
  const onion=sph(d[3],d[4],d[0],d[1],d[2],cat);onion.scale.y=1.35;
  cone(d[3]*.34,3.4,0xffd54f,d[0],d[1]+d[3]*1.45,d[2],cat);
  wGlow(.42,0xfff59d,d[0],d[1]+d[3]*1.45+2,d[2],cat)});
 wCollider('russia',0,-44,10);
 // warm street lamps + decorated pines + snow sparkles
 [[-13,26],[13,26],[-13,2],[13,2],[-13,-22],[13,-22]].forEach(p=>{
  cyl(.15,.2,6.4,0x37474f,p[0],3.2,p[1],g);wGlow(.62,0xffca28,p[0],6.7,p[1],g);
  cone(1,1.2,0x37474f,p[0],7.7,p[1],g)});
 [[-19,16],[19,14],[-19,-12],[19,-14],[-20,38],[20,38]].forEach(p=>{
  wPine(g,p[0],p[1],.8,1);
  for(let i=0;i<6;i++)wGlow(.2,[0xff5252,0xffd54f,0x40c4ff][i%3],p[0]+Math.cos(i*1.05)*1.5,2.4+i*.85,p[1]+Math.sin(i*1.05)*1.5,g)});
 for(let i=0;i<80;i++){const a=Math.random()*6.28,r=Math.random()*52;
  const fl=wGlow(.15+Math.random()*.18,0xffffff,Math.cos(a)*r,2+Math.random()*15,Math.sin(a)*r,g);
  wAnim(g,fl,'snow',.7+Math.random())}
 wClouds(g,6,0xffffff,52);
 wSign(g,w,'#1a3a6b',0,9.5,-36,19);return g}

// 🦓 AFRICA safari (reference card) — zebras, safari jeeps, acacia trees
function buildAfrica(){const g=new THREE.Group(),w=worldDef('africa');
 wFloor(g,0xd9b978,wTex(512,512,x=>{x.fillStyle='#dbbc7e';x.fillRect(0,0,512,512);
  x.fillStyle='#c9a55e';x.beginPath();x.moveTo(216,512);x.lineTo(296,512);x.lineTo(272,0);x.lineTo(240,0);x.fill();
  for(let i=0;i<260;i++){x.fillStyle=['#8bc34a','#a5c65e','#c9a55e'][(i*11)%3];
   x.beginPath();x.ellipse((i*73)%512,(i*109)%512,15,6,(i%7),0,7);x.fill()}},4));
 // acacia trees (flat top) + green hills
 [[-34,-30],[36,-34],[-44,6],[44,2],[-28,34],[30,36],[0,-52]].forEach((p,i)=>{
  const t=new THREE.Group();t.position.set(p[0],.24,p[1]);g.add(t);
  const trunk=cyl(.4,.7,8,0x6d4c41,0,4,0,t);trunk.rotation.z=(i%3-1)*.14;
  [[0,9.4,0,6.4],[-4.4,8.2,0,4.2],[4.4,8.4,0,4.4]].forEach(q=>{
   const c=sph(q[3],[0x558b2f,0x689f38,0x7cb342][i%3],q[0],q[1],q[2],t);c.scale.y=.42})});
 [[-62,-80,34],[30,-88,40],[74,-70,30]].forEach(p=>{
  const hill=sph(p[2],0x8aa85e,p[0],-6,p[1],g);hill.scale.y=.4;hill.castShadow=false});
 // zebras: white body, black stripes, mane, tail
 function zebra(x,z,rot,s=1){const zb=new THREE.Group();zb.position.set(x,.24,z);
  zb.rotation.y=rot;zb.scale.setScalar(s);g.add(zb);
  const body=wBall(1.15,0xffffff,0,2.1,0,zb,1.7,1,1);body.name='zebraBody';
  for(let i=0;i<6;i++){const st=wTor(1.02,.16,0x263238,-1.35+i*.55,2.1,0,zb);
   st.rotation.y=Math.PI/2;st.scale.set(1,1,.62)}
  const neck=wBall(.62,0xffffff,2.15,2.95,0,zb,.8,1.35,.8);neck.rotation.z=-.5;
  wBall(.55,0xffffff,2.95,3.75,0,zb,1.35,.85,.8);
  wBall(.34,0x8d9db0,3.65,3.5,0,zb,1,.8,.8);
  [-1,1].forEach(sd=>{cone(.16,.62,0xffffff,2.62,4.42,sd*.34,zb);
   wGlow(.11,0x263238,3.25,3.92,sd*.42,zb)});
  for(let i=0;i<5;i++)box(.16,.85,.14,i%2?0xffffff:0x263238,1.62+i*.3,3.85-i*.22,0,zb);
  [[-1.25,-.55],[1.25,-.55],[-1.25,.55],[1.25,.55]].forEach(p=>{
   cyl(.24,.3,1.75,0xffffff,p[0],.9,p[1],zb,10);
   cyl(.27,.3,.4,0x263238,p[0],.95,p[1],zb,10);
   cyl(.28,.32,.28,0x37474f,p[0],.16,p[1],zb,10)});
  const tail=cyl(.09,.14,1.7,0x263238,-2.05,2.2,0,zb,8);tail.rotation.z=.35;
  wAnim(g,zb,'bob',.55);return zb}
 zebra(-15,-8,.7,1.05);zebra(16,-16,-.8,1);zebra(-22,14,1.2,.85);
 zebra(23,10,-1.3,.8);zebra(6,-34,.3,1.15);zebra(-9,-30,-.4,.75);
 // elephant + giraffe friends, back
 const el=new THREE.Group();el.position.set(-32,.24,-38);el.rotation.y=.8;g.add(el);
 wBall(2.5,0x9db2c4,0,3.6,0,el,1.45,1.05,1);
 wBall(1.55,0x9db2c4,3.6,4.3,0,el);
 const trunk=cyl(.42,.62,4.4,0x8aa4ba,5,2.4,0,el,12);trunk.rotation.z=.3;
 [-1,1].forEach(sd=>{const ear=wBall(1.15,0xb8ccdc,2.9,4.5,sd*1.35,el,.35,1.1,1);
  wGlow(.17,0x263238,4.6,4.8,sd*.95,el)});
 [[-2.2,-1.2],[2.2,-1.2],[-2.2,1.2],[2.2,1.2]].forEach(p=>cyl(.62,.72,2.9,0x8aa4ba,p[0],1.45,p[1],el,12));
 wCollider('africa',-32,-38,6);
 const gi=new THREE.Group();gi.position.set(34,.24,-40);gi.rotation.y=-.7;g.add(gi);
 wBall(1.7,0xf2c14e,0,3.6,0,gi,1.6,1,1);
 for(let i=0;i<9;i++)sph(.42,0xb26a2a,-2+(i%4)*1.25,3.1+Math.floor(i/4)*1,(i%2? .95:-.95),gi).scale.z=.35;
 const gneck=cyl(.5,.72,6.4,0xf2c14e,3.1,6.6,0,gi,12);gneck.rotation.z=-.42;
 wBall(.72,0xf2c14e,4.7,9.7,0,gi,1.4,.85,.85);
 [-1,1].forEach(sd=>{cyl(.11,.13,1,0xb26a2a,4.35,10.6,sd*.34,gi,8);
  sph(.2,0x6d4c41,4.35,11.15,sd*.34,gi);wGlow(.13,0x263238,5.15,9.95,sd*.55,gi)});
 [[-1.9,-.8],[1.9,-.8],[-1.9,.8],[1.9,.8]].forEach(p=>cyl(.34,.4,3.1,0xf2c14e,p[0],1.55,p[1],gi,10));
 wCollider('africa',34,-40,5);
 // safari jeeps
 [[-12,24,.5,0x5e8a7a],[14,26,-.6,0xe8e2d2]].forEach(jp=>{
  const j=new THREE.Group();j.position.set(jp[0],.24,jp[1]);j.rotation.y=jp[2];g.add(j);
  box(6.6,1.9,3.1,jp[3],0,1.75,0,j);box(3.6,1.9,3,0xb3e5fc,-.4,3.5,0,j);
  box(4,2.2,3.2,jp[3],-1.8,3.4,0,j).material=new THREE.MeshStandardMaterial({color:jp[3],roughness:.7});
  [[-2.2,1.62],[2.2,1.62],[-2.2,-1.62],[2.2,-1.62]].forEach(p=>{
   const wh=cyl(.95,.95,.55,0x263238,p[0],.95,p[1],j,18);wh.rotation.x=Math.PI/2;
   const hub=cyl(.42,.42,.6,0xffd54f,p[0],.95,p[1],j,12);hub.rotation.x=Math.PI/2});
  wGlow(.3,0xfff59d,3.35,1.9,.95,j);wGlow(.3,0xfff59d,3.35,1.9,-.95,j)});
 // water hole + grass tufts + monkeys in a tree
 const pool=new THREE.Mesh(new THREE.CircleGeometry(9,36),
  new THREE.MeshStandardMaterial({color:0x29b6f6,roughness:.2,transparent:true,opacity:.92}));
 pool.rotation.x=-Math.PI/2;pool.position.set(0,.3,-24);g.add(pool);
 for(let i=0;i<25;i++){const a=i/25*6.28,r=16+(i%5)*7;
  cone(.55,1.7,0x8bc34a,Math.cos(a)*r,.95,Math.sin(a)*r,g)}
 wGlow(7,0xffd54f,-72,40,-110,g);wClouds(g,7,0xffffff,50);
 wSign(g,w,'#33691e',0,9.5,-38,17);return g}

// 🕊️ JERUSALEM old city (reference BONUS card) — stone houses, arches, domes
function buildJerusalem(){const g=new THREE.Group(),w=worldDef('jerusalem');
 wFloor(g,0xd9c49a,wTex(512,512,x=>{x.fillStyle='#dcc79e';x.fillRect(0,0,512,512);
  x.strokeStyle='rgba(150,115,70,.55)';x.lineWidth=3;
  for(let r=0;r<8;r++)for(let c=0;c<8;c++)x.strokeRect(c*64+(r%2)*32-32,r*64,64,64);
  x.fillStyle='#c9ae7e';x.fillRect(206,0,100,512)},4));
 const stone=['#e3cda3','#d9bd8f','#ecd9b4','#d2b183'];
 [-1,1].forEach(sd=>{for(let i=0;i<5;i++){const z=-42+i*17,x=sd*(25+(i%2)*8),h=11+(i*6)%10;
  const b=new THREE.Mesh(new THREE.BoxGeometry(13,h,12),
   new THREE.MeshStandardMaterial({map:wTex(256,256,x2=>{x2.fillStyle=stone[(i+(sd>0?2:0))%4];x2.fillRect(0,0,256,256);
    x2.strokeStyle='rgba(150,115,70,.6)';x2.lineWidth=3;
    for(let r=0;r<8;r++){x2.beginPath();x2.moveTo(0,r*32);x2.lineTo(256,r*32);x2.stroke();
     for(let c=0;c<4;c++){x2.beginPath();x2.moveTo(c*64+(r%2)*32,r*32);x2.lineTo(c*64+(r%2)*32,r*32+32);x2.stroke()}}
    x2.fillStyle='#5a4632';
    [[52,60],[150,60],[100,150]].forEach(p2=>{x2.beginPath();x2.arc(p2[0]+18,p2[1]+16,18,Math.PI,0);
     x2.rect(p2[0],p2[1]+16,36,44);x2.fill()})}),roughness:.95}));
  b.position.set(x,h/2,z);b.castShadow=true;g.add(b);
  box(13.6,.9,12.6,0xc9ae7e,x,h+.45,z,g);
  if(i%2===0){const dm=sph(3.6,0xf2e3c2,x,h+2.2,z,g);dm.scale.y=.78}
  // arched doorway + balcony toward the street
  box(.4,5.4,3,0x6d4c41,x-sd*6.6,2.7,z,g);
  box(2.2,.35,6,0x8d6e63,x-sd*7.4,6.4,z,g);
  wCollider('jerusalem',x,z,8)}});
 // great dome + towers, centre back (old-city skyline)
 const sky=new THREE.Group();sky.position.set(0,0,-46);g.add(sky);
 box(24,12,12,0xe8d5ae,0,6,0,sky);
 const gd=sph(7.5,0xd9b96a,0,13.5,0,sky);gd.scale.y=.82;
 cone(.9,4.6,0xffd54f,0,21.5,0,sky);wGlow(.55,0xfff59d,0,24.2,0,sky);
 [[-17,20],[17,17]].forEach(p=>{cyl(2.2,2.7,p[1],0xe3cda3,p[0],p[1]/2,-2,sky,16);
  cone(3,4.6,0xc9ae7e,p[0],p[1]+2.3,-2,sky);wGlow(.5,0xffca28,p[0],p[1]+5.2,-2,sky)});
 wCollider('jerusalem',0,-46,12);
 // stone arch gate over the street + market stalls + olive trees
 const gate=new THREE.Group();gate.position.set(0,0,-30);g.add(gate);
 [-8.5,8.5].forEach(x=>box(4.5,13,4.5,0xdcc79e,x,6.5,0,gate));
 box(22,4.2,5,0xe3cda3,0,14.6,0,gate);
 const archTop=new THREE.Mesh(new THREE.TorusGeometry(6.4,1.7,10,28,Math.PI),M(0xdcc79e,.95));
 archTop.position.set(0,10.5,0);gate.add(archTop);
 [[-14,10,0xe53935],[14,12,0x1e88e5],[-14,-12,0xff9800],[14,-14,0x43a047]].forEach(p=>{
  const st=new THREE.Group();st.position.set(p[0],.24,p[1]);g.add(st);
  box(5.4,2.2,3.4,0x8d6e63,0,1.4,0,st);
  const awn=box(6.2,.35,4.4,p[2],0,4.1,0,st);awn.rotation.x=.22;
  [-2.6,2.6].forEach(x=>cyl(.12,.12,4,0x6d4c41,x,2,1.7,st,8));
  for(let i=0;i<5;i++)sph(.55,[0xff9800,0xe53935,0xffd54f,0x9c27b0][i%4],-2+i,2.85,.6,st)});
 [[-19,26],[19,28],[-20,-24],[20,-26]].forEach(p=>{
  const t=new THREE.Group();t.position.set(p[0],.24,p[1]);g.add(t);
  const tr=cyl(.5,.85,4.6,0x7a6248,0,2.3,0,t);tr.rotation.z=.16;
  [[0,6.4,0,3.4],[-2.4,5.4,0,2.4],[2.4,5.6,0,2.5]].forEach(q=>
   sph(q[3],0x7a9a5e,q[0],q[1],q[2],t).scale.y=.78)});
 // doves circling above
 for(let i=0;i<7;i++){const a=i/7*6.28;
  const dv=new THREE.Group();dv.position.set(Math.cos(a)*24,17+(i%3)*2.4,-24+Math.sin(a)*16);g.add(dv);
  sph(.55,0xffffff,0,0,0,dv).scale.set(1.5,.8,.8);
  [-1,1].forEach(sd=>{const wg=wBall(.75,0xffffff,-.1,.32,sd*.72,dv,1.2,.22,.85);wg.rotation.x=sd*.55});
  dv.userData.orbit={r:24,h:dv.position.y,a,sp:.16};wAnim(g,dv,'orbit',1)}
 wGlow(6.5,0xfff59d,68,44,-110,g);wClouds(g,8,0xffffff,52);
 wSign(g,w,'#8a6a2f',0,10,-38,18);return g}

// ✈️ AIRPORT / THE WEEK (reference card) — terminal, suitcases, day signs
function buildAirport(){const g=new THREE.Group(),w=worldDef('airport');
 wFloor(g,0xcfd8e2,wTex(512,512,x=>{x.fillStyle='#d7e0ea';x.fillRect(0,0,512,512);
  x.strokeStyle='rgba(120,140,165,.45)';x.lineWidth=3;
  for(let i=0;i<=512;i+=64){x.beginPath();x.moveTo(i,0);x.lineTo(i,512);x.stroke();
   x.beginPath();x.moveTo(0,i);x.lineTo(512,i);x.stroke()}
  x.fillStyle='#ffd54f';x.fillRect(0,246,512,12)},4));
 // glass terminal wall, centre back, with sunset skyline behind
 const glass=new THREE.Mesh(new THREE.PlaneGeometry(86,30),
  new THREE.MeshStandardMaterial({map:wTex(512,192,x=>{
   const gr=x.createLinearGradient(0,0,0,192);gr.addColorStop(0,'#7ec8f7');
   gr.addColorStop(.62,'#cfeaff');gr.addColorStop(1,'#ffe0ae');
   x.fillStyle=gr;x.fillRect(0,0,512,192);
   x.fillStyle='rgba(90,110,140,.75)';
   [30,86,150,300,368,440].forEach((bx,i)=>x.fillRect(bx,58+(i%3)*22,42,134));
   x.fillStyle='#fff3d6';x.beginPath();x.arc(256,150,26,0,7);x.fill();
   x.strokeStyle='rgba(70,95,125,.9)';x.lineWidth=5;
   for(let i=0;i<=512;i+=64){x.beginPath();x.moveTo(i,0);x.lineTo(i,192);x.stroke()}
   for(let i=0;i<=192;i+=48){x.beginPath();x.moveTo(0,i);x.lineTo(512,i);x.stroke()}}),
   roughness:.25}));
 glass.position.set(0,15,-50);g.add(glass);
 box(88,2.2,3,0x546e7a,0,31,-50,g);box(88,1.6,3,0x546e7a,0,.8,-50,g);
 wCollider('airport',0,-50,14);
 // day-of-week signs like the reference card
 const days=[['Sun','ראשון'],['Mon','שני'],['Tue','שלישי'],['Wed','רביעי'],['Thu','חמישי'],['Fri','שישי'],['Sat','שבת']];
 days.forEach((d,i)=>{const sd=i<4?-1:1,k=i<4?i:i-4;
  const sm=new THREE.Mesh(new THREE.PlaneGeometry(7.6,3.1),
   new THREE.MeshBasicMaterial({map:signTexture(d[1],d[0],'#1565c0'),transparent:true}));
  sm.position.set(sd*(15+k*8.6),11.5,-34+k*2);sm.lookAt(0,10,30);g.add(sm);
  cyl(.14,.14,10,0x546e7a,sd*(15+k*8.6),5,-34+k*2,g,8)});
 // colourful suitcases everywhere + luggage trolley
 const caseCols=[0x29b6f6,0xe53935,0xff9800,0x43a047,0xab47bc,0xffd54f,0xec407a];
 for(let i=0;i<16;i++){const a=i/16*6.28,r=17+(i%4)*7;
  if(Math.sin(a)>.86)continue;const x=Math.cos(a)*r,z=Math.sin(a)*r;
  const cs=new THREE.Group();cs.position.set(x,.24,z);cs.rotation.y=a+1.2;g.add(cs);
  const c=caseCols[i%7];
  box(2.1,3.1,1.15,c,0,1.75,0,cs);
  box(2.16,.4,1.2,0xffffff,0,2.5,0,cs);
  const hd=new THREE.Mesh(new THREE.TorusGeometry(.55,.09,8,20,Math.PI),M(0x37474f,.5));
  hd.position.set(0,3.35,0);cs.add(hd);
  [-.7,.7].forEach(wx=>{const wh=cyl(.3,.3,.24,0x263238,wx,.3,.45,cs,12);wh.rotation.x=Math.PI/2});
  wGlow(.3,0xffffff,0,1.7,.62,cs)}
 const trolley=new THREE.Group();trolley.position.set(-14,.24,18);trolley.rotation.y=.6;g.add(trolley);
 box(4.6,.35,3,0x90a4ae,0,.8,0,trolley);
 [-2.1,2.1].forEach(x=>cyl(.09,.09,4.6,0x546e7a,x,3,-1.4,trolley,8));
 box(4.4,.28,.28,0x546e7a,0,5.3,-1.4,trolley);
 box(2.4,3.2,1.3,0xe53935,-1,2.6,0,trolley);box(2.1,2.7,1.2,0x29b6f6,1.25,2.35,.2,trolley);
 [[-1.9,1.25],[1.9,1.25],[-1.9,-1.25],[1.9,-1.25]].forEach(p=>{
  const wh=cyl(.42,.42,.3,0x263238,p[0],.42,p[1],trolley,14);wh.rotation.x=Math.PI/2});
 // plane taking off outside + control tower + check-in desks
 const plane=new THREE.Group();plane.position.set(34,20,-78);plane.rotation.set(0,-.7,.28);g.add(plane);
 const fus=cyl(2.2,2.2,24,0xf5f7fa,0,0,0,plane,20);fus.rotation.z=Math.PI/2;
 cone(2.2,6,0xf5f7fa,15,0,0,plane).rotation.z=-Math.PI/2;
 box(4.5,6.5,.5,0x1565c0,-12.5,3.6,0,plane);
 [-1,1].forEach(sd=>{const wing=box(6,.45,13,0xd7dde6,0,-.6,sd*7.5,plane);wing.rotation.x=sd*.14});
 for(let i=0;i<8;i++)wGlow(.42,0x29b6f6,-8+i*2.3,.7,2.16,plane);
 plane.userData.orbit={r:86,h:20,a:.5,sp:.045};wAnim(g,plane,'orbit',1);
 const tower=new THREE.Group();tower.position.set(-38,0,-40);g.add(tower);
 cyl(2.2,3.2,24,0xe8eef4,0,12,0,tower,16);
 cyl(4.6,4.6,3.6,0x29b6f6,0,26,0,tower,8);
 cone(5.4,2.6,0x546e7a,0,29.2,0,tower);wGlow(.6,0xff5252,0,31.2,0,tower);
 wCollider('airport',-38,-40,5);
 [[-22,-22],[22,-22],[-30,2],[30,2]].forEach((p,i)=>{
  const dk=new THREE.Group();dk.position.set(p[0],.24,p[1]);
  dk.rotation.y=p[0]<0?.5:-.5;g.add(dk);
  box(8,2.6,2.6,0xffffff,0,1.3,0,dk);
  box(8.2,.5,2.8,0x1565c0,0,2.85,0,dk);
  const scr=box(3.4,2,.24,0x0d2a52,0,5.2,-.8,dk);
  wGlow(.5,0xffd54f,-2.6,5.2,-.6,dk);wGlow(.5,0x69f0ae,2.6,5.2,-.6,dk);
  wCollider('airport',p[0],p[1],5)});
 wClouds(g,6,0xffffff,54);
 wSign(g,w,'#1565c0',0,10,-36,18);return g}

worldGroups.nyc=buildNYC();worldGroups.earth=buildEarth();worldGroups.island=buildIsland();
worldGroups.jungle=buildJungle();worldGroups.beach=buildBeach();worldGroups.desert=buildDesert();
worldGroups.farm=buildFarm();worldGroups.snow=buildSnow();worldGroups.underwater=buildUnderwater();
worldGroups.space=buildSpace();worldGroups.russia=buildRussia();
worldGroups.africa=buildAfrica();worldGroups.jerusalem=buildJerusalem();
worldGroups.airport=buildAirport();
Object.values(worldGroups).forEach(g=>{g.visible=false;scene.add(g)});

// ---- v10.1: unmistakable first screen per world ----
// Giant themed backdrop + entrance gate + near props, so the world is
// recognisable the second you arrive (not just a floor colour change).
const WORLD_HERO={
 nyc:['#1b2a52','#7a4a8c','🗽','🏙️',0xffd54f],earth:['#0b2a6b','#2e9e4f','🌍','🌈',0x29b6f6],
 island:['#ff9a56','#12b5c9','🏝️','🌴',0xff4081],jungle:['#0d3b1e','#2e9e4f','🌴','🦜',0x69f0ae],
 beach:['#29b6f6','#ffe0ae','🏖️','⛱️',0xff9800],desert:['#ff8a3d','#f2d492','🐪','🌵',0xe53935],
 farm:['#7ec8f7','#8bc34a','🚜','🌻',0xe53935],snow:['#bfe3ff','#ffffff','⛄','🎄',0x29b6f6],
 underwater:['#063a6b','#12b5c9','🐠','🪸',0xff80ab],space:['#05051f','#3a2a7a','🚀','🪐',0xab47bc],
 russia:['#2e6db4','#e8f2fb','⛄','🏰',0xe53935],africa:['#ffab40','#c9a86a','🦁','🦒',0xfb8c00],
 jerusalem:['#f7c873','#e8d9b0','🕊️','🏛️',0x8a6a2f],airport:['#1565c0','#cfeaff','✈️','🧳',0xffd54f]};
function addWorldHero(id){const g=worldGroups[id],h=WORLD_HERO[id];if(!g||!h)return;
 const tex=wTex(1024,384,x=>{const gr=x.createLinearGradient(0,0,0,384);
  gr.addColorStop(0,h[0]);gr.addColorStop(1,h[1]);x.fillStyle=gr;x.fillRect(0,0,1024,384);
  // big shapes that render everywhere (colour emoji in canvas is unreliable)
  x.fillStyle='rgba(255,255,255,.85)';x.beginPath();x.arc(512,150,86,0,7);x.fill();
  x.fillStyle=h[0];x.beginPath();x.arc(512,150,64,0,7);x.fill();
  x.fillStyle='rgba(255,255,255,.55)';
  [[60,384,300,120,540,384],[420,384,660,90,900,384],[700,384,900,150,1024,384]].forEach(t=>{
   x.beginPath();x.moveTo(t[0],t[1]);x.lineTo(t[2],t[3]);x.lineTo(t[4],t[5]);x.closePath();x.fill()});
  x.globalAlpha=.9;x.textAlign='center';
  x.font='170px "Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",Arial';x.fillText(h[2],220,185);x.fillText(h[3],804,185);
  x.font='280px "Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",Arial';x.globalAlpha=.8;x.fillText(h[2],512,215);x.globalAlpha=1});
 const bd=new THREE.Mesh(new THREE.PlaneGeometry(180,48),
  new THREE.MeshBasicMaterial({map:tex,fog:false,side:THREE.DoubleSide}));
 bd.position.set(0,2,-62);bd.frustumCulled=false;g.add(bd);
 // entrance gate arch right in front of spawn, world colour
 const arch=new THREE.Mesh(new THREE.TorusGeometry(9,1.1,12,40,Math.PI),M(h[4],.5));
 arch.position.set(0,.2,4);arch.castShadow=true;g.add(arch);
 [-9,9].forEach(x=>{cyl(.8,.9,7,h[4],x,3.5,4,g,14);wGlow(.9,0xfff59d,x,7.6,4,g)});
 // big near props framing the first screen
 if(id==='island'||id==='beach'||id==='desert'||id==='africa'){wPalm(g,-12.5,10,2);wPalm(g,12.5,10,2)}
 else if(id==='snow'||id==='russia'){wPine(g,-12.5,10,2.1,1);wPine(g,12.5,10,2.1,1)}
 else if(id==='jungle'||id==='farm'||id==='earth'){wTree(g,-12.5,10,2.2);wTree(g,12.5,10,2.2)}
 else{[-12.5,12.5].forEach(x=>{box(3.4,15,3.4,h[4],x,7.5,10,g);wGlow(1,0xfff59d,x,15.8,10,g)})}}
Object.keys(WORLD_HERO).forEach(addWorldHero);



// ---- world missions: collect glowing good-deed items ----
const WORLD_POINTS=[[6,18],[-8,24],[14,8],[-16,-8],[10,-18],[-6,-26],[22,22],[-24,14]];
let worldItems=[];
function worldProg(id){if(!S.worldProg[id])S.worldProg[id]={m:0,got:0};return S.worldProg[id]}
function clearWorldItems(){worldItems.forEach(it=>scene.remove(it.g));worldItems=[]}
function spawnWorldItems(){clearWorldItems();const w=worldDef(S.world);if(!w.missions)return;
 const pr=worldProg(S.world),mis=w.missions[pr.m%w.missions.length];
 WORLD_POINTS.slice(0,5).forEach((p,i)=>{if(i<pr.got)return;
  const g=new THREE.Group();g.position.set(p[0],1.4,p[1]);scene.add(g);
  const core=sph(.85,[0xffd54f,0xff80ab,0x69f0ae,0x40c4ff,0xffab40][i%5],0,0,0,g);
  core.material=new THREE.MeshBasicMaterial({color:core.material.color});
  const ring=new THREE.Mesh(new THREE.TorusGeometry(1.25,.13,8,32),new THREE.MeshBasicMaterial({color:0xffffff}));
  ring.rotation.x=Math.PI/2;ring.position.y=-1.15;g.add(ring);
  const beam=cyl(.22,.55,9,0xffe082,0,3.2,0,g,14);
  beam.material=new THREE.MeshBasicMaterial({color:0xffe082,transparent:true,opacity:.45,depthTest:false});
  beam.renderOrder=16;
  const lab=labelSprite(mis.icon);lab.scale.set(2.4,2.4,1);lab.position.y=1.7;g.add(lab);
  worldItems.push({g,x:p[0],z:p[1],i})});
 updateWorldQuest()}
function updateWorldQuest(){const el=$('worldQuest');if(!el)return;const w=worldDef(S.world);
 if(!w.missions){el.style.display='none';return}
 const pr=worldProg(S.world),mis=w.missions[pr.m%w.missions.length];
 el.style.display='block';el.dir=lang==='he'?'rtl':'ltr';
 el.textContent=w.emoji+' '+pick(w)+' · '+mis.icon+' '+pick(mis)+' · '+pr.got+'/5'}
window.__updateWorldPlay=function(dt,t){
 const wg=worldGroups[S.world];
 if(wg&&wg.visible&&wg.userData.anims)for(const an of wg.userData.anims){
  if(an.kind==='spinY')an.o.rotation.y+=dt*an.speed;
  else if(an.kind==='spinZ')an.o.rotation.z+=dt*an.speed;
  else if(an.kind==='bob')an.o.position.y=an.baseY+Math.sin(t*1.7*an.speed+an.ph)*.32;
  else if(an.kind==='pulse'){const k=1+Math.sin(t*2.4*an.speed+an.ph)*.09;an.o.scale.set(k,k,k)}
  else if(an.kind==='drift'){an.o.position.x+=Math.sin(t*.12*an.speed+an.ph)*dt*1.4}
  else if(an.kind==='wave')an.o.position.z+=Math.sin(t*an.speed+an.ph)*dt*1.1;
  else if(an.kind==='sway')an.o.rotation.z=Math.sin(t*1.5*an.speed+an.ph)*.16;
  else if(an.kind==='fall')an.o.material.opacity=.62+Math.abs(Math.sin(t*3.2))*.25;
  else if(an.kind==='snow'){an.o.position.y-=dt*1.5*an.speed;an.o.position.x+=Math.sin(t+an.ph)*dt*.8;
   if(an.o.position.y<.4)an.o.position.y=17}
  else if(an.kind==='rise'){an.o.position.y+=dt*1.9*an.speed;
   if(an.o.position.y>15)an.o.position.y=.6}
  else if(an.kind==='orbit'&&an.o.userData.orbit){const ob=an.o.userData.orbit;ob.a+=dt*ob.sp;
   an.o.position.set(Math.cos(ob.a)*ob.r,ob.h+Math.sin(t*1.4+an.ph)*.6,Math.sin(ob.a)*ob.r);
   an.o.rotation.y=-ob.a}}
 if(!worldItems.length||document.body.classList.contains('start-open'))return;
 const w=worldDef(S.world);if(!w.missions)return;const pr=worldProg(S.world);
 for(const it of worldItems){it.g.position.y=1.4+Math.sin(t*2.4+it.i)*.28;it.g.rotation.y+=dt*1.6;
  if(Math.hypot(player.position.x-it.x,player.position.z-it.z)<2.3){
   scene.remove(it.g);worldItems=worldItems.filter(o=>o!==it);pr.got++;sfx('collect');
   if(window.__cheer)__cheer();
   if(pr.got>=5){pr.got=0;pr.m++;S.diamonds+=10;S.bonusDiamonds=(S.bonusDiamonds||0)+10;
    $('diam').textContent='💎 '+S.diamonds;sfx('success');
    showDeed(t10().worldDone+' '+w.emoji,10,S.diamonds,false);spawnWorldItems()}
   save();updateWorldQuest();break}}};
function updateWordBar(){const el=$('wordBar');if(!el)return;const w=worldDef(S.world);
 if(!w.words){el.style.display='none';return}
 el.style.display='flex';el.dir='rtl';
 el.innerHTML=w.words.map(x=>`<span class="wordPill"><b>${x[0]}</b> · <span dir="ltr">${x[1]}</span> · ${x[2]}</span>`).join('')}
function swapWorld(id){S.world=id;window.__orWorld=id;const w=worldDef(id);
 Object.entries(worldGroups).forEach(([k,g])=>g.visible=k===id);
 homeScenery.forEach(o=>o.visible=id==='home');
 // home-city people/markers/bike do not follow you into other worlds
 npcs.forEach(n=>n.g.visible=id==='home');
 if(marker)marker.visible=id==='home';if(ring)ring.visible=id==='home';
 if(stepMarkers)stepMarkers.visible=id==='home';if(tapMarker)tapMarker.visible=false;
 if(typeof sibling!=='undefined'&&sibling)sibling.visible=id==='home';
 // arrive facing the landmark: same spawn every world, camera behind
 player.position.set(0,characterBaseY(0,24),24);player.rotation.y=Math.PI;
 if(typeof camYaw!=='undefined'){camYaw=0;camPitch=.30;camResetT=0}
 if(typeof target!=='undefined')target=null;
 scene.background=new THREE.Color(w.sky);
 scene.fog.color=new THREE.Color(w.fog);scene.fog.near=w.fogNear;scene.fog.far=w.fogFar;
 ground.material.color=new THREE.Color(w.ground);
 sun.color=new THREE.Color(w.sun);sun.intensity=w.sunI;
 const carsHere=id==='home'||id==='nyc'||id==='beach';
 traffic.forEach(c=>c.g.visible=carsHere);
 if(typeof bikeState!=='undefined'&&bikeState&&bikeState.g)
  bikeState.g.visible=carsHere||id==='farm'||bikeState.riding;
 if(!carsHere&&$('carWarn'))$('carWarn').style.display='none';
 spawnWorldItems();updateWordBar();save();refreshWorldBtns()}
let worldTraveling=false;
function applyWorld(id,announce){
 if(!announce||id===S.world||document.body.classList.contains('start-open')){
  swapWorld(id);
  if(announce&&id!==undefined){const w=worldDef(id);toast(w.emoji+' '+pick(w)+' 💛')}
  return}
 if(worldTraveling)return;worldTraveling=true;clearMovement();
 const w=worldDef(id),ov=$('worldTravel');
 if(ov){ov.style.background=w.grad;ov.dir=lang==='he'?'rtl':'ltr';
  $('worldTravelEmoji').textContent=w.emoji;
  $('worldTravelFlag').textContent=w.flag||w.emoji;
  $('worldTravelName').textContent=lang==='he'?(w.welcomeHe||('ברוכים הבאים ל'+w.he)):(w.welcomeEn||('WELCOME TO '+w.en.toUpperCase()));
  $('worldTravelSub').textContent=lang==='he'?(w.welcomeEn||w.en):(w.welcomeHe||w.he);
  $('worldTravelWords').innerHTML=(w.words||[]).map(x=>`<span class="wordPill"><b>${x[0]}</b> · <span dir="ltr">${x[1]}</span> · ${x[2]}</span>`).join('');
  ov.classList.add('show')}
 sfx('success');
 setTimeout(()=>{swapWorld(id);if(window.__cheer)__cheer()},950);
 setTimeout(()=>{if(ov)ov.classList.remove('show');worldTraveling=false;
  toast(w.emoji+' '+pick(w)+' 💛')},2300)}

// ---- traffic: cars crossing the roads, gentle stopping ----
const traffic=[];
function makeTrafficCar(color,taxi){const g=new THREE.Group();scene.add(g);
 box(4.6,1.5,2.2,color,0,1.05,0,g);box(2.6,1.1,2.24,0xb3e5fc,-.2,2,0,g);
 if(taxi){box(1.5,.55,.9,0x212121,0,2.85,0,g);
  const sm=new THREE.Mesh(new THREE.PlaneGeometry(1.4,.45),new THREE.MeshBasicMaterial({map:signTexture('מונית','TAXI','#212121'),transparent:true}));
  sm.position.set(0,2.85,1.16);g.add(sm)}
 [[-1,1],[1,1],[-1,-1],[1,-1]].forEach(p=>{const wh=cyl(.55,.55,.4,0x263238,p[0]*1.55,.55,p[1]*1.05,g,18);wh.rotation.x=Math.PI/2;wh.name='wheel'});
 sph(.16,0xfff9c4,2.32,.95,.7,g);sph(.16,0xfff9c4,2.32,.95,-.7,g);
 return g}
const LANES=[{axis:'x',lane:2.4,dir:1},{axis:'x',lane:-2.4,dir:-1},
 {axis:'z',lane:-2.4,dir:1},{axis:'z',lane:2.4,dir:-1},
 {axis:'x',lane:36.4,dir:1},{axis:'x',lane:-36.4,dir:-1},
 {axis:'z',lane:-36.4,dir:1},{axis:'z',lane:36.4,dir:-1}];
[0xff5252,0x42a5f5,0xffca28,0x66bb6a,0xab47bc,0xff9800,0x26c6da,0xec407a].forEach((c,i)=>{
 const L=LANES[i%LANES.length],taxi=i%3===0;
 const g=makeTrafficCar(taxi?0xffd54f:c,taxi);
 traffic.push({g,...L,pos:-55+i*14,speed:6+(i%4)*1.1,cur:0,taxi})});
let carWarnT=0,carStopT=0;
window.__updateTraffic=function(dt,t){
 const grandma=npcs[0]?npcs[0].g.position:null;
 let nearCar=false,stoppedForCross=false;
 for(const car of traffic){
  // obstacle ahead in my lane? player or Grandma — slow down gently, stop
  let want=car.speed;
  const ahead=(ox,oz)=>{const along=car.axis==='x'?(ox-car.pos)*car.dir:(oz-car.pos)*car.dir;
   const side=car.axis==='x'?Math.abs(oz-car.lane):Math.abs(ox-car.lane);
   return side<2.6&&along>0&&along<11?along:1e9};
  let dObs=Math.min(ahead(player.position.x,player.position.z),grandma?ahead(grandma.x,grandma.z):1e9);
  // zebra crossing x=9: during escort, cars on the z=0 road stop before it
  if(escort&&car.axis==='x'&&Math.abs(car.lane)<4){
   const dCross=(9-car.pos)*car.dir;
   if(dCross>4&&dCross<16){dObs=Math.min(dObs,dCross-4);stoppedForCross=true}}
  if(dObs<11)want=car.speed*Math.max(0,(dObs-3.6)/7.4);
  car.cur+=(want-car.cur)*Math.min(1,dt*2.2);
  car.pos+=car.dir*car.cur*dt;
  if(car.pos>64)car.pos=-64;if(car.pos<-64)car.pos=64;
  if(car.axis==='x'){car.g.position.set(car.pos,.13,car.lane);car.g.rotation.y=car.dir>0?0:Math.PI}
  else{car.g.position.set(car.lane,.13,car.pos);car.g.rotation.y=car.dir>0?-Math.PI/2:Math.PI/2}
  car.g.traverse(o=>{if(o.name==='wheel')o.rotation.y+=car.cur*dt*1.8});
  const pd=Math.hypot(player.position.x-car.g.position.x,player.position.z-car.g.position.z);
  if(pd<10&&(Math.abs(player.position.z)<4.6||Math.abs(player.position.x)<4.6))nearCar=true}
 const warn=$('carWarn');
 if(nearCar&&!document.body.classList.contains('start-open')){
  if(warn){warn.style.display='block';warn.textContent=escort?t10().carStop:t10().carWarn}
  if(t-carWarnT>7){carWarnT=t;toast(t10().carWarn)}}
 else if(warn)warn.style.display='none';
 if(stoppedForCross&&escort&&t-carStopT>9){carStopT=t;toast(t10().carStop)}};

// ---- panels: skins + worlds ----
function refreshWorldBtns(){const sb=$('skinBtn'),wb=$('worldBtn');
 if(sb)sb.textContent=skinsUnlocked()?t10().skinBtn+' '+skinCfg().emoji:'🔒🎨';
 if(wb)wb.textContent=worldsUnlocked()?t10().worldBtn+' '+worldDef(S.world).emoji:'🔒🌍'}
function openSkinPanel(){clearMovement();const t=t10();
 $('skinTitle').textContent=skinsUnlocked()?t.skinTitle:t.skinLocked;
 $('skinSub').textContent=skinsUnlocked()?t.skinSub:'💛 '+S.doneCount+'/4';
 $('skinGrid').innerHTML=SKINS.map(sk=>{
  const hex=c=>'#'+c.toString(16).padStart(6,'0');
  const sw=sk.id?`<span class="sw" style="background:${hex(sk.hat)}" title="hat"></span><span class="sw" style="background:${hex(sk.shirt)}"></span><span class="sw" style="background:${hex(sk.pants)}"></span><span class="sw" style="background:${hex(sk.shoe)}"></span>`:'';
  return `<button type="button" class="skinCard ${S.skin===sk.id?'current':''}" data-skin="${sk.id}" ${skinsUnlocked()?'':'disabled'}>
   <img alt="" src="assets/concept/char-${sel}-face.webp?v=10.0" style="border:5px solid ${sk.ring}">
   <b>${sk.emoji} ${pick(sk)}</b><span class="swRow">${sw}</span>
   <small>${S.skin===sk.id?t.wearing:t.choose}</small></button>`}).join('');
 document.querySelectorAll('#skinGrid .skinCard').forEach(b=>b.onclick=()=>{
  S.skin=+b.dataset.skin;save();rebuildPlayer();refreshWorldBtns();sfx('success');
  if(window.__cheer)__cheer();openSkinPanel();
  toast(skinCfg().emoji+' '+pick(skinCfg())+' 💛')});
 $('skinClose').textContent=t.close;$('skinPanel').classList.add('show')}
function openWorldPanel(){clearMovement();const t=t10();
 $('worldTitle').textContent=worldsUnlocked()?t.worldTitle:t.worldLocked;
 $('worldSub').textContent=worldsUnlocked()?t.worldSub:'💛 '+S.doneCount+'/6';
 $('worldGrid').innerHTML=WORLDS.map(w=>{
  const locked=w.need>0&&!worldsUnlocked();
  return `<button type="button" class="worldCard ${S.world===w.id?'current':''}" data-world="${w.id}" ${locked?'disabled':''}>
   <span class="worldEmoji">${locked?'🔒':w.emoji}</span><b>${pick(w)}</b>
   <small>${S.world===w.id?t.now:locked?t.locked.replace('{n}',w.need):(w.missions?pick(w.missions[worldProg(w.id).m%w.missions.length]):'💛')}</small></button>`}).join('');
 document.querySelectorAll('#worldGrid .worldCard').forEach(b=>b.onclick=()=>{
  $('worldPanel').classList.remove('show');applyWorld(b.dataset.world,true)});
 $('worldClose').textContent=t.close;$('worldPanel').classList.add('show')}
$('skinBtn').onclick=openSkinPanel;$('worldBtn').onclick=openWorldPanel;
$('skinClose').onclick=()=>$('skinPanel').classList.remove('show');
$('worldClose').onclick=()=>$('worldPanel').classList.remove('show');
$('skinPanel').addEventListener('click',e=>{if(e.target.id==='skinPanel')$('skinPanel').classList.remove('show')});
$('worldPanel').addEventListener('click',e=>{if(e.target.id==='worldPanel')$('worldPanel').classList.remove('show')});
document.querySelectorAll('#skinPanel,#worldPanel').forEach(el=>{['pointerdown','pointerup','pointercancel'].forEach(ev=>el.addEventListener(ev,e=>e.stopPropagation()))});
window.__checkUnlocks=function(){
 if(S.doneCount===4&&!S.skinsSeen){S.skinsSeen=1;save();refreshWorldBtns();openSkinPanel();sfx('success')}
 else if(S.doneCount===6&&!S.worldsSeen){S.worldsSeen=1;S.worldTierSeen=6;save();refreshWorldBtns();openWorldPanel();sfx('success')}
 else if([7,8,9,10,11].includes(S.doneCount)&&S.worldTierSeen!==S.doneCount){
  S.worldTierSeen=S.doneCount;save();refreshWorldBtns();openWorldPanel();sfx('success')}
 else refreshWorldBtns()};
if(S.skin>0)rebuildPlayer();
applyWorld(S.world,false);refreshWorldBtns();
window.__v10={SKINS,WORLDS,traffic,openSkinPanel,openWorldPanel,applyWorld,skinsUnlocked,worldsUnlocked,worldItems:()=>worldItems,spawnWorldItems,activeTarget};


// ---- v10.0 jump (חיים: הדמות יכולה לקפוץ מעל דברים ולהמשיך) ----
let jumpY=0,jumpVy=0,jumping=false;
function doJump(){if(jumping||landscapeBlocked||document.body.classList.contains('start-open'))return false;
 jumping=true;jumpVy=8.6;sfx('collect');if(window.__cheer)__cheer();return true}
window.__updateJump=function(dt){
 if(jumping){jumpVy-=22*dt;jumpY+=jumpVy*dt;
  player.rotation.x=THREE.MathUtils.clamp(-jumpVy*.022,-.28,.34);
  if(jumpY<=0){jumpY=0;jumping=false;player.rotation.x=0;sfx('step')}}
 window.__jumpOffset=jumpY};
$('jumpBtn').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();doJump()});
addEventListener('keydown',e=>{if(e.code==='KeyJ')doJump()});

// ---- v10.0 blitz mission (חיים: כל כמה דקות משימת בזק זוהרת) ----
let blitz=null,blitzNext=performance.now()+80000+Math.random()*40000;
const BLITZ=[
 {he:'רוצו לאסוף 5 לבבות זוהרים!',en:'Run and collect 5 glowing hearts!',icon:'💛'},
 {he:'רוצו להביא 5 פרחים זוהרים!',en:'Run and bring 5 glowing flowers!',icon:'🌸'},
 {he:'רוצו לאסוף 5 כוכבי עזרה!',en:'Run and collect 5 help stars!',icon:'⭐'}];
function startBlitz(){if(blitz||document.body.classList.contains('start-open'))return;
 const def=BLITZ[Math.floor(Math.random()*BLITZ.length)];
 blitz={def,left:50,got:0,items:[]};
 for(let i=0;i<5;i++){const a=Math.random()*Math.PI*2,r=9+i*4;
  const x=THREE.MathUtils.clamp(player.position.x+Math.cos(a)*r,-50,50);
  const z=THREE.MathUtils.clamp(player.position.z+Math.sin(a)*r,-50,50);
  const g=new THREE.Group();g.position.set(x,1.6,z);scene.add(g);
  const core=sph(.7,0xffd54f,0,0,0,g);core.material=new THREE.MeshBasicMaterial({color:0xffd54f});
  const ring=new THREE.Mesh(new THREE.TorusGeometry(1.05,.12,8,30),new THREE.MeshBasicMaterial({color:0xff4081}));
  ring.rotation.x=Math.PI/2;g.add(ring);
  const lab=labelSprite(def.icon);lab.scale.set(2,2,1);lab.position.y=1.3;g.add(lab);
  const beam=cyl(.16,.5,7,0xffe082,0,3.5,0,g,12);
  beam.material=new THREE.MeshBasicMaterial({color:0xffe082,transparent:true,opacity:.4,depthTest:false});
  blitz.items.push({g,x,z})}
 const b=$('blitzBanner');b.style.display='block';
 $('blitzText').textContent='⚡ '+(lang==='he'?'משימת בזק!':'BLITZ MISSION!')+' '+pick(def);
 sfx('success');speakText(pick(def));updateBlitzHud();setTimeout(()=>{if(blitz)$('blitzBanner').style.display='none'},4500)}
function endBlitz(win){if(!blitz)return;
 blitz.items.forEach(it=>scene.remove(it.g));blitz=null;
 $('blitzBanner').style.display='none';$('blitzHud').style.display='none';
 blitzNext=performance.now()+80000+Math.random()*40000;
 if(win){S.diamonds+=25;S.bonusDiamonds=(S.bonusDiamonds||0)+25;save();
  $('diam').textContent='💎 '+S.diamonds;sfx('success');if(window.__cheer)__cheer();
  try{playEmote(player,'clap')}catch(e){}
  showDeed(lang==='he'?'סיימת משימת בזק במהירות! ⚡':'You finished the blitz mission fast! ⚡',25,S.diamonds,false);
  if(window.__mpSend)__mpSend({t:'deed',msg:'⚡💛'})}
 else toast(lang==='he'?'לא נורא, משימת הבזק הסתיימה — בלי לאבד יהלומים 💛':'No worries, the blitz ended — no diamonds lost 💛')}
function updateBlitzHud(){if(!blitz)return;const el=$('blitzHud');el.style.display='block';
 el.textContent='⚡ '+blitz.got+'/3 · ⏱️ '+Math.ceil(blitz.left)}
window.__updateBlitz=function(dt,t){
 if(!blitz){if(performance.now()>blitzNext&&gameEntered&&!document.body.classList.contains('start-open'))startBlitz();return}
 blitz.left-=dt;updateBlitzHud();
 if(blitz.left<=0){endBlitz(false);return}
 for(const it of blitz.items){it.g.position.y=1.6+Math.sin(t*5)*.35;it.g.rotation.y+=dt*3;
  if(Math.hypot(player.position.x-it.x,player.position.z-it.z)<2.4){
   scene.remove(it.g);blitz.items=blitz.items.filter(o=>o!==it);blitz.got++;sfx('collect');
   if(window.__cheer)__cheer();updateBlitzHud();
   if(blitz.got>=5)endBlitz(true);break}}};

// ---- v10.0 play together online (חיים: משחק יחד באונליין עם
// קוד חדר ל-2 עד 4 שחקנים) — free PeerJS/WebRTC, room code,
// NO open chat for kids: only preset wave/heart/help signals.
const MP={peer:null,conns:[],host:false,code:'',remotes:new Map(),lastSend:0,myId:Math.random().toString(36).slice(2,8)};
const mpT=()=>lang==='he'?{title:'🎮 משחק יחד באונליין',sub:'2 עד 4 שחקנים באותו עולם — בלי צ׳אט, רק לבבות ונפנופים 💛',play:'🎮 שחקו יחד',create:'💬 שלחו קישור לחבר בוואטסאפ',join:'🚪 הצטרף',manual:'או הכניסו קוד ידנית:',codePh:'קוד חדר (למשל K7P2)',share:'שלחו קישור לחבר בוואטסאפ 💬',copy:'📋 העתק קישור',players:'שחקנים בחדר',leave:'🚪 עזוב חדר',wait:'מחכים לחברים… שלחו להם את הקישור בוואטסאפ, הם ייכנסו ישר!',joined:'חבר הצטרף למשחק! 💛',left:'חבר עזב את החדר',full:'החדר מלא (4 שחקנים)',err:'לא הצלחנו להתחבר — בדקו אינטרנט ונסו שוב 💛',connecting:'מתחברים…',you:'אני',wave:'👋 נפנוף',heart:'💛 לב',help:'🆘 עזרה כאן!'}
:{title:'🎮 Play Together Online',sub:'2 to 4 players in one world — no chat, only hearts and waves 💛',play:'🎮 Play together',create:'💬 Send a link to a friend on WhatsApp',join:'🚪 Join',manual:'Or enter a code manually:',codePh:'Room code (e.g. K7P2)',share:'Send a link to a friend on WhatsApp 💬',copy:'📋 Copy link',players:'Players in room',leave:'🚪 Leave room',wait:'Waiting for friends… send them the WhatsApp link, they join instantly!',joined:'A friend joined the game! 💛',left:'A friend left the room',full:'Room is full (4 players)',err:'Could not connect — check internet and try again 💛',connecting:'Connecting…',you:'Me',wave:'👋 Wave',heart:'💛 Heart',help:'🆘 Help here!'};
function mpInviteLink(){return location.origin+location.pathname+'?room='+MP.code}
function mpWaLink(){return 'https://wa.me/?text='+encodeURIComponent('🎮 '+(lang==='he'?'בואו לשחק איתי באור הלב™! לחצו על הקישור ותיכנסו ישר אליי למשחק 💛 ':'Come play Or HaLev™ with me! Tap the link and you join my game instantly 💛 ')+mpInviteLink())}
function mpStatus(txt){const el=$('mpStatus');if(el)el.textContent=txt}
function mpRender(){const t=mpT();$('mpBtn').textContent=t.play;$('mpTitle').textContent=t.title;$('mpSub').textContent=t.sub;
 $('mpCreate').textContent=t.create;$('mpJoin').textContent=t.join;
 $('mpCodeInput').placeholder=t.codePh;const mm=$('mpManual');if(mm){mm.textContent=t.manual;mm.style.display=MP.peer?'none':''}$('mpCopy').textContent=t.copy;
 $('mpLeave').textContent=t.leave;$('mpWave').textContent=t.wave;
 $('mpHeart').textContent=t.heart;$('mpHelp').textContent=t.help;
 const inRoom=!!MP.peer;
 $('mpCreate').style.display=inRoom?'none':'';$('mpJoinRow').style.display=inRoom?'none':'';
 $('mpRoomBox').style.display=inRoom?'':'none';
 if(inRoom){$('mpCodeBig').textContent=MP.code;
  $('mpShare').href=mpWaLink();
  $('mpShare').textContent='💬 '+t.share;
  const names=[pick(CHARS[sel])+' ('+t.you+')',...[...MP.remotes.values()].map(r=>r.name)];
  $('mpPlayers').textContent=t.players+' '+names.length+'/4: '+names.join(' · ')}}
function openMpPanel(){clearMovement();mpRender();$('mpPanel').classList.add('show')}
function loadPeerJS(){return new Promise((res,rej)=>{
 if(window.Peer)return res();
 const sc=document.createElement('script');
 sc.src='https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js';
 sc.onload=()=>res();sc.onerror=()=>rej(new Error('peerjs load'));
 document.head.appendChild(sc)})}
function mpMyState(){return{t:'state',id:MP.myId,name:pick(CHARS[sel]),char:sel,age:S.age,skin:S.skin,world:S.world,
 x:+player.position.x.toFixed(2),z:+player.position.z.toFixed(2),rot:+player.rotation.y.toFixed(2),jump:+jumpY.toFixed(2)}}
window.__mpSend=function(msg){MP.conns.forEach(c=>{try{c.send(msg)}catch(e){}})};
function mpBroadcast(msg,except){MP.conns.forEach(c=>{if(c!==except){try{c.send(msg)}catch(e){}}})}
function mpMakeRemote(st){const cfg=playerCfgForAge(CHARS[st.char]||CHARS[0],st.age||5);
 const g=makeKid(cfg,playerHeightForAge(st.age||5));
 addConceptBubble(g,CHARS[st.char]||CHARS[0],st.age||5,playerHeightForAge(st.age||5));
 const lab=labelSprite(st.name||'💛');lab.position.y=playerHeightForAge(st.age||5)+.55;g.add(lab);
 g.position.set(st.x,characterBaseY(st.x,st.z),st.z);scene.add(g);
 return{g,name:st.name,char:st.char,tx:st.x,tz:st.z,rot:st.rot||0,jump:0}}
function mpOnData(data,conn){
 if(!data||!data.t)return;
 if(MP.host&&data.t==='hello'){
  if(MP.remotes.size>=3){try{conn.send({t:'full'})}catch(e){}return}
  conn._pid=data.id;mpBroadcast(data,conn);
  // tell the newcomer about everyone already here
  MP.remotes.forEach(r=>{try{conn.send({t:'state',id:r.pid,name:r.name,char:r.char,age:r.age,x:r.g.position.x,z:r.g.position.z,rot:r.rot})}catch(e){}})}
 if(data.t==='state'&&data.id!==MP.myId){
  let r=MP.remotes.get(data.id);
  if(!r){r=mpMakeRemote(data);r.pid=data.id;r.age=data.age;MP.remotes.set(data.id,r);
   toast('🎮 '+data.name+' — '+mpT().joined);sfx('success');mpRender()}
  r.tx=data.x;r.tz=data.z;r.rot=data.rot;r.jump=data.jump||0;
  if(MP.host)mpBroadcast(data,conn)}
 if(data.t==='signal'){toast(data.msg);sfx('collect');if(window.__cheer)__cheer();
  if(MP.host)mpBroadcast(data,conn)}
 if(data.t==='deed'){toast(data.msg);if(MP.host)mpBroadcast(data,conn)}
 if(data.t==='bye'){const r=MP.remotes.get(data.id);
  if(r){scene.remove(r.g);MP.remotes.delete(data.id);toast(mpT().left);mpRender()}
  if(MP.host)mpBroadcast(data,conn)}
 if(data.t==='full'){toast(mpT().full);mpLeave()}}
function mpWireConn(conn){MP.conns.push(conn);
 conn.on('data',d=>mpOnData(d,conn));
 conn.on('close',()=>{MP.conns=MP.conns.filter(c=>c!==conn);
  if(conn._pid){const r=MP.remotes.get(conn._pid);
   if(r){scene.remove(r.g);MP.remotes.delete(conn._pid);toast(mpT().left);mpRender()}}});
 conn.on('error',()=>mpStatus(mpT().err))}
async function mpCreate(onReady){mpStatus(mpT().connecting);
 try{await loadPeerJS()}catch(e){mpStatus(mpT().err);return}
 const code=Array.from({length:4},()=>'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[Math.floor(Math.random()*31)]).join('');
 const peer=new Peer('orhalev-'+code.toLowerCase());
 peer.on('open',()=>{MP.peer=peer;MP.host=true;MP.code=code;mpRender();mpStatus(mpT().wait);sfx('success');if(onReady)onReady()});
 peer.on('connection',conn=>{mpWireConn(conn);
  conn.on('open',()=>{try{conn.send(mpMyState())}catch(e){}})});
 peer.on('error',e=>{console.log('MP peer error',e.type,e.message);if(e.type==='unavailable-id')mpCreate(onReady);else mpStatus(mpT().err)})}
async function mpJoin(codeOverride){const code=(codeOverride||$('mpCodeInput').value||'').trim().toUpperCase();
 if(code.length<4){mpStatus(mpT().codePh);return}
 mpStatus(mpT().connecting);
 try{await loadPeerJS()}catch(e){mpStatus(mpT().err);return}
 const peer=new Peer();
 peer.on('open',()=>{MP.peer=peer;MP.host=false;MP.code=code;
  const conn=peer.connect('orhalev-'+code.toLowerCase(),{reliable:true});
  mpWireConn(conn);
  conn.on('open',()=>{try{conn.send({t:'hello',id:MP.myId});conn.send(mpMyState())}catch(e){}
   mpRender();mpStatus(mpT().joined);sfx('success')});
  setTimeout(()=>{if(!conn.open)mpStatus(mpT().err)},9000)});
 peer.on('error',e=>{console.log('MP peer error',e.type,e.message);mpStatus(mpT().err)})}
function mpLeave(){window.__mpSend({t:'bye',id:MP.myId});
 MP.conns.forEach(c=>{try{c.close()}catch(e){}});MP.conns=[];
 MP.remotes.forEach(r=>scene.remove(r.g));MP.remotes.clear();
 if(MP.peer){try{MP.peer.destroy()}catch(e){}}MP.peer=null;MP.code='';MP.host=false;
 mpRender();mpStatus('')}
window.__updateMp=function(dt,t){
 MP.remotes.forEach(r=>{const k=1-Math.pow(.001,dt);
  r.g.position.x+=(r.tx-r.g.position.x)*k;
  r.g.position.z+=(r.tz-r.g.position.z)*k;
  r.g.position.y=characterBaseY(r.g.position.x,r.g.position.z)+(r.jump||0);
  r.g.rotation.y=r.rot;
  const moving=Math.hypot(r.tx-r.g.position.x,r.tz-r.g.position.z)>.25;
  animateKid(r.g,t,dt);setCharMode(r.g,moving?'walk':'idle',1)});
 if(!MP.peer||!MP.conns.length)return;
 if(t-MP.lastSend>.12){MP.lastSend=t;window.__mpSend(mpMyState())}};
$('mpBtn').onclick=()=>{openMpPanel();
 if(MP.peer)return;
 const wa=window.open('about:blank','_blank');
 mpCreate(()=>{const link=mpWaLink();
  if(wa&&!wa.closed){try{wa.location.href=link}catch(e){}}
  else mpStatus(mpT().wait)});};
$('mpClose').onclick=()=>$('mpPanel').classList.remove('show');
$('mpPanel').addEventListener('click',e=>{if(e.target.id==='mpPanel')$('mpPanel').classList.remove('show')});
$('mpCreate').onclick=()=>{if(MP.peer){window.open(mpWaLink(),'_blank');return}const wa=window.open('about:blank','_blank');mpCreate(()=>{if(wa&&!wa.closed){try{wa.location.href=mpWaLink()}catch(e){}}})};$('mpJoin').onclick=mpJoin;$('mpLeave').onclick=mpLeave;
$('mpCopy').onclick=()=>{try{navigator.clipboard.writeText(mpInviteLink())}catch(e){}toast('📋 '+mpInviteLink())};
$('mpWave').onclick=()=>{window.__mpSend({t:'signal',msg:'👋 '+pick(CHARS[sel])});playEmote(player,'wave')};
$('mpHeart').onclick=()=>{window.__mpSend({t:'signal',msg:'💛 '+pick(CHARS[sel])});sfx('collect')};
$('mpHelp').onclick=()=>{window.__mpSend({t:'signal',msg:'🆘 '+pick(CHARS[sel])});toast(mpT().help)};
document.querySelectorAll('#mpPanel').forEach(el=>{['pointerdown','pointerup','pointercancel'].forEach(ev=>el.addEventListener(ev,e=>e.stopPropagation()))});
window.__mp={MP,mpCreate,mpJoin,mpLeave,startBlitz,doJump,blitz:()=>blitz,mpInviteLink,mpWaLink};
// invite link: ?room=CODE joins straight into the friend's room, no typing
(function mpAutoJoin(){let code='';try{code=new URLSearchParams(location.search).get('room')||sessionStorage.getItem('orhalev-room')||''}catch(e){}
 code=(code||'').trim().toUpperCase();
 if(code.length>=4){try{sessionStorage.removeItem('orhalev-room')}catch(e){}
  setTimeout(()=>{openMpPanel();mpJoin(code)},600)}})();
mpRender();


// ---- v10.0 diamond shop (חיים: חנות יהלומים — סקינים, בגדים,
// כובעים, נעליים ואקססוריז לפי כמות היהלומים; יהלומי משחק
// בלבד, בלי כסף אמיתי, בלי קניות אמיתיות) ----
const SHOP=[
 {id:'skin_gold',cat:'skin',icon:'👑',he:'מלך/ת הלב הזהוב',en:'Golden Heart Royal',price:120,wear:{shirt:0xffc107,pants:0x6a1b9a,hat:0xffd54f,shoe:0xff8f00,pack:0xffd54f,acc:0xffe082}},
 {id:'skin_rainbow',cat:'skin',icon:'🌈',he:'קשת בענן',en:'Rainbow Joy',price:90,wear:{shirt:0xff4081,pants:0x00b0ff,hat:0xffeb3b,shoe:0x69f0ae,pack:0xea80fc,acc:0xffd54f}},
 {id:'skin_night',cat:'skin',icon:'🌙',he:'כוכב הלילה',en:'Night Star',price:90,wear:{shirt:0x283593,pants:0x1a237e,hat:0x5e35b1,shoe:0xffd54f,pack:0x3949ab,acc:0xffe082}},
 {id:'hat_red',cat:'hat',icon:'🧢',he:'כובע אדום',en:'Red cap',price:25,wear:{hat:0xe53935}},
 {id:'hat_teal',cat:'hat',icon:'🎩',he:'כובע טורקיז',en:'Turquoise hat',price:25,wear:{hat:0x00acc1}},
 {id:'hat_pink',cat:'hat',icon:'👒',he:'כובע ורוד',en:'Pink hat',price:25,wear:{hat:0xec407a}},
 {id:'hat_gold',cat:'hat',icon:'👑',he:'כתר זהב',en:'Golden crown',price:80,wear:{hat:0xffc107}},
 {id:'outfit_green',cat:'outfit',icon:'👕',he:'חליפת ירוק טבע',en:'Nature green outfit',price:40,wear:{shirt:0x43a047,pants:0x33691e}},
 {id:'outfit_purple',cat:'outfit',icon:'👗',he:'חליפת סגול קסם',en:'Magic purple outfit',price:40,wear:{shirt:0x8e24aa,pants:0x4a148c}},
 {id:'outfit_orange',cat:'outfit',icon:'🧡',he:'חליפת כתום שמש',en:'Sunny orange outfit',price:40,wear:{shirt:0xfb8c00,pants:0x5d4037}},
 {id:'shoe_light',cat:'shoes',icon:'👟',he:'נעלי אור מהירות',en:'Light-up fast shoes',price:35,wear:{shoe:0x00e5ff}},
 {id:'shoe_pink',cat:'shoes',icon:'🩰',he:'נעלי ורוד ריקוד',en:'Pink dance shoes',price:35,wear:{shoe:0xff80ab}},
 {id:'shoe_gold',cat:'shoes',icon:'🥾',he:'נעלי זהב',en:'Golden shoes',price:60,wear:{shoe:0xffb300}},
 {id:'pack_star',cat:'acc',icon:'🎒',he:'תיק כוכבים',en:'Star backpack',price:45,wear:{pack:0x5e35b1,acc:0xffd54f}},
 {id:'pack_heart',cat:'acc',icon:'💖',he:'תיק לבבות',en:'Heart backpack',price:45,wear:{pack:0xec407a,acc:0xff4081}},
 {id:'acc_sun',cat:'acc',icon:'🕶️',he:'משקפי שמש מגניבים',en:'Cool sunglasses',price:50,wear:{acc:0x212121}}];
const SHOPCAT={skin:{he:'סקינים',en:'Skins'},hat:{he:'כובעים',en:'Hats'},outfit:{he:'בגדים',en:'Outfits'},shoes:{he:'נעליים',en:'Shoes'},acc:{he:'אקססוריז',en:'Accessories'}};
function shopOwned(){if(!Array.isArray(S.owned))S.owned=[];return S.owned}
function shopWearing(id){const it=SHOP.find(o=>o.id===id);if(!it||!S.shopWear)return false;
 return Object.keys(it.wear).every(k=>S.shopWear[k]===it.wear[k])}
function openShop(){clearMovement();renderShop();$('shopPanel').classList.add('show')}
function renderShop(){const he=lang==='he';
 $('shopTitle').textContent=he?'🛍️ חנות היהלומים':'🛍️ Diamond Shop';
 $('shopSub').textContent=he?'בוחרים סקין, בגד, כובע, נעליים ואקססוריז — רק ביהלומי משחק 💎 (בלי כסף אמיתי)':'Pick skins, outfits, hats, shoes and accessories — game diamonds only 💎 (no real money)';
 $('shopBalance').textContent='💎 '+S.diamonds;
 const grid=$('shopGrid');grid.innerHTML='';
 let lastCat='';
 SHOP.forEach(it=>{
  if(it.cat!==lastCat){lastCat=it.cat;const h=document.createElement('div');
   h.className='shopCat';h.textContent=pick(SHOPCAT[it.cat]);grid.appendChild(h)}
  const owned=shopOwned().includes(it.id),wearing=shopWearing(it.id);
  const can=S.diamonds>=it.price;
  const b=document.createElement('button');b.type='button';
  b.className='shopCard'+(wearing?' sel':'')+(!owned&&!can?' cant':'');
  b.innerHTML='<span class="shopIcon">'+it.icon+'</span><b>'+pick(it)+'</b><span class="shopPrice">'+
   (wearing?(he?'לובשים עכשיו ✓':'Wearing ✓'):owned?(he?'ללבוש':'Wear'):'💎 '+it.price)+'</span>';
  b.onclick=()=>buyOrWear(it);grid.appendChild(b)})}
function buyOrWear(it){const he=lang==='he';
 if(!shopOwned().includes(it.id)){
  if(S.diamonds<it.price){toast(he?'אין מספיק יהלומים עדיין — עשו עוד משימות טובות 💛':'Not enough diamonds yet — do more good deeds 💛');sfx('wrong');return}
  S.diamonds=S.diamonds-it.price;shopOwned().push(it.id); // shop only: player chooses to spend game diamonds
  toast((he?'קנית: ':'You got: ')+pick(it)+' '+it.icon)}
 if(!S.shopWear)S.shopWear={};
 Object.assign(S.shopWear,it.wear);save();
 $('diam').textContent='💎 '+S.diamonds;
 rebuildPlayer();refreshHud();sfx('success');if(window.__cheer)__cheer();renderShop()}
$('shopBtn').onclick=openShop;
$('shopClose').onclick=()=>$('shopPanel').classList.remove('show');
$('shopPanel').addEventListener('click',e=>{if(e.target.id==='shopPanel')$('shopPanel').classList.remove('show')});
document.querySelectorAll('#shopPanel').forEach(el=>{['pointerdown','pointerup','pointercancel'].forEach(ev=>el.addEventListener(ev,e=>e.stopPropagation()))});
window.__shop={SHOP,openShop,buyOrWear};

// v9.0 family hooks/buttons (parent panel shared with entrance)
if(F){F.setHooks({
 context:()=>({diamonds:S.diamonds,age:S.age,mission:S.mission}),
 setLang:l=>setLang(l),
 setAge:a=>{const idx=missionIndexForAge(a);
  if(idx!==S.mission)switchAge(a)},
 onPause:p=>{familyPaused=p;if(p){clearMovement();F.stopSpeak()}},
 onSettings:()=>{buildSibling();refresh();questSig='';updateQuest()},
 onRealConfirmed:(idx,reward)=>{S.bonusDiamonds+=reward;
  S.diamonds+=reward;save();$('diam').textContent='💎 '+S.diamonds;
  refreshStoryWorld();parentsCheer();sfx('success');
  showDeed(F.t().realTitle+' 💛',reward,S.diamonds,false);
  speakText(F.t().realTitle);questSig='';updateQuest()},
 onExit:()=>openStart(),
 onExtend:()=>{familyWarned=false;toast('⏰ +10 '+F.t().minutes)}});
 $('parentBtn').onclick=()=>{clearMovement();F.openPanel()};
 $('voiceBtn').onclick=()=>{const f=F.get();f.voice=!f.voice;
  localStorage.setItem('or-halev-family-v1',JSON.stringify(f));
  refresh();toast(f.voice?F.t().voiceOn:F.t().voiceOff);
  if(f.voice)speakMission();else F.stopSpeak()};
 $('startParents').onclick=()=>F.openPanel();
 $('startSibling').onclick=()=>{const f=F.get();f.sibling=!f.sibling;
  localStorage.setItem('or-halev-family-v1',JSON.stringify(f));
  buildSibling();refresh()}}
window.__cityDebug={version:'10.0',v10:()=>window.__v10,setCam:(y,pitch)=>{camYaw=y;if(pitch!==undefined)camPitch=pitch},setChar:i=>{sel=i;rebuildPlayer()},family:()=>F,sibling:()=>sibling,
 storyStages:()=>storyStages,refreshStoryWorld,buildSibling,parentsCheer,
 speakMission,speakAsChar,speakMissionLine,CHAR_VOICE,DIALOGS,playDialog,playMissionDialog,skipDialogLine,endDialog,dialogState:()=>dialogState,renderAgePreview,familyPaused:()=>familyPaused,TR,ZH,T,LANGS,pick,trEn,setLang,openLangPanel,lang:()=>lang,DIFFICULTY,difficultyForAge,currentDifficulty,difficultyLabel,missionReward,stepTime,collectNeed,helpRange,pointRadius,updateLandscapeGate,requestLandscapeMode,isPortraitViewport,landscapeRequiredDevice,landscapeBlocked:()=>landscapeBlocked,pendingEnter:()=>pendingEnter,gameEntered:()=>gameEntered,landscapeGateArmed:()=>landscapeGateArmed,showDeed,positionBannerBelowQuest,DEEDS,MOTTOES,showMotto,mottoAfterMission,camera,scene,faders,colliders,findPath,blockedAt,guideSparkles,routeToTarget,ensureMissionPointsOpen,resetProgress,AGES,missionIndexForAge,ageBucket,selectAge,switchAge,openAgePanel,closeAgePanel,pendingAge:()=>pendingAge,replanPath,armSequence,state:()=>S,npcs:()=>npcs,
player:()=>player,playEmote,emoteActive,EMOTES,charMeasure:()=>({player:{h:player.userData.measuredHeight,scale:player.userData.modelScale,native:player.userData.nativeHeight},npcs:npcs.map(n=>({h:n.g.userData.measuredHeight,scale:n.g.userData.modelScale,native:n.g.userData.nativeHeight,fade:n.g.userData.fadeOpacity}))}),modelsReady:()=>modelsReady,essentialReady:()=>essentialReady,canEnter,backgroundProgress:()=>({done:loadedFileKeys.size,total:MODEL_FILES.length+CLIP_FILES.length,backgroundDone,essentialBytesDone,essentialBytesTotal}),loadProgress:()=>({done:loadDone,total:loadTotal,failed:loadFailed}),collectItemMeta,buildStepMarkers,sfx,toggleSound,soundMuted:()=>soundMuted,fadeState:()=>faders.map(f=>+f.opacity.toFixed(2)),
bike:()=>bikeState?{riding:bikeState.riding,ageOk:bikeAgeOk(),dist:+bikeDist().toFixed(2),
 pos:[+bikeState.g.position.x.toFixed(1),+bikeState.g.position.z.toFixed(1)],
 helmet:!!bikeState.headHelmet,speed:+vel.length().toFixed(1)}:null,
mountBike,dismountBike,toggleBike,BIKE_AGE,AGE_LOOK,ageLookFor,playerHeightForAge,playerCfgForAge,buildCharThumbs,thumbs:()=>charThumbs,renderChars};
// Final collect: groups registered before all meshes were added
// (bench, fountain jets/drops) must fade/raycast as a whole.
faders.forEach(collectFader);buildStepMarkers();
animate();

// ---- v10.3 ACTION (חיים: חסר אקשן — הכל, בלי אלימות) ----
// 🏁 time race · 💦 jump obstacles · 💛 fast collect ·
// 🚲 bike race 12+ · 🐱 fast rescue · ⚡ blitz (more often, +25)
let action=null;
const actHe=()=>lang==='he';
function actHud(txt){const el=$('actionHud');if(!el)return;
 if(txt){el.style.display='block';el.textContent=txt}else el.style.display='none'}
function actReward(n,msg){S.diamonds+=n;S.bonusDiamonds=(S.bonusDiamonds||0)+n;save();
 $('diam').textContent='💎 '+S.diamonds;sfx('success');if(window.__cheer)__cheer();
 try{playEmote(player,'clap')}catch(e){}
 showDeed(msg,n,S.diamonds,false)}
function clearAction(){if(!action)return;scene.remove(action.g);action=null;actHud(null)}
function actRing(x,z,color,icon,big){
 const g=new THREE.Group();g.position.set(x,0,z);action.g.add(g);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(big?3.4:2.9,.42,10,36),
  new THREE.MeshBasicMaterial({color}));ring.rotation.x=Math.PI/2;ring.position.y=big?3.4:2.9;g.add(ring);
 const beam=cyl(.18,.55,9,0xffe082,0,4.5,0,g,12);
 beam.material=new THREE.MeshBasicMaterial({color:0xffe082,transparent:true,opacity:.45,depthTest:false});
 const lab=labelSprite(icon);lab.scale.set(4.2,4.2,1);lab.position.y=big?7.6:6.6;g.add(lab);
 return {g,x,z,ring,done:false}}
function startAction(kind){
 $('actionPanel').classList.remove('show');
 if(kind==='blitz'){if(blitz)toast(actHe()?'משימת הבזק כבר רצה ⚡':'Blitz already running ⚡');else startBlitz();return}
 if(kind==='bike'&&S.age<12){toast(T[lang].bikeLocked);sfx('gentle');return}
 clearAction();
 const fx=Math.sin(player.rotation.y),fz=Math.cos(player.rotation.y);
 const px=-fz,pz=fx; // perpendicular
 const P=(d,side)=>[THREE.MathUtils.clamp(player.position.x+fx*d+px*side,-48,48),
                     THREE.MathUtils.clamp(player.position.z+fz*d+pz*side,-48,48)];
 action={kind,g:new THREE.Group(),items:[],step:0,got:0,left:60,phase:0};
 scene.add(action.g);
 const say=(he,en)=>{toast(actHe()?he:en);speakText(actHe()?he:en)};
 if(kind==='race'){action.left=60;action.reward=20;
  [[9,0],[20,7],[32,-7]].forEach((p,i)=>{const[x,z]=P(p[0],p[1]);
   action.items.push(actRing(x,z,[0xff4081,0xff9100,0x00c853][i],['🏁','⭐','🏆'][i],i===2))});
  say('🏁 מרוץ זמן! רוצו דרך הטבעות לפני שהשעון נגמר!','🏁 Time race! Run through the rings before time runs out!')}
 else if(kind==='bike'){action.left=75;action.reward=30;
  if(bikeState&&!bikeState.riding){bikeState.g.position.set(player.position.x,player.position.y,player.position.z);mountBike()}
  [[14,0],[28,9],[42,-9]].forEach((p,i)=>{const[x,z]=P(p[0],p[1]);
   action.items.push(actRing(x,z,0x00bfa5,['🚲','⭐','🏆'][i],i===2))});
  say('🚲 מרוץ אופניים! רכבו מהר דרך הטבעות!','🚲 Bike race! Ride fast through the rings!')}
 else if(kind==='obstacles'){action.left=70;action.reward=20;
  for(let i=0;i<6;i++){const[x,z]=P(7+i*5.5,(i%2?3.2:-3.2));
   const g=new THREE.Group();g.position.set(x,0,z);action.g.add(g);
   if(i%2===0){const pud=cyl(2.1,2.1,.12,0x29b6f6,0,.08,0,g,26);
    pud.material=new THREE.MeshBasicMaterial({color:0x29b6f6,transparent:true,opacity:.85});
    const lab=labelSprite('💦');lab.scale.set(2.4,2.4,1);lab.position.y=2.6;g.add(lab)}
   else{box(4.4,1.1,.7,0xff7043,0,.55,0,g);box(4.4,.35,.78,0xffffff,0,1.15,0,g);
    const lab=labelSprite('⬆️');lab.scale.set(2.4,2.4,1);lab.position.y=3;g.add(lab)}
   action.items.push({g,x,z,done:false,missed:false})}
  say('💦 קפצו מעל השלוליות והמחסומים עם כפתור הקפיצה!','💦 Jump over the puddles and barriers with the jump button!')}
 else if(kind==='collect'){action.left=45;action.reward=20;
  for(let i=0;i<8;i++){const a=i/8*Math.PI*2,r=9+(i%3)*5;
   const x=THREE.MathUtils.clamp(player.position.x+Math.cos(a)*r,-48,48);
   const z=THREE.MathUtils.clamp(player.position.z+Math.sin(a)*r,-48,48);
   const g=new THREE.Group();g.position.set(x,1.7,z);action.g.add(g);
   const core=sph(.75,i%2?0xff4081:0xffd54f,0,0,0,g);
   core.material=new THREE.MeshBasicMaterial({color:i%2?0xff4081:0xffd54f});
   const lab=labelSprite(i%2?'💎':'💛');lab.scale.set(2.2,2.2,1);lab.position.y=1.5;g.add(lab);
   action.items.push({g,x,z,done:false})}
  say('💛 איסוף מהיר! אספו 8 לבבות ויהלומים לפני שהזמן נגמר!','💛 Fast collect! Gather 8 hearts and gems before time runs out!')}
 else if(kind==='rescue'){action.left=60;action.reward=20;
  const[x,z]=P(11,0);action.tx=x;action.tz=z;
  const g=new THREE.Group();g.position.set(x,0,z);action.g.add(g);action.tree=g;
  cyl(.55,.8,5,0x6d4c41,0,2.5,0,g,12);
  sph(3,0x2e7d32,0,6.4,0,g);sph(2.2,0x43a047,1.8,5.4,.6,g);sph(2.2,0x388e3c,-1.8,5.6,-.5,g);
  const cat=labelSprite('🐱');cat.scale.set(3,3,1);cat.position.set(0,7.6,0);g.add(cat);action.cat=cat;
  const ball=sph(.65,0xff4081,2.6,.65,1.6,g);action.ball=ball;
  const lab=labelSprite('🆘');lab.scale.set(2.6,2.6,1);lab.position.y=10;g.add(lab);
  say('🐱 הצלה מהירה! החתול על העץ — רוצו אליו וקפצו ליד העץ!','🐱 Fast rescue! The cat is in the tree — run to it and jump by the tree!')}
 sfx('success');updateActionHud()}
function updateActionHud(){if(!action)return;
 const names={race:'🏁',bike:'🚲',obstacles:'💦',collect:'💛',rescue:'🐱'};
 const prog=action.kind==='collect'?action.got+'/8':
  (action.kind==='race'||action.kind==='bike')?(action.step)+'/3':
  action.kind==='obstacles'?action.got+'/6':'';
 actHud(names[action.kind]+' '+prog+' · ⏱️ '+Math.ceil(action.left))}
function endAction(win){if(!action)return;const a=action;
 const msgs={race:['ניצחת במרוץ הזמן! 🏁','You won the time race! 🏁'],
  bike:['ניצחת במרוץ האופניים! 🚲','You won the bike race! 🚲'],
  obstacles:['קפצת מעל כל המכשולים! 💦','You jumped all the obstacles! 💦'],
  collect:['אספת הכול במהירות! 💛','You collected everything fast! 💛'],
  rescue:['הצלת את החתול! 🐱💛','You rescued the cat! 🐱💛']};
 clearAction();
 if(win)actReward(a.reward,actHe()?msgs[a.kind][0]:msgs[a.kind][1]);
 else toast(actHe()?'לא נורא, ננסה שוב — בלי לאבד יהלומים 💛':'No worries, try again — no diamonds lost 💛')}
window.__updateAction=function(dt,t){
 if(!action||!gameEntered||document.body.classList.contains('start-open'))return;
 action.left-=dt;updateActionHud();
 if(action.left<=0){endAction(false);return}
 const d2=(x,z)=>Math.hypot(player.position.x-x,player.position.z-z);
 if(action.kind==='race'||action.kind==='bike'){
  action.items.forEach((it,i)=>{it.ring.rotation.z+=dt*2;
   it.g.visible=i>=action.step;it.g.position.y=Math.sin(t*3+i)*.25});
  const cur=action.items[action.step];
  if(cur&&d2(cur.x,cur.z)<3){action.step++;sfx('collect');if(window.__cheer)__cheer();
   toast('⭐ '+(actHe()?'טבעת! ממשיכים!':'Ring! Keep going!'));
   if(action.step>=3)endAction(true)}}
 else if(action.kind==='collect'){
  for(const it of action.items){if(it.done)continue;
   it.g.position.y=1.7+Math.sin(t*5+it.x)*.35;it.g.rotation.y+=dt*3;
   if(d2(it.x,it.z)<2.5){it.done=true;it.g.visible=false;action.got++;sfx('collect');
    if(window.__cheer)__cheer();if(action.got>=8){endAction(true);break}}}}
 else if(action.kind==='obstacles'){
  let passed=0;
  for(const it of action.items){
   if(it.done||it.missed){passed++;continue}
   const d=d2(it.x,it.z);
   if(d<2.6&&(window.__jumpOffset||0)>.45){it.done=true;action.got++;passed++;
    it.g.position.y=-.4;sfx('collect');if(window.__cheer)__cheer();
    toast('⬆️ '+(actHe()?'קפיצה מעולה!':'Great jump!'))}
   else if(d<1.5&&(window.__jumpOffset||0)<=.1){it.missed=true;passed++;
    sfx('gentle');toast(actHe()?'💦 התרטבת קצת — לא נורא, ממשיכים!':'💦 A little splash — keep going!')}}
  if(passed>=6){if(action.got>=4)endAction(true);
   else{const got=action.got;clearAction();
    if(got>0)actReward(got*2,actHe()?'קפצת מעל '+got+' מכשולים! 💦':'You jumped '+got+' obstacles! 💦');
    else toast(actHe()?'לא נורא, ננסה שוב — בלי לאבד יהלומים 💛':'No worries, try again 💛')}}}
 else if(action.kind==='rescue'){
  if(action.phase===0){
   action.cat.position.y=7.6+Math.sin(t*6)*.18;
   if(action.ball)action.ball.position.x=2.6+Math.sin(t*2)*.5;
   if(d2(action.tx,action.tz)<4.6&&(window.__jumpOffset||0)>.45){
    action.phase=1;sfx('success');
    toast(actHe()?'🐱 החתול יורד אליך…':'🐱 The cat is coming down…')}}
  else{action.cat.position.y-=dt*3.2;
   if(action.cat.position.y<=1.6){action.cat.position.y=1.6;endAction(true)}}}};
$('actionBtn').addEventListener('click',e=>{e.stopPropagation();
 $('actionPanel').classList.add('show');sfx('collect')});
$('actionClose').addEventListener('click',()=>$('actionPanel').classList.remove('show'));
$('actionPanel').addEventListener('click',e=>{
 if(e.target.id==='actionPanel')$('actionPanel').classList.remove('show');
 const b=e.target.closest('[data-action]');if(b)startAction(b.dataset.action)});
window.__action={start:startAction,state:()=>action?{kind:action.kind,step:action.step,got:action.got,left:Math.ceil(action.left),items:action.items.map(i=>[+i.x.toFixed(1),+i.z.toFixed(1)]),player:[+player.position.x.toFixed(1),+player.position.z.toFixed(1),+player.rotation.y.toFixed(2)]}:null};
