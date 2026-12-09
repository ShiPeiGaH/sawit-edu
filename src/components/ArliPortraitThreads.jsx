import { useLayoutEffect, useRef, useState } from 'react'

const avatar = '/images/arli-portrait.png'

function threadPath(startX, endX, endY) {
  const startY = 24
  const bendY = startY + (endY - startY) * 0.55
  return `M ${startX} ${startY} C ${startX - 1} ${bendY} ${endX + 1} ${endY - 6} ${endX} ${endY}`
}

export default function ArliPortraitThreads() {
  const compositionRef = useRef(null)
  const [photoReady, setPhotoReady] = useState(false)
  const [photoFailed, setPhotoFailed] = useState(false)
  const [anchors, setAnchors] = useState(null)

  useLayoutEffect(() => {
    const composition = compositionRef.current
    const scene = composition?.parentElement
    const teddy = scene?.querySelector('.hero-teddy-card')
    const prabowo = scene?.querySelector('.hero-photo-frame-edge')
    if (!composition || !teddy || !prabowo) return

    const update = () => {
      const frame = composition.getBoundingClientRect()
      if (!frame.width || !frame.height) return
      const locate = element => {
        const bounds = element.getBoundingClientRect()
        return {
          x: ((bounds.left + bounds.width / 2 - frame.left) / frame.width) * 100,
          y: ((bounds.top - frame.top) / frame.height) * 100,
        }
      }
      setAnchors({ teddy: locate(teddy), prabowo: locate(prabowo) })
    }

    const observer = new ResizeObserver(update)
    ;[composition, teddy, prabowo].forEach(element => observer.observe(element))
    window.addEventListener('resize', update)
    const frameId = requestAnimationFrame(update)
    return () => {
      cancelAnimationFrame(frameId)
      observer.disconnect()
      window.removeEventListener('resize', update)
    }
  }, [])

  const strands = anchors ? [
    { side: 'left', start: 27, end: anchors.teddy, offset: -1.7 },
    { side: 'left', start: 31, end: anchors.teddy, offset: 1.7 },
    { side: 'right', start: 69, end: anchors.prabowo, offset: -1.7 },
    { side: 'right', start: 73, end: anchors.prabowo, offset: 1.7 },
  ] : []

  return <div ref={compositionRef} className="hero-thread-composition" role="img" aria-label="Potret Arli berbentuk bulat di antara dua tangan. Benang dari tangan menyentuh tepi atas bingkai dua potret di bawahnya, tanpa melintasi foto.">
    <svg className="hero-thread-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      {strands.map(({ side, start, end, offset }, index) => <g key={index}>
        <path className="hero-thread-shadow" d={threadPath(start, end.x + offset, end.y)}/>
        <path className={`hero-thread-line ${side}`} d={threadPath(start, end.x + offset, end.y)}/>
        <circle className={`hero-thread-node ${side}`} cx={end.x + offset} cy={end.y} r=".44"/>
      </g>)}
    </svg>
    <img className="hero-real-hands" src="/images/puppeteer-hands.png" alt="" aria-hidden="true"/>
    <div className="hero-arli-card">
      <span className="hero-arli-photo">{!photoFailed && <img src={avatar} alt="" onLoad={() => setPhotoReady(true)} onError={() => setPhotoFailed(true)} className={photoReady ? 'ready' : ''}/>}<span className="hero-arli-fallback" aria-hidden="true">A</span></span>
    </div>
  </div>
}
