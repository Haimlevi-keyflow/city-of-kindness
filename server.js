'use strict';
const http=require('node:http');
const fs=require('node:fs');
const path=require('node:path');
const zlib=require('node:zlib');
const crypto=require('node:crypto');
const html=fs.readFileSync(path.join(__dirname,'index.html'));
const riggedHeroes=fs.readFileSync(path.join(__dirname,'rigged-heroes.js'));
const realmArt=fs.readFileSync(path.join(__dirname,'hero-realm.svg'));
const gallery=fs.readFileSync(path.join(__dirname,'heroes.html'));
const lab=fs.readFileSync(path.join(__dirname,'animation-lab.html'));
const cityV9=fs.readFileSync(path.join(__dirname,'city-v9.html'));
const workshop=fs.readFileSync(path.join(__dirname,'asset-workshop.js'));
const rig=Buffer.from(fs.readFileSync(path.join(__dirname,'assets','rig-test-cesiumman.glb.b64'),'utf8'),'base64');
if(rig.toString('ascii',0,4)!=='glTF'||rig.readUInt32LE(8)!==rig.length)throw new Error('Invalid rig asset');
// Pre-compress text assets once at startup: faster first load, less bandwidth on phones.
const gz=body=>zlib.gzipSync(body,{level:9});
const appIcon=Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#123a8f"/><stop offset=".55" stop-color="#7a3cff"/><stop offset="1" stop-color="#ff7a1c"/></linearGradient></defs><rect width="512" height="512" rx="96" fill="url(#g)"/><circle cx="256" cy="215" r="118" fill="#ffd23f"/><text x="256" y="262" font-size="150" text-anchor="middle">⚡</text><text x="256" y="420" font-family="Arial" font-weight="900" font-size="64" fill="#fff" text-anchor="middle">HEROES</text></svg>');
const manifest=Buffer.from(JSON.stringify({name:'WORLD HEROES — עולם הגיבורים',short_name:'WORLD HEROES',description:'Colorful hero city, arenas, jobs, vehicles and monsters for ages 6+ with parental guidance.',lang:'he',dir:'rtl',start_url:'/?source=pwa',scope:'/',display:'standalone',display_override:['window-controls-overlay','standalone','minimal-ui'],orientation:'any',background_color:'#101b35',theme_color:'#7a3cff',categories:['games','entertainment'],icons:[{src:'/icon.svg',sizes:'any',type:'image/svg+xml',purpose:'any'},{src:'/icon.svg',sizes:'512x512',type:'image/svg+xml',purpose:'maskable'},{src:'/hero-realm.svg',sizes:'any',type:'image/svg+xml',purpose:'any'}],shortcuts:[{name:'שחק בזירה',url:'/?play=arena',icons:[{src:'/icon.svg',sizes:'any'}]},{name:'עולם פתוח',url:'/?play=world',icons:[{src:'/icon.svg',sizes:'any'}]}]}));
const serviceWorker=Buffer.from("const C='world-heroes-v9.2.0';const CORE=['/','/manifest.webmanifest','/hero-realm.svg','/icon.svg','/rigged-heroes.js','/heroes'];self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.startsWith('/api/'))return;if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).then(r=>{const copy=r.clone();caches.open(C).then(c=>c.put('/',copy));return r}).catch(()=>caches.match('/')));return}e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(C).then(c=>c.put(e.request,copy))}return r})))});");
const assets={
 '/':{body:html,gzip:gz(html),type:'text/html; charset=utf-8',cache:'no-cache'},
 '/heroes':{body:gallery,gzip:gz(gallery),type:'text/html; charset=utf-8',cache:'no-cache'},
 '/animation-lab':{body:lab,gzip:gz(lab),type:'text/html; charset=utf-8',cache:'no-cache'},
 '/city-v9':{body:cityV9,gzip:gz(cityV9),type:'text/html; charset=utf-8',cache:'no-cache'},
 '/asset-workshop.js':{body:workshop,gzip:gz(workshop),type:'text/javascript; charset=utf-8',cache:'public, max-age=3600, stale-while-revalidate=86400'},
 '/rigged-heroes.js':{body:riggedHeroes,gzip:gz(riggedHeroes),type:'text/javascript; charset=utf-8',cache:'public, max-age=3600, stale-while-revalidate=86400'},
 '/manifest.webmanifest':{body:manifest,gzip:gz(manifest),type:'application/manifest+json; charset=utf-8',cache:'public, max-age=3600'},
 '/sw.js':{body:serviceWorker,gzip:gz(serviceWorker),type:'text/javascript; charset=utf-8',cache:'no-cache'},
 '/icon.svg':{body:appIcon,gzip:gz(appIcon),type:'image/svg+xml; charset=utf-8',cache:'public, max-age=86400'},
 '/hero-realm.svg':{body:realmArt,gzip:gz(realmArt),type:'image/svg+xml; charset=utf-8',cache:'public, max-age=86400, stale-while-revalidate=604800'},
 '/assets/rig-test.glb':{body:rig,gzip:null,type:'model/gltf-binary',cache:'public, max-age=86400, stale-while-revalidate=604800'}
};

