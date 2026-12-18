import {compareFlights} from './fares.mjs'
export function renderCard(request,fee){
  const result = compareFlights(request,fee)
  const best = result.offers.find(f => f.id === result.selected)
  return {result, title: best ? 'Flight '+best.id+' · ₹'+best.total.toLocaleString('en-IN') : 'No match',
    detail: best ? 'Arrives '+best.arrival+' IST · '+request.bags+' checked' : 'Review the time or budget.'}
}
