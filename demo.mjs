import { SkillRuntime, fixtureModel } from './runtime.mjs';
const runtime = new SkillRuntime({model:fixtureModel});
const result = await runtime.run({
 account:'Fictional Acme', persona:'revenue operations', trigger:'new hiring signal',
 evidence:'your demo team posted a revenue systems role', product:'workflow automation'
});
console.log(JSON.stringify(result,null,2));