// v6.1 Fab neon kit GLBs (lazy-loaded by client, cached long)
try{for(const f of fs.readdirSync(path.join(__dirname,'assets','neon'))){if(f.endsWith('.glb'))assets['/assets/neon/'+f]={body:fs.readFileSync(path.join(__dirname,'assets','neon',f)),gzip:null,type:'model/gltf-binary',cache:'public, max-age=604800, stale-while-revalidate=2592000'}}}catch(e){console.warn('Neon assets unavailable',e.message)}
// v9.2 GLB path runtime fix: live repo may hold legacy Fab filenames while client asks new names (and vice versa) — alias both ways, never 404 a known part
const NEON_ALIAS92={signboard_1:'signboard',signboard_2:'signboard',signboard_3:'signboard',buildparts_wallwindow_400x400:'buildparts_wallwindow',buildparts_wall_400x400:'buildparts_wall',buildparts_roof_800x800:'buildparts_roof',buildparts_balcony_2:'buildparts_balcony',buildparts_arch_600x300_1:'buildparts_arch',scificrate_1:'scificrate',trashcontainer:'trashbin',streetsign_1:'roadsign',foodmachine:'vendingmachine',tower:'buildparts_wallwindow',vehicle_1:'scificrate',vehicle_2:'scificrate',vehicle_6:'scificrate'};
for(const [want,legacy] of Object.entries(NEON_ALIAS92)){const a='/assets/neon/'+want+'.glb',b='/assets/neon/'+legacy+'.glb';if(!assets[a]&&assets[b])assets[a]=assets[b];if(!assets[b]&&assets[a])assets[b]=assets[a]}

