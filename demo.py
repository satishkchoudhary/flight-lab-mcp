from pathlib import Path
import json,html
def read(f):return Path(f).read_text()
h="""<!doctype html><html lang=en><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>Build for AI · Workbench</title>
<style>
*{box-sizing:border-box}body{background:#081c30;color:#fafcff;font:17px/1.46 'Avenir Next',system-ui,sans-serif;margin:34px auto;padding:0 5%;max-width:1320px}b,a,summary{color:#a5f77b}h1,h2{line-height:1.1;margin:20px 0 14px;letter-spacing:-.04em}h1{font-size:clamp(36px,5vw,64px)}p{max-width:850px;color:#d8e5f5}section,header{display:flex;gap:15px;align-items:center;flex-wrap:wrap}header{justify-content:space-between}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(365px,100%),1fr));gap:22px;margin:23px 0}article{padding:28px;border-radius:20px;background:#12344f;min-width:0}pre{white-space:pre-wrap;overflow-wrap:anywhere;color:#a1efea;background:#041523;padding:18px;font-size:15px}details{padding:15px 0;border-top:1px solid #48657d}summary,button{cursor:pointer}button{padding:13px 20px;border-radius:10px;border:0;font:inherit;font-weight:bold;color:white;background:#34516f}button[aria-pressed=true]{background:#aff67d;color:#03162b}#choice{font-size:42px}small{color:#ffd18c}#ok{font-weight:bold;color:#acffaf}strong{color:#ffd18c}
header{flex-wrap:wrap;gap:12px}a{font-weight:bold}button{margin:5px}summary{overflow-wrap:anywhere} @media(max-width:650px){main{grid-template-columns:1fr}article{padding:16px}section{display:flex;flex-wrap:wrap}pre{font-size:14px}}</style>
<header><b>BUILD FOR AI　 /　 WORKBENCH</b><a download href="flight-lab.zip">Download source ↓</a></header>
<h1>One fare change. Two answers.</h1>
<p>One shared function powers a web card and an MCP tool. Toggle Flight B’s bag fee. The card runs locally. The right side shows the corresponding recorded Qwen3 and MCP session. The page checks the full result against that recording.</p>
<p>Mumbai → Delhi　 ·　 Arrive by 18:00 IST　 ·　 One checked bag　 ·　 ₹3,500 limit</p>
<section><button id=original>Before　 ₹650</button><button id=updated>After　 ₹250</button><code id=diff></code></section>
<main><article><b>01　 /　 WEB CARD</b><h2 id=choice></h2><p id=detail></p><div id=items></div></article><article><b>02　 /　 RECORDED MCP CALL</b><pre id=call></pre><p id=answer></p><small>Read-only · Fictional fares · No booking</small></article></main>
<p id=ok role=status></p><details open><summary>The bug we caught in the prototype</summary><p>The first model said <strong>“departing at 17:20”</strong>. Our flight data contained arrival times only. We kept the model for choosing the tool and extracting its arguments. The final sentence now comes from present.mjs and the selected offer. Inspect the original and corrected messages below.</p></details>
<details><summary>See the current recorded tool result</summary><pre id=tool></pre></details>
<article><h2>Can you make every flight fail?</h2><p>This separate exercise runs the shared function in your browser with the original ₹650 fee. Try 17:00 and ₹3,500, then raise the budget by ₹250. The recorded agent run above stays fixed.</p>
<style>input,select{font:inherit;color:#07182b;padding:9px;border:0;border-radius:6px;margin:6px 14px 6px 4px;max-width:135px}form{display:flex;align-items:center;flex-wrap:wrap;gap:8px}</style>
<form id="experiment"><label>Latest arrival <input required type="time" value="17:00" id="deadline"></label><label>Budget ₹ <input required id="limit" type="number" min="0" max="99999" value="3500"></label><label>Checked bags <select id="count"><option>0</option><option selected>1</option></select></label><button>Compare</button></form>
<pre aria-live="polite" id="exercise"></pre></article>
<h2>Build it in order</h2><p>Each step contains the working source. The price toggle uses a local fixture to model the one-line edit. For the recorded runs the default fee was changed in a separate copy of fares.mjs.</p>
STEPS
<h2>Check the evidence</h2><p>The 5 pm follow-up produced no tool call. The agent client supplied a fixed clarification. The log does not explain why the model skipped the call.</p>LOGS
<script>
SOURCE
const captures=CAPTURES,el=id=>document.getElementById(id)
el('experiment').onsubmit=e=>{
 e.preventDefault()
 try{
 const r=compareFlights({deadlineIST:el('deadline').value,budgetINR:Number(el('limit').value),bags:Number(el('count').value)})
 el('exercise').textContent=[r.selected?'Winner   /   '+r.selected+'   ₹'+r.total:'No match',...r.offers.map(f=>f.id+'   '+f.arrival+'   ₹'+f.total+'   '+f.reason)].join(String.fromCharCode(10))
 }catch(err){el('exercise').textContent=err.message}
}
function show(i){
 const entry=captures[i],fee=i?250:650
 const card=renderCard({deadlineIST:'18:00',budgetINR:3500,bags:1},fee)
 el('original').setAttribute('aria-pressed',String(i===0));el('updated').setAttribute('aria-pressed',String(i===1))
 el('diff').textContent='const bagFeeB = '+fee
 el('choice').textContent=card.title;el('detail').textContent=card.detail+' bag'
 el('items').replaceChildren()
 for(const x of card.result.offers){
  const p=document.createElement('p')
  p.textContent=x.id+' · '+x.arrival+' · ₹'+x.total+' · '+x.reason
  el('items').append(p)
 }
 el('call').textContent=JSON.stringify(entry.call,null,2)
 el('answer').textContent=entry.reply;el('tool').textContent=JSON.stringify(entry.tool,null,2)
 el('ok').textContent=JSON.stringify(card.result)===JSON.stringify(entry.tool)&&entry.reply===present(card.result)?'PASS  /  Both paths agree on every offer and the final result.':'Mismatch. Inspect the call.'
}
el('original').onclick=()=>show(0);el('updated').onclick=()=>show(1);show(0)
</script></html>"""
def section(items):
 return ''.join(f'<details><summary>{name}　 /　 {f}</summary><pre>{html.escape(read(f))}</pre></details>' for name,f in items)
steps=[('01 · Start with the filmed test','spec.mjs'),('01b · Reproduce failure and fix','reproduce.mjs'),('02 · Build the shared rule','fares.mjs'),('03 · Render the traveller card','ui.mjs'),('04 · Register the comparison tool','server.mjs'),('05 · Keep the facts exact','present.mjs'),('06 · Connect the model','agent.mjs'),('07 · Compare both paths','compare.mjs'),('08 · Exercise boundary cases','test.mjs')]
logs=[('First attempt','baseline.jsonl'),('Corrected answer','fixed.jsonl'),('Updated fare','updated.jsonl'),('Short follow-up','followup.jsonl'),('Test results','checks.txt')]
source='\n'.join(l for f in ['fares.mjs','ui.mjs','present.mjs'] for l in read(f).replace('export ','').splitlines() if not l.startswith('import '))
Path('Workbench.html').write_text(h.replace('STEPS',section(steps)).replace('LOGS',section(logs)).replace('SOURCE',source).replace('CAPTURES',read('proof.json')))
