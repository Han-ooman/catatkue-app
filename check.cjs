const assert=require('node:assert/strict'),vm=require('node:vm');
const scripts=[...require('fs').readFileSync('index.html','utf8').matchAll(/<script>([\s\S]*?)<\/script>/g)];
const fields={},btn={},posts=[],messages=[];
const context=vm.createContext({console,crypto,tailwind:{},window:{},document:{
 getElementById(id){return fields[id]??={value:'',addEventListener(){},showModal(){},close(){},querySelector(){return btn}}}
},posts,messages});
for(const [,code] of scripts)vm.runInContext(code,context);
(async()=>{
vm.runInContext(`
apiPost=async (url,data)=>posts.push({url,data});
loadAllData=async()=>{};
showToast=msg=>messages.push(msg);
state.produk=[{id:'p1',nama:'Sate pentol ayam',harga_modal:1200,stok:4}];
openBuy(state.produk[0]);`,context);
fields.qty.value='12';fields.buyForm.oninput();
assert.match(fields.subtotal.textContent,/16 pcs/);
const ev={preventDefault(){},currentTarget:fields.buyForm};
await fields.buyForm.onsubmit(ev);
assert.equal(posts[0].url,'/modal');
assert.equal(posts[0].data.nominal,14400);
assert.equal(posts[0].data.barang_id,'p1');
fields.qty.value='2000000'; await fields.buyForm.onsubmit(ev);
assert.equal(posts.length,1);
context.document.getElementById('kons-produk').value='p1';
context.document.getElementById('kons-titip').value='5';
await context.handleAddKonsinyasi(ev);
assert.match(messages.at(-1),/4 pcs/);
assert.equal(posts.length,1);
fields['kons-titip'].value='4';
await context.handleAddKonsinyasi(ev);
assert.equal(posts[1].url,'/konsinyasi');
console.log('OK');
})();
