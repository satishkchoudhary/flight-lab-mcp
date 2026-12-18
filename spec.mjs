import assert from 'node:assert/strict'
import {compareFlights} from './fares.mjs'
const trip = { deadlineIST: '18:00',
               bags: 1, budgetINR: 3500 }
const result = compareFlights(trip)
console.log('Selected', result.selected, ' / INR',result.total)
assert.equal(result.selected, 'C')
assert.equal(result.total, 3450)
console.log('PASS  •  bag included')