// ---- Admin (owner only) ----
// Activated ONLY by a secret the owner sets himself in the hosting environment:
//   ADMIN_EMAIL=<developer email> + ADMIN_PASSWORD_HASH=scrypt:<saltHex>:<hashHex>
//   (generate hash locally: node -e "const c=require('crypto');const s=c.randomBytes(16);console.log('scrypt:'+s.toString('hex')+':'+c.scryptSync(process.argv[1],s,64).toString('hex'))" 'YOUR_PASSWORD')
//   or ADMIN_TOKEN=<long random secret> as fallback (compared in constant time).
//   Legacy sha256:<hex> hashes still accepted.
// No password is ever stored in code, ZIP or chat. Without env, admin is disabled.
const adminSessions=new Map(); // token -> expiry epoch ms
const adminAttempts=new Map(); // ip -> {count, until}
const ADMIN_SESSION_MS=30*60*1000;
function adminEnabled(){return Boolean(process.env.ADMIN_TOKEN||process.env.ADMIN_PASSWORD_HASH);}
function safeEqual(a,b){const ba=Buffer.from(String(a)),bb=Buffer.from(String(b));return ba.length===bb.length&&crypto.timingSafeEqual(ba,bb);}
function adminPasswordOk(password,email){
 if(typeof password!=='string'||!password||password.length>256)return false;
 const expectedEmail=(process.env.ADMIN_EMAIL||'').trim().toLowerCase();
 if(expectedEmail&&String(email||'').trim().toLowerCase()!==expectedEmail)return false;
 const hashEnv=process.env.ADMIN_PASSWORD_HASH;
 if(hashEnv&&hashEnv.startsWith('scrypt:')){const parts=hashEnv.split(':');if(parts.length!==3)return false;try{const derived=crypto.scryptSync(password,Buffer.from(parts[1],'hex'),64);const expected=Buffer.from(parts[2],'hex');return derived.length===expected.length&&crypto.timingSafeEqual(derived,expected);}catch{return false;}}
 if(hashEnv){const hex=hashEnv.startsWith('sha256:')?hashEnv.slice(7):hashEnv;const digest=crypto.createHash('sha256').update(password).digest('hex');return safeEqual(digest,hex.toLowerCase());}
 if(process.env.ADMIN_TOKEN)return safeEqual(password,process.env.ADMIN_TOKEN);
 return false;
}
function adminSession(req){
 const cookie=req.headers.cookie||'';
 const m=cookie.match(/(?:^|;\s*)wh_admin=([a-f0-9]{64})/);
 if(!m)return false;
 const expiry=adminSessions.get(m[1]);
 if(!expiry||expiry<Date.now()){adminSessions.delete(m[1]);return false;}
 return true;
}
function readJson(req){return new Promise((resolve,reject)=>{let size=0;const chunks=[];req.on('data',c=>{size+=c.length;if(size>16384){reject(new Error('too_large'));req.destroy();}else chunks.push(c)});req.on('end',()=>{try{resolve(chunks.length?JSON.parse(Buffer.concat(chunks).toString('utf8')):{})}catch{reject(new Error('bad_json'))}});req.on('error',reject);});}
function json(res,status,obj,extraHeaders={}){res.setHeader('Cache-Control','no-store');res.writeHead(status,{'Content-Type':'application/json',...extraHeaders});res.end(JSON.stringify(obj));}
const ADMIN_ACTIONS=new Set(['adjust','unlock','event','view','message','grant-weapons','grant-vehicles','grant-equipment','toggle']);
function filterAdminText(text){
 return String(text||'').slice(0,240)
  .replace(/https?:\/\/\S+/gi,'[link removed]')
  .replace(/[\w.+-]+@[\w-]+\.[\w.]+/g,'[contact removed]')
  .replace(/\+?\d[\d\s-]{7,}\d/g,'[number removed]')
  .trim();
}
async function handleAdmin(req,res,pathname){
 if(pathname==='/api/admin/status'&&req.method==='GET'){
  return json(res,200,{ok:true,enabled:adminEnabled(),authenticated:adminEnabled()&&adminSession(req),online:false});
 }
 if(!adminEnabled())return json(res,503,{ok:false,error:'admin_disabled',message:'Admin is disabled until the owner sets ADMIN_TOKEN or ADMIN_PASSWORD_HASH in the server environment.'});
 if(pathname==='/api/admin/login'&&req.method==='POST'){
  const ip=req.socket.remoteAddress||'unknown';const now=Date.now();
  const attempt=adminAttempts.get(ip);
  if(attempt&&attempt.until>now)return json(res,429,{ok:false,error:'too_many_attempts'});
  let body;try{body=await readJson(req)}catch{return json(res,400,{ok:false,error:'bad_request'});}
  if(!adminPasswordOk(body.password,body.email)){
   const count=(attempt&&attempt.until>now-10*60*1000?attempt.count:0)+1;
   adminAttempts.set(ip,{count,until:count>=5?now+10*60*1000:now});
   return json(res,401,{ok:false,error:'unauthorized'});
  }
  adminAttempts.delete(ip);
  const token=crypto.randomBytes(32).toString('hex');
  adminSessions.set(token,now+ADMIN_SESSION_MS);
  const secure=req.headers['x-forwarded-proto']==='https'?'; Secure':'';
  return json(res,200,{ok:true,authenticated:true,expiresInSeconds:ADMIN_SESSION_MS/1000},
   {'Set-Cookie':'wh_admin='+token+'; HttpOnly; SameSite=Strict; Path=/api/admin; Max-Age='+(ADMIN_SESSION_MS/1000)+secure});
 }
 if(pathname==='/api/admin/logout'&&req.method==='POST'){
  const m=(req.headers.cookie||'').match(/(?:^|;\s*)wh_admin=([a-f0-9]{64})/);
  if(m)adminSessions.delete(m[1]);
  return json(res,200,{ok:true},{'Set-Cookie':'wh_admin=; HttpOnly; SameSite=Strict; Path=/api/admin; Max-Age=0'});
 }
 if(pathname==='/api/admin/action'&&req.method==='POST'){
  if(!adminSession(req))return json(res,401,{ok:false,error:'unauthorized'});
  let body;try{body=await readJson(req)}catch{return json(res,400,{ok:false,error:'bad_request'});}
  if(!ADMIN_ACTIONS.has(body.type))return json(res,400,{ok:false,error:'unknown_action'});
  if(body.type==='adjust'){
   const clamp=v=>Number.isSafeInteger(v)?Math.max(-1000000,Math.min(1000000,v)):0;
   return json(res,200,{ok:true,type:'adjust',credits:clamp(body.credits),diamonds:clamp(body.diamonds),tokens:clamp(body.tokens)});
  }
  if(body.type==='message'){
   // Free text exists ONLY in authenticated admin/adult mode, filtered, never broadcast to children.
   return json(res,200,{ok:true,type:'message',text:filterAdminText(body.text),broadcast:false});
  }
  if(body.type==='grant-weapons')return json(res,200,{ok:true,type:body.type,weapons:['blaster','sling','frost','bow','lightning','boomerang','horn','fire','star','rainbow','laser','crystalBeam','chain','frostRay','rainbowLaser']});
  if(body.type==='grant-vehicles')return json(res,200,{ok:true,type:body.type,vehicles:['tank','helicopter']});
  if(body.type==='grant-equipment')return json(res,200,{ok:true,type:body.type,equipment:['gold','ice','midnight','dragonarmor','crown','helmet','starhelmet','sword','lightsword','shield','staff','axe','wings','cape','rainbowcape']});
  if(body.type==='toggle')return json(res,200,{ok:true,type:'toggle',key:['music','shop','maintenance'].includes(body.key)?body.key:'music',enabled:body.enabled===true});
  return json(res,200,{ok:true,type:body.type,event:typeof body.event==='string'?body.event.slice(0,40):undefined,enabled:body.enabled===true});
 }
 return json(res,404,{ok:false,error:'not_found'});
}

