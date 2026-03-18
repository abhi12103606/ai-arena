// ============================================================
// AI ARENA — Multi-Model AI Comparison Engine
// Built-in (always free): Groq LLaMA, Mistral
// User keys (Extend Arsenal): All others
// ============================================================

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

const PROVIDERS = [
  // ── BUILT-IN (always work, owner pays via CF secrets) ──
  {
    id:"groq-llama", name:"LLaMA 3.3 70B", company:"Groq", color:"#FF3D71",
    model:"llama-3.3-70b-versatile", tier:"builtin", envKey:"GROQ_API_KEY",
    req(p,k){return{url:"https://api.groq.com/openai/v1/chat/completions",
      headers:{Authorization:`Bearer ${k}`,"content-type":"application/json"},
      body:JSON.stringify({model:this.model,max_tokens:1024,messages:[{role:"user",content:p}]})}},
    parse:d=>d?.choices?.[0]?.message?.content??null,
  },
  {
    id:"mistral", name:"Mistral Large", company:"Mistral AI", color:"#F59E0B",
    model:"mistral-large-latest", tier:"builtin", envKey:"MISTRAL_API_KEY",
    req(p,k){return{url:"https://api.mistral.ai/v1/chat/completions",
      headers:{Authorization:`Bearer ${k}`,"content-type":"application/json"},
      body:JSON.stringify({model:this.model,max_tokens:1024,messages:[{role:"user",content:p}]})}},
    parse:d=>d?.choices?.[0]?.message?.content??null,
  },

  // ── USER KEYS (shown in "Extend Your Arsenal") ──
  {
    id:"gpt4o", name:"GPT-4o", company:"OpenAI", color:"#10B981",
    model:"gpt-4o", tier:"user", envKey:"OPENAI_API_KEY",
    req(p,k){return{url:"https://api.openai.com/v1/chat/completions",
      headers:{Authorization:`Bearer ${k}`,"content-type":"application/json"},
      body:JSON.stringify({model:this.model,max_tokens:1024,messages:[{role:"user",content:p}]})}},
    parse:d=>d?.choices?.[0]?.message?.content??null,
  },
  {
    id:"gemini", name:"Gemini 2.0 Flash", company:"Google", color:"#3B82F6",
    model:"gemini-2.0-flash", tier:"user", envKey:"GEMINI_API_KEY",
    req(p,k){return{url:`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${k}`,
      headers:{"content-type":"application/json"},
      body:JSON.stringify({contents:[{parts:[{text:p}]}],generationConfig:{maxOutputTokens:1024}})}},
    parse:d=>d?.candidates?.[0]?.content?.parts?.[0]?.text??null,
  },
  {
    id:"claude", name:"Claude 3.5 Sonnet", company:"Anthropic", color:"#F97316",
    model:"claude-sonnet-4-5", tier:"user", envKey:"ANTHROPIC_API_KEY",
    req(p,k){return{url:"https://api.anthropic.com/v1/messages",
      headers:{"x-api-key":k,"anthropic-version":"2023-06-01","content-type":"application/json"},
      body:JSON.stringify({model:this.model,max_tokens:1024,messages:[{role:"user",content:p}]})}},
    parse:d=>d?.content?.[0]?.text??null,
  },
  {
    id:"grok", name:"Grok-2", company:"xAI", color:"#EF4444",
    model:"grok-2-1212", tier:"user", envKey:"XAI_API_KEY",
    req(p,k){return{url:"https://api.x.ai/v1/chat/completions",
      headers:{Authorization:`Bearer ${k}`,"content-type":"application/json"},
      body:JSON.stringify({model:this.model,max_tokens:1024,messages:[{role:"user",content:p}]})}},
    parse:d=>d?.choices?.[0]?.message?.content??null,
  },
  {
    id:"deepseek", name:"DeepSeek V3", company:"DeepSeek", color:"#6366F1",
    model:"deepseek-chat", tier:"user", envKey:"DEEPSEEK_API_KEY",
    req(p,k){return{url:"https://api.deepseek.com/chat/completions",
      headers:{Authorization:`Bearer ${k}`,"content-type":"application/json"},
      body:JSON.stringify({model:this.model,max_tokens:1024,messages:[{role:"user",content:p}]})}},
    parse:d=>d?.choices?.[0]?.message?.content??null,
  },
  {
    id:"together-qwen", name:"Qwen 2.5 72B", company:"Together AI", color:"#A855F7",
    model:"Qwen/Qwen2.5-72B-Instruct-Turbo", tier:"user", envKey:"TOGETHER_API_KEY",
    req(p,k){return{url:"https://api.together.xyz/v1/chat/completions",
      headers:{Authorization:`Bearer ${k}`,"content-type":"application/json"},
      body:JSON.stringify({model:this.model,max_tokens:1024,messages:[{role:"user",content:p}]})}},
    parse:d=>d?.choices?.[0]?.message?.content??null,
  },
  {
    id:"together-llama", name:"LLaMA 3.1 405B", company:"Meta", color:"#0EA5E9",
    model:"meta-llama/Meta-Llama-3.1-405B-Instruct-Turbo", tier:"user", envKey:"TOGETHER_API_KEY",
    req(p,k){return{url:"https://api.together.xyz/v1/chat/completions",
      headers:{Authorization:`Bearer ${k}`,"content-type":"application/json"},
      body:JSON.stringify({model:this.model,max_tokens:1024,messages:[{role:"user",content:p}]})}},
    parse:d=>d?.choices?.[0]?.message?.content??null,
  },
  {
    id:"perplexity", name:"Sonar Pro", company:"Perplexity", color:"#06B6D4",
    model:"sonar-pro", tier:"user", envKey:"PERPLEXITY_API_KEY",
    req(p,k){return{url:"https://api.perplexity.ai/chat/completions",
      headers:{Authorization:`Bearer ${k}`,"content-type":"application/json"},
      body:JSON.stringify({model:this.model,max_tokens:1024,messages:[{role:"user",content:p}]})}},
    parse:d=>d?.choices?.[0]?.message?.content??null,
  },
  {
    id:"cohere", name:"Command R+", company:"Cohere", color:"#22C55E",
    model:"command-r-plus", tier:"user", envKey:"COHERE_API_KEY",
    req(p,k){return{url:"https://api.cohere.com/v2/chat",
      headers:{Authorization:`Bearer ${k}`,"content-type":"application/json"},
      body:JSON.stringify({model:this.model,max_tokens:1024,messages:[{role:"user",content:p}]})}},
    parse:d=>d?.message?.content?.[0]?.text??null,
  },
  {
    id:"openrouter-gemma", name:"Gemma 3 27B", company:"Google", color:"#84CC16",
    model:"google/gemma-3-27b-it", tier:"user", envKey:"OPENROUTER_API_KEY",
    req(p,k){return{url:"https://openrouter.ai/api/v1/chat/completions",
      headers:{Authorization:`Bearer ${k}`,"content-type":"application/json","HTTP-Referer":"https://ai-arena.grandhiabhishek487.workers.dev"},
      body:JSON.stringify({model:this.model,max_tokens:1024,messages:[{role:"user",content:p}]})}},
    parse:d=>d?.choices?.[0]?.message?.content??null,
  },
];

