import {Client} from '@modelcontextprotocol/sdk/client/index.js'
import {StdioClientTransport} from '@modelcontextprotocol/sdk/client/stdio.js'
import {fileURLToPath} from 'node:url'
import {compareFlights} from './fares.mjs'
import assert from 'node:assert/strict'
const c=new Client({name:'compare-contracts',version:'1.0.0'})
try{
 await c.connect(new StdioClientTransport({command:process.execPath,args:[fileURLToPath(new URL('./server.mjs',import.meta.url))]}))
 assert.deepEqual((await c.listTools()).tools.map(t=>t.name),['compare_flights'])
 for(const [deadlineIST,budgetINR,bags,expected] of [['18:00',3500,1,'C'],['18:00',3500,0,'B'],['17:00',3500,1,null],['17:20',3450,1,'C'],['16:40',3750,1,'B'],['19:10',2850,0,'A'],['18:00',3500,undefined,'invalid'],['25:00',3500,1,'invalid'],['18:00',3500,2,'invalid']]){
  const args={deadlineIST,budgetINR,bags}
  const r=await c.callTool({name:'compare_flights',arguments:args})
  if(expected==='invalid'){assert(r.isError);assert.throws(()=>compareFlights(args))}
  else {assert.deepEqual(r.structuredContent,compareFlights(args));assert.equal(r.structuredContent.selected,expected)}
  console.log('PASS',deadlineIST,budgetINR,bags,expected)
 }
 assert.equal(compareFlights({deadlineIST:'18:00',budgetINR:3500,bags:1},250).selected,'B')
 assert((await c.callTool({name:'book_flight',arguments:{}})).isError)
 console.log('PASS fee change and booking unavailable')
}finally{await c.close()}
