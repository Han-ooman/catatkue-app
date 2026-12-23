const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
const b=await chromium.launch({args:['--no-sandbox']});
try{
const p=await b.newPage({viewport:{width:390,height:840}});
const errors=[], posts=[];
p.on('pageerror',e=>{console.error(e);errors.push(e)});
const data={produk:[{id:'p1',nama:'Sate pentol ayam',harga_modal:1200,harga_jual:2000,stok:null}],modal:[],konsinyasi:[]};
await p.route('**/*',r=>{
 const req=r.request(),key=req.url().split('/').pop();
 if(req.isNavigationRequest())return r.fulfill({path:'index.html',contentType:'text/html'});
 if(req.method()==='OPTIONS')return r.fulfill({headers:{'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*','Access-Control-Allow-Methods':'POST'}});
 if(!data[key])return r.fulfill({body:'',contentType:'text/javascript'});
 if(req.method()==='POST'){
 const v=req.postDataJSON();posts.push(v);data[key].push(v);
 if(key==='modal')data.produk[0].stok+=v.jumlah;
 }
 return r.fulfill({json:data[key],headers:{'Access-Control-Allow-Origin':'*'}});
});
await p.addInitScript(()=>{window.tailwind={};window.lucide={createIcons(){}}});
await p.goto('https://local.test/');
await p.waitForSelector('#shelfList button',{state:'attached',timeout:3000});
await p.evaluate(()=>{switchTab('stok');document.querySelector('#shelfList button').click()});
await p.fill('#qty','12');assert.match(await p.innerText('#subtotal'),/14.400/);
await p.click('#buyForm .buy');
await p.waitForFunction(()=>document.querySelector('#shelfList').textContent.includes('12 pcs'),null,{timeout:3000});
assert.equal(posts[0].nominal,14400);
await p.evaluate(()=>{switchTab('produk');editProduk('p1')});
assert.equal(await p.locator('#sample canvas').count(),1);
await p.setInputFiles('#picture',{name:'photo.png',mimeType:'image/png',buffer:await p.screenshot()});
await p.waitForSelector('#sample img',{state:'attached',timeout:3000});
await p.selectOption('#art','donat');
assert.equal(await p.locator('#sample canvas').count(),1);
assert.deepEqual(errors,[]);console.log('OK');
}finally{await b.close()}
})();
