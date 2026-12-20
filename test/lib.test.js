import test from 'node:test'; import assert from 'node:assert';
import {scoreIssue,adfText} from '../src/lib.js';
test('adf text',()=>assert.equal(adfText({content:[{content:[{text:'hello'}]}]}),'hello'));
test('full context scores 100',()=>{const r=scoreIssue({_links:2,_comments:3,fields:{description:{content:[{content:[{text:'x'.repeat(90)}]}]},assignee:{},priority:{name:'High'},labels:['api'],subtasks:[{}],duedate:'2026-12-30',status:{name:'In Progress'}}});assert.equal(r.score,100);assert.equal(r.missing.length,0);});
test('empty issue is high risk',()=>{const r=scoreIssue({fields:{status:{name:'To Do'}}});assert.ok(r.score<45);assert.match(r.verdict,/High risk/);});
