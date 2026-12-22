import * as ResolverModule from '@forge/resolver';
import * as apiModule from '@forge/api';
import { scoreIssue } from '../lib.js';
// Forge bundler ESM/CJS interop: default import can arrive as the CJS
// namespace object ({default: Resolver}) instead of the class itself,
// which crashed with "out_namespaceObject is not a constructor".
// Unwrap defensively so both shapes work.
const Resolver = ResolverModule.default?.default || ResolverModule.default || ResolverModule;
const api = apiModule.default?.default || apiModule.default || apiModule;
const route = apiModule.route || api.route;
const resolver=new Resolver();
resolver.define('getShipGuard', async ({context})=>{
  const key=context.extension.issue.key;
  const res=await api.asUser().requestJira(route`/rest/api/3/issue/${key}?fields=summary,description,assignee,priority,labels,components,subtasks,duedate,status,issuetype,comment,issuelinks`,{headers:{Accept:'application/json'}});
  if(!res.ok) throw new Error('Jira read failed: '+res.status);
  const issue=await res.json();
  issue._comments=issue.fields?.comment?.total||0;
  issue._links=(issue.fields?.issuelinks||[]).length;
  return {key,summary:issue.fields?.summary||'',status:issue.fields?.status?.name||'',...scoreIssue(issue)};
});
resolver.define('postChecklist', async ({context,payload})=>{
  const key=context.extension.issue.key;
  const lines=(payload?.missing||[]).map(m=>'• '+m).join('\n')||'• All ShipGuard checks pass';
  const body={body:{type:'doc',version:1,content:[{type:'paragraph',content:[{type:'text',text:`ShipGuard context checklist for ${key} (score ${payload?.score ?? '?'}/100)\n${lines}\nNext: ${payload?.nextAction||''}`}]}]}};
  const res=await api.asUser().requestJira(route`/rest/api/3/issue/${key}/comment`,{method:'POST',headers:{Accept:'application/json','Content-Type':'application/json'},body:JSON.stringify(body)});
  if(!res.ok) throw new Error('Comment failed: '+res.status);
  return {ok:true};
});
export const handler=resolver.getDefinitions();
