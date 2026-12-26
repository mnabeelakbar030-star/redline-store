import assert from 'node:assert/strict'
import {mkdir,writeFile,readFile} from 'node:fs/promises'
const base = process.argv[2] || 'http://127.0.0.1:4173'
assert.match(base,/^http:\/\/(127\.0\.0\.1|localhost):\d+$/,'Use a local preview URL')
const {products}=await import('../src/data/products.ts')
const cases=[
 ...['/','/shop','/cart','/checkout','/order-confirmation','/about','/contact'].map(path=>({path,status:200})),
 ...products.map(p=>({path:`/shop/${p.slug}`,status:200})),
 {path:'/does-not-exist',status:404},{path:'/shop/missing-piece',status:404},
 {path:'/shop?category=Knitwear&size=M&color=Oat&maxPrice=20000&sort=price-low',status:200,count:2},
 {path:'/shop?category=Objects&size=XL',status:200,count:0},
 {path:'/shop?category=Nope&sort=broken&maxPrice=garbage',status:200,count:12},
]
const result=[],assets=new Set()
await mkdir('.qa',{recursive:true})
for(const item of cases){
 for(let round=1;round<=2;round++){
  const r=await fetch(base+item.path);const html=await r.text()
  assert.equal(r.status,item.status,item.path)
  assert.ok(html.includes('Demo store: no real orders'),item.path)
  assert.ok(html.includes('Maison Demo'),item.path)
  const title=html.match(/<title>([^<]+)/)?.[1]
  assert.ok(title?.includes('Maison Demo'),item.path)
  if(item.status===404)assert.ok(title.includes('Page not found'),`${item.path}: descriptive 404 title`)
  if(item.count!==undefined)assert.equal([...html.matchAll(/<article class="product-card">/g)].length,item.count,item.path)
  for(const match of html.matchAll(/<img\b[^>]*>/g)){
   assert.match(match[0],/alt="[^"]+"/);assert.match(match[0],/width="\d+"/);assert.match(match[0],/height="\d+"/);assert.match(match[0],/loading="(?:eager|lazy)"/)
  }
  for(const match of html.matchAll(/(?:src|href)="([^"#]+)"/g)){
   if(/\.(js|css|jpg|ttf)(\?|$)/.test(match[1])){assert.ok(match[1].startsWith('/'),match[1]);assets.add(match[1])}
  }
  result.push({path:item.path,request:round,status:r.status,title})
  if(round===1)await writeFile(`.qa/${encodeURIComponent(item.path)}.html`,html)
 }
}
for(const asset of [...assets,'/fonts/manrope.ttf','/fonts/playfair.ttf']){
 const r=await fetch(base+asset);assert.equal(r.status,200,asset);assert.ok((await r.arrayBuffer()).byteLength>0,asset)
}
const pkg=JSON.parse(await readFile('package.json','utf8'))
for(const deps of [pkg.dependencies,pkg.devDependencies])for(const [name,version] of Object.entries(deps))assert.match(version,/^\d+\.\d+\.\d+$/i,`${name} must be pinned`)
await writeFile('.qa/http-results.json',JSON.stringify(result,null,2))
console.log(`PASS: ${cases.length} route/URL cases requested twice (${result.length} responses); ${assets.size+2} local assets; filter counts, image attributes, page titles and exact dependency pins.`)
