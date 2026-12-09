import { useState } from 'react'
import { ArrowUpRight, Play, Video } from 'lucide-react'

export default function VideoResources({videos=[]}){
  const [playing,setPlaying]=useState(null)
  if(!videos.length)return null
  return <section className="video-resources" aria-label="Video tutorial terkait">
    <div className="video-resources-heading"><span className="eyebrow"><Video size={15}/> VIDEO TUTORIAL</span><h2>Belajar lewat penjelasan visual</h2><p>Video berikut adalah materi pendamping dari penerbit lain. Penjelasan dan latihan SAWIT.EDU tetap tersedia di halaman ini.</p></div>
    <div className="video-resources-grid">{videos.map((video,index)=><div className="video-resource" key={video.url}>
      {playing===index?<div className="video-frame"><iframe src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`} title={`Video tutorial: ${video.title}`} allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/></div>:<button className="video-cover" type="button" onClick={()=>setPlaying(index)} aria-label={`Putar video ${video.title} di halaman ini`}><div className="video-cover-orbit" aria-hidden="true"/><span className="video-cover-icon"><Play size={24} fill="currentColor"/></span><small>{video.provider}</small></button>}
      <div className="video-resource-copy"><span>{video.provider} · Bahasa {video.language}</span><h3>{video.title}</h3><div className="video-actions"><button type="button" onClick={()=>setPlaying(playing===index?null:index)} aria-pressed={playing===index} aria-label={`${playing===index?'Tutup':'Putar'} video ${video.title}`}>{playing===index?'Tutup video':'Putar video'} <Play size={14}/></button><a href={video.url} target="_blank" rel="noopener noreferrer">Sumber video <ArrowUpRight size={14}/></a></div></div>
    </div>)}</div>
    <p className="video-resources-note">Semua video pendamping ini berbahasa Indonesia dan dapat diputar di halaman ini. Pemutaran memerlukan internet serta mengikuti izin sematan pemilik video. Gunakan tautan sumber untuk melihat kanal pembuatnya.</p>
  </section>
}
