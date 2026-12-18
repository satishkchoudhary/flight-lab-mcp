const assert=require('node:assert/strict'),html=require('fs').readFileSync('Workbench.html','utf8'), fields={}, el=id=>fields[id]??={setAttribute(){},replaceChildren(){},append(){}}
new Function('document',html.split('<script>')[1].split('</script>')[0])({getElementById:el,createElement:()=>({})})
for(const [button,id] of [['original','C'],['updated','B'],['original','C']]){
 el(button).onclick()
 assert(el('ok').textContent.startsWith('PASS'))
 assert(el('choice').textContent.includes('Flight '+id))
 console.log('PASS',el('choice').textContent,el('answer').textContent)
}
el('deadline').value='17:00';el('count').value='1'
for(const [amount,answer] of [[3500,'No match'],[3750,'Winner   /   B']]){
 el('limit').value=String(amount)
 el('experiment').onsubmit({preventDefault(){}})
 assert(el('exercise').textContent.startsWith(answer))
 console.log('PASS',amount,answer)
}
