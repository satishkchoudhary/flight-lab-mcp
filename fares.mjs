// One route, one date, Delhi local arrivals, INR. All inventory is fictional.
export const bagFeeB = 650
export const fields = {
  deadlineIST: 'Latest arrival in Delhi. 24-hour HH:MM.',
  budgetINR: 'Maximum total in whole rupees including fees.',
  bags: 'Checked bags, zero or one.'
}
export function compareFlights(request, fee = bagFeeB) {
  const {deadlineIST, budgetINR, bags} = request
  if (typeof deadlineIST !== 'string' || !/^([01]\d|2[0-3]):[0-5]\d$/.test(deadlineIST))
    throw Error('Supply arrival time in Delhi as HH:MM')
  if (!Number.isSafeInteger(budgetINR) || budgetINR < 0 || budgetINR > 99999)
    throw Error('Budget must be whole rupees from 0 to 99999')
  if (![0,1].includes(bags)) throw Error('Supply 0 or 1 checked bags')
  if (![650,250].includes(fee)) throw Error('Invalid test fixture')
  const inventory = [
    {id:'A', arrival:'19:10', base:2850, bagFee:0},
    {id:'B', arrival:'16:40', base:3100, bagFee:fee},
    {id:'C', arrival:'17:20', base:3450, bagFee:0}
  ]
  const offers = inventory.map(f => {
    const total = f.base + bags * f.bagFee
    const reason = f.arrival > deadlineIST ? 'LATE'
      : total > budgetINR ? 'OVER_BUDGET' : 'OK'
    return {...f, total, reason}
  })
  const best = offers.filter(f => f.reason === 'OK')
    .sort((a,b) => a.total-b.total || a.arrival.localeCompare(b.arrival))[0]
  return {route:'BOM-DEL', currency:'INR', fictional:true,
    status: best ? 'MATCH' : 'NO_MATCH',
    selected: best?.id ?? null, total: best?.total ?? null, offers}
}
