import test from "node:test";import assert from "node:assert/strict";import{categorize,markRecurring,parseStatement}from"../lib/finance.ts";
test("recognizes common merchant rules",()=>{assert.equal(categorize("NETFLIX.COM",-15.49),"Subscriptions");assert.equal(categorize("SHELL OIL",-40),"Gas")});
test("normalizes debit and credit columns",()=>{const t=parseStatement("Date,Merchant,Debit,Credit\n2026-01-01,Coffee,5.00,\n2026-01-02,Payroll,,1000");assert.equal(t[0].amount,-5);assert.equal(t[1].amount,1000)});
test("detects monthly recurring charges",()=>{const t=parseStatement("Date,Description,Amount\n2026-01-01,NETFLIX,-15.49\n2026-02-01,NETFLIX,-15.49");assert.ok(markRecurring(t).every(x=>x.recurring))});
