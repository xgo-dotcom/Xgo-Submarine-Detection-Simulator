const fs=require('fs'),path=require('path');let pass=0,fail=0;const ok=(c,m)=>{c?pass++:(fail++,console.log('FAIL',m))};
const r=fs.existsSync(path.join(__dirname,'README.md'))?fs.readFileSync(path.join(__dirname,'README.md'),'utf8'):'';
ok(r.length>100,'readme');ok(r.includes('New specifications v1000.0'),'specs');ok(/honest demo/i.test(r),'honest limits');
ok(/All Rights Reserved/i.test(r),'rights');ok(/moelzy merges/i.test(r),'permission');ok(fs.readdirSync(__dirname).length>=3,'files present');
console.log(`\n${pass}/${pass+fail} tests passed`);process.exit(fail?1:0);
