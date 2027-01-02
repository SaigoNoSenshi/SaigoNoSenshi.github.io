// Runs inside GitHub Actions only. Reads ELEVENLABS_API_KEY from the environment and never prints it.
// request.json decides the job: "probe" lists models and voices and spends nothing; "speak" records the given lines.
import fs from'fs';const K=process.env.ELEVENLABS_API_KEY;if(!K){console.log('ELEVENLABS_API_KEY is not set for this repository');process.exit(1)}
const D=new URL('.',import.meta.url).pathname,R=JSON.parse(fs.readFileSync(D+'request.json','utf8')),O='out/';fs.mkdirSync(O,{recursive:true});
const api=async(path,body)=>{const r=await fetch('https://api.elevenlabs.io'+path,{method:body?'POST':'GET',headers:{'xi-api-key':K,...(body?{'content-type':'application/json'}:{})},body:body?JSON.stringify(body):undefined});if(!r.ok)return{err:r.status+' '+(await r.text()).slice(0,300)};return(r.headers.get('content-type')||'').includes('json')?r.json():{audio:Buffer.from(await r.arrayBuffer())}};
const rep={mode:R.mode};
const slim=v=>({id:v.voice_id,own:v.public_owner_id,n:v.name,g:v.gender||v.labels?.gender,age:v.age||v.labels?.age,acc:v.accent||v.labels?.accent,use:v.use_case||v.labels?.use_case,d:(v.description||v.labels?.description||'').slice(0,160),free:v.free_users_allowed,cat:v.category});
if(R.mode=='probe'){
 const s=await api('/v1/user/subscription');rep.plan=s.err||{tier:s.tier,used:s.character_count,limit:s.character_limit};
 const m=await api('/v1/models');rep.models=m.err||m.map(x=>[x.model_id,x.can_do_text_to_speech]);
 const v=await api('/v2/voices?page_size=100');rep.voices=v.err||v.voices.map(slim);
 rep.shared={};for(const[k,q]of Object.entries(R.shared)){const a=await api('/v1/shared-voices?page_size=30&'+q);rep.shared[k]=a.err||a.voices.map(slim)}
}else if(R.mode=='sound'){// effects and music from text
 rep.lines=[];let sec=0,bad=0;const s0=await api('/v1/user/subscription');const Q=R.lines.filter(l=>(sec+=l.d)<=R.maxSeconds);const work=async()=>{while(Q.length&&bad<12){const l=Q.shift();let a;for(let i=0;i<5;i++){a=l.music?await api('/v1/music?output_format=mp3_44100_128',{prompt:l.t,music_length_ms:l.d*1000,model_id:'music_v2',force_instrumental:true}):await api('/v1/sound-generation?output_format=mp3_44100_128',{text:l.t,duration_seconds:l.d,prompt_influence:.45,loop:l.loop,model_id:R.model||'eleven_text_to_sound_v2'});if(!a.err||!/^(409|429|5)/.test(a.err))break;await new Promise(r=>setTimeout(r,5000*(i+1)))}if(a.audio)fs.writeFileSync(O+l.f+'.mp3',a.audio);else bad++;rep.lines.push([l.f,a.err||a.audio.length])}};await Promise.all([0,1,2].map(work));const s1=await api('/v1/user/subscription');rep.used=[s0.character_count,s1.character_count,s1.character_limit]
}else if(R.mode=='design'){// new voices from a description: three auditions each. Nothing is kept yet
 fs.mkdirSync(O+'design',{recursive:true});rep.design={};const u=await api('/v1/user/subscription');rep.fits=u.err||(u.character_limit-u.character_count)>R.need;rep.slots=u.err?0:Math.max(0,(u.voice_limit||0)-(u.voice_slots_used||0))>=R.who.length;
 const Q=[...R.who],work=async()=>{while(Q.length){const w=Q.shift();let a;for(let i=0;i<5;i++){a=await api('/v1/text-to-voice/design?output_format=mp3_44100_128',{voice_description:w.look,text:w.text,model_id:'eleven_ttv_v3',guidance_scale:w.guide??4,seed:w.seed??11});if(!a.err||!/^(409|429|5)/.test(a.err))break;await new Promise(r=>setTimeout(r,5000*(i+1)))}
  rep.design[w.id]=a.err||a.previews.map((p,i)=>{fs.writeFileSync(`${O}design/${w.id}_${i}.mp3`,Buffer.from(p.audio_base_64,'base64'));return p.generated_voice_id})}};await Promise.all([0,1].map(work))
}else if(R.mode=='keep'){// the chosen auditions become voices of the account
 rep.voices={};for(const w of R.who){const a=await api('/v1/text-to-voice',{voice_name:'Seventh Moon '+w.id,voice_description:w.look.slice(0,900),generated_voice_id:w.g});rep.voices[w.id]=a.err||a.voice_id}
}else{if(R.mode=='cast'){rep.voices={};for(const w of R.who){const a=await api('/v1/text-to-voice',{voice_name:'Seventh Moon '+w.id,voice_description:w.look.slice(0,900),generated_voice_id:w.g});rep.voices[w.id]=a.err||a.voice_id;if(!a.err)for(const l of R.lines)if(l.w===w.id)l.v=a.voice_id}R.lines=R.lines.filter(l=>l.v)}let n=0,bad=0;rep.lines=[];const Q=[];for(const l of R.lines){if((n+=l.t.length)>R.maxChars){rep.stopped='character limit for this run';break}Q.push(l)}
 const work=async()=>{while(Q.length&&bad<8){const l=Q.shift();let a;for(let i=0;i<5;i++){a=await api(`/v1/text-to-speech/${l.v}?output_format=mp3_44100_128`,{text:l.t,model_id:R.model,seed:l.seed??7,voice_settings:l.s||R.settings});if(!a.err||!/^(409|429|5)/.test(a.err))break;await new Promise(r=>setTimeout(r,4000*(i+1)))}
  if(a.audio)fs.writeFileSync(O+l.f+'.mp3',a.audio);else bad++;rep.lines.push([l.f,a.err||a.audio.length])}};
 await Promise.all([0,1,2,3].map(work));if(bad>=8)rep.stopped='too many errors';rep.chars=n}
fs.writeFileSync(O+'report.json',JSON.stringify(rep,null,1));console.log('done',R.mode,rep.stopped||'');