// ---- Payments (ready, disabled until owner configures provider in env) ----
// Owner sets ONLY in hosting environment, never in code/chat:
// PAYPAL_CLIENT_ID, PAYPAL_CHECKOUT_URL, STRIPE_PUBLISHABLE_KEY,
// STRIPE_CHECKOUT_URL, PAYMENT_WEBHOOK_SECRET, PAYMENT_RETURN_URL, PAYMENT_CANCEL_URL
// Card/PayPal details are entered ONLY on provider checkout page. No card fields here.
const TOKEN_PACKS={pack10:{usd:10,tokens:1000},pack20:{usd:20,tokens:2200},pack50:{usd:50,tokens:6000},pack100:{usd:100,tokens:13000}};
function paymentStatus(){return {paypal:Boolean(process.env.PAYPAL_CLIENT_ID&&process.env.PAYPAL_CLIENT_SECRET),paypalEnv:process.env.PAYPAL_ENV==='live'?'live':'sandbox',card:Boolean(process.env.STRIPE_PUBLISHABLE_KEY&&process.env.STRIPE_CHECKOUT_URL),webhook:Boolean(process.env.PAYPAL_WEBHOOK_ID||process.env.PAYMENT_WEBHOOK_SECRET)}}
const paypalReceipts=new Map(); // orderId -> receipt (idempotency + audit in this build)
function paypalBase(){return process.env.PAYPAL_ENV==='live'?'https://api-m.paypal.com':'https://api-m.sandbox.paypal.com'}
async function paypalToken(){
 const id=process.env.PAYPAL_CLIENT_ID,secret=process.env.PAYPAL_CLIENT_SECRET;
 if(!id||!secret)throw new Error('paypal_not_configured');
 const r=await fetch(paypalBase()+'/v1/oauth2/token',{method:'POST',headers:{Authorization:'Basic '+Buffer.from(id+':'+secret).toString('base64'),'Content-Type':'application/x-www-form-urlencoded'},body:'grant_type=client_credentials'});
 if(!r.ok)throw new Error('paypal_auth_failed');
 const j=await r.json();return j.access_token;
}
async function paypalApi(pathname,options={}){
 const token=await paypalToken();
 const r=await fetch(paypalBase()+pathname,{...options,headers:{Authorization:'Bearer '+token,'Content-Type':'application/json',...(options.headers||{})}});
 const j=await r.json().catch(()=>({}));
 if(!r.ok)throw Object.assign(new Error('paypal_api_failed'),{status:r.status,details:j});
 return j;
}
function readRaw(req){return new Promise((resolve,reject)=>{let size=0;const chunks=[];req.on('data',c=>{size+=c.length;if(size>65536){reject(new Error('too_large'));req.destroy();}else chunks.push(c)});req.on('end',()=>resolve(Buffer.concat(chunks)));req.on('error',reject);});}
async function handlePayments(req,res,pathname){
 if(pathname==='/api/payments/status'&&req.method==='GET')return json(res,200,{ok:true,providers:paymentStatus(),packs:TOKEN_PACKS,realMoneyEnabled:paymentStatus().paypal||paymentStatus().card});
 if(pathname==='/api/payments/checkout'&&req.method==='POST'){
  let body;try{body=await readJson(req)}catch{return json(res,400,{ok:false,error:'bad_request'});}
  const pack=TOKEN_PACKS[body.packId];
  if(!pack)return json(res,400,{ok:false,error:'unknown_pack'});
  if(body.parentConfirmed!==true)return json(res,403,{ok:false,error:'parental_gate_required',tokensGranted:0});
  const cap=Number(body.monthlyCapUsd)||0,spent=Number(body.spentThisMonthUsd)||0;
  if(cap>0&&spent+pack.usd>cap)return json(res,403,{ok:false,error:'monthly_cap',tokensGranted:0});
  const provider=body.provider==='paypal'?'paypal':'card',status=paymentStatus();
  if(!status[provider])return json(res,503,{ok:false,error:'provider_not_connected',mock:true,tokensGranted:0,message:'Payment provider is not connected yet. No charge was made.'});
  if(provider==='paypal'){
   try{
    const order=await paypalApi('/v2/checkout/orders',{method:'POST',headers:{'PayPal-Request-Id':'wh-'+body.packId+'-'+crypto.randomUUID()},body:JSON.stringify({intent:'CAPTURE',purchase_units:[{custom_id:body.packId,description:'WORLD HEROES '+pack.tokens+' tokens',amount:{currency_code:'USD',value:pack.usd.toFixed(2)}}],application_context:{brand_name:'WORLD HEROES',user_action:'PAY_NOW',return_url:process.env.PAYMENT_RETURN_URL||'https://world-heroes-l1gy.onrender.com/?paypal=return',cancel_url:process.env.PAYMENT_CANCEL_URL||'https://world-heroes-l1gy.onrender.com/?paypal=cancel'}})});
    const approve=(order.links||[]).find(l=>l.rel==='approve');
    return json(res,200,{ok:true,provider:'paypal',env:status.paypalEnv,orderId:order.id,checkoutUrl:approve?approve.href:null,tokensGranted:0,note:'Tokens grant only after verified capture/webhook.'});
   }catch(e){return json(res,502,{ok:false,error:'paypal_create_failed',tokensGranted:0});}
  }
  const base=provider==='paypal'?process.env.PAYPAL_CHECKOUT_URL:process.env.STRIPE_CHECKOUT_URL;
  let url;try{url=new URL(base)}catch{return json(res,503,{ok:false,error:'provider_misconfigured',tokensGranted:0});}
  url.searchParams.set('pack',body.packId);url.searchParams.set('amount_usd',String(pack.usd));
  if(process.env.PAYMENT_RETURN_URL)url.searchParams.set('return_url',process.env.PAYMENT_RETURN_URL);
  if(process.env.PAYMENT_CANCEL_URL)url.searchParams.set('cancel_url',process.env.PAYMENT_CANCEL_URL);
  return json(res,200,{ok:true,provider,checkoutUrl:url.toString(),tokensGranted:0,note:'Tokens grant only after verified provider webhook.'});
 }
 if(pathname==='/api/paypal/capture'&&req.method==='POST'){
  let body;try{body=await readJson(req)}catch{return json(res,400,{ok:false,error:'bad_request'});}
  if(body.parentConfirmed!==true)return json(res,403,{ok:false,error:'parental_gate_required',tokensGranted:0});
  if(!paymentStatus().paypal)return json(res,503,{ok:false,error:'provider_not_connected',tokensGranted:0});
  const orderId=String(body.orderId||'');
  if(!/^[A-Z0-9-]{8,64}$/i.test(orderId))return json(res,400,{ok:false,error:'bad_order_id',tokensGranted:0});
  if(paypalReceipts.has(orderId)){const old=paypalReceipts.get(orderId);return json(res,200,{ok:true,alreadyProcessed:true,receipt:old,tokensGranted:0});}
  try{
   const capture=await paypalApi('/v2/checkout/orders/'+encodeURIComponent(orderId)+'/capture',{method:'POST',headers:{'PayPal-Request-Id':'capture-'+orderId},body:'{}'});
   const unit=(capture.purchase_units||[])[0]||{},cap=((unit.payments||{}).captures||[])[0]||{};
   const pack=TOKEN_PACKS[unit.custom_id];
   const amount=Number(cap.amount&&cap.amount.value),currency=cap.amount&&cap.amount.currency_code;
   if(capture.status!=='COMPLETED'||cap.status!=='COMPLETED'||!pack||currency!=='USD'||Math.abs(amount-pack.usd)>.001)
    return json(res,409,{ok:false,error:'capture_not_verified',tokensGranted:0});
   const receipt={orderId,packId:unit.custom_id,tokens:pack.tokens,usd:pack.usd,captureId:cap.id,at:new Date().toISOString(),env:paymentStatus().paypalEnv};
   paypalReceipts.set(orderId,receipt);
   return json(res,200,{ok:true,verified:true,receipt,tokensGranted:pack.tokens});
  }catch(e){return json(res,502,{ok:false,error:'paypal_capture_failed',tokensGranted:0});}
 }
 if(pathname==='/api/paypal/webhook'&&req.method==='POST'){
  if(!process.env.PAYPAL_WEBHOOK_ID||!paymentStatus().paypal)return json(res,503,{ok:false,error:'webhook_not_configured',tokensGranted:0});
  const raw=await readRaw(req).catch(()=>null);if(!raw)return json(res,400,{ok:false,error:'bad_request'});
  let event;try{event=JSON.parse(raw.toString('utf8'))}catch{return json(res,400,{ok:false,error:'bad_json'});}
  try{
   const verify=await paypalApi('/v1/notifications/verify-webhook-signature',{method:'POST',body:JSON.stringify({auth_algo:req.headers['paypal-auth-algo'],cert_url:req.headers['paypal-cert-url'],transmission_id:req.headers['paypal-transmission-id'],transmission_sig:req.headers['paypal-transmission-sig'],transmission_time:req.headers['paypal-transmission-time'],webhook_id:process.env.PAYPAL_WEBHOOK_ID,webhook_event:event})});
   if(verify.verification_status!=='SUCCESS')return json(res,401,{ok:false,error:'bad_signature',tokensGranted:0});
  }catch(e){return json(res,502,{ok:false,error:'webhook_verify_failed',tokensGranted:0});}
  if(event.event_type==='PAYMENT.CAPTURE.REFUNDED'||event.event_type==='PAYMENT.CAPTURE.REVERSED')
   return json(res,200,{ok:true,verified:true,refund:true,action:'admin_review_revoke_tokens',tokensGranted:0});
  return json(res,200,{ok:true,verified:true,eventType:event.event_type||null,tokensGranted:0,note:'Capture endpoint grants after verified capture; webhook is audit/refund signal.'});
 }
 if(pathname==='/api/payments/webhook'&&req.method==='POST'){
  const secret=process.env.PAYMENT_WEBHOOK_SECRET;
  if(!secret)return json(res,503,{ok:false,error:'webhook_not_configured',tokensGranted:0});
  const raw=await readRaw(req).catch(()=>null);if(!raw)return json(res,400,{ok:false,error:'bad_request'});
  const expected=crypto.createHmac('sha256',secret).update(raw).digest('hex');
  const given=String(req.headers['x-wh-signature']||'');
  if(!safeEqual(given,expected))return json(res,401,{ok:false,error:'bad_signature',tokensGranted:0});
  let event;try{event=JSON.parse(raw.toString('utf8'))}catch{return json(res,400,{ok:false,error:'bad_json'});}
  const pack=TOKEN_PACKS[event.packId];
  if(event.type!=='checkout.completed'||!pack)return json(res,200,{ok:true,ignored:true,tokensGranted:0});
  // No account database in this build: verified event is acknowledged for owner
  // fulfilment/admin grant. Never grant from client/mock checkout alone.
  return json(res,200,{ok:true,verified:true,packId:event.packId,tokens:pack.tokens,fulfilment:'admin_grant_required'});
 }
 return json(res,404,{ok:false,error:'not_found'});
}

