import { json, clean } from '../_lib/auth.js';
export async function onRequestPost({request,env}) {
  const origin=request.headers.get('Origin'); if(origin && origin!==new URL(request.url).origin) return json({error:'Origin not allowed'},403);
  if(!env.DB) return json({error:'RSVP storage is not configured'},503);
  if(!(request.headers.get('Content-Type')||'').toLowerCase().includes('application/json')) return json({error:'JSON required'},415);
  const raw=await request.text(); if(raw.length>12000) return json({error:'Request too large'},413);
  let body; try{body=JSON.parse(raw)}catch{return json({error:'Invalid JSON'},400)}
  if(clean(body.website,200)) return json({ok:true});
  const token=clean(body.guestToken,100), name=clean(body.name,120), attendance=clean(body.attendance,80), plusOne=clean(body.plusOne,80), dietary=clean(body.dietary,500), message=clean(body.message,1500), language=['fr','en','yue'].includes(body.language)?body.language:'fr';
  if(!token) return json({error:'Please open your personal invitation link before replying.'},400);
  if(name.length<2 || !attendance || !plusOne) return json({error:'Please complete all required fields.'},400);
  const guest=await env.DB.prepare('SELECT id, household_name, max_guests FROM guests WHERE token=?').bind(token).first();
  if(!guest) return json({error:'This invitation link is invalid. Please contact the couple.'},404);
  const attending=!/^(non|regretfully|好可惜)/i.test(attendance);
  const bringingPlus=/\+1|accompagn|多一位|bring/i.test(plusOne);
  const partySize=attending?(bringingPlus?2:1):0;
  if(partySize>guest.max_guests) return json({error:`This invitation is limited to ${guest.max_guests} guest(s).`},400);
  try {
    await env.DB.prepare(`INSERT INTO rsvps (name,attendance,plus_one,dietary,message,language,guest_token,guest_id) VALUES (?,?,?,?,?,?,?,?) ON CONFLICT(guest_id) DO UPDATE SET name=excluded.name,attendance=excluded.attendance,plus_one=excluded.plus_one,dietary=excluded.dietary,message=excluded.message,language=excluded.language,guest_token=excluded.guest_token,created_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')`).bind(name,attendance,plusOne,dietary,message,language,token,guest.id).run();
  } catch { return json({error:'Could not save RSVP. Please try again.'},500); }
  return json({ok:true},201);
}
