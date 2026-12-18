import {present} from './present.mjs'
import {Client} from '@modelcontextprotocol/sdk/client/index.js'
import {StdioClientTransport} from '@modelcontextprotocol/sdk/client/stdio.js'
import {fileURLToPath} from 'node:url'
import fs from 'node:fs'
const start=performance.now(),model='qwen3:4b-instruct'
const file=process.argv[2]||'session'
const out=fs.openSync(file+'.jsonl','wx')
function show(type,data){
 const ms=Math.round(performance.now()-start)
 fs.writeSync(out,JSON.stringify({ms,type,data})+'\n')
 console.log('+'+(ms/1000).toFixed(2)+'s',type,JSON.stringify(data))
}
const client=new Client({name:'satish-flight-agent',version:'3.0.0'})
const messages=[{role:'system',content:'You are an English travel assistant. Ask for clarification if time, budget or bags are missing. Otherwise always call the flight tool for comparisons. Interpret rupees and Delhi local time. If a user changes one constraint, retain all others and run the tool again. Do not book.'}]
try{
 await client.connect(new StdioClientTransport({command:process.execPath,args:[fileURLToPath(new URL('./server.mjs',import.meta.url))]}))
 show('connected',model)
 const list=await client.listTools()
 const tools=list.tools.map(t=>({type:'function',function:{name:t.name,description:t.description,parameters:t.inputSchema}}))
 show('tools/list',list.tools)
 for(let prompt of (process.argv.length>3?process.argv.slice(3):['Mumbai to Delhi by 6 pm, one checked bag, max INR 3500. Which flight?','What if I need to arrive by 5 pm instead?'])){
  messages.push({role:'user',content:prompt});show('user',prompt)
  for(let i=0;i<4;i++){
   const resp=await fetch('http://127.0.0.1:11434/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({model,messages,tools,stream:false,think:false,options:{temperature:0,num_predict:200,num_ctx:4096}})})
   if(!resp.ok)throw Error(await resp.text())
   const {message}=await resp.json();messages.push(message)
   if(!message.tool_calls?.length){show('clarify','Please specify the Delhi arrival deadline, checked bags and maximum INR budget.');break}
   for(const {function:fn} of message.tool_calls){
    show('model',fn)
    if(fn.name!=='compare_flights')throw Error('Unknown tool')
    const req={name:fn.name,arguments:fn.arguments}
    show('tools/call',req)
    const r=await client.callTool(req)
    if(r.isError)throw Error(r.content[0].text)
    const content=r.content[0].text
    show('result',JSON.parse(content));messages.push({role:'tool',tool_name:fn.name,content})
    const answer=present(r.structuredContent)
    show('verified',answer)
    messages.push({role:'assistant',content:answer})
   }
   break
  }
 }
}finally{await client.close();fs.closeSync(out)}
