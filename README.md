# Flight Lab • A web card and an MCP agent

[Try the comparison](https://satishkchoudhary.github.io/flight-lab-mcp/) · [Download the source](https://satishkchoudhary.github.io/flight-lab-mcp/flight-lab.zip)

Start with `node reproduce.mjs` to run both versions of the fare test.

## Try the experiment

Open Workbench.html offline. Compare flights from Mumbai to Delhi arriving by 18:00 IST, with one checked bag and a total budget of ₹3,500. Switch B's fee between ₹650 and ₹250. The browser runs the card logic locally and checks it against captured Qwen and MCP runs. The videos show edited excerpts of those runs. No airline is connected. One route, one day and three fictional fares keep the example reproducible.

## Build it in this order

Use Node 20+ in the extracted directory.

1. Run `node first-test.mjs --red`. Expect an assertion failure. Sorting on base fare among timely flights picks B. With a bag it costs ₹3,750.
2. Read fares.mjs and run `node first-test.mjs`. Adding the fee before filtering fixes the error. Install dependencies with `npm ci --ignore-scripts`, then try the MCP boundary cases with `node test.mjs`.
3. Compare ui.mjs with server.mjs. Each calls the same function. The MCP adapter exposes only a price comparison. It cannot book a ticket.
4. Run `node compare.mjs` to compare the web results with recorded tool calls. It regenerates changed/ and proof.json. Run `node test-workbench.cjs` for the offline button logic. The HTML is a snapshot. Regenerate it after changes with `python3 demo.py`.
5. For a fresh model run, have Ollama running on localhost port 11434 with qwen3:4b-instruct installed. Run the command below. Use a fresh output name each time. The client starts the MCP server over stdio.

```
node agent.mjs trial1 "Mumbai to Delhi by 6 pm, one checked bag, max INR 3500. Which flight?"
node changed/agent.mjs trial2 "Mumbai to Delhi by 6 pm, one checked bag, max INR 3500. Which flight?"
```

## What to inspect

Read baseline.jsonl alongside prototype.mjs. The first model response confused arrival with departure. In agent.mjs the model supplies tool arguments and present.mjs formats the structured result. This preserves the fields but cannot guarantee the model understood the question. In followup.jsonl the 5 pm follow-up produced no tool call. The client supplied its default clarification. The cause is unknown. Use complete requests for this demo. A production assistant should explicitly track confirmed constraints and ask about ambiguity. Live availability and user permissions belong in the service.

Try adapting the design to returns. Given an authenticated customer and an order item, return eligibility, the deadline and a reason. Test the final eligible day and an order owned by someone else before designing the page or exposing a tool.
