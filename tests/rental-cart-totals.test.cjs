// Run: node tests/rental-cart-totals.test.cjs
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const root = path.join(__dirname, "..");
const source = fs.readFileSync(path.join(root, "assets/app.js"), "utf8");
const helper = source.match(/const rentalCartAmounts = [\s\S]*?\n};/)[0];
const calculate = vm.runInNewContext(helper + "\nrentalCartAmounts;");
const items = [{rateCents:7500,days:2},{rateCents:5000,days:2}];
const getRange = item => item.days ? {days:item.days} : null;
const welcome = {welcomeDiscountAvailable:true,welcomeDiscountCents:500};
const check = (items,account,cash,expected) => assert.deepEqual(
  JSON.parse(JSON.stringify(calculate(items,getRange,account,cash))), expected);
check(items,null,false,{subtotal:25000,discount:0,total:25000});
check(items,welcome,false,{subtotal:25000,discount:500,total:24500});
check(items,welcome,true,{subtotal:25000,discount:0,total:25000});
check([{rateCents:100,days:1}],welcome,false,{subtotal:100,discount:0,total:100});
check([{rateCents:7500,days:1},{rateCents:5000,days:3}],null,false,{subtotal:22500,discount:0,total:22500});
check([{rateCents:7500,days:0}],welcome,false,{subtotal:0,discount:0,total:0});
check(items,{welcomeDiscountAvailable:false,welcomeDiscountCents:500},false,{subtotal:25000,discount:0,total:25000});
check([],welcome,false,{subtotal:0,discount:0,total:0});
console.log("8 rental total cases passed");
