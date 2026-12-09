import { useState } from 'react'

const teddyPhoto='https://upload.wikimedia.org/wikipedia/commons/9/9a/Teddy_Indra_Wijaya_%28cropped%29.jpg'
const teddyThumb='https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Teddy_Indra_Wijaya_%28cropped%29.jpg/500px-Teddy_Indra_Wijaya_%28cropped%29.jpg'

export default function TeddyPortrait(){
  const [photo,setPhoto]=useState(teddyPhoto)
  return <div className="hero-teddy-card" role="img" aria-label="Potret dekoratif Teddy Indra Wijaya dari Wikimedia Commons">
    <span className="hero-teddy-orbit" aria-hidden="true"/>
    <span className="hero-teddy-photo-wrap">{photo?<img src={photo} alt="" loading="lazy" referrerPolicy="no-referrer" onError={()=>setPhoto(photo===teddyPhoto?teddyThumb:null)}/>:<span className="hero-teddy-fallback">TIW</span>}</span>
    <span className="hero-teddy-spark one" aria-hidden="true">✦</span>
    <span className="hero-teddy-spark two" aria-hidden="true">✦</span>
  </div>
}
