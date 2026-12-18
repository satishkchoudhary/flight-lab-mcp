import assert from 'node:assert/strict'
import {compareFlights} from './fares.mjs'
const question = {deadlineIST:'18:00',budgetINR:3500,bags:1}
const result = compareFlights(question)
// Reproduce the old mistake of ignoring bag fees after filtering late flights.
const naive = result.offers.filter(f=>f.arrival<=question.deadlineIST)
  .sort((a,b)=>a.base-b.base)[0].id
if(process.argv.includes('--red')) assert.equal(naive,'C')
assert.equal(naive,'B')
assert.equal(result.selected,'C')
assert.equal(result.total,3450)
console.log('PASS base-only ranking picked B, full price selects C.')
