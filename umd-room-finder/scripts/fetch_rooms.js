// Pull one day of 25Live bookings for a list of rooms.
// Run in a browser tab on https://25live.collegenet.com/pro/umd (guest access works, no sign-in).
// With Claude in Chrome, paste this into the javascript tool. It returns a JSON string
// that goes into the "rooms" key of rooms.json.
//
// Edit these two lines first:
//   IDS: 25Live location IDs. Find one in a room's URL:
//        https://25live.collegenet.com/pro/umd#!/home/location/<ID>/availability/daily
//   DAY: the date to check, as YYYYMMDD.
// Default IDS are five public ESJ classrooms: 0202, 0224, 1224, 2204, 2208.
const IDS=[2948,2951,2954,2956,2957], DAY='20260306'; const out=[];
for (const id of IDS){
  const j=await (await fetch(`/25live/data/umd/run/rm_reservations.json?space_id=${id}&start_dt=${DAY}T000000&end_dt=${DAY}T235959`,{credentials:'include'})).json();
  let a=j.space_reservations?.space_reservation||[]; if(!Array.isArray(a)) a=[a];
  const s=await (await fetch(`/25live/data/umd/run/space.json?space_id=${id}&scope=extended`,{credentials:'include'})).json();
  const sp=s.spaces.space; const seen=new Map();
  a.forEach(x=>{const k=x.reservation_start_dt.slice(11,16)+x.reservation_end_dt.slice(11,16)+(x.event?.event_title||'');
    if(!seen.has(k)) seen.set(k,[x.reservation_start_dt.slice(11,16),x.reservation_end_dt.slice(11,16),
      ((x.event?.event_name||'').split(' ').slice(0,2).join(' ')+' · '+(x.event?.event_title||'')).replace(/ · $/,'')]);});
  out.push({name:sp.space_name,id,cap:+sp.max_capacity,bookings:[...seen.values()].sort()});
}
JSON.stringify(out)
