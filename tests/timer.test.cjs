"use strict";
const assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm");
const source=fs.readFileSync(require("node:path").join(__dirname,"../universe.js"),"utf8");
const context=vm.createContext({document:{querySelector:()=>({}),getElementById:()=>null},localStorage:{getItem:()=>null},window:{addEventListener:()=>{}},location:{hash:"#home"},W:[],performance:{now:()=>0},setInterval:()=>1,clearInterval:()=>{}});
vm.runInContext(source.replace(/window\.addEventListener\("hashchange",route\);stats\(\);route\(\);\s*$/,""),context);
for(const [s,xp] of [[0,100],[60,100],[60.01,75],[90,75],[90.01,50],[120,50],[120.01,25],[180,25],[180.01,0]])assert.equal(vm.runInContext("speedBonus("+s+")",context),xp);
assert.equal(vm.runInContext("timeLabel(65.9)",context),"1:05");
console.log("Timer scoring boundary tests passed");