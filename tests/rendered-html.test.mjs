import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";
async function render(){const workerUrl=new URL("../dist/server/index.js",import.meta.url);workerUrl.searchParams.set("test",`${process.pid}-${Date.now()}`);const {default:worker}=await import(workerUrl.href);return worker.fetch(new Request("http://localhost/",{headers:{accept:"text/html"}}),{ASSETS:{fetch:async()=>new Response("Not found",{status:404})}},{waitUntil(){},passThroughOnException(){}})}
test("renders LSTS Web Academy",async()=>{const response=await render();assert.equal(response.status,200);const html=await response.text();assert.match(html,/LSTS Web Academy/i);assert.match(html,/Learn to Code/i);assert.match(html,/lang="vi"/i)});

test("lesson 1 contains the complete gated learning and report flow",async()=>{
  const source=await readFile(new URL("../app/lesson-one.tsx",import.meta.url),"utf8");
  for(const code of ["WEB101","HTML09","CSS202","JS303","MASTER"]) assert.match(source,new RegExp(code));
  assert.match(source,/const questions=\[/);
  const questionLabels=source.match(/\[\"[^\"]+\",\[/g)??[];
  assert.equal(questionLabels.length,16);
  for(const section of ["Learning Objectives (KUD)","Learning Progress","Knowledge Assessment","Practical Evidence","Learning Reflection"]) assert.ok(source.includes(section),`missing report section: ${section}`);
  assert.match(source,/lsts-lesson-1-v2/);
  assert.match(source,/window\.print\(\)/);
});
