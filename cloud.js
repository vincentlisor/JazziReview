const config=globalThis.JAZZI_CONFIG||{}, cloud={enabled:!!(config.url&&config.key),session:null,rankings:[],error:"",category:"Overall Ranking"};
const sessionKey="jazzi-cloud-session-"+config.url;
async function request(path,method="GET",body,auth=true){
 if(auth&&cloud.session?.expires_at&&cloud.session.expires_at*1000<Date.now()+30000)await refreshNow();
 const headers={apikey:config.key,"Content-Type":"application/json"};
 if(auth&&cloud.session?.access_token)headers.Authorization="Bearer "+cloud.session.access_token;
 const r=await fetch(config.url.replace(/\/$/,"")+path,{method,headers,...(body===undefined?{}:{body:JSON.stringify(body)})});
 const raw=await r.text();let data;try{data=JSON.parse(raw)}catch{data=raw}
 if(!r.ok)throw Error(data?.message||data?.msg||data?.error_description||"Cloud request failed ("+r.status+")");
 return data;
}
let refreshing=null;
async function refreshNow(){if(!refreshing)refreshing=request("/auth/v1/token?grant_type=refresh_token","POST",{refresh_token:cloud.session.refresh_token},false).then(storeSession).finally(()=>refreshing=null);await refreshing;}
function storeSession(s){if(!s.access_token||!s.refresh_token)throw Error("Invalid session returned");s.expires_at=s.expires_at||Math.floor(Date.now()/1000)+(s.expires_in||3600);cloud.session=s;localStorage.setItem(sessionKey,JSON.stringify(s))}
async function restoreSession(){if(!cloud.enabled)return;try{let s=JSON.parse(localStorage.getItem(sessionKey)||"null");if(!s)return;storeSession(await request("/auth/v1/token?grant_type=refresh_token","POST",{refresh_token:s.refresh_token},false));return true}catch(e){cloud.session=null;localStorage.removeItem(sessionKey);cloud.error=e.message}}
async function cloudLogin(name){
 if(!cloud.session)storeSession(await request("/auth/v1/signup","POST",{},false));
 const uid=cloud.session.user.id;
 const rows=await request("/rest/v1/profiles?id=eq."+uid+"&select=username,study_state");
 if(rows.length){state={...freshState(),...rows[0].study_state,name:rows[0].username};return}
 await request("/rest/v1/profiles","POST",{id:uid,username:name});
 state={...freshState(),name};
}
let syncTimer;
function scheduleCloudSave(){if(!cloud.enabled||!cloud.session||!state.name)return;clearTimeout(syncTimer);syncTimer=setTimeout(async()=>{try{await request("/rest/v1/profiles?id=eq."+cloud.session.user.id,"PATCH",{study_state:state});}catch(e){cloud.error=e.message}},800)}
async function rpc(name,args){return request("/rest/v1/rpc/"+name,"POST",args)}
async function loadRankings(){try{cloud.rankings=await rpc("get_rankings",{p_category:cloud.category});cloud.error=""}catch(e){cloud.error=e.message}if(page==="Leaderboard")render()}
async function selectRanking(v){cloud.category=v;await loadRankings()}
function leaderboardView(){if(!cloud.enabled)return '<h1>Leaderboard</h1><div class="card"><h2>Global rankings not connected</h2><p>Local points are practice-only. Cloud configuration is pending.</p></div>';const categories=["Overall Ranking","Weekly Ranking","Monthly Ranking","Easy Difficulty Ranking","Medium Difficulty Ranking","Hard Difficulty Ranking","Most Questions Answered","Highest Average Score"];let rows=cloud.rankings,me=rows.find(x=>x.is_me);return '<h1>Leaderboard</h1><div class="card"><label>Ranking category<select onchange="selectRanking(this.value)">'+categories.map(x=>'<option '+(x===cloud.category?'selected':'')+'>'+x+'</option>').join("")+'</select></label><p class="muted">'+escapeHTML(cloud.error||"Only server-graded examinations count.")+'</p><div class="grid">'+rows.slice(0,3).map((x,i)=>'<div class="card"><span class="pill">'+["Gold","Silver","Bronze"][i]+'</span><h2>'+escapeHTML(x.username)+'</h2><strong>'+x.points+' pts</strong></div>').join("")+'</div><h3>Your current ranking</h3><p>'+(me?'#'+me.rank+' · '+escapeHTML(me.username)+' · '+me.points+' points':'Complete a verified exam to enter the ranking.')+'</p><table><thead><tr><th>Rank</th><th>Username</th><th>Points</th><th>Quizzes</th><th>Average</th></tr></thead><tbody>'+rows.map(x=>'<tr><td>'+x.rank+'</td><td>'+escapeHTML(x.username)+'</td><td>'+x.points+'</td><td>'+x.quizzes+'</td><td>'+x.average+'%</td></tr>').join("")+'</tbody></table></div>'}
async function startCloudExam(count){if(!cloud.session)throw Error("Sign in first.");let ts=await request("/rest/v1/topics?title=eq."+encodeURIComponent(topic.title)+"&select=id");if(!ts.length)throw Error("No published topic.");let x=await rpc("start_exam",{p_topic:ts[0].id,p_level:level,p_count:Math.min(count,130)});quiz={id:x.id,qs:x.questions.map(q=>({...q,options:q.options.length?q.options:null})),i:0,answers:{},flags:{},start:Date.now(),cloud:true};}
async function finishCloudExam(){let r=await rpc("finish_exam",{p_attempt:quiz.id,p_answers:quiz.answers});result={...r,topic:topic.title,level,verified:true};state.attempts.push({...result,details:undefined});quiz=null;render();}
async function initializeCloud(){if(!cloud.enabled)return;state=freshState();render();if(await restoreSession()){try{await cloudLogin(state.name);render()}catch(e){cloud.error=e.message;state.name="";render()}}else{state.name="";render()}}
