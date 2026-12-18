import test from 'node:test';
import assert from 'node:assert/strict';
import {SkillRuntime,fixtureModel} from './runtime.mjs';
const input = {account:'Acme',persona:'ops',trigger:'hiring',evidence:'a role was posted',product:'workflow software'};
test('runs structured context through draft and QA', async()=>{
 const result=await new SkillRuntime({model:fixtureModel}).run(input);
 assert.equal(result.status,'draft_ready_for_review');
 assert.deepEqual(result.trace.map(x=>x.stage),['context','draft','qa']);
});
test('blocks incomplete context without a model call',async()=>{
 let calls=0;
 const runtime=new SkillRuntime({model:{generate(){calls++;}}});
 assert.equal((await runtime.run({...input,evidence:''})).status,'blocked');
 assert.equal(calls,0);
});
test('rejects fabricated evidence or evidence omitted from body',async()=>{
 const runtime=new SkillRuntime({model:{async generate(){return {subject:'Hi',body:'Hello',evidence:'false'};}}});
 const result=await runtime.run(input);
 assert.equal(result.status,'review_required');
 assert.ok(result.reasons.includes('Evidence mismatch'));
 assert.ok(result.reasons.includes('Evidence is not visible in body'));
});
test('handles model failures without sending or claiming success',async()=>{
 const runtime=new SkillRuntime({model:{async generate(){throw Error('offline');}}});
 assert.equal((await runtime.run(input)).status,'review_required');
});
