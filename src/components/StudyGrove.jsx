import { ArrowUpRight, BookOpen, Leaf, MoveUpRight } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { go } from '../useLearning'

export default function StudyGrove(){
  const reduceMotion=useReducedMotion()
  return <motion.section className="study-grove" aria-labelledby="study-grove-title" initial={reduceMotion?false:{opacity:0,y:35}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.18}} transition={{duration:.65,ease:[.22,.78,.2,1]}}>
    <div className="study-grove-photo"><img src="/images/arli-study-grove.png" alt="Mahasiswa membaca buku di taman yang rindang" loading="lazy"/><span className="study-grove-photo-label"><Leaf size={14}/> CATATAN LAPANGAN · 01</span><span className="study-grove-photo-corner" aria-hidden="true"/></div>
    <div className="study-grove-copy"><div className="study-grove-outline" aria-hidden="true"><span>∫</span><span>✦</span><span>Σ</span></div><span className="eyebrow light"><BookOpen size={15}/> BELAJAR DI MANA SAJA</span><h2 id="study-grove-title">Di bawah rindang,<br/><em>ide mulai tumbuh.</em></h2><p>Rasa ingin tahu bisa muncul di mana saja. Baca konsep dengan tenang, coba rumusnya, lalu lihat bagaimana ilmu teknik menjelaskan dunia di sekitar kita.</p><div className="study-grove-steps"><span><b>01</b> Baca konsep</span><span><b>02</b> Uji rumus</span><span><b>03</b> Bangun intuisi</span></div><button className="study-grove-action" onClick={()=>go('learn')}>Masuk ke ruang belajar <ArrowUpRight size={18}/></button><span className="study-grove-mark" aria-hidden="true"><MoveUpRight size={30}/></span></div>
  </motion.section>
}
