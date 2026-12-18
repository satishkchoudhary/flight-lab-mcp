import {readFileSync,writeFileSync,mkdtempSync,rmSync,copyFileSync} from 'node:fs'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
import {spawnSync} from 'node:child_process'
import assert from 'node:assert/strict'
const scratch=mkdtempSync(join(tmpdir(),'flight-demo-'))
try{
 const correct=readFileSync('fares.mjs','utf8')
 const broken=correct.replace('f.base + bags * f.bagFee','f.base')
 assert.notEqual(correct,broken)
 copyFileSync('spec.mjs',join(scratch,'spec.mjs'))
 for(const code of [broken,correct]){
  writeFileSync(join(scratch,'fares.mjs'),code)
  const r=spawnSync(process.execPath,['spec.mjs'],{cwd:scratch,encoding:'utf8'})
  console.log(r.stdout.trim())
  if(code===broken){
    assert.equal(r.status,1)
    assert.match(r.stderr,/AssertionError/)
    assert.match(r.stdout,/Selected B/)
    console.log('Expected failure. Base fare ignores the checked bag.')
  }else assert.equal(r.status,0)
 }
}finally{rmSync(scratch,{recursive:true,force:true})}
