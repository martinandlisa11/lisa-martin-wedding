const COOKIE = 'ml_admin';
const enc = new TextEncoder();
function b64(bytes) { return btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''); }
function unb64(s) { s=s.replace(/-/g,'+').replace(/_/g,'/'); return Uint8Array.from(atob(s+'='.repeat((4-s.length%4)%4)), c=>c.charCodeAt(0)); }
async function sign(value, secret) { const key=await crypto.subtle.importKey('raw',enc.encode(secret),{name:'HMAC',hash:'SHA-256'},false,['sign']); return b64(await crypto.subtle.sign('HMAC',key,enc.encode(value))); }
export async function makeSession(secret) { const payload=b64(enc.encode(JSON.stringify({exp:Date.now()+8*60*60*1000, nonce:crypto.randomUUID()}))); return payload+'.'+await sign(payload,secret); }
export async function isAdmin(request, env) { const cookie=(request.headers.get('Cookie')||'').split(';').map(x=>x.trim()).find(x=>x.startsWith(COOKIE+'=')); if(!cookie||!env.ADMIN_SESSION_SECRET) return false; const value=decodeURIComponent(cookie.slice(COOKIE.length+1)); const [payload,sig]=value.split('.'); if(!payload||!sig) return false; const expected=await sign(payload,env.ADMIN_SESSION_SECRET); if(sig.length!==expected.length) return false; let diff=0; for(let i=0;i<sig.length;i++) diff|=sig.charCodeAt(i)^expected.charCodeAt(i); if(diff) return false; try { const data=JSON.parse(new TextDecoder().decode(unb64(payload))); return data.exp>Date.now(); } catch { return false; } }
export function sessionCookie(value, secure=true) { return `${COOKIE}=${encodeURIComponent(value)}; Path=/; HttpOnly; SameSite=Strict; Max-Age=28800${secure?'; Secure':''}`; }
export function clearCookie() { return `${COOKIE}=; Path=/; HttpOnly; SameSite=Strict; Secure; Max-Age=0`; }
export function json(data,status=200,headers={}) { return new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff',...headers}}); }
export function clean(v,max=160) { return String(v??'').replace(/[\u0000-\u001F\u007F]/g,' ').trim().slice(0,max); }