function getKey(p,env,userKeys){ return p.tier==="builtin"?(env[p.envKey]??null):(userKeys?.[p.envKey]??null); }
function meta(p){ return {id:p.id,name:p.name,company:p.company,color:p.color,tier:p.tier}; }

async function callOne(provider,prompt,key){
  const t=Date.now();
  try{
    const {url,headers,body}=provider.req(prompt,key);
    const res=await fetch(url,{method:"POST",headers,body});
    const data=await res.json();
    if(!res.ok) return {...meta(provider),error:data?.error?.message??`HTTP ${res.status}`,latency:Date.now()-t};
    const text=provider.parse(data);
    if(!text) return {...meta(provider),error:"Empty response",latency:Date.now()-t};
    return {...meta(provider),response:text,latency:Date.now()-t};
  }catch(e){ return {...meta(provider),error:e.message,latency:Date.now()-t}; }
}

async function scoreAll(prompt,results,env){
  const key=env.GROQ_API_KEY;
  if(!key) return null;
  const good=results.filter(r=>r.response);
  if(good.length<2) return null;
  const formatted=good.map(r=>`[${r.id}] ${r.name}:\n${r.response}`).join("\n\n---\n\n");
  const msg=`User asked: "${prompt}"\n\nResponses:\n${formatted}\n\nScore each 1-10 on accuracy, clarity, helpfulness. Return ONLY JSON (no markdown):\n{"scores":{"<id>":{"accuracy":N,"clarity":N,"helpfulness":N},...},"best_id":"<id>","best_reason":"<one sentence>"}`;
  try{
    const res=await fetch("https://api.groq.com/openai/v1/chat/completions",{method:"POST",
      headers:{Authorization:`Bearer ${key}`,"content-type":"application/json"},
      body:JSON.stringify({model:"llama-3.3-70b-versatile",max_tokens:1024,messages:[
        {role:"system",content:"You are a response quality evaluator. Return only valid JSON, no markdown."},
        {role:"user",content:msg}]})});
    const data=await res.json();
    const text=data?.choices?.[0]?.message?.content?.trim();
    if(!text) return null;
    const clean=text.replace(/```json|```/g,"").trim();
    const parsed=JSON.parse(clean);
    const totals={};
    for(const [id,dims] of Object.entries(parsed.scores??{}))
      totals[id]=Math.round(((dims.accuracy+dims.clarity+dims.helpfulness)/3)*10)/10;
    return {...parsed,totals};
  }catch{return null;}
}

function jsonRes(data,status=200){
  return new Response(JSON.stringify(data),{status,headers:{...CORS,"content-type":"application/json"}});
}

export default {
  async fetch(request,env){
    if(request.method==="OPTIONS") return new Response(null,{headers:CORS});
    const url=new URL(request.url);
    if(url.pathname==="/health") return jsonRes({ok:true,providers:PROVIDERS.length});
    if(url.pathname==="/providers") return jsonRes(PROVIDERS.map(p=>({...meta(p),envKey:p.envKey})));
    if(url.pathname==="/query"&&request.method==="POST"){
      let body; try{body=await request.json();}catch{return jsonRes({error:"Bad JSON"},400);}
      const{prompt,providers:sel,userKeys={}}=body;
      if(!prompt?.trim()) return jsonRes({error:"prompt required"},400);
      const active=PROVIDERS.filter(p=>!sel?.length||sel.includes(p.id));
      const results=await Promise.all(active.map(p=>{
        const k=getKey(p,env,userKeys);
        if(!k) return Promise.resolve({...meta(p),skipped:true,reason:p.tier==="builtin"?"Not configured":"Add your API key to unlock"});
        return callOne(p,prompt,k);
      }));
      const scoring=await scoreAll(prompt,results,env);
      return jsonRes({results,scoring,timestamp:new Date().toISOString()});
    }
    return new Response(HTML,{headers:{...CORS,"content-type":"text/html;charset=UTF-8"}});
  }
};

