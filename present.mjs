export function present(result) {
  if (result.status === 'NO_MATCH') return 'No match. Review the budget or deadline.'
  const f = result.offers.find(x => x.id === result.selected)
  if (!f || f.total !== result.total || f.reason !== 'OK') throw Error('Inconsistent offer')
  return 'Flight '+f.id+' arrives at '+f.arrival+' IST. Total INR '+f.total+'.'
}
