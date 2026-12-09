import { Sparkles } from 'lucide-react'

export const RUN_CHARACTERS=[
 {id:'student-m',name:'Mahasiswa',icon:'🧑🏻‍🎓',kind:'human',palette:['#e8c58f','#184e3b','#78a85b']},
 {id:'student-f',name:'Mahasiswi',icon:'👩🏻‍🎓',kind:'human',palette:['#e8b998','#3e4f80','#cd718d']},
 {id:'cat',name:'Kucing',icon:'🐈',kind:'cat',palette:['#e7a85f','#354d43','#e3cb91']},
 {id:'dog',name:'Anjing',icon:'🐕',kind:'dog',palette:['#bd8256','#375942','#d9bb85']},
 {id:'fox',name:'Rubah',icon:'🦊',kind:'fox',palette:['#ef8751','#384f3d','#edcf9d']},
 {id:'rabbit',name:'Kelinci',icon:'🐇',kind:'rabbit',palette:['#dfc9bb','#555d7d','#e3aec2']},
]
export const RUN_COSMETICS=[
 {id:'scarf',name:'Syal Juara',icon:'🧣',cost:80,desc:'Syal berkibar saat berlari.'},
 {id:'glasses',name:'Kacamata Neon',icon:'🕶️',cost:120,desc:'Lensa menyala di lintasan.'},
 {id:'crown',name:'Mahkota Daun',icon:'👑',cost:180,desc:'Mahkota tropis berkilau.'},
 {id:'cape',name:'Jubah Angin',icon:'🦸',cost:240,desc:'Jubah kecil tertiup angin.'},
]
export default function RunnerCustomize({character,equipped,unlocked,balance,onCharacter,onEquip,onBuy}){
 const current=RUN_CHARACTERS.find(c=>c.id===character)||RUN_CHARACTERS[0]
 return <section className="runner-customizer panel">
  <div className="runner-customizer-head"><div><span className="eyebrow"><Sparkles size={13}/> GARASI SAWIT RUN</span><h2>Pilih pelari dan gayamu</h2><p>Koin dari setiap lari tersimpan di saldo. Kosmetik dibeli untuk tiap karakter dan bisa dipakai ulang.</p></div><div className="runner-wallet"><span>DOMPET KOIN</span><strong>◉ {balance}</strong></div></div>
  <div className="runner-character-grid" role="group" aria-label="Pilih karakter">{RUN_CHARACTERS.map(c=><button key={c.id} className={`runner-character ${character===c.id?'active':''}`} onClick={()=>onCharacter(c.id)} aria-pressed={character===c.id}><span>{c.icon}</span><strong>{c.name}</strong><small>{character===c.id?'Dipilih':'Pilih pelari'}</small></button>)}</div>
  <div className="runner-shop-head"><div><span className="eyebrow">TOKO KOSMETIK · {current.name.toUpperCase()}</span><p>Setiap kosmetik dimiliki dan dipakai terpisah untuk karakter ini.</p></div><strong>{equipped?`Terpasang: ${RUN_COSMETICS.find(x=>x.id===equipped)?.name||'Kosmetik'}`:'Tanpa kosmetik'}</strong></div>
  <div className="runner-cosmetic-grid">{RUN_COSMETICS.map(item=>{const key=`${character}:${item.id}`,owned=unlocked.includes(key),active=equipped===item.id;return <article key={item.id} className={`runner-cosmetic ${active?'equipped':''}`}><span>{item.icon}</span><div><strong>{item.name}</strong><small>{item.desc}</small></div>{active?<button disabled>Dipakai</button>:owned?<button onClick={()=>onEquip(item.id)}>Pakai</button>:<button onClick={()=>onBuy(item)} disabled={balance<item.cost}>Beli · {item.cost} ◉</button>}</article>})}</div>
 </section>
}
