import { useId, useState } from 'react'

const officialPortrait='https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Prabowo_Subianto_2024_official_portrait.jpg/500px-Prabowo_Subianto_2024_official_portrait.jpg'

function PalmTree({x,y,scale=1,delay='0s',warm=false}){
  return <g transform={`translate(${x} ${y}) scale(${scale})`} className={warm?'hero-palm warm':'hero-palm'} style={{'--tree-delay':delay}}>
    <ellipse cx="0" cy="7" rx="64" ry="11" fill="#092b25" opacity=".44"/>
    <path d="M-15 0 C-11-74 -21-157 -10-240 L12-240 C20-166 7-80 16 0Z" fill="url(#heroTrunk)" stroke="#1b3429" strokeWidth="4"/>
    {[0,1,2,3,4,5,6].map(i=><path key={i} d={`M-12 ${-23-i*30} Q0 ${-13-i*30} 13 ${-26-i*30}`} fill="none" stroke="#534934" strokeWidth="4" opacity=".65"/>)}
    <g className="hero-palm-crown">
      <circle cy="-242" r="18" fill="#315d3a"/>
      {[-150,-117,-82,-47,-14,19,52,86,121,154].map((angle,i)=><g key={angle} transform={`translate(0 -242) rotate(${angle})`}>
        <path d="M0 0 Q56 -25 153 3" fill="none" stroke="#1a4b37" strokeWidth="5" strokeLinecap="round"/>
        {[0,1,2,3,4,5,6].map(j=>{const base=18+j*18;return <g key={j}>
          <path d={`M${base} -7 Q${base+17} -39 ${base+43} -27 Q${base+23} -21 ${base+9} 0Z`} fill={i%3===0?'#7d995a':'#5c8550'} stroke="#2d603e" strokeWidth="1.3"/>
          <path d={`M${base} 2 Q${base+20} 34 ${base+45} 27 Q${base+24} 22 ${base+8} -1Z`} fill={i%2===0?'#4f7945':'#759653'} stroke="#2d603e" strokeWidth="1.3"/>
        </g>})}
      </g>)}
      <circle cx="-8" cy="-223" r="7" fill="#e5a948"/><circle cx="8" cy="-225" r="7" fill="#d58035"/>
    </g>
  </g>
}

