/* אור הלב™ v10.0 family layer — parent report, real home deed,
   continuing story, clear safety, parent controls, voice narration
   setting, tangible home upgrades and sibling together mode.
   Small static script: NO Three.js, NO WebGL, NO rendering before
   the entrance. It only reads/writes localStorage on this device. */
(function(){
'use strict';
var KEY='or-halev-family-v1';
var LANGS=['he','en','fr','es','zh','tw'];
var L={
he:{safety:'🛡️ בטוח לילדים · בלי צ׳אט · בלי פרסומות · בלי קניות',parents:'👨‍👩‍👧 הורים',sibling:'👧👦 משחק אחים יחד',on:'דולק',off:'כבוי',report:'📋 דוח להורים',today:'זמן משחק היום',totalTime:'סך זמן משחק',deeds:'מעשים טובים במשחק',learned:'מה הילד למד',realDone:'מעשים אמיתיים בבית',noDeeds:'עדיין אין מעשים בדוח — המשימה הראשונה מחכה 💛',minutes:'דקות',seconds:'שניות',controls:'⚙️ בקרת הורים',timeLimit:'הגבלת זמן ליום',noLimit:'בלי הגבלה',age:'גיל',language:'שפה',lockAge:'נעילת גיל',lockLang:'נעילת שפה',voice:'🎙️ קריינות המשימות',pin:'קוד הורה (4 ספרות)',pinSet:'קוד הורה פעיל',pinNew:'הגדירו קוד',pinChange:'החליפו קוד',pinOff:'בטלו קוד',pinEnter:'הכניסו קוד הורה',pinWrong:'הקוד לא נכון',unlock:'פתיחה',close:'סגירה',save:'שמירה',realTitle:'🏠 משימה אמיתית בבית',realSub:'עשו את המעשה באמת בבית, וההורה מאשר כאן',parentConfirm:'✅ ההורה מאשר — עשינו!',later:'אחר כך',bigDiamond:'יהלום גדול',story:'📖 הסיפור שלנו',home:'🏡 הבית שלנו',level:'שלב',timeUp:'⏰ זמן המשחק להיום הסתיים',timeUpSub:'כל הכבוד על המעשים הטובים! אפשר להמשיך מחר 💛',extend:'הורה: עוד 10 דקות',exit:'יציאה לכניסה',warnMinute:'עוד דקה אחת של משחק היום 💛',shared:'משימה משותפת',together:'יחד',listen:'הקשיבו למשימה',voiceOn:'קריינות דולקת',voiceOff:'קריינות כבויה',safetyLong:'🛡️ בטוח לילדים: אין צ׳אט עם זרים, אין פרסומות ואין קניות לילדים. כל המידע נשמר רק במכשיר הזה.',copyReport:'📋 העתקת הדוח',copied:'הדוח הועתק',diamonds:'יהלומים',chapter:'פרק'},
en:{safety:'🛡️ Safe for kids · No chat · No ads · No purchases',parents:'👨‍👩‍👧 Parents',sibling:'👧👦 Sibling together',on:'On',off:'Off',report:'📋 Parent report',today:'Play time today',totalTime:'Total play time',deeds:'Good deeds in the game',learned:'What your child learned',realDone:'Real deeds at home',noDeeds:'No deeds in the report yet — the first mission awaits 💛',minutes:'min',seconds:'sec',controls:'⚙️ Parent controls',timeLimit:'Daily time limit',noLimit:'No limit',age:'Age',language:'Language',lockAge:'Lock age',lockLang:'Lock language',voice:'🎙️ Mission narration',pin:'Parent PIN (4 digits)',pinSet:'Parent PIN is on',pinNew:'Set PIN',pinChange:'Change PIN',pinOff:'Remove PIN',pinEnter:'Enter parent PIN',pinWrong:'Wrong PIN',unlock:'Unlock',close:'Close',save:'Save',realTitle:'🏠 A real deed at home',realSub:'Do it for real at home, and a parent confirms here',parentConfirm:'✅ Parent confirms — done!',later:'Later',bigDiamond:'big diamond',story:'📖 Our story',home:'🏡 Our home',level:'Level',timeUp:'⏰ Play time is over for today',timeUpSub:'Great good deeds! You can continue tomorrow 💛',extend:'Parent: 10 more minutes',exit:'Back to entrance',warnMinute:'One more minute of play today 💛',shared:'Shared mission',together:'Together',listen:'Listen to the mission',voiceOn:'Narration on',voiceOff:'Narration off',safetyLong:'🛡️ Safe for kids: no chat with strangers, no ads and no purchases for children. All data stays only on this device.',copyReport:'📋 Copy report',copied:'Report copied',diamonds:'Diamonds',chapter:'Chapter'},
fr:{safety:'🛡️ Sûr pour les enfants · Sans chat · Sans pubs · Sans achats',parents:'👨‍👩‍👧 Parents',sibling:'👧👦 Jouer en fratrie',on:'Oui',off:'Non',report:'📋 Rapport parents',today:'Temps de jeu aujourd’hui',totalTime:'Temps total',deeds:'Bonnes actions dans le jeu',learned:'Ce que l’enfant a appris',realDone:'Actions réelles à la maison',noDeeds:'Pas encore d’action — la première mission attend 💛',minutes:'min',seconds:'s',controls:'⚙️ Contrôle parental',timeLimit:'Limite quotidienne',noLimit:'Sans limite',age:'Âge',language:'Langue',lockAge:'Verrouiller l’âge',lockLang:'Verrouiller la langue',voice:'🎙️ Narration des missions',pin:'Code parent (4 chiffres)',pinSet:'Code parent actif',pinNew:'Définir le code',pinChange:'Changer le code',pinOff:'Retirer le code',pinEnter:'Entrez le code parent',pinWrong:'Code incorrect',unlock:'Ouvrir',close:'Fermer',save:'Enregistrer',realTitle:'🏠 Une vraie action à la maison',realSub:'Faites-la vraiment à la maison, un parent confirme ici',parentConfirm:'✅ Le parent confirme — fait !',later:'Plus tard',bigDiamond:'gros diamant',story:'📖 Notre histoire',home:'🏡 Notre maison',level:'Niveau',timeUp:'⏰ Le temps de jeu est terminé',timeUpSub:'Bravo pour les bonnes actions ! À demain 💛',extend:'Parent : 10 minutes de plus',exit:'Retour à l’entrée',warnMinute:'Encore une minute de jeu aujourd’hui 💛',shared:'Mission partagée',together:'Ensemble',listen:'Écouter la mission',voiceOn:'Narration activée',voiceOff:'Narration coupée',safetyLong:'🛡️ Sûr pour les enfants : aucun chat avec des inconnus, aucune pub, aucun achat. Tout reste sur cet appareil.',copyReport:'📋 Copier le rapport',copied:'Rapport copié',diamonds:'Diamants',chapter:'Chapitre'},
es:{safety:'🛡️ Seguro para niños · Sin chat · Sin anuncios · Sin compras',parents:'👨‍👩‍👧 Padres',sibling:'👧👦 Hermanos juntos',on:'Sí',off:'No',report:'📋 Informe para padres',today:'Tiempo de juego hoy',totalTime:'Tiempo total',deeds:'Buenas acciones en el juego',learned:'Lo que aprendió',realDone:'Acciones reales en casa',noDeeds:'Aún no hay acciones — la primera misión espera 💛',minutes:'min',seconds:'s',controls:'⚙️ Control parental',timeLimit:'Límite diario',noLimit:'Sin límite',age:'Edad',language:'Idioma',lockAge:'Bloquear edad',lockLang:'Bloquear idioma',voice:'🎙️ Narración de misiones',pin:'PIN de padres (4 dígitos)',pinSet:'PIN activo',pinNew:'Crear PIN',pinChange:'Cambiar PIN',pinOff:'Quitar PIN',pinEnter:'Introduce el PIN',pinWrong:'PIN incorrecto',unlock:'Abrir',close:'Cerrar',save:'Guardar',realTitle:'🏠 Una acción real en casa',realSub:'Hazla de verdad en casa y un padre confirma aquí',parentConfirm:'✅ El padre confirma — ¡hecho!',later:'Después',bigDiamond:'diamante grande',story:'📖 Nuestra historia',home:'🏡 Nuestra casa',level:'Nivel',timeUp:'⏰ El tiempo de juego terminó hoy',timeUpSub:'¡Gran trabajo! Mañana seguimos 💛',extend:'Padre: 10 minutos más',exit:'Volver a la entrada',warnMinute:'Un minuto más de juego hoy 💛',shared:'Misión compartida',together:'Juntos',listen:'Escuchar la misión',voiceOn:'Narración activada',voiceOff:'Narración apagada',safetyLong:'🛡️ Seguro para niños: sin chat con extraños, sin anuncios y sin compras. Todo queda en este dispositivo.',copyReport:'📋 Copiar informe',copied:'Informe copiado',diamonds:'Diamantes',chapter:'Capítulo'},
zh:{safety:'🛡️ 儿童安全 · 无聊天 · 无广告 · 无购买',parents:'👨‍👩‍👧 家长',sibling:'👧👦 兄妹一起玩',on:'开',off:'关',report:'📋 家长报告',today:'今天的游戏时间',totalTime:'总游戏时间',deeds:'游戏中的好事',learned:'孩子学到了什么',realDone:'在家做的真好事',noDeeds:'报告里还没有好事 — 第一个任务在等你 💛',minutes:'分钟',seconds:'秒',controls:'⚙️ 家长控制',timeLimit:'每日时间限制',noLimit:'无限制',age:'年龄',language:'语言',lockAge:'锁定年龄',lockLang:'锁定语言',voice:'🎙️ 任务朗读',pin:'家长密码（4位）',pinSet:'家长密码已开启',pinNew:'设置密码',pinChange:'更换密码',pinOff:'取消密码',pinEnter:'输入家长密码',pinWrong:'密码不正确',unlock:'打开',close:'关闭',save:'保存',realTitle:'🏠 在家做一件真好事',realSub:'在家里真的做，家长在这里确认',parentConfirm:'✅ 家长确认 — 完成！',later:'以后',bigDiamond:'大钻石',story:'📖 我们的故事',home:'🏡 我们的家',level:'等级',timeUp:'⏰ 今天的游戏时间结束了',timeUpSub:'好事做得真棒！明天继续 💛',extend:'家长：再玩10分钟',exit:'回到入口',warnMinute:'今天还能玩一分钟 💛',shared:'共同任务',together:'一起',listen:'听任务',voiceOn:'朗读已开',voiceOff:'朗读已关',safetyLong:'🛡️ 儿童安全：没有陌生人聊天、没有广告、没有儿童购买。所有数据只保存在这台设备上。',copyReport:'📋 复制报告',copied:'报告已复制',diamonds:'钻石',chapter:'章节'},
tw:{safety:'🛡️ 兒童安全 · 無聊天 · 無廣告 · 無購買',parents:'👨‍👩‍👧 家長',sibling:'👧👦 兄妹一起玩',on:'開',off:'關',report:'📋 家長報告',today:'今天的遊戲時間',totalTime:'總遊戲時間',deeds:'遊戲中的好事',learned:'孩子學到了什麼',realDone:'在家做的真好事',noDeeds:'報告裡還沒有好事 — 第一個任務在等你 💛',minutes:'分鐘',seconds:'秒',controls:'⚙️ 家長控制',timeLimit:'每日時間限制',noLimit:'無限制',age:'年齡',language:'語言',lockAge:'鎖定年齡',lockLang:'鎖定語言',voice:'🎙️ 任務朗讀',pin:'家長密碼（4位）',pinSet:'家長密碼已開啟',pinNew:'設定密碼',pinChange:'更換密碼',pinOff:'取消密碼',pinEnter:'輸入家長密碼',pinWrong:'密碼不正確',unlock:'打開',close:'關閉',save:'保存',realTitle:'🏠 在家做一件真好事',realSub:'在家裡真的做，家長在這裡確認',parentConfirm:'✅ 家長確認 — 完成！',later:'以後',bigDiamond:'大鑽石',story:'📖 我們的故事',home:'🏡 我們的家',level:'等級',timeUp:'⏰ 今天的遊戲時間結束了',timeUpSub:'好事做得真棒！明天繼續 💛',extend:'家長：再玩10分鐘',exit:'回到入口',warnMinute:'今天還能玩一分鐘 💛',shared:'共同任務',together:'一起',listen:'聽任務',voiceOn:'朗讀已開',voiceOff:'朗讀已關',safetyLong:'🛡️ 兒童安全：沒有陌生人聊天、沒有廣告、沒有兒童購買。所有資料只保存在這台裝置上。',copyReport:'📋 複製報告',copied:'報告已複製',diamonds:'鑽石',chapter:'章節'}};
/* Real home deed + value learned per mission, all 6 languages. */
var REAL=[
{he:'עזרו לסבא או לסבתא, או אמרו להם תודה גדולה',en:'Help Grandma or Grandpa, or say a big thank you',fr:'Aidez mamie ou papy, ou dites un grand merci',es:'Ayuda a la abuela o al abuelo, o diles gracias',zh:'帮助奶奶或爷爷，或者对他们说声大大的谢谢',tw:'幫助奶奶或爺爺，或者對他們說聲大大的謝謝'},
{he:'אמרו תודה לאמא והביאו לה פרח או ציור',en:'Say thank you to Mom and bring her a flower or a drawing',fr:'Dites merci à maman et offrez-lui une fleur ou un dessin',es:'Di gracias a mamá y llévale una flor o un dibujo',zh:'对妈妈说谢谢，送她一朵花或一幅画',tw:'對媽媽說謝謝，送她一朵花或一幅畫'},
{he:'עזרו לשכן או הביאו משהו קטן למשפחה',en:'Help a neighbor or bring something small for the family',fr:'Aidez un voisin ou apportez quelque chose à la famille',es:'Ayuda a un vecino o trae algo pequeño para la familia',zh:'帮助邻居，或为家人带一样小东西',tw:'幫助鄰居，或為家人帶一樣小東西'},
{he:'סדרו פינה בבית וזרקו בקבוק למחזור',en:'Tidy a corner at home and recycle a bottle',fr:'Rangez un coin de la maison et recyclez une bouteille',es:'Ordena un rincón y recicla una botella',zh:'整理家里一个角落，把瓶子回收',tw:'整理家裡一個角落，把瓶子回收'},
{he:'עזרו להגיש אוכל או כוס מים למישהו בבית',en:'Help serve food or a glass of water at home',fr:'Aidez à servir un repas ou un verre d’eau',es:'Ayuda a servir comida o un vaso de agua',zh:'帮忙端饭或倒一杯水',tw:'幫忙端飯或倒一杯水'},
{he:'סדרו ספרים או צעצועים במקום שלהם',en:'Put books or toys back in their place',fr:'Rangez les livres ou les jouets à leur place',es:'Guarda libros o juguetes en su lugar',zh:'把书或玩具放回原处',tw:'把書或玩具放回原處'},
{he:'האכילו חיה או שימו מים לציפורים',en:'Feed an animal or put water out for birds',fr:'Nourrissez un animal ou mettez de l’eau pour les oiseaux',es:'Alimenta a un animal o pon agua para los pájaros',zh:'喂小动物，或给小鸟放水',tw:'餵小動物，或給小鳥放水'},
{he:'תנו ספר במתנה או קראו סיפור לאח/אחות',en:'Give a book as a gift or read to a sibling',fr:'Offrez un livre ou lisez une histoire à un frère/une sœur',es:'Regala un libro o lee un cuento a un hermano',zh:'送一本书，或给弟弟妹妹读故事',tw:'送一本書，或給弟弟妹妹讀故事'},
{he:'עזרו במטבח להכין משהו טעים למשפחה',en:'Help in the kitchen make something tasty for the family',fr:'Aidez en cuisine à préparer quelque chose de bon',es:'Ayuda en la cocina a preparar algo rico',zh:'在厨房帮忙做点好吃的',tw:'在廚房幫忙做點好吃的'},
{he:'שתלו צמח או השקו פרחים בבית',en:'Plant something or water the flowers at home',fr:'Plantez quelque chose ou arrosez les fleurs',es:'Planta algo o riega las flores',zh:'种一棵植物，或给花浇水',tw:'種一棵植物，或給花澆水'},
{he:'הזמינו חבר או שכן לשחק יחד בשמחה',en:'Invite a friend or neighbor to play happily together',fr:'Invitez un ami ou un voisin à jouer ensemble',es:'Invita a un amigo o vecino a jugar juntos',zh:'邀请朋友或邻居一起开心地玩',tw:'邀請朋友或鄰居一起開心地玩'},
{he:'בנו פינה יפה בבית להורים עם ציור ותודה',en:'Make a lovely corner at home for your parents with a drawing and thanks',fr:'Créez un joli coin pour vos parents avec un dessin et un merci',es:'Crea un rincón bonito para tus padres con un dibujo y gracias',zh:'为爸爸妈妈布置一个漂亮角落，送上画和感谢',tw:'為爸爸媽媽布置一個漂亮角落，送上畫和感謝'}];
var VALUES=[
{he:'כבוד למבוגרים ובטיחות בדרך',en:'Respect for elders and road safety',fr:'Respect des aînés et sécurité routière',es:'Respeto a los mayores y seguridad vial',zh:'尊敬老人和道路安全',tw:'尊敬老人和道路安全'},
{he:'הכרת תודה לאמא',en:'Gratitude to Mom',fr:'Gratitude envers maman',es:'Gratitud a mamá',zh:'感谢妈妈',tw:'感謝媽媽'},
{he:'נתינה לשכנים',en:'Giving to neighbors',fr:'Donner aux voisins',es:'Dar a los vecinos',zh:'帮助邻居',tw:'幫助鄰居'},
{he:'שמירה על הסביבה ומחזור',en:'Caring for nature and recycling',fr:'Protéger la nature et recycler',es:'Cuidar la naturaleza y reciclar',zh:'保护环境和回收',tw:'保護環境和回收'},
{he:'אחריות ועמידה בזמן',en:'Responsibility and being on time',fr:'Responsabilité et ponctualité',es:'Responsabilidad y puntualidad',zh:'责任心和守时',tw:'責任心和守時'},
{he:'סדר וזיכרון',en:'Order and memory',fr:'Ordre et mémoire',es:'Orden y memoria',zh:'秩序和记忆',tw:'秩序和記憶'},
{he:'חמלה לבעלי חיים',en:'Compassion for animals',fr:'Compassion pour les animaux',es:'Compasión por los animales',zh:'爱护动物',tw:'愛護動物'},
{he:'שיתוף וקריאה לכולם',en:'Sharing and reading for everyone',fr:'Partage et lecture pour tous',es:'Compartir y leer para todos',zh:'分享和阅读',tw:'分享和閱讀'},
{he:'עבודת צוות ואוכל בריא',en:'Teamwork and healthy food',fr:'Travail d’équipe et alimentation saine',es:'Trabajo en equipo y comida sana',zh:'团队合作和健康饮食',tw:'團隊合作和健康飲食'},
{he:'תכנון לטובת הכלל',en:'Planning for the common good',fr:'Planifier pour le bien commun',es:'Planificar para el bien común',zh:'为大家做计划',tw:'為大家做計劃'},
{he:'הכלה ונגישות לכולם',en:'Inclusion and accessibility',fr:'Inclusion et accessibilité',es:'Inclusión y accesibilidad',zh:'包容和无障碍',tw:'包容和無障礙'},
{he:'הכרת תודה להורים ולקהילה',en:'Gratitude to parents and community',fr:'Gratitude envers parents et communauté',es:'Gratitud a padres y comunidad',zh:'感谢父母和社区',tw:'感謝父母和社區'}];
var CHAPTERS=[
{he:'השכונה מתעוררת',en:'The neighborhood wakes up',fr:'Le quartier s’éveille',es:'El barrio despierta',zh:'街区醒来了',tw:'街區醒來了'},
{he:'השכונה פורחת',en:'The neighborhood blooms',fr:'Le quartier fleurit',es:'El barrio florece',zh:'街区开花了',tw:'街區開花了'},
{he:'השכונה מתחברת',en:'The neighborhood comes together',fr:'Le quartier se rassemble',es:'El barrio se une',zh:'街区团结起来',tw:'街區團結起來'},
{he:'שכונת אור הלב',en:'The Or HaLev neighborhood',fr:'Le quartier Or HaLev',es:'El barrio Or HaLev',zh:'心光街区',tw:'心光街區'}];
var HOME=[
{he:'בית חמים',en:'A warm home',fr:'Une maison chaleureuse',es:'Un hogar cálido',zh:'温暖的家',tw:'溫暖的家'},
{he:'גינת פרחים',en:'Flower garden',fr:'Jardin de fleurs',es:'Jardín de flores',zh:'花园',tw:'花園'},
{he:'גדר ונדנדה',en:'Fence and swing',fr:'Clôture et balançoire',es:'Cerca y columpio',zh:'栅栏和秋千',tw:'柵欄和鞦韆'},
{he:'אורות לב',en:'Heart lights',fr:'Lumières en cœur',es:'Luces de corazón',zh:'爱心灯',tw:'愛心燈'},
{he:'פינת משפחה',en:'Family corner',fr:'Coin famille',es:'Rincón familiar',zh:'家庭角落',tw:'家庭角落'},
{he:'בית אור הלב',en:'Or HaLev home',fr:'Maison Or HaLev',es:'Casa Or HaLev',zh:'心光之家',tw:'心光之家'}];
function def(){return{pin:'',timeLimit:0,ageLock:false,langLock:false,
 voice:true,sibling:false,report:[],realPending:-1,realDone:[],
 playByDay:{},playTotal:0,extendUntil:0,sharedMissions:0}}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY)||'{}');
 return Object.assign(def(),s)}catch(e){return def()}}