const HTML=`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>AI Arena \u2014 Battle of Intelligence</title>
<link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Exo+2:wght@300;400;500;700&display=swap" rel="stylesheet">
<style>
:root{
  --void:#020408;--panel:rgba(5,20,45,0.85);
  --border:rgba(0,200,255,0.15);--border2:rgba(0,200,255,0.3);
  --cyan:#00C8FF;--cyan-glow:rgba(0,200,255,0.2);
  --magenta:#FF0080;--gold:#FFD700;
  --text:#C8E8FF;--muted:rgba(150,200,255,0.45);--r:8px;
}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{background:var(--void);color:var(--text);font-family:'Exo 2',sans-serif;min-height:100vh;overflow-x:hidden}
body::before{content:'';position:fixed;inset:0;z-index:0;
  background:radial-gradient(ellipse at 20% 20%,rgba(0,200,255,0.04) 0%,transparent 50%),
    radial-gradient(ellipse at 80% 80%,rgba(255,0,128,0.04) 0%,transparent 50%),
    radial-gradient(ellipse at 50% 50%,rgba(0,50,100,0.3) 0%,transparent 70%)}
body::after{content:'';position:fixed;inset:0;z-index:0;
  background-image:linear-gradient(rgba(0,200,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(0,200,255,0.03) 1px,transparent 1px);
  background-size:60px 60px;animation:gridDrift 20s linear infinite}
@keyframes gridDrift{from{transform:translateY(0)}to{transform:translateY(60px)}}
.wrap{max-width:1300px;margin:0 auto;padding:0 24px;position:relative;z-index:1}
.scanlines{pointer-events:none;position:fixed;inset:0;z-index:9999;
  background:repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,0.03) 2px,rgba(0,0,0,0.03) 4px)}

/* HEADER */
header{padding:28px 0 24px;border-bottom:1px solid var(--border);margin-bottom:32px;position:relative}
header::after{content:'';position:absolute;bottom:-1px;left:0;right:0;height:1px;
  background:linear-gradient(90deg,transparent,var(--cyan),var(--magenta),transparent);
  animation:scanline 3s ease-in-out infinite}
@keyframes scanline{0%,100%{opacity:.4}50%{opacity:1}}
.hrow{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px}
.logo-wrap{display:flex;align-items:center;gap:14px}
.logo-hex{width:50px;height:50px;background:linear-gradient(135deg,var(--cyan),var(--magenta));
  clip-path:polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%);
  display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0;
  animation:hexPulse 2s ease-in-out infinite}
@keyframes hexPulse{0%,100%{box-shadow:0 0 20px rgba(0,200,255,0.4)}50%{box-shadow:0 0 40px rgba(255,0,128,0.6)}}
.logo-text{font-family:'Orbitron',monospace;font-size:26px;font-weight:900;letter-spacing:3px;
  background:linear-gradient(90deg,var(--cyan),#fff,var(--magenta));
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.logo-sub{font-size:10px;letter-spacing:3px;color:var(--muted);text-transform:uppercase;margin-top:3px;font-family:'Orbitron',monospace}
.hright{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.badge{font-family:'Orbitron',monospace;font-size:10px;letter-spacing:2px;padding:5px 12px;
  border-radius:20px;border:1px solid var(--border2);color:var(--muted);text-transform:uppercase}
.badge.live{border-color:rgba(0,255,128,0.4);color:#00FF80;animation:livePulse 2s ease-in-out infinite}
.badge.live::before{content:'\u25c9 '}
@keyframes livePulse{0%,100%{box-shadow:none}50%{box-shadow:0 0 12px rgba(0,255,128,0.3)}}

/* PROMPT */
.pbox{background:var(--panel);border:1px solid var(--border2);border-radius:12px;padding:18px 20px;
  margin-bottom:16px;backdrop-filter:blur(20px);transition:border-color .3s,box-shadow .3s}
.pbox:focus-within{border-color:var(--cyan);box-shadow:0 0 0 1px var(--cyan),0 0 30px var(--cyan-glow)}
.plabel{font-family:'Orbitron',monospace;font-size:9px;letter-spacing:3px;color:var(--cyan);
  text-transform:uppercase;margin-bottom:10px;display:flex;align-items:center;gap:8px}
.plabel::before{content:'\u25b6';font-size:8px;animation:blink 1s step-end infinite}
@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}
textarea{width:100%;min-height:76px;background:none;border:none;outline:none;
  color:var(--text);font-family:'Exo 2',sans-serif;font-size:15px;line-height:1.7;resize:none;caret-color:var(--cyan)}
textarea::placeholder{color:var(--muted)}
.pfoot{display:flex;justify-content:space-between;align-items:center;margin-top:14px;
  padding-top:14px;border-top:1px solid var(--border);flex-wrap:wrap;gap:10px}
.keys-btn{background:none;border:1px solid var(--border2);color:var(--muted);border-radius:var(--r);
  padding:9px 16px;cursor:pointer;font-family:'Orbitron',monospace;font-size:9px;
  letter-spacing:1px;text-transform:uppercase;transition:all .2s;display:flex;align-items:center;gap:8px}
.keys-btn:hover{border-color:var(--cyan);color:var(--cyan);box-shadow:0 0 12px var(--cyan-glow)}
.kc{background:var(--cyan);color:#000;font-size:9px;border-radius:10px;padding:1px 6px;display:none;font-family:'Orbitron',monospace}
.kc.has{display:inline}
.run-btn{position:relative;overflow:hidden;background:linear-gradient(135deg,rgba(0,200,255,0.15),rgba(255,0,128,0.15));
  border:1px solid var(--cyan);color:var(--cyan);border-radius:var(--r);
  padding:11px 30px;font-family:'Orbitron',monospace;font-size:11px;font-weight:700;
  letter-spacing:2px;text-transform:uppercase;cursor:pointer;transition:all .2s;
  display:flex;align-items:center;gap:10px}
.run-btn:hover{box-shadow:0 0 20px var(--cyan-glow),0 0 40px rgba(255,0,128,0.15);transform:translateY(-1px)}
.run-btn:active{transform:none}
.run-btn:disabled{opacity:.4;cursor:not-allowed;transform:none;box-shadow:none}
.run-btn .spin{width:13px;height:13px;border:2px solid rgba(0,200,255,0.3);border-top-color:var(--cyan);
  border-radius:50%;animation:sp .6s linear infinite;display:none}
.run-btn.busy .spin{display:block}
@keyframes sp{to{transform:rotate(360deg)}}

/* KEYS PANEL */
.kpanel{background:var(--panel);border:1px solid var(--border2);border-radius:12px;
  padding:22px;margin-bottom:18px;display:none;backdrop-filter:blur(20px);animation:panelIn .3s ease}
.kpanel.open{display:block}
@keyframes panelIn{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}
.kp-title{font-family:'Orbitron',monospace;font-size:11px;font-weight:700;letter-spacing:2px;
  color:var(--cyan);text-transform:uppercase;margin-bottom:6px}
.kp-hint{font-size:13px;color:var(--muted);margin-bottom:16px;line-height:1.7}
.kp-hint strong{color:var(--cyan)}
.kp-hint a{color:var(--cyan);text-decoration:none}
.kp-hint a:hover{text-shadow:0 0 8px var(--cyan)}
.kgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px}
.krow label{display:block;font-size:9px;color:var(--muted);font-family:'Orbitron',monospace;
  letter-spacing:1px;text-transform:uppercase;margin-bottom:5px}
.krow input{width:100%;background:rgba(0,200,255,0.03);border:1px solid var(--border);
  border-radius:var(--r);padding:8px 11px;color:var(--text);
  font-family:'Exo 2',monospace;font-size:12px;outline:none;transition:border-color .2s}
.krow input:focus{border-color:var(--cyan);box-shadow:0 0 10px var(--cyan-glow)}
.krow input.set{border-color:rgba(0,255,128,0.45)}

/* CHIPS */
.chips-section{margin-bottom:26px}
.chips-header{display:flex;align-items:center;gap:12px;margin-bottom:12px;flex-wrap:wrap}
.chips-title{font-family:'Orbitron',monospace;font-size:9px;letter-spacing:3px;color:var(--muted);text-transform:uppercase}
.chips-divider{flex:1;height:1px;background:var(--border)}
.chips-actions{display:flex;gap:6px}
.cact-btn{background:none;border:1px solid var(--border);color:var(--muted);border-radius:20px;
  padding:3px 12px;cursor:pointer;font-family:'Orbitron',monospace;font-size:8px;
  letter-spacing:1px;text-transform:uppercase;transition:all .15s}
.cact-btn:hover{border-color:var(--cyan);color:var(--cyan)}
.chips-row{display:flex;flex-wrap:wrap;gap:7px}
.chip{display:flex;align-items:center;gap:6px;padding:6px 13px;border-radius:20px;
  border:1px solid var(--border);background:rgba(0,10,30,0.6);color:var(--muted);
  cursor:pointer;font-family:'Exo 2',sans-serif;font-size:11px;font-weight:500;
  transition:all .15s;user-select:none;backdrop-filter:blur(10px)}
.chip .cdot{width:7px;height:7px;border-radius:50%;flex-shrink:0;opacity:.3;transition:opacity .15s}
.chip.on{color:#fff;border-color:transparent}
.chip.on .cdot{opacity:1}
.free-tag{font-size:7px;letter-spacing:1px;background:rgba(0,200,255,0.1);
  border:1px solid rgba(0,200,255,0.25);color:var(--cyan);
  border-radius:4px;padding:1px 5px;font-family:'Orbitron',monospace}

/* STATS */
.stats{display:none;gap:18px;flex-wrap:wrap;padding:12px 0;
  border-top:1px solid var(--border);border-bottom:1px solid var(--border);
  margin-bottom:24px;font-family:'Orbitron',monospace;font-size:9px;
  letter-spacing:1px;color:var(--muted);text-transform:uppercase}
.stats.show{display:flex}
.stat{display:flex;align-items:center;gap:5px}
.stat b{color:var(--text)}
.sep{color:var(--border2)}

/* BEST BOX */
.best-box{position:relative;overflow:hidden;
  background:linear-gradient(135deg,rgba(255,215,0,0.07),rgba(255,215,0,0.02));
  border:1px solid rgba(255,215,0,0.3);border-radius:12px;
  padding:18px 22px;margin-bottom:24px;display:none;animation:bestIn .5s ease}
.best-box.show{display:block}
.best-box::before{content:'';position:absolute;top:0;left:0;right:0;height:1px;
  background:linear-gradient(90deg,transparent,var(--gold),transparent)}
@keyframes bestIn{from{opacity:0;transform:scale(.98)}to{opacity:1;transform:scale(1)}}
.best-row{display:flex;align-items:center;gap:10px;margin-bottom:6px}
.best-icon{font-size:22px;animation:trophy 3s ease-in-out infinite}
@keyframes trophy{0%,100%{transform:rotateY(0)}50%{transform:rotateY(180deg)}}
.best-lbl{font-family:'Orbitron',monospace;font-size:9px;letter-spacing:3px;color:var(--gold);text-transform:uppercase}
.best-name{font-size:17px;font-weight:700;color:#fff;margin-left:auto}
.best-why{font-size:13px;color:rgba(255,215,0,.7);line-height:1.7}

/* SCORE ROW */
.score-row{display:none;gap:7px;flex-wrap:wrap;margin-bottom:24px}
.score-row.show{display:flex}
.spill{display:flex;align-items:center;gap:6px;background:var(--panel);border:1px solid var(--border);
  border-radius:20px;padding:4px 12px;font-family:'Orbitron',monospace;font-size:9px;backdrop-filter:blur(10px)}
.spill .sn{color:var(--muted)}
.spill .sv{font-weight:700}

/* GRID */
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(350px,1fr));gap:14px}
.card{position:relative;overflow:hidden;background:var(--panel);border:1px solid var(--border);
  border-radius:12px;animation:cardIn .4s ease backwards;
  transition:border-color .2s,transform .2s,box-shadow .2s;backdrop-filter:blur(20px)}
.card:hover{transform:translateY(-3px);box-shadow:0 8px 32px rgba(0,0,0,0.4)}
.card.best{border-color:rgba(255,215,0,.5)}
.card.best::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;
  background:linear-gradient(90deg,transparent,var(--gold),transparent);
  animation:goldScan 2s ease-in-out infinite}
@keyframes goldScan{0%,100%{opacity:.5}50%{opacity:1}}
.card.err{border-color:rgba(255,60,60,.2)}
@keyframes cardIn{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}
.chead{padding:13px 17px;border-bottom:1px solid var(--border);display:flex;align-items:center;gap:9px}
.chead .cdot{width:9px;height:9px;border-radius:50%;flex-shrink:0}
.cinfo{flex:1;min-width:0}
.cname{font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cco{font-size:9px;color:var(--muted);font-family:'Orbitron',monospace;letter-spacing:1px;text-transform:uppercase;margin-top:1px}
.cbadges{display:flex;align-items:center;gap:6px;flex-shrink:0}
.btag{background:var(--gold);color:#000;font-size:8px;font-weight:900;
  padding:2px 7px;border-radius:4px;font-family:'Orbitron',monospace;letter-spacing:1px}
.lat{font-family:'Orbitron',monospace;font-size:9px;color:var(--muted)}
.cbody{padding:15px 17px}
.rtxt{font-size:13px;line-height:1.85;color:var(--text);white-space:pre-wrap;
  word-break:break-word;max-height:260px;overflow-y:auto;font-weight:300}
.rtxt::-webkit-scrollbar{width:3px}
.rtxt::-webkit-scrollbar-thumb{background:var(--border2);border-radius:2px}
.etxt{color:#FF6060;font-family:'Exo 2',monospace;font-size:12px;line-height:1.6;
  padding:8px 12px;background:rgba(255,60,60,.05);border-radius:var(--r);border:1px solid rgba(255,60,60,.15)}
.stxt{color:var(--muted);font-size:12px;font-style:italic;padding:8px 0}
.stxt a{color:var(--cyan);text-decoration:none;cursor:pointer}
.dims{margin-top:12px;padding-top:10px;border-top:1px solid var(--border);display:flex;gap:10px;flex-wrap:wrap}
.dim{display:flex;align-items:center;gap:5px;font-family:'Orbitron',monospace;font-size:8px;letter-spacing:.5px}
.dl{color:var(--muted);text-transform:uppercase}
.dbar{width:36px;height:3px;background:rgba(255,255,255,.05);border-radius:2px;overflow:hidden}
.dfill{height:100%;border-radius:2px;transition:width .8s ease}
.dv{color:var(--text);font-weight:700}

/* SKELETONS */
.skel-grid{display:none;grid-template-columns:repeat(auto-fill,minmax(350px,1fr));gap:14px;margin-bottom:20px}
.skel-card{background:var(--panel);border:1px solid var(--border);border-radius:12px;overflow:hidden;backdrop-filter:blur(20px)}
.sk-head{height:50px;background:linear-gradient(90deg,var(--border) 25%,rgba(0,200,255,0.05) 50%,var(--border) 75%);background-size:200% 100%;animation:shimmer 1.5s ease infinite}
.sk-body{padding:15px 17px}
.sk-line{height:10px;background:linear-gradient(90deg,var(--border) 25%,rgba(0,200,255,0.05) 50%,var(--border) 75%);background-size:200% 100%;border-radius:4px;margin-bottom:9px;animation:shimmer 1.5s ease infinite}
.sk-line:nth-child(2){width:80%;animation-delay:.1s}
.sk-line:nth-child(3){width:60%;animation-delay:.2s}
.sk-line:last-child{width:35%;animation-delay:.3s}
@keyframes shimmer{0%{background-position:200% 0}100%{background-position:-200% 0}}

/* EMPTY */
.empty{grid-column:1/-1;text-align:center;padding:72px 20px;color:var(--muted)}
.empty-icon{font-size:52px;margin-bottom:14px;animation:float 3s ease-in-out infinite}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
.empty h3{font-family:'Orbitron',monospace;font-size:17px;font-weight:700;color:var(--text);margin-bottom:6px;letter-spacing:2px}
.empty p{font-size:13px;line-height:1.7;max-width:380px;margin:0 auto}

footer{text-align:center;padding:36px 0 28px;border-top:1px solid var(--border);margin-top:56px;
  font-family:'Orbitron',monospace;font-size:9px;letter-spacing:2px;color:var(--muted);text-transform:uppercase}

@media(max-width:640px){.grid,.skel-grid{grid-template-columns:1fr}.logo-text{font-size:20px}.logo-hex{width:42px;height:42px;font-size:17px}}
</style>
</head>
<body>
<div class="scanlines"></div>
<div class="wrap">

<header>
  <div class="hrow">
    <div class="logo-wrap">
      <div class="logo-hex">\u26a1</div>
      <div>
        <div class="logo-text">AI ARENA</div>
        <div class="logo-sub">Battle of Intelligence</div>
      </div>
    </div>
    <div class="hright">
      <span class="badge live" id="modelBadge">Loading...</span>
      <span class="badge">Cloudflare Edge</span>
    </div>
  </div>
</header>

<div class="pbox">
  <div class="plabel">Transmit Query</div>
  <textarea id="pin" placeholder="Ask anything\u2026 e.g. 'Explain quantum computing simply' or 'Write a Python sorting algorithm'" rows="3"></textarea>
  <div class="pfoot">
    <button class="keys-btn" onclick="toggleKeys()">
      \u{1f511} Extend Your Arsenal
      <span class="kc" id="kc">0</span>
    </button>
    <button class="run-btn" id="runBtn" onclick="go()">
      <span class="spin"></span>
      \u26a1 Launch Query
    </button>
  </div>
</div>

<div class="kpanel" id="kpanel">
  <div class="kp-title">\u25b8 Extend Your Arsenal</div>
  <div class="kp-hint">
    <strong>2 models run free on our servers</strong> \u2014 LLaMA 3.3 70B &amp; Mistral Large are always available.<br>
    Paste your own API keys below to unlock more models. Keys stay in your browser only \u2014 never stored on our servers.<br><br>
    <a href="https://platform.openai.com/api-keys" target="_blank">OpenAI</a> \xb7
    <a href="https://aistudio.google.com/app/apikey" target="_blank">Google (free)</a> \xb7
    <a href="https://console.anthropic.com/settings/keys" target="_blank">Anthropic</a> \xb7
    <a href="https://console.x.ai" target="_blank">xAI</a> \xb7
    <a href="https://platform.deepseek.com/api_keys" target="_blank">DeepSeek</a> \xb7
    <a href="https://api.together.xyz/settings/api-keys" target="_blank">Together AI</a> \xb7
    <a href="https://www.perplexity.ai/settings/api" target="_blank">Perplexity</a> \xb7
    <a href="https://dashboard.cohere.com/api-keys" target="_blank">Cohere</a> \xb7
    <a href="https://openrouter.ai/keys" target="_blank">OpenRouter</a>
  </div>
  <div class="kgrid" id="kgrid"></div>
</div>

<div class="chips-section">
  <div class="chips-header">
    <span class="chips-title">Active Systems</span>
    <div class="chips-divider"></div>
    <div class="chips-actions">
      <button class="cact-btn" onclick="selAll()">All</button>
      <button class="cact-btn" onclick="selFree()">Free Only</button>
    </div>
  </div>
  <div class="chips-row" id="chipsRow"></div>
</div>

<div class="stats" id="statsBar">
  <div class="stat">\u2713 Success <b id="sOk">0</b></div>
  <span class="sep">|</span>
  <div class="stat">\u2717 Failed <b id="sErr">0</b></div>
  <span class="sep">|</span>
  <div class="stat">\u2298 Skipped <b id="sSkip">0</b></div>
  <span class="sep">|</span>
  <div class="stat">\u26a1 Fastest <b id="sFast">\u2014</b></div>
</div>

<div class="best-box" id="bestBox">
  <div class="best-row">
    <span class="best-icon">\u{1f3c6}</span>
    <div><div class="best-lbl">Best Answer</div></div>
    <div class="best-name" id="bestName">\u2014</div>
  </div>
  <div class="best-why" id="bestWhy"></div>
</div>

<div class="score-row" id="scoreRow"></div>

<div class="skel-grid" id="skels">
  <div class="skel-card"><div class="sk-head"></div><div class="sk-body"><div class="sk-line"></div><div class="sk-line"></div><div class="sk-line"></div><div class="sk-line"></div></div></div>
  <div class="skel-card"><div class="sk-head"></div><div class="sk-body"><div class="sk-line"></div><div class="sk-line"></div><div class="sk-line"></div><div class="sk-line"></div></div></div>
  <div class="skel-card"><div class="sk-head"></div><div class="sk-body"><div class="sk-line"></div><div class="sk-line"></div><div class="sk-line"></div><div class="sk-line"></div></div></div>
  <div class="skel-card"><div class="sk-head"></div><div class="sk-body"><div class="sk-line"></div><div class="sk-line"></div><div class="sk-line"></div><div class="sk-line"></div></div></div>
  <div class="skel-card"><div class="sk-head"></div><div class="sk-body"><div class="sk-line"></div><div class="sk-line"></div><div class="sk-line"></div><div class="sk-line"></div></div></div>
  <div class="skel-card"><div class="sk-head"></div><div class="sk-body"><div class="sk-line"></div><div class="sk-line"></div><div class="sk-line"></div><div class="sk-line"></div></div></div>
</div>

<div class="grid" id="grid">
  <div class="empty">
    <div class="empty-icon">\u26a1</div>
    <h3>Awaiting Query</h3>
    <p>All AI systems are standing by. Type a question and launch to battle all models in real-time.</p>
  </div>
</div>

<footer>AI Arena \xb7 Powered by Cloudflare Workers \xb7 Intelligence at the Edge</footer>
</div>

<script>
const PS=[
  {id:"groq-llama",name:"LLaMA 3.3 70B",company:"Groq",color:"#FF3D71",tier:"builtin",envKey:"GROQ_API_KEY"},
  {id:"mistral",name:"Mistral Large",company:"Mistral AI",color:"#F59E0B",tier:"builtin",envKey:"MISTRAL_API_KEY"},
  {id:"gpt4o",name:"GPT-4o",company:"OpenAI",color:"#10B981",tier:"user",envKey:"OPENAI_API_KEY"},
  {id:"gemini",name:"Gemini 2.0 Flash",company:"Google",color:"#3B82F6",tier:"user",envKey:"GEMINI_API_KEY"},
  {id:"claude",name:"Claude 3.5 Sonnet",company:"Anthropic",color:"#F97316",tier:"user",envKey:"ANTHROPIC_API_KEY"},
  {id:"grok",name:"Grok-2",company:"xAI",color:"#EF4444",tier:"user",envKey:"XAI_API_KEY"},
  {id:"deepseek",name:"DeepSeek V3",company:"DeepSeek",color:"#6366F1",tier:"user",envKey:"DEEPSEEK_API_KEY"},
  {id:"together-qwen",name:"Qwen 2.5 72B",company:"Together AI",color:"#A855F7",tier:"user",envKey:"TOGETHER_API_KEY"},
  {id:"together-llama",name:"LLaMA 3.1 405B",company:"Meta",color:"#0EA5E9",tier:"user",envKey:"TOGETHER_API_KEY"},
  {id:"perplexity",name:"Sonar Pro",company:"Perplexity",color:"#06B6D4",tier:"user",envKey:"PERPLEXITY_API_KEY"},
  {id:"cohere",name:"Command R+",company:"Cohere",color:"#22C55E",tier:"user",envKey:"COHERE_API_KEY"},
  {id:"openrouter-gemma",name:"Gemma 3 27B",company:"Google",color:"#84CC16",tier:"user",envKey:"OPENROUTER_API_KEY"},
];
let sel=new Set(PS.map(p=>p.id));
let keys={};
try{keys=JSON.parse(localStorage.getItem('aiarena_keys')||'{}');}catch{}

const builtin=PS.filter(p=>p.tier==='builtin');
const userP=PS.filter(p=>p.tier==='user');
document.getElementById('modelBadge').textContent=PS.length+' Models Online';

// Build chips
const cr=document.getElementById('chipsRow');
PS.forEach(p=>{
  const c=document.createElement('button');
  c.className='chip on';c.dataset.id=p.id;
  c.style.cssText='background:'+p.color+'15;border-color:'+p.color+'40;color:'+p.color;
  const tag=p.tier==='builtin'?'<span class="free-tag">FREE</span>':'';
  c.innerHTML='<span class="cdot" style="background:'+p.color+';box-shadow:0 0 8px '+p.color+'"></span>'+p.name+tag;
  c.title=p.tier==='builtin'?'Free \u2014 always available':'Add your API key to unlock';
  c.onclick=()=>{
    if(sel.has(p.id)){sel.delete(p.id);c.className='chip';c.style.cssText=''}
    else{sel.add(p.id);c.className='chip on';c.style.cssText='background:'+p.color+'15;border-color:'+p.color+'40;color:'+p.color}
  };
  cr.appendChild(c);
});

function setChips(ids){
  PS.forEach(p=>{
    const c=document.querySelector('.chip[data-id="'+p.id+'"]');
    if(ids.includes(p.id)){sel.add(p.id);if(c){c.className='chip on';c.style.cssText='background:'+p.color+'15;border-color:'+p.color+'40;color:'+p.color}}
    else{sel.delete(p.id);if(c){c.className='chip';c.style.cssText=''}}
  });
}
function selAll(){setChips(PS.map(p=>p.id))}
function selFree(){setChips(builtin.map(p=>p.id))}

// Build key fields — only user-tier, deduplicated
const kg=document.getElementById('kgrid');
const uniq=[...new Map(userP.map(p=>[p.envKey,p])).values()];
function updKc(){
  const n=Object.values(keys).filter(v=>v?.trim()).length;
  const el=document.getElementById('kc');el.textContent=n;el.className='kc'+(n>0?' has':'');
  uniq.forEach(p=>{const i=document.getElementById('ki_'+p.envKey);if(i)i.className=keys[p.envKey]?.trim()?'set':''});
}
uniq.forEach(p=>{
  const d=document.createElement('div');d.className='krow';
  const lbl=p.envKey.replace('_API_KEY','').replace(/_/g,' ');
  d.innerHTML='<label>'+lbl+'</label><input type="password" id="ki_'+p.envKey+'" placeholder="Paste key..." autocomplete="off" value="'+(keys[p.envKey]||'')+'">';
  d.querySelector('input').oninput=function(){
    keys[p.envKey]=this.value;
    try{localStorage.setItem('aiarena_keys',JSON.stringify(keys));}catch{}
    updKc();
  };
  kg.appendChild(d);
});
updKc();

function toggleKeys(){document.getElementById('kpanel').classList.toggle('open')}
function openKeys(){var p=document.getElementById('kpanel');p.classList.add('open');p.scrollIntoView({behavior:'smooth'})}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}

async function go(){
  const prompt=document.getElementById('pin').value.trim();
  if(!prompt){document.getElementById('pin').focus();return;}
  if(!sel.size)return;
  const btn=document.getElementById('runBtn');
  btn.disabled=true;btn.classList.add('busy');
  document.getElementById('grid').innerHTML='';
  document.getElementById('skels').style.display='grid';
  document.getElementById('bestBox').classList.remove('show');
  document.getElementById('scoreRow').classList.remove('show');
  document.getElementById('statsBar').classList.remove('show');
  try{
    const r=await fetch('/query',{method:'POST',headers:{'content-type':'application/json'},
      body:JSON.stringify({prompt,providers:[...sel],userKeys:keys})});
    const d=await r.json();
    render(d);
  }catch(e){
    document.getElementById('grid').innerHTML='<div class="empty"><div class="empty-icon">\u{1f4a5}</div><h3>Connection Failed</h3><p>'+esc(e.message)+'</p></div>';
  }finally{
    document.getElementById('skels').style.display='none';
    btn.disabled=false;btn.classList.remove('busy');
  }
}

function render({results,scoring}){
  const grid=document.getElementById('grid');grid.innerHTML='';
  const ok=results.filter(r=>r.response);
  const er=results.filter(r=>r.error);
  const sk=results.filter(r=>r.skipped);
  const fast=[...ok].sort((a,b)=>a.latency-b.latency)[0];
  document.getElementById('sOk').textContent=ok.length;
  document.getElementById('sErr').textContent=er.length;
  document.getElementById('sSkip').textContent=sk.length;
  document.getElementById('sFast').textContent=fast?fast.name+' ('+fast.latency+'ms)':'\u2014';
  document.getElementById('statsBar').classList.add('show');

  if(scoring?.best_id){
    const w=PS.find(p=>p.id===scoring.best_id);
    if(w){
      document.getElementById('bestName').textContent=w.name;
      document.getElementById('bestWhy').textContent=scoring.best_reason||'';
      document.getElementById('bestBox').classList.add('show');
    }
  }

  if(scoring?.totals&&Object.keys(scoring.totals).length){
    const sr=document.getElementById('scoreRow');sr.innerHTML='';
    Object.entries(scoring.totals).sort((a,b)=>b[1]-a[1]).forEach(([id,tot])=>{
      const p=PS.find(x=>x.id===id);if(!p)return;
      const pill=document.createElement('div');pill.className='spill';
      pill.innerHTML='<span style="background:'+p.color+';box-shadow:0 0 6px '+p.color+';width:7px;height:7px;border-radius:50%;display:inline-block;flex-shrink:0"></span><span class="sn">'+p.name+'</span><span class="sv" style="color:'+p.color+'">'+tot+'</span>';
      sr.appendChild(pill);
    });
    sr.classList.add('show');
  }

  const sorted=[...results].sort((a,b)=>{
    const sa=scoring?.totals?.[a.id]??(a.response?5:0);
    const sb=scoring?.totals?.[b.id]??(b.response?5:0);
    return sb-sa;
  });

  sorted.forEach((r,i)=>{
    const best=scoring?.best_id===r.id;
    const dims=scoring?.scores?.[r.id];
    const card=document.createElement('div');
    card.className='card'+(best?' best':'')+(r.error?' err':'');
    card.style.animationDelay=(i*0.06)+'s';
    const latHtml=r.latency!=null?'<span class="lat">'+r.latency+'ms</span>':'';
    const btag=best?'<span class="btag">\u2605 Best</span>':'';
    let body='';
    if(r.response){
      let dHtml='';
      if(dims){
        const bc=best?'var(--gold)':'var(--cyan)';
        dHtml='<div class="dims">'+['accuracy','clarity','helpfulness'].map(function(k){
          return '<div class="dim"><span class="dl">'+k.slice(0,3)+'</span><div class="dbar"><div class="dfill" style="width:'+dims[k]*10+'%;background:'+bc+'"></div></div><span class="dv">'+dims[k]+'</span></div>';
        }).join('')+'</div>';
      }
      body='<div class="rtxt">'+esc(r.response)+'</div>'+dHtml;
    }else if(r.error){
      body='<div class="etxt">\u26a0 '+esc(r.error)+'</div>';
    }else{
      body='<div class="stxt"><a onclick="openKeys()">Add your API key</a> to unlock this model.</div>';
    }
    card.innerHTML=
      '<div class="chead">'+
        '<span class="cdot" style="background:'+r.color+';box-shadow:0 0 10px '+r.color+'60"></span>'+
        '<div class="cinfo"><div class="cname">'+esc(r.name)+'</div><div class="cco">'+esc(r.company)+'</div></div>'+
        '<div class="cbadges">'+btag+latHtml+'</div>'+
      '</div>'+
      '<div class="cbody">'+body+'</div>';
    grid.appendChild(card);
  });

  if(!results.length)grid.innerHTML='<div class="empty"><div class="empty-icon">\u{1f914}</div><h3>No Systems Selected</h3><p>Select at least one model and try again.</p></div>';
}

document.getElementById('pin').addEventListener('keydown',e=>{
  if((e.metaKey||e.ctrlKey)&&e.key==='Enter')go();
});
</script>
</body>
</html>`;
