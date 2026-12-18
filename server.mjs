import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js'
import {StdioServerTransport} from '@modelcontextprotocol/sdk/server/stdio.js'
import {z} from 'zod'
import {compareFlights,fields} from './fares.mjs'
const server = new McpServer({name:'build-for-ai',version:'3.0.0'})
server.registerTool('compare_flights', {
  description:'Compare fictional Mumbai to Delhi fares on one day. No booking. Ask for missing constraints.',
  annotations:{readOnlyHint:true,openWorldHint:false},
  inputSchema:{
    deadlineIST:z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/).describe(fields.deadlineIST),
    budgetINR:z.number().int().min(0).max(99999).describe(fields.budgetINR),
    bags:z.number().int().min(0).max(1).describe(fields.bags)
  }
}, async args => {
  const result = compareFlights(args)
  return {content:[{type:'text',text:JSON.stringify(result)}],structuredContent:result}
})
await server.connect(new StdioServerTransport())