var S=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function lang(){var l=localStorage.getItem('city-kindness-lang')||'he';
 return LANGS.indexOf(l)>=0?l:'he'}
function t(){return L[lang()]}
function pick(o){return o[lang()]||o.en||o.he}
function hash(pin){var h=5381;for(var i=0;i<pin.length;i++)
 h=((h<<5)+h+pin.charCodeAt(i))>>>0;return 'p'+h.toString(36)}
function todayKey(){var d=new Date();return d.getFullYear()+'-'+
 String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function todaySeconds(){return S.playByDay[todayKey()]||0}
function fmt(sec){sec=Math.round(sec);var m=Math.floor(sec/60),s=sec%60;
 return m?m+' '+t().minutes+(s?' '+s+' '+t().seconds:''):s+' '+t().seconds}
function chapterFor(missions){return Math.min(3,Math.floor(missions/3))}
function homeLevelFor(missions){return Math.min(5,Math.floor(missions/2))}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){
 return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var unlockedUntil=0,panelOpen=false,hooks={};
function needPin(){return !!S.pin&&Date.now()>unlockedUntil}
function verifyPin(pin){if(!S.pin)return true;
 if(hash(pin)===S.pin){unlockedUntil=Date.now()+5*60*1000;return true}
 return false}
function ensureUI(){
 if(document.getElementById('familyPanel'))return;
 var st=document.createElement('style');st.textContent=
 '#familyPanel,#realCard,#timeUp{position:fixed;inset:0;z-index:70;display:none;align-items:center;justify-content:center;padding:14px;background:rgba(6,24,48,.66);backdrop-filter:blur(6px)}'+
 '#familyPanel.show,#realCard.show,#timeUp.show{display:flex}'+
 '.famCard{width:min(94vw,620px);max-height:94dvh;overflow:auto;background:linear-gradient(170deg,#fff,#eaf4ff);border:3px solid #ffd54f;border-radius:30px;padding:20px;text-align:center;color:#0d2a52;box-shadow:0 34px 90px rgba(2,14,34,.55)}'+
 '.famCard h2{margin:0 0 8px;font-size:clamp(26px,6vw,38px)}'+
 '.famSafe{background:#e8f7ee;border:2px solid #35c759;border-radius:18px;padding:10px;font-weight:950;line-height:1.45}'+
 '.famGrid{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin:12px 0;text-align:start}'+
 '.famBox{background:#fff;border:2px solid rgba(13,42,82,.14);border-radius:18px;padding:11px;font-weight:850;line-height:1.5}'+
 '.famBox b{color:#0f7a43;font-size:20px}.famList{text-align:start;line-height:1.65;font-weight:800;max-height:180px;overflow:auto}'+
 '.famRow{display:flex;gap:9px;justify-content:center;flex-wrap:wrap;margin:10px 0;align-items:center;font-weight:950}'+
 '.famRow select,.famRow input{font:inherit;font-weight:900;border:2px solid rgba(13,42,82,.3);border-radius:14px;padding:9px;max-width:190px}'+
 '.famBtn{background:linear-gradient(145deg,#35c759,#0f9d58);color:#fff;border:3px solid #d9ffe4;font-size:19px;padding:12px 24px}'+
 '.famBtn2{background:#fff;color:#0d2a52}.famBig{font-size:clamp(24px,6vw,36px);font-weight:1000;line-height:1.35}'+
 '@media(max-width:560px){.famGrid{grid-template-columns:1fr}.famCard{padding:15px}}';
 document.head.appendChild(st);
 ['familyPanel','realCard','timeUp'].forEach(function(id){
  var d=document.createElement('div');d.id=id;d.setAttribute('role','dialog');
  d.setAttribute('aria-modal','true');document.body.appendChild(d);
  d.addEventListener('pointerdown',function(e){e.stopPropagation()});
  d.addEventListener('click',function(e){e.stopPropagation()})});
}
function ctx(){return hooks.context?hooks.context():
 {diamonds:0,age:5,mission:0}}
function reportHTML(){
 var c=ctx(),x=t();
 var deeds=S.report.slice(-12).reverse().map(function(r){
  return '💛 '+esc(r.deed||'')+'<br><small>'+esc(r.date||'')+
   (r.shared?' · 👧👦 '+x.shared:'')+'</small>'}).join('<br>');
 var learned=[...new Set(S.report.map(function(r){return r.mission}))]
  .map(function(i){return VALUES[i]?pick(VALUES[i]):''}).filter(Boolean)
  .map(function(v){return '⭐ '+esc(v)}).join('<br>');
 return '<div class="famGrid">'+
 '<div class="famBox">⏰ '+x.today+'<br><b>'+fmt(todaySeconds())+'</b></div>'+
 '<div class="famBox">💎 '+x.diamonds+'<br><b>'+(c.diamonds|0)+'</b></div>'+
 '<div class="famBox">📖 '+x.chapter+' '+(chapterFor(c.mission)+1)+
 '<br><b>'+esc(pick(CHAPTERS[chapterFor(c.mission)]))+'</b></div>'+
 '<div class="famBox">🏡 '+x.home+' · '+x.level+' '+(homeLevelFor(c.mission)+1)+
 '<br><b>'+esc(pick(HOME[homeLevelFor(c.mission)]))+'</b></div></div>'+
 '<h3>'+x.deeds+' ('+S.report.length+')</h3><div class="famList">'+
 (deeds||x.noDeeds)+'</div>'+
 (learned?'<h3>'+x.learned+'</h3><div class="famList">'+learned+'</div>':'')+
 '<div class="famRow">🏠 '+x.realDone+': <b>'+S.realDone.length+'</b> · ⏰ '+
 x.totalTime+': <b>'+fmt(S.playTotal)+'</b></div>'}
function pinGateHTML(next){
 var x=t();return '<div class="famCard" dir="'+(lang()==='he'?'rtl':'ltr')+
 '"><div style="font-size:44px">👨‍👩‍👧</div><h2>'+x.pinEnter+'</h2>'+
 '<div class="famRow"><input id="famPinInput" inputmode="numeric" '+
 'autocomplete="off" maxlength="4" type="password" aria-label="'+x.pin+'"></div>'+
 '<div id="famPinErr" style="color:#c62828;font-weight:950"></div>'+
 '<div class="famRow"><button class="famBtn" id="famPinOk">'+x.unlock+
 '</button><button class="famBtn2" id="famPinCancel">'+x.close+'</button></div></div>'}
function askPin(done){
 ensureUI();var p=document.getElementById('familyPanel');
 if(!needPin()){done();return}
 panelOpen=true;if(hooks.onPause)hooks.onPause(true);
 p.innerHTML=pinGateHTML();p.classList.add('show');
 var inp=document.getElementById('famPinInput');inp.focus();
 document.getElementById('famPinOk').onclick=function(){
  if(verifyPin(inp.value)){p.classList.remove('show');panelOpen=false;done()}
  else document.getElementById('famPinErr').textContent=t().pinWrong};
 document.getElementById('famPinCancel').onclick=closePanel}
function closePanel(){var p=document.getElementById('familyPanel');
 if(p)p.classList.remove('show');panelOpen=false;
 if(hooks.onPause)hooks.onPause(false)}
function openPanel(){
 ensureUI();askPin(function(){
  panelOpen=true;if(hooks.onPause)hooks.onPause(true);
  var x=t(),c=ctx(),p=document.getElementById('familyPanel');
  var ages=[5,7,9,10,11,12,13,15,16,18].map(function(a){
   return '<option value="'+a+'"'+(a===c.age?' selected':'')+'>'+a+'</option>'}).join('');
  var langs=LANGS.map(function(l){var names={he:'עברית',en:'English',
   fr:'Français',es:'Español',zh:'中文简体',tw:'繁體中文'};
   return '<option value="'+l+'"'+(l===lang()?' selected':'')+'>'+names[l]+'</option>'}).join('');
  var limits=[0,10,15,20,30,45,60].map(function(m){
   return '<option value="'+m+'"'+(m===S.timeLimit?' selected':'')+'>'+
   (m?m+' '+x.minutes:x.noLimit)+'</option>'}).join('');
  var real=S.realPending>=0&&REAL[S.realPending]?
   '<div class="famSafe">🏠 '+esc(pick(REAL[S.realPending]))+
   '<div class="famRow"><button class="famBtn" id="famRealConfirm">'+
   x.parentConfirm+' 💎+20</button></div></div>':'';
  p.innerHTML='<div class="famCard" dir="'+(lang()==='he'?'rtl':'ltr')+'">'+
  '<h2>'+x.parents+'</h2><div class="famSafe">'+x.safetyLong+'</div>'+real+
  '<h3>'+x.report+'</h3>'+reportHTML()+
  '<div class="famRow"><button class="famBtn2" id="famCopy">'+x.copyReport+'</button></div>'+
  '<h3>'+x.controls+'</h3>'+
  '<div class="famRow"><label>⏰ '+x.timeLimit+' <select id="famLimit">'+limits+'</select></label></div>'+
  '<div class="famRow"><label>🎂 '+x.age+' <select id="famAge">'+ages+'</select></label>'+
  '<label><input type="checkbox" id="famAgeLock"'+(S.ageLock?' checked':'')+'> '+x.lockAge+'</label></div>'+
  '<div class="famRow"><label>🌐 '+x.language+' <select id="famLang">'+langs+'</select></label>'+
  '<label><input type="checkbox" id="famLangLock"'+(S.langLock?' checked':'')+'> '+x.lockLang+'</label></div>'+
  '<div class="famRow"><label><input type="checkbox" id="famVoice"'+(S.voice?' checked':'')+'> '+x.voice+'</label>'+
  '<label><input type="checkbox" id="famSibling"'+(S.sibling?' checked':'')+'> '+x.sibling+'</label></div>'+
  '<div class="famRow">🔐 '+(S.pin?x.pinSet:x.pin)+
  ' <input id="famNewPin" inputmode="numeric" maxlength="4" type="password" autocomplete="off">'+
  '<button class="famBtn2" id="famPinSave">'+(S.pin?x.pinChange:x.pinNew)+'</button>'+
  (S.pin?'<button class="famBtn2" id="famPinRemove">'+x.pinOff+'</button>':'')+'</div>'+
  '<div class="famRow"><button class="famBtn" id="famClose">'+x.close+'</button></div></div>';
  p.classList.add('show');
  var changed=function(){save();if(hooks.onSettings)hooks.onSettings()};
  document.getElementById('famLimit').onchange=function(e){
   S.timeLimit=+e.target.value;changed()};
  document.getElementById('famAge').onchange=function(e){
   if(hooks.setAge)hooks.setAge(+e.target.value);setTimeout(openPanel,60)};
  document.getElementById('famLang').onchange=function(e){
   if(hooks.setLang)hooks.setLang(e.target.value);setTimeout(openPanel,60)};
  document.getElementById('famAgeLock').onchange=function(e){
   S.ageLock=e.target.checked;changed()};
  document.getElementById('famLangLock').onchange=function(e){
   S.langLock=e.target.checked;changed()};
  document.getElementById('famVoice').onchange=function(e){
   S.voice=e.target.checked;changed()};
  document.getElementById('famSibling').onchange=function(e){
   S.sibling=e.target.checked;changed()};
  document.getElementById('famPinSave').onclick=function(){
   var v=document.getElementById('famNewPin').value;
   if(/^\d{4}$/.test(v)){S.pin=hash(v);unlockedUntil=Date.now()+5*60*1000;
    changed();openPanel()}};
  var rm=document.getElementById('famPinRemove');
  if(rm)rm.onclick=function(){S.pin='';changed();openPanel()};
  var rc=document.getElementById('famRealConfirm');
  if(rc)rc.onclick=function(){closePanel();confirmReal()};
  document.getElementById('famCopy').onclick=function(){
   var txt=document.querySelector('#familyPanel .famCard').innerText;
   if(navigator.clipboard)navigator.clipboard.writeText(txt);
   this.textContent='✅ '+t().copied};
  document.getElementById('famClose').onclick=closePanel})}
function confirmReal(){
 if(S.realPending<0)return;
 askPin(function(){
  var idx=S.realPending;S.realPending=-1;
  if(!S.realDone.includes(idx))S.realDone.push(idx);save();
  hideReal();
  if(hooks.onRealConfirmed)hooks.onRealConfirmed(idx,20)})}
function showReal(){
 ensureUI();if(S.realPending<0||!REAL[S.realPending])return;
 var x=t(),el=document.getElementById('realCard');
 el.innerHTML='<div class="famCard" dir="'+(lang()==='he'?'rtl':'ltr')+'">'+
 '<div style="font-size:52px">🏠💛</div><h2>'+x.realTitle+'</h2>'+
 '<div class="famBig">'+esc(pick(REAL[S.realPending]))+'</div>'+
 '<p style="font-weight:900">'+x.realSub+' · 💎 +20 '+x.bigDiamond+'</p>'+
 '<div class="famRow"><button class="famBtn" id="realYes">'+x.parentConfirm+
 '</button><button class="famBtn2" id="realLater">'+x.later+'</button></div></div>';
 el.classList.add('show');if(hooks.onPause)hooks.onPause(true);
 document.getElementById('realYes').onclick=confirmReal;
 document.getElementById('realLater').onclick=function(){hideReal()}}
function hideReal(){var el=document.getElementById('realCard');
 if(el)el.classList.remove('show');if(hooks.onPause)hooks.onPause(false)}
function showTimeUp(){
 ensureUI();var x=t(),el=document.getElementById('timeUp');
 el.innerHTML='<div class="famCard" dir="'+(lang()==='he'?'rtl':'ltr')+'">'+
 '<div style="font-size:56px">🌙💛</div><h2>'+x.timeUp+'</h2>'+
 '<p class="famBig">'+x.timeUpSub+'</p>'+reportHTML()+
 '<div class="famRow"><button class="famBtn" id="timeExtend">'+x.extend+
 '</button><button class="famBtn2" id="timeExit">'+x.exit+'</button></div></div>';
 el.classList.add('show');if(hooks.onPause)hooks.onPause(true);
 document.getElementById('timeExtend').onclick=function(){
  askPin(function(){S.extendUntil=Date.now()+10*60*1000;save();
   el.classList.remove('show');if(hooks.onPause)hooks.onPause(false);
   if(hooks.onExtend)hooks.onExtend()})};
 document.getElementById('timeExit').onclick=function(){
  el.classList.remove('show');if(hooks.onPause)hooks.onPause(false);
  if(hooks.onExit)hooks.onExit()}}
window.OrHaLevFamily={
 L:L,REAL:REAL,VALUES:VALUES,CHAPTERS:CHAPTERS,HOME:HOME,
 get:function(){return S},t:t,lang:lang,pick:pick,fmt:fmt,
 safety:function(){return t().safety},
 chapterFor:chapterFor,homeLevelFor:homeLevelFor,
 chapterName:function(m){return pick(CHAPTERS[chapterFor(m)])},
 homeName:function(m){return pick(HOME[homeLevelFor(m)])},
 setHooks:function(h){hooks=Object.assign({},hooks,h)},
 openPanel:openPanel,closePanel:closePanel,askPin:askPin,
 showReal:showReal,hideReal:hideReal,showTimeUp:showTimeUp,
 isPanelOpen:function(){return panelOpen},
 recordMission:function(idx,deed,shared){
  S.report.push({mission:idx,deed:deed,shared:!!shared,
   date:new Date().toLocaleDateString(lang()==='he'?'he-IL':lang())});
  if(shared)S.sharedMissions++;
  if(!S.realDone.includes(idx))S.realPending=idx;save()},
 confirmReal:confirmReal,
 addPlaySecond:function(){
  var k=todayKey();S.playByDay[k]=(S.playByDay[k]||0)+1;S.playTotal++;
  if(S.playTotal%10===0)save()},
 todaySeconds:todaySeconds,
 timeLeft:function(){
  if(!S.timeLimit)return Infinity;
  if(Date.now()<S.extendUntil)
   return Math.ceil((S.extendUntil-Date.now())/1000);
  return S.timeLimit*60-todaySeconds()},
 resetFamilyProgress:function(){
  S.report=[];S.realPending=-1;S.realDone=[];S.sharedMissions=0;save()},
 speak:function(text,opts){opts=opts||{};
  if(!S.voice||!('speechSynthesis' in window)||!text)return false;
  try{speechSynthesis.cancel();
   var u=new SpeechSynthesisUtterance(text);
   var codes={he:'he-IL',en:'en-US',fr:'fr-FR',es:'es-ES',
    zh:'zh-CN',tw:'zh-TW'};
   u.lang=codes[lang()]||'he-IL';u.rate=opts.rate||.92;u.pitch=opts.pitch||1.05;if(opts.onend){u.onend=opts.onend;u.onerror=opts.onend}
   var voices=speechSynthesis.getVoices()||[];
   var v=voices.find(function(v){return v.lang&&
    v.lang.toLowerCase().startsWith(u.lang.slice(0,2))});
   if(v)u.voice=v;speechSynthesis.speak(u);return true}catch(e){return false}},
 stopSpeak:function(){try{speechSynthesis.cancel()}catch(e){}}
};
})();