export default function HeroSatireScene(){
  const id=useId().replace(/:/g,'')
  const [photoLoaded,setPhotoLoaded]=useState(false)
  return <svg className={photoLoaded?'hero-satire-scene photo-ready':'hero-satire-scene'} viewBox="0 0 760 700" role="img" aria-labelledby={`${id}-title ${id}-desc`}>
    <title id={`${id}-title`}>Foto Pak Prabowo dalam adegan ilustratif pohon sawit</title>
    <desc id={`${id}-desc`}>Potret resmi Pak Prabowo dari Wikimedia Commons bergerak perlahan dalam komposisi grafis. Sawit, obor, dan api adalah ilustrasi fiksi; bukan dokumentasi peristiwa nyata.</desc>
    <defs>
      <linearGradient id="heroSky" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#143d30"/><stop offset=".54" stopColor="#315b3b"/><stop offset="1" stopColor="#7b673e"/></linearGradient>
      <radialGradient id="heroSun"><stop stopColor="#ffe4a3"/><stop offset=".42" stopColor="#f5ab59"/><stop offset="1" stopColor="#ef8a3c" stopOpacity="0"/></radialGradient>
      <linearGradient id="heroTrunk" x1="0" x2="1"><stop stopColor="#443d2d"/><stop offset=".5" stopColor="#97744a"/><stop offset="1" stopColor="#4c4833"/></linearGradient>
      <linearGradient id="heroFire" x1="0" x2="0" y1="1" y2="0"><stop stopColor="#e95e22"/><stop offset=".62" stopColor="#ffaf3e"/><stop offset="1" stopColor="#ffe0a1"/></linearGradient>
      <pattern id="heroDots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.7" fill="#f5bd75" opacity=".22"/></pattern>
      <filter id="heroSoftGlow"><feGaussianBlur stdDeviation="13"/></filter>
      <clipPath id={`${id}-photo-clip`}><path d="M456 265 Q444 265 439 283 L433 562 Q433 591 457 599 L620 599 Q644 593 644 564 L637 282 Q634 265 615 265Z"/></clipPath>
    </defs>
    <rect width="760" height="700" fill="url(#heroSky)"/>
    <circle cx="382" cy="302" r="237" fill="url(#heroSun)" opacity=".77"/>
    <circle className="hero-sun-ring" cx="382" cy="302" r="186" fill="none" stroke="#f5bf73" strokeOpacity=".42" strokeWidth="2"/>
    <circle cx="382" cy="302" r="222" fill="none" stroke="#f5bf73" strokeOpacity=".22" strokeWidth="1"/>
    <path d="M0 102 L178 0 H235 L0 152ZM0 188 L305 0 H335 L0 221ZM495 0 H518 L760 158 V187Z" fill="#f0b86f" opacity=".09"/>
    <path d="M0 590 Q104 536 207 577 T430 572 T760 574 V700 H0Z" fill="#1a4d39"/>
    <path d="M0 633 Q124 592 250 627 T520 617 T760 636 V700 H0Z" fill="#10382e"/>
    <path d="M0 638 Q190 650 355 631 T760 642" fill="none" stroke="#d8aa5c" strokeOpacity=".36" strokeWidth="3"/>
    <g opacity=".55"><PalmTree x={84} y={583} scale={.55} delay="-.8s"/><PalmTree x={702} y={580} scale={.48} delay="-1.3s"/></g>
    <g className="hero-wind" fill="none" stroke="#d9e3b3" strokeLinecap="round" opacity=".35">
      <path d="M45 254 Q78 245 107 251" strokeWidth="3"/><path d="M90 276 Q125 267 163 274" strokeWidth="2"/><path d="M613 214 Q648 207 697 213" strokeWidth="2"/>
    </g>
    <g className="hero-palm-main"><PalmTree x={246} y={618} scale={1.31} warm/></g>
    <ellipse cx="516" cy="621" rx="95" ry="13" fill="#071d1b" opacity=".45"/>
    {/* Figur karikatur orisinal, bukan potret atau dokumentasi. */}
    <g className="hero-figure">
      <path d="M483 549 L476 617 L499 622 L516 558Z M536 559 L544 618 L568 619 L562 549Z" fill="#262c2b" stroke="#112824" strokeWidth="4"/>
      <path d="M470 613 Q484 604 502 614 L503 625 L464 625Z M544 612 Q558 606 570 615 L574 625 L537 625Z" fill="#1b2727"/>
      <path d="M470 414 Q510 393 553 413 Q578 428 575 479 L562 567 Q518 589 470 559 L453 478 Q453 433 470 414Z" fill="#f0ebdc" stroke="#324436" strokeWidth="5"/>
      <path d="M513 411 L513 560 M473 459 Q519 474 564 457" fill="none" stroke="#a49c82" strokeWidth="3"/>
      <path d="M497 416 L514 438 L531 415" fill="none" stroke="#c3b99a" strokeWidth="4"/>
      <path d="M479 464 L502 466 L502 487 Q491 493 479 485Z M527 466 L551 464 L550 485 Q540 492 528 486Z" fill="#e3ddca" stroke="#a9a28a" strokeWidth="2"/>
      <path d="M489 473 L500 473 M530 473 L545 473" stroke="#a9a28a" strokeWidth="2"/>
      <path d="M558 436 Q579 457 585 487 L598 523 L578 529 Q558 500 549 469Z" fill="#f0ebdc" stroke="#324436" strokeWidth="4"/>
      <path d="M577 518 Q583 511 595 517 Q602 525 593 534 L580 531Z" fill="#d9a678" stroke="#654e3e" strokeWidth="2"/>
      <path d="M490 390 L493 418 Q513 431 535 418 L535 386Z" fill="#c58e67"/>
      <path d="M465 348 Q452 343 455 355 Q455 367 468 369 M559 348 Q574 343 573 356 Q570 369 558 370" fill="#c9926d" stroke="#59483a" strokeWidth="2"/>
      <path d="M464 336 Q462 296 498 289 Q536 281 558 307 Q566 318 565 344 L562 365 Q557 393 528 402 Q510 407 490 398 Q467 388 464 361Z" fill="#d9a678" stroke="#59483a" strokeWidth="3"/>
      <path d="M465 339 Q457 310 475 292 Q492 276 522 284 Q550 283 561 301 L562 328 Q552 315 543 306 Q523 320 499 314 Q482 318 469 333Z" fill="#c6c9c1" stroke="#4b514b" strokeWidth="3"/>
      <path d="M466 326 Q481 306 507 302 Q529 299 545 292 M476 303 Q496 285 517 288 M547 306 Q559 321 558 335" fill="none" stroke="#f2f0e7" strokeWidth="7" strokeLinecap="round"/>
      <path d="M483 347 Q492 340 502 344 M525 344 Q536 338 545 346" fill="none" stroke="#4b3b31" strokeWidth="5" strokeLinecap="round"/>
      <g className="hero-eyes"><path d="M485 353 Q493 347 501 352 M526 351 Q534 346 543 352" fill="none" stroke="#392d27" strokeWidth="3" strokeLinecap="round"/><circle cx="495" cy="352" r="2" fill="#292923"/><circle cx="534" cy="351" r="2" fill="#292923"/></g>
      <path d="M514 348 Q508 364 513 369 Q519 373 524 367" fill="none" stroke="#9d674f" strokeWidth="3" strokeLinecap="round"/>
      <path d="M490 373 Q514 392 540 370 Q531 392 515 393 Q498 393 490 373Z" fill="#f3e0cb" stroke="#8b5b48" strokeWidth="2"/>
      <path d="M491 375 Q514 385 539 374" fill="none" stroke="#9c6a58" strokeWidth="2"/>
      <g className="hero-torch-arm">
        <path d="M471 438 Q451 455 432 477 L398 497 L410 514 Q469 500 482 470Z" fill="#f0ebdc" stroke="#324436" strokeWidth="4"/>
        <path d="M392 495 Q380 498 383 508 Q389 516 407 513 L416 503Z" fill="#d9a678" stroke="#654e3e" strokeWidth="2"/>
        <path d="M393 503 L368 454" stroke="#5b4632" strokeWidth="9" strokeLinecap="round"/>
        <path d="M368 458 Q356 435 362 419 Q366 427 372 430 Q371 409 380 396 Q383 415 391 422 Q398 409 401 403 Q407 432 387 457Z" fill="url(#heroFire)" stroke="#ffca68" strokeWidth="3" className="hero-torch-flame"/>
      </g>
      <path d="M464 479 L482 481 M549 480 L563 480" stroke="#c8ba98" strokeWidth="2"/>
    </g>
    <g className="hero-photo-figure" opacity={photoLoaded?1:0} aria-hidden="true">
      <path className="hero-photo-frame-edge" d="M456 258 Q436 260 430 284 L424 563 Q425 600 458 610 L624 610 Q656 602 655 563 L646 283 Q642 259 619 258Z" fill="#0b2c28" stroke="#e5b06b" strokeWidth="4"/>
      <g clipPath={`url(#${id}-photo-clip)`}><image href={officialPortrait} x="433" y="264" width="211" height="336" preserveAspectRatio="xMidYMid slice" onLoad={()=>setPhotoLoaded(true)} onError={()=>setPhotoLoaded(false)} className="hero-photo-image"/></g>
      <path d="M452 278 Q447 282 447 302 M620 581 Q634 575 634 559" fill="none" stroke="#ffe0a7" strokeWidth="3" opacity=".65"/>
      <path d="M451 604 Q541 629 629 603" fill="none" stroke="#f7b66a" strokeWidth="3" opacity=".6"/>
    </g>
    <g className="hero-photo-torch" opacity={photoLoaded?1:0} aria-hidden="true">
      <path d="M435 488 Q415 505 392 510" fill="none" stroke="#f0ebdc" strokeWidth="20" strokeLinecap="round"/>
      <circle cx="392" cy="510" r="10" fill="#ce9a74" stroke="#684b37" strokeWidth="2"/>
      <path d="M393 505 L368 454" stroke="#5b4632" strokeWidth="9" strokeLinecap="round"/>
      <path d="M368 458 Q356 435 362 419 Q366 427 372 430 Q371 409 380 396 Q383 415 391 422 Q398 409 401 403 Q407 432 387 457Z" fill="url(#heroFire)" stroke="#ffca68" strokeWidth="3" className="hero-torch-flame"/>
    </g>
    <g className="hero-ground-fire" transform="translate(329 594)">
      <ellipse className="hero-fire-halo" rx="105" ry="45" fill="#ff9d3e" opacity=".18"/>
      <ellipse rx="86" ry="25" fill="#f26d2e" opacity=".55" filter="url(#heroSoftGlow)"/>
      {[[-61,.64,-.7],[-29,.94,-.2],[2,1.2,-1],[30,.84,-.45],[60,.58,-1.3]].map(([x,s,delay],i)=><g key={i} transform={`translate(${x} 0) scale(${s})`}>
        <path className="hero-fire-flame" style={{'--flame-delay':`${delay}s`}} d="M-22 7 Q-29-18 -12-32 Q-8-13 -2-20 Q-6-53 13-68 Q10-39 21-29 Q35-13 21 7Z" fill="url(#heroFire)" stroke="#ffb65b" strokeWidth="2"/>
      </g>)}
      <path d="M-80 11 Q0 -10 82 12" fill="none" stroke="#ffb450" strokeWidth="4" opacity=".8"/>
    </g>
    <g className="hero-smoke" fill="none" stroke="#e5d7b2" strokeWidth="4" strokeLinecap="round" opacity=".35">
      <path d="M267 542 Q250 523 263 505 Q276 487 265 471"/>
      <path d="M302 522 Q291 505 306 488 Q321 471 311 451"/>
      <path d="M345 526 Q330 503 346 484 Q362 467 351 447"/>
    </g>
    {[0,1,2,3,4].map(i=><circle key={i} className="hero-ember" style={{'--ember-delay':`${i*-.45}s`}} cx={282+i*19} cy={572-i*9} r={i%2?3:2} fill="#ffbd67"/>)}
    <path d="M42 50 H196 M42 50 V103 M718 650 H591 M718 650 V602" fill="none" stroke="#f3c783" strokeWidth="2" opacity=".62"/>
    <rect x="0" y="0" width="760" height="700" fill="url(#heroDots)" pointerEvents="none"/>
  </svg>
}
