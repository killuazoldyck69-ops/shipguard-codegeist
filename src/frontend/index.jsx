import React,{useEffect,useState} from 'react';
import ForgeReconciler,{Button,Heading,Inline,Lozenge,SectionMessage,Spinner,Stack,Text} from '@forge/react';
import {invoke} from '@forge/bridge';
const App=()=>{
  const [data,setData]=useState(null); const [err,setErr]=useState(''); const [posted,setPosted]=useState(false);
  useEffect(()=>{invoke('getShipGuard').then(setData).catch(e=>setErr(String(e.message||e)));},[]);
  if(err) return <SectionMessage appearance="error" title="ShipGuard could not read this issue"><Text>{err}</Text></SectionMessage>;
  if(!data) return <Inline><Spinner/><Text> Checking ship-readiness context…</Text></Inline>;
  const app=data.score>=85?'success':data.score>=65?'inprogress':data.score>=45?'moved':'removed';
  return <Stack space="space.150">
    <Heading size="medium">ShipGuard — {data.score}/100</Heading>
    <Inline space="space.100"><Lozenge appearance={app}>{data.verdict}</Lozenge><Text>{data.key} · {data.status}</Text></Inline>
    <Text>{data.summary}</Text>
    <Heading size="small">Context checks</Heading>
    {data.checks.map(c=><Text key={c.key}>{c.ok?'✅':'⚠️'} {c.label} ({c.weight} pts)</Text>)}
    <SectionMessage appearance={data.missing.length?'warning':'confirmation'} title="Next best action"><Text>{data.nextAction}</Text></SectionMessage>
    <Button appearance="primary" isDisabled={posted} onClick={async()=>{await invoke('postChecklist',{missing:data.missing,score:data.score,nextAction:data.nextAction});setPosted(true);}}>{posted?'Checklist posted ✓':'Post checklist as comment'}</Button>
  </Stack>;
};
ForgeReconciler.render(<React.StrictMode><App/></React.StrictMode>);
