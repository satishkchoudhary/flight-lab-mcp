import {readFileSync as read,writeFileSync as write,mkdirSync} from 'node:fs'
import {execFileSync as exec} from 'node:child_process'
import assert from 'node:assert/strict'
const input={deadlineIST:'18:00',bags:1,budgetINR:3500}
mkdirSync('changed',{recursive:true})
for(let f of ['fares.mjs','ui.mjs','present.mjs','agent.mjs','server.mjs']){
 let s=read(f,'utf8')
 write('changed/'+f,f==='fares.mjs'?s.replace('bagFeeB = 650','bagFeeB = 250'):s)
}
if(process.argv[2]==='run')exec(process.execPath,['changed/agent.mjs','updated','Mumbai to Delhi by 6 pm, one checked bag, max INR 3500. Which flight?'],{stdio:'inherit'})
let proof=[]
for(const [dir,log,id] of [['./','fixed','C'],['./changed/','updated','B']]){
 let events=read(log+'.jsonl','utf8').trim().split('\n').map(x=>JSON.parse(x))
 const card=(await import(dir+'ui.mjs')).renderCard(input)
 const call=events.find(x=>x.type==='tools/call').data
 const tool=events.find(x=>x.type==='result').data
 assert.deepEqual(call.arguments,input);assert.equal(tool.selected,id);assert.deepEqual(tool,card.result)
 proof.push({log,card,call,tool,reply:events.find(e=>e.type==='verified').data})
}
write('proof.json',JSON.stringify(proof,null,2))
console.log('PASS identical results on both paths before and after a single fee change')