function handler(req,res){
 const pathname=new URL(req.url,'http://localhost').pathname;
 res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Referrer-Policy','no-referrer');res.setHeader('X-Frame-Options','DENY');
 if(req.method==='GET'&&pathname==='/healthz'){res.setHeader('Cache-Control','no-store');res.writeHead(200,{'Content-Type':'application/json'});return res.end(JSON.stringify({ok:true,version:'9.2',online:false}));}
 // Safety gate: children's online multiplayer stays OFF until authentication,
 // parental consent and moderation exist. Every room request is refused.
 if(pathname.startsWith('/api/admin/')){handleAdmin(req,res,pathname).catch(()=>{if(!res.headersSent)json(res,500,{ok:false,error:'server_error'});});return;}
 if(pathname.startsWith('/api/payments/')||pathname.startsWith('/api/paypal/')){handlePayments(req,res,pathname).catch(()=>{if(!res.headersSent)json(res,500,{ok:false,error:'server_error'});});return;}
 if(pathname==='/api/room'||pathname.startsWith('/api/room/')){res.setHeader('Cache-Control','no-store');res.writeHead(503,{'Content-Type':'application/json'});return res.end(JSON.stringify({ok:false,error:'online_disabled'}));}
 const asset=assets[pathname];
 if(asset&&(req.method==='GET'||req.method==='HEAD')){
  const useGzip=asset.gzip&&/\bgzip\b/.test(req.headers['accept-encoding']||'');
  const body=useGzip?asset.gzip:asset.body;
  res.setHeader('Cache-Control',asset.cache);
  if(asset.gzip)res.setHeader('Vary','Accept-Encoding');
  if(useGzip)res.setHeader('Content-Encoding','gzip');
  res.writeHead(200,{'Content-Type':asset.type,'Content-Length':body.length});
  return res.end(req.method==='HEAD'?undefined:body);
 }
 res.setHeader('Cache-Control','no-store');
 res.writeHead(404,{'Content-Type':'text/plain'});res.end('Not found');
}
if(require.main===module){const server=http.createServer(handler);server.requestTimeout=10000;server.listen(Number(process.env.PORT)||10000,'0.0.0.0',()=>console.log('WORLD HEROES 9.2 ready'));process.on('SIGTERM',()=>server.close(()=>process.exit(0)));}
module.exports={handler};
