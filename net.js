/* 실시간 통신 (DB 테이블 없이 Supabase Realtime Broadcast만 사용)
   채널 구성
   - ROOM          : 사회자 → 모두   (진행 상태)
   - ROOM-host     : 참가자 → 사회자 (입장·답변)
   - ROOM-screen   : 사회자 → 스크린 (입장명단·응답수·정답분포·순위)
   - ROOM-p-<id>   : 사회자 → 참가자 1명 (답변 접수 확인·내 순위) */
const sb = supabase.createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_KEY);
const CH = {};
function chan(name){ if(!CH[name]) CH[name]=sb.channel(CONFIG.ROOM+name,{config:{broadcast:{self:false,ack:true}}}); return CH[name]; }
function listen(name, handlers, onReady){
  const c=chan(name);
  Object.entries(handlers).forEach(([ev,fn])=>c.on('broadcast',{event:ev},m=>fn(m.payload||{})));
  c.subscribe(st=>{ if(name==='') setConn(st==='SUBSCRIBED'); if(st==='SUBSCRIBED'&&onReady) onReady(); });
  return c;
}
async function send(name, ev, payload){
  const c=chan(name);
  try{
    if(c.state!=='joined' && typeof c.httpSend==='function') return await c.httpSend(ev,payload);
    return await c.send({type:'broadcast',event:ev,payload});
  }catch(e){ console.warn('send fail',e); return 'error'; }
}
function setConn(on){ const e=$('conn'); if(e){ e.textContent=on?'● 연결됨':'● 연결 중…'; e.style.color=on?'#3ddc84':'#ff8a98'; } }
