// ShipGuard scoring: pure logic, unit-tested, no Forge imports.
export function adfText(node){
  if(!node) return '';
  if(typeof node==='string') return node;
  let out=node.text||'';
  for(const c of node.content||[]) out+=' '+adfText(c);
  return out.trim();
}
export function scoreIssue(issue){
  const f=issue.fields||{};
  const desc=adfText(f.description);
  const checks=[
    {key:'description',label:'Clear description (80+ chars)',ok:desc.length>=80,weight:18,hint:'Add context, expected outcome and acceptance criteria.'},
    {key:'assignee',label:'Owner assigned',ok:!!f.assignee,weight:14,hint:'Assign one owner so the next step is never ambiguous.'},
    {key:'priority',label:'Priority set',ok:!!(f.priority&&f.priority.name&&f.priority.name!=='Medium'),weight:8,hint:'Set a real priority instead of the default.'},
    {key:'labels',label:'Labels / component context',ok:((f.labels||[]).length+(f.components||[]).length)>0,weight:8,hint:'Add a label or component so related work is findable.'},
    {key:'links',label:'Linked work or references',ok:((issue._links||0)>0),weight:12,hint:'Link the PR, design, incident or parent epic.'},
    {key:'comments',label:'Discussion present',ok:((issue._comments||0)>0),weight:10,hint:'Add one comment with the latest decision or blocker.'},
    {key:'subtasks',label:'Work broken down',ok:((f.subtasks||[]).length>0)||['Sub-task','Bug'].includes(f.issuetype?.name),weight:10,hint:'Break large work into subtasks with clear done states.'},
    {key:'duedate',label:'Due date / target',ok:!!f.duedate,weight:10,hint:'Add a due date so risk is visible before it is late.'},
    {key:'status',label:'Status is moving',ok:!['To Do','Backlog','Open'].includes(f.status?.name),weight:10,hint:'Move it to In Progress or explain why it is waiting.'},
  ];
  const score=checks.filter(c=>c.ok).reduce((s,c)=>s+c.weight,0);
  const missing=checks.filter(c=>!c.ok);
  const verdict=score>=85?'Ship with confidence':score>=65?'Almost ready':score>=45?'Needs context':'High risk — do not ship blind';
  const next=missing.length?missing.sort((a,b)=>b.weight-a.weight)[0].hint:'All context checks pass. Ship it and link the release note.';
  return {score,verdict,checks,missing:missing.map(c=>c.label),nextAction:next,descriptionChars:desc.length};
}
