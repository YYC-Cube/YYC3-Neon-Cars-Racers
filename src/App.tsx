import { useEffect, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent, ReactNode } from 'react'

const cars = [
  { name: 'Tesla Model S Plaid', type: 'ELÉCTRICO', tier: 'INICIAL', color: '#a5b7cc', price: 0, speed: 252, boost: 23, pull: 121 },
  { name: 'Porsche 911 GT3', type: 'SUPERAUTO', tier: 'ÉPICO', color: '#92bcb1', price: 450, speed: 272, boost: 26, pull: 114 },
  { name: 'Lamborghini Huracán', type: 'SUPERAUTO', tier: 'LEGENDARIO', color: '#e4a15f', price: 1000, speed: 291, boost: 29, pull: 128 },
  { name: 'Bugatti Chiron', type: 'HIPERAUTO', tier: 'LEYENDA', color: '#a0a9db', price: 1800, speed: 315, boost: 32, pull: 140 },
]
const bots = [
  { name: 'Ghost', car: 'Porsche 911 GT3', color: '#92bcb1', initials: 'GH', lane: -0.62, speed: 211 },
  { name: 'Viper', car: 'Lamborghini Huracán', color: '#e4a15f', initials: 'VP', lane: 0.61, speed: 226 },
  { name: 'Phantom', car: 'Bugatti Chiron', color: '#a0a9db', initials: 'PH', lane: 0.06, speed: 239 },
]
const finish = 2400
const obstacles = [{ at: 310, lane: 0 }, { at: 570, lane: .67 }, { at: 810, lane: -.67 }, { at: 1050, lane: 0 }, { at: 1290, lane: .67 }, { at: 1510, lane: 0 }, { at: 1730, lane: -.67 }, { at: 1950, lane: .67 }, { at: 2200, lane: 0 }]
const airTime = .72
const fresh = () => ({ distance: 0, speed: 0, lane: 0, lateral: 0, braking: false, jump: 0, jumps: 0, nitro: 100, time: 0, hit: 0, rivals: [0, 0, 0] })
type Race = ReturnType<typeof fresh>
type IconName = 'flag' | 'car' | 'bolt' | 'coin' | 'play' | 'trophy' | 'keyboard' | 'lock' | 'check' | 'arrow' | 'map' | 'expand'

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    flag: <><path d="M4 22V3m0 1c7-5 9 4 16 0v11c-7 4-9-5-16 0"/><path d="M9 3v5m5 1v5M4 9c7-4 9 4 16 0"/></>,
    car: <><path d="m5 11 2-5h10l2 5m-16 2 2-2h14l2 2v6H3zm2 6v2m14-2v2M7 15h2m6 0h2"/></>,
    bolt: <path d="m13 2-9 12h7l-1 8 10-12h-7l1-8Z"/>,
    coin: <><circle cx="12" cy="12" r="9"/><path d="m13 6-5 7h4l-1 5 5-7h-4z"/></>,
    play: <path d="m8 5 12 7-12 7z" fill="currentColor"/>,
    trophy: <><path d="M8 21h8m-4-5v5M7 3h10v7a5 5 0 0 1-10 0zM7 5H3v2a4 4 0 0 0 4 4m10-6h4v2a4 4 0 0 1-4 4"/></>,
    keyboard: <><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h1m4 0h1m4 0h1M6 13h1m4 0h1m4 0h1m-8 3h6"/></>,
    lock: <><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
    map: <><path d="M12 22s7-7 7-13A7 7 0 0 0 5 9c0 6 7 13 7 13Z"/><circle cx="12" cy="9" r="2"/></>,
    expand: <path d="M8 4H4v4m12-4h4v4M4 16v4h4m12-4v4h-4"/>,
  }
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}

function RearCar({ x, y, scale, color, tilt = 0, variant = 0, braking = false }: { x: number; y: number; scale: number; color: string; tilt?: number; variant?: number; braking?: boolean }) {
  const [spriteFailed, setSpriteFailed] = useState(false)
  return <g transform={`translate(${x} ${y}) scale(${scale}) rotate(${tilt} 0 14)`}>
    {variant === 0 && !spriteFailed ? <image href={`${import.meta.env.BASE_URL}tesla-plaid.webp`} x="-64" y="-75" width="128" height="91" onError={() => setSpriteFailed(true)}/> : <>
    <rect x="-57" y="-12" width="17" height="29" rx="5" fill="#080810"/><rect x="40" y="-12" width="17" height="29" rx="5" fill="#080810"/>
    <path d={variant === 2 ? 'M-64 5-61-16-42-23-25-36H25L42-23 61-16 64 5 51 12H-51Z' : 'M-62 7-60-14-51-23-38-28-28-42Q0-50 28-42L38-28 51-23 60-14 62 7 51 12H-51Z'} fill={color} stroke="#c1cbd1" strokeWidth=".8"/>
    <path d="M-33-28-24-40Q0-45 24-40L33-28Z" fill="url(#glass)" stroke="#7d8c98"/>
    <path d="M-60-13-49-20H49L60-13 59 5 49 10H-49L-59 5Z" fill="url(#rear)"/>
    {variant === 1 && <path d="M-44-30v10m88-10v10m-53-11h106" stroke="#151d25" strokeWidth="3.4"/>}
    <path d={variant === 3 ? 'M-50-15H50v2H-50Z' : 'm-57-15 22 2 9 4-26-1zm114 0-22 2-9 4 26-1z'} fill="#ed4c35" stroke="#ff9c82" strokeWidth=".7"/>
    <path d="M-49 3h98l-7 5h-84Z" fill="#0b1017"/>
    <rect x="-10" y="-7" width="20" height="6" rx="1.5" fill="#1c2830" stroke="#8d99a1" strokeWidth=".7"/>
    </>}
    {braking && <g fill="#ff511f" filter="url(#blur)"><ellipse cx="-47" cy={variant === 0 && !spriteFailed ? -37 : -12} rx="11" ry="4"/><ellipse cx="47" cy={variant === 0 && !spriteFailed ? -37 : -12} rx="11" ry="4"/></g>}
  </g>
}

const horizon = 263
const contact = 415
const project = (z: number) => horizon + (contact - horizon) / (1 + z / 72)
const road = (y: number) => (y - horizon) * 2.25
const carHeight = (y: number) => (y - horizon) / (contact - horizon)

function Track({ race, active, car }: { race: Race; active: boolean; car: number }) {
  const svg = useRef<SVGSVGElement>(null)
  const [laneScale, setLaneScale] = useState(1)
  useEffect(() => {
    if (!svg.current) return
    const observer = new ResizeObserver(([{ contentRect: { width, height } }]) => {
      if (height) setLaneScale(Math.min(1, Math.max(.19, (width * 490 / height / 2 - 64) / road(contact))))
    })
    observer.observe(svg.current)
    return () => observer.disconnect()
  }, [])
  const stripes = Array.from({ length: 25 }, (_, i) => i * 17 + 4 - (race.distance % 17)).filter(z => z > 1)
  const rivalArt = bots.map((bot, i) => {
    const obstacle = active ? obstacles.find(o => o.at - race.rivals[i] > -16 && o.at - race.rivals[i] < 100 && Math.abs(o.lane - bot.lane) < .32) : undefined
    const avoid = obstacle ? .4 * Math.sin(Math.PI * (obstacle.at - race.rivals[i] + 16) / 116) * (bot.lane > .2 ? -1 : 1) : 0
    return { ...bot, variant: i + 1, lane: bot.lane + avoid + (active ? Math.sin(race.time * .63 + i) * .1 : 0), z: active ? race.rivals[i] - race.distance + [12, 20, 31][i] : [46, 63, 84][i] }
  }).filter(bot => bot.z >= 0 && bot.z < 460).sort((a, b) => b.z - a.z)
  const jumpPhase = race.jump / airTime
  const lift = 4 * jumpPhase * (1 - jumpPhase) * 37
  const playerX = 450 + race.lane * road(contact) * laneScale
  const finishY = project(finish - race.distance)
  return <svg ref={svg} aria-hidden="true" viewBox="0 0 900 490" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
    <defs>
      <linearGradient id="sky" x2="0" y2="1"><stop stopColor="#23394d"/><stop offset="1" stopColor="#9a8272"/></linearGradient>
      <linearGradient id="asphalt" x2="0" y2="1"><stop stopColor="#313a42"/><stop offset="1" stopColor="#141c24"/></linearGradient>
      <linearGradient id="glass" x2="0" y2="1"><stop stopColor="#344b58"/><stop offset="1" stopColor="#131c26"/></linearGradient>
      <linearGradient id="rear" x2="0" y2="1"><stop stopColor="#546269"/><stop offset="1" stopColor="#17202a"/></linearGradient>
      <pattern id="hazards" width="17" height="16" patternUnits="userSpaceOnUse" patternTransform="skewX(-16)"><rect width="17" height="16" fill="#c39e58"/><path d="M0 0h8v16H0Z" fill="#343437"/></pattern>
      <pattern id="finish-check" width="22" height="10" patternUnits="userSpaceOnUse"><path d="M0 0h11v5H0zm11 5h11v5H11Z" fill="#ecede4"/></pattern>
      <filter id="blur" x="-100%" y="-150%" width="300%" height="400%"><feGaussianBlur stdDeviation="4"/></filter>
    </defs>
    <path d="M0 0h900v490H0z" fill="url(#sky)"/>
    <path d="m0 212 107-69 72 67 103-37 102 71 64 19 89-31 100-62 118 56 145-56v320H0z" fill="#202e38"/>
    <path d="M450 263 990 490H-90Z" fill="url(#asphalt)"/>
    <image href={`${import.meta.env.BASE_URL}neon-ridge.webp`} width="900" height="490" preserveAspectRatio="none"/>
    {stripes.map((z, i) => {
      const y = project(z), end = project(z + 9), lane = i % 2 === 0 ? -.47 : .47
      return <path key={i} d={`M${450 + road(y) * lane * laneScale} ${y}L${450 + road(end) * lane * laneScale} ${end}`} stroke="#10151c" opacity=".56" strokeWidth={Math.max(.5, carHeight(y) * 3)}/>
    })}
    {finish - race.distance < 220 && <g transform={`translate(450 ${finishY}) scale(${carHeight(finishY) * laneScale} ${carHeight(finishY)})`}><path d="M-390-8H390L418 2H-418Z" fill="url(#finish-check)" opacity=".8"/></g>}
    {obstacles.filter(o => o.at - race.distance > -10 && o.at - race.distance < 620).reverse().map(o => {
      const y = project(Math.max(0, o.at - race.distance))
      return <g key={o.at} transform={`translate(${450 + road(y) * o.lane * laneScale} ${y}) scale(${carHeight(y)})`}>
        <path d="M-56 9-48-8-36-18H36L48-8 56 9Z" fill="#121921" opacity=".68"/>
        <path d="M-55 4-41-13H41L55 4Z" fill="#4b4b4d" stroke="#939897" strokeWidth="1.1"/>
        <path d="M-54 4-45-4H45L54 4Z" fill="url(#hazards)"/>
        <path d="M-33-9h66m-17-8h32" stroke="#a0a299" opacity=".5"/>
      </g>
    })}
    {rivalArt.map(bot => {
      const y = project(bot.z)
      const x = 450 + road(y) * bot.lane * laneScale
      return <g key={bot.name}><ellipse cx={x} cy={y + 5} rx={61 * carHeight(y)} ry={8 * carHeight(y)} fill="#0a1017" opacity=".8" filter="url(#blur)"/><RearCar x={x} y={y - 8} scale={carHeight(y) * .91} color={bot.color} variant={bot.variant}/></g>
    })}
    <ellipse cx={playerX} cy={contact + 9} rx={69 - lift * .22} ry="11" fill="#090f14" opacity={.9 - lift * .013} filter="url(#blur)"/>
    <RearCar x={playerX} y={contact - lift - 9} scale={1.18} color={cars[car].color} variant={car} braking={race.braking} tilt={race.lateral * 2.5 + (race.hit ? Math.sin(race.hit * 29) * race.hit * 7 : 0)}/>
  </svg>
}

function CarArt({ i, color }: { i: number; color: string }) {
  const shapes = ['M12 57l9-13 39-7 24-19q23-10 52-2l35 20 30 4 13 12v12H10Z', 'M12 57l12-14 36-6 29-21q25-5 48 3l29 17 31 5 15 10v13H10Z', 'M10 57l25-14 31-7 33-20 33 1 34 18 35 4 12 12v13H10Z', 'M10 57l20-14 31-5 27-18q18-10 48-4l33 21 29 1 15 12v14H10Z']
  return <svg aria-hidden="true" viewBox="0 0 225 83" className="h-full w-full max-w-57 drop-shadow-[0_5px_12px_#0b0716]">
    <defs><linearGradient id={`paint${i}`} x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stopColor={color}/><stop offset=".56" stopColor={color}/><stop offset="1" stopColor="#292038"/></linearGradient></defs>
    <ellipse cx="112" cy="70" rx="103" ry="7" fill="#090711" opacity=".7"/>
    <path d={shapes[i]} fill={`url(#paint${i})`} stroke={color} strokeWidth="1.1"/>
    <path d="m71 36 20-15q21-7 44-2l26 17-42 1z" fill="#201a32" stroke="#e4d5fa" strokeOpacity=".55"/>
    <path d="m114 19 5 18m-48 0-9 15 5 8h77m-18-19h11" fill="none" stroke="#211932" strokeWidth="1.5" opacity=".75"/>
    <path d="m18 49 23-5-8 7zm175-7 11 2 5 5-16-2z" fill="#f7eaff"/><path d="m200 44 9 3" stroke="#ff5b9b" strokeWidth="2"/>
    <path d="M15 59h193l-5 6H18Z" fill="#21192f" />
    {[49, 174].map(x => <g key={x}><circle cx={x} cy="61" r="15" fill="#100d1a"/><circle cx={x} cy="61" r="9" fill="#2d293b" stroke="#8f839f"/><path d={`M${x - 8} 61h16m-8-8v16m-6-14 12 12m0-12-12 12`} stroke="#a89bb7" strokeWidth="1"/><circle cx={x} cy="61" r="2.5" fill="#ddd2ea"/></g>)}
  </svg>
}

const keyMap: Record<string, string> = { ArrowUp: 'gas', w: 'gas', ArrowDown: 'brake', s: 'brake', ArrowLeft: 'left', a: 'left', ArrowRight: 'right', d: 'right', ' ': 'jump', Shift: 'nitro' }
const controls = [{ label: 'Acelerar', keys: ['↑', 'W'], action: 'gas' }, { label: 'Frenar', keys: ['↓', 'S'], action: 'brake' }, { label: 'Girar', keys: ['←', '→'], action: 'steer' }, { label: 'Saltar', keys: ['ESPACIO'], action: 'jump' }, { label: 'Nitro', keys: ['SHIFT'], action: 'nitro' }]
const number = new Intl.NumberFormat('es-ES')
const fmt = (value: number) => number.format(value)

export default function App() {
  const [view, setView] = useState<'race' | 'garage'>('race')
  const [status, setStatus] = useState<'ready' | 'running' | 'done' | 'paused'>('ready')
  const [car, setCar] = useState(0)
  const [owned, setOwned] = useState([0])
  const [credits, setCredits] = useState(0)
  const [race, setRace] = useState(fresh)
  const [result, setResult] = useState({ rank: 4, prize: 0 })
  const [notice, setNotice] = useState('')
  const [expanded, setExpanded] = useState(false)
  const keys = useRef(new Set<string>())
  const sim = useRef(fresh())
  const hitObstacles = useRef(new Set<number>())
  const garage = useRef<HTMLElement>(null)
  const racePanel = useRef<HTMLElement>(null)
  const selected = cars[car]

  useEffect(() => {
    if (status !== 'running') return
    const down = (e: KeyboardEvent) => {
      const action = keyMap[e.key] || keyMap[e.key.toLowerCase()]
      if (!action || (e.key === ' ' && e.target instanceof HTMLButtonElement)) return
      e.preventDefault()
      if (!e.repeat || action !== 'jump') keys.current.add(action)
    }
    const up = (e: KeyboardEvent) => { keys.current.delete(keyMap[e.key] || keyMap[e.key.toLowerCase()]) }
    const pause = () => { keys.current.clear(); setStatus('paused') }
    const visibility = () => { if (document.hidden) pause() }
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    window.addEventListener('blur', pause)
    document.addEventListener('visibilitychange', visibility)
    let frame = 0, last = 0, renderAt = 0
    const tick = (now: number) => {
      const dt = last ? Math.min(.046, (now - last) / 1000) : 0
      last = now
      const r = sim.current
      const held = keys.current
      r.time += dt
      const nitro = held.has('nitro') && r.nitro > 0 && r.speed > 25
      const cap = selected.speed + (nitro ? selected.boost : 0)
      const pace = Math.min(1, r.speed / selected.speed)
      const drag = 4 + r.speed ** 2 * .00024
      r.braking = held.has('brake') && r.speed > 0
      const throttle = (held.has('gas') || nitro) && r.speed < cap
      const thrust = throttle ? selected.pull * (1 - .67 * pace) + (nitro ? 40 : 0) : 0
      const accel = r.braking ? -32 - drag : thrust - drag
      r.speed = Math.max(0, Math.min(Math.max(cap, r.speed), r.speed + dt * accel))
      if (nitro) r.nitro = Math.max(0, r.nitro - dt * 25)
      const steer = Number(held.has('right')) - Number(held.has('left'))
      const turn = steer * Math.min(1, r.speed / 42) * (1.46 - pace * .49)
      r.lateral += (turn - r.lateral) * (1 - Math.exp(-dt * (r.jump > 0 ? 1.8 : 8)))
      r.lane = Math.max(-1, Math.min(1, r.lane + dt * r.lateral))
      if (Math.abs(r.lane) === 1 && Math.sign(r.lateral) === Math.sign(r.lane)) r.lateral = 0
      r.jump = Math.max(0, r.jump - dt)
      if (held.delete('jump') && !r.jump && r.speed >= 28) { r.jump = airTime; r.jumps++ }
      r.hit = Math.max(0, r.hit - dt)
      const previous = r.distance
      r.distance = Math.min(finish, r.distance + (r.speed / 3.6) * dt)
      obstacles.forEach(o => {
        if (previous <= o.at && r.distance >= o.at && !hitObstacles.current.has(o.at) && Math.abs(o.lane - r.lane) < .32) {
          hitObstacles.current.add(o.at)
          if (r.jump > .07 && r.jump < airTime - .04) r.nitro = Math.min(100, r.nitro + 28)
          else { r.speed *= .64; r.lateral *= .4; r.hit = .65 }
        }
      })
      r.rivals = bots.map((b, i) => Math.min(finish, r.rivals[i] + Math.min(1, r.time / (2.6 + i * .3)) * (b.speed + Math.sin(r.time * .55 + i) * 12) / 3.6 * dt))
      if (r.distance >= finish) {
        const rank = 1 + r.rivals.filter(d => d >= finish).length
        const prize = [0, 420, 300, 210, 130][rank]
        setRace({ ...r }); setResult({ rank, prize }); setCredits(v => v + prize); setStatus('done'); keys.current.clear(); return
      }
      if (now - renderAt >= 27) { renderAt = now; setRace({ ...r }) }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('keydown', down); window.removeEventListener('keyup', up); window.removeEventListener('blur', pause)
      document.removeEventListener('visibilitychange', visibility)
    }
  }, [status, selected])

  function start() {
    keys.current.clear()
    if (status !== 'paused') {
      sim.current = fresh(); setRace(fresh()); hitObstacles.current.clear()
    }
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur()
    setStatus('running')
  }
  function navigate(destination: 'race' | 'garage') {
    setView(destination)
    if (destination === 'garage' && status === 'running') { keys.current.clear(); setStatus('paused') }
    if (destination === 'garage') setExpanded(false)
    requestAnimationFrame(() => (destination === 'garage' ? garage : racePanel).current?.scrollIntoView({ block: 'nearest' }))
  }
  function choose(i: number) {
    if (status === 'running' || status === 'paused') { setNotice('Termina o reinicia la carrera antes de cambiar de auto.'); return }
    if (owned.includes(i)) { setCar(i); setNotice(`${cars[i].name} equipado.`); return }
    if (credits < cars[i].price) { setNotice(`Te faltan ${fmt(cars[i].price - credits)} créditos para este auto.`); return }
    setCredits(v => v - cars[i].price); setOwned(v => [...v, i]); setCar(i); setNotice(`${cars[i].name} desbloqueado y equipado.`)
  }
  function touch(e: ReactPointerEvent<HTMLButtonElement>, action: string) {
    e.preventDefault()
    e.currentTarget.setPointerCapture(e.pointerId)
    keys.current.add(action)
  }
  const live = status !== 'ready'
  const ramp = status === 'running' && obstacles.find(o => o.at > race.distance && o.at - race.distance < 85 && Math.abs(o.lane - race.lane) < .32)
  const ranking = [...bots.map((bot, i) => ({ ...bot, distance: race.rivals[i], player: false })), { name: 'Tú', car: selected.name, color: '#c3a4ff', initials: 'TÚ', distance: race.distance, player: true }]
  if (live) ranking.sort((a, b) => b.distance - a.distance || Number(b.player) - Number(a.player))
  const rank = status === 'done' ? result.rank : ranking.findIndex(item => item.player) + 1
  if (status === 'done' && ranking.findIndex(item => item.player) + 1 !== result.rank) {
    const [player] = ranking.splice(ranking.findIndex(item => item.player), 1)
    ranking.splice(result.rank - 1, 0, player)
  }

  return <div lang="es" className="min-h-screen">
    <header className="border-b border-line bg-[#100e19]">
      <div className="mx-auto flex min-h-[70px] max-w-[1440px] flex-wrap items-center justify-between gap-x-3 px-4 sm:px-8 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-12">
        <a href="#" onClick={e => { e.preventDefault(); navigate('race') }} className="flex min-h-11 items-center gap-2.5">
          <span className="grid size-9 place-items-center rounded-lg bg-[#bc99ff] text-[#171024]"><Icon name="bolt" size={22}/></span>
          <span className="font-display text-xl font-bold tracking-[.065em] italic sm:text-[23px]">NEON<span className="text-neon">SHIFT</span></span>
        </a>
        <nav aria-label="Secciones del juego" className="order-last flex w-full justify-center gap-1 self-stretch sm:order-none sm:w-auto sm:gap-3">
          {[{ name: 'Carrera', destination: 'race', icon: 'flag' }, { name: 'Garaje', destination: 'garage', icon: 'car' }].map(item => <button key={item.destination} type="button" aria-current={view === item.destination ? 'page' : undefined} onClick={() => navigate(item.destination as 'race' | 'garage')} className={`flex min-h-11 items-center gap-2 border-b-2 px-4 text-sm font-semibold ${view === item.destination ? 'border-neon text-neon' : 'border-transparent text-muted hover:text-white'}`}><Icon name={item.icon as IconName} size={17}/>{item.name}</button>)}
        </nav>
        <div className="flex items-center gap-2 justify-self-end rounded-lg border border-[#3b2d3b] bg-[#211829] px-3 py-2 text-[#ffd289]" title="Créditos de esta sesión"><Icon name="coin" size={18}/><span className="font-display text-base font-bold tabular-nums">{fmt(credits)}</span><span className="hidden text-sm font-medium sm:inline">CR</span></div>
      </div>
    </header>

    <main className="mx-auto max-w-[1440px] px-4 pt-7 pb-10 sm:px-8 lg:px-12 lg:pt-8">
      <section ref={racePanel} aria-labelledby="race-heading">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div><div className="mb-1.5 flex items-center gap-2 text-sm font-semibold tracking-[.16em] text-neon"><span className="h-px w-5 bg-neon"/> CARRERA DE MONTAÑA</div><h1 id="race-heading" className="font-display text-[clamp(2rem,4vw,3.2rem)] leading-none font-bold tracking-[-.035em]">Circuito al Anochecer</h1></div>
          <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-muted"><span className="flex items-center gap-2 rounded-lg border border-line bg-panel px-3 py-2"><Icon name="map" size={16}/> Neon Ridge</span><span className="flex items-center gap-2 rounded-lg border border-line bg-panel px-3 py-2"><Icon name="flag" size={16}/> 2,4 km</span></div>
        </div>
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_286px] xl:grid-cols-[minmax(0,1fr)_310px]">
          <div className={`${expanded ? 'fixed inset-3 z-30 sm:inset-7' : 'relative min-h-[470px] lg:min-h-[484px]'} isolate overflow-hidden rounded-xl border border-[#483564] bg-[#171124] shadow-[0_10px_38px_#05040966]`}>
            <Track active={live} race={race} car={car}/>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#090e192c] via-transparent to-[#0b101b60]"/>
            <div className="absolute top-3 right-3 left-3 flex items-start justify-between gap-2 sm:top-4 sm:right-4 sm:left-4">
              <div className="flex gap-2">
                <div className="rounded-lg border border-[#7956a1] bg-[#100b20ed] px-3 py-1.5 sm:px-4"><div className="text-xs font-semibold tracking-wider text-muted">POSICIÓN</div><div className="font-display text-[23px] leading-none font-bold tabular-nums">{rank}<span className="text-sm text-muted"> / 4</span></div></div>
                <div className="rounded-lg border border-[#7956a1] bg-[#100b20ed] px-3 py-1.5 sm:px-4"><div className="text-xs font-semibold tracking-wider text-muted">PROGRESO</div><div className="font-display text-[23px] leading-none font-bold tabular-nums">{Math.floor(race.distance / finish * 100)}<span className="ml-0.5 text-sm text-muted">%</span></div></div>
              </div>
              <div className="flex gap-2">
                {status === 'running' && <button className="min-h-11 rounded-lg border border-[#7956a1] bg-[#100b20ed] px-2 text-sm hover:bg-[#302143] sm:px-3" onClick={() => { keys.current.clear(); setStatus('paused') }}>Pausa</button>}
                <button aria-label={expanded ? 'Reducir pantalla' : 'Ampliar pantalla'} aria-pressed={expanded} onClick={() => setExpanded(v => !v)} onKeyDown={e => { if (e.key === 'Escape') setExpanded(false) }} className="grid size-11 place-items-center rounded-lg border border-[#7956a1] bg-[#100b20ed] hover:bg-[#302143]"><Icon name="expand" size={18}/></button>
              </div>
            </div>
            {status !== 'running' && <div className="absolute top-[19%] right-0 left-0 flex flex-col items-center px-3 text-center">
              <div className="absolute inset-x-0 -inset-y-4 -z-10 bg-[radial-gradient(ellipse_at_center,#0a111deb_0%,#0a111dba_34%,transparent_74%)]"/>
              <span className="mb-2 flex items-center gap-2 rounded-full border border-[#8051a8] bg-[#211333] px-3 py-1 text-xs font-bold tracking-[.14em] text-[#e4ccff]"><span className="size-1.5 rounded-full bg-neon"/> {status === 'done' ? 'META ALCANZADA' : status === 'paused' ? 'EN PAUSA' : 'CIRCUITO 01 · NEON RIDGE'}</span>
              <h2 className="font-display text-[clamp(1.95rem,4.8vw,3.65rem)] leading-[1.05] font-bold tracking-tight italic [text-shadow:0_3px_16px_#12091d]">{status === 'done' ? (result.rank === 1 ? '¡VICTORIA!' : `¡PUESTO ${result.rank} DE 4!`) : status === 'paused' ? 'CARRERA EN PAUSA' : 'LISTO PARA CORRER'}</h2>
              <p className="mt-2 max-w-[92%] rounded bg-[#101722e8] px-2 py-0.5 text-sm text-[#edf2fc]">{status === 'done' ? `Ganaste ${fmt(result.prize)} CR · ${race.jumps} saltos` : status === 'paused' ? 'Continúa cuando estés listo.' : 'Tres rivales, asfalto de montaña y un Tesla en la línea de salida.'}</p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                <button onClick={start} className="flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#c09bff] px-5 py-2.5 text-sm font-extrabold tracking-wide text-[#180d29] shadow-[0_0_24px_#a267f570] hover:bg-[#d6bcff]"><Icon name="play" size={16}/>{status === 'done' ? 'VOLVER A CORRER' : status === 'paused' ? 'CONTINUAR' : 'INICIAR CARRERA'}</button>
                {status === 'paused' && <button onClick={() => { setStatus('ready'); setRace(fresh()); keys.current.clear() }} className="min-h-11 rounded-lg border border-[#7956a1] bg-[#100b20ed] px-3 text-sm hover:bg-[#302143]">Reiniciar</button>}
              </div>
            </div>}
            {status === 'running' && (race.hit > 0 || ramp) && <div className="absolute top-24 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-lg border border-[#94704c] bg-[#211a15] px-3 py-2 text-sm font-semibold whitespace-nowrap text-[#ffdfaf]"><Icon name="flag" size={15}/>{race.hit > 0 ? 'Impacto · Recupera velocidad' : `Rampa a ${Math.ceil(ramp ? ramp.at - race.distance : 0)} m`}</div>}
            <div className={`pointer-events-none absolute right-3 left-3 flex items-end justify-between gap-2 sm:right-4 sm:left-4 ${status === 'running' ? 'bottom-[63px] sm:bottom-4' : 'bottom-4'}`}>
              <div className="rounded-lg border border-[#725394] bg-[#100b20ed] px-3 py-2">
                <div className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-neon"><Icon name="bolt" size={14}/> NITRO</div>
                <div role="progressbar" aria-label="Nitro disponible" aria-valuenow={Math.round(race.nitro)} className="mt-1.5 h-1.5 w-[75px] overflow-hidden rounded-full bg-[#402c55] sm:w-[115px]"><div className="h-full bg-[#c19aff]" style={{ width: `${race.nitro}%` }}/></div>
              </div>
              <div className="rounded-lg border border-[#725394] bg-[#100b20ed] px-3 py-1.5 text-right"><div className="font-display text-[27px] leading-none font-bold tabular-nums sm:text-[33px]">{Math.round(race.speed).toString().padStart(3, '0')}</div><div className="text-xs font-semibold tracking-wider text-muted">KM/H</div></div>
            </div>
            {status === 'running' && <div className="absolute right-1 bottom-2 left-1 flex flex-wrap justify-center gap-0.5 sm:bottom-4 sm:gap-1.5 sm:px-28 [@media(pointer:fine)_and_(min-width:640px)]:hidden">
              {[['←', 'left', 'Izquierda'], ['→', 'right', 'Derecha'], ['↑', 'gas', 'Acelerar'], ['↓', 'brake', 'Frenar'], ['Salto', 'jump', 'Saltar'], ['Nitro', 'nitro', 'Nitro']].map(([label, action, meaning]) => <button key={action} type="button" aria-label={meaning} onPointerDown={e => touch(e, action)} onLostPointerCapture={() => { if (action !== 'jump') keys.current.delete(action) }} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); keys.current.add(action) } }} onKeyUp={e => { if ((e.key === 'Enter' || e.key === ' ') && action !== 'jump') keys.current.delete(action) }} onBlur={() => keys.current.delete(action)} className="h-11 min-w-11 touch-none rounded-md border border-[#7956a1] bg-[#100b20ed] px-1.5 text-sm font-bold active:bg-[#52367d]">{label}</button>)}
            </div>}
          </div>
          <aside className="grid content-start gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <section className="rounded-xl border border-line bg-panel px-4 py-3.5" aria-labelledby="ranking">
              <div className="mb-3 flex items-center justify-between gap-2"><h2 id="ranking" className="flex items-center gap-2 font-display text-lg font-bold"><span className="text-neon"><Icon name="trophy" size={19}/></span> Clasificación</h2><span className="rounded border border-[#3d3151] bg-[#251d35] px-2 py-1 text-xs font-bold tracking-wide text-[#dcbeff]">4 PILOTOS</span></div>
              <ol className="space-y-1">
                {ranking.map((item, i) => <li key={item.name} className={`flex min-h-11 items-center gap-2 rounded-lg border px-2 py-1 ${item.player ? 'border-[#674d89] bg-[#2a1e3c]' : 'border-transparent bg-[#191624]'}`}>
                  <span className={`w-4 font-display text-base font-bold ${item.player ? 'text-neon' : 'text-muted'}`}>{i + 1}</span><span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-md border border-current bg-[#20182e] font-display text-xs font-bold" style={{ color: item.color }}>{item.initials}</span>
                  <div className="min-w-0 flex-1"><div className="text-sm leading-4 font-bold">{item.name}</div><div className="text-sm leading-4 text-muted">{item.car}</div></div>
                  {!item.player && <span className="text-xs font-bold tracking-wide text-muted">BOT</span>}
                </li>)}
              </ol>
            </section>
            <section className="rounded-xl border border-line bg-panel px-4 py-3.5" aria-labelledby="controls">
              <h2 id="controls" className="mb-2 flex items-center gap-2 font-display text-lg font-bold"><span className="text-neon"><Icon name="keyboard" size={19}/></span> Controles</h2>
              <dl className="space-y-1">
                {controls.map(control => <div key={control.action} className="flex min-h-6 items-center justify-between gap-2"><dt className="text-sm text-muted">{control.label}</dt><dd className="flex gap-1">{control.keys.map(key => <kbd key={key} className="inline-grid min-h-6 min-w-6 place-items-center rounded border border-[#463b57] bg-[#231d30] px-1.5 font-display text-sm leading-none font-bold text-[#f0e6ff]">{key}</kbd>)}</dd></div>)}
              </dl>
            </section>
          </aside>
        </div>
      </section>
      <section ref={garage} aria-labelledby="garage-heading" className="mt-7">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
          <div><div className="mb-1 flex items-center gap-2 text-sm font-semibold tracking-[.16em] text-neon"><span className="h-px w-5 bg-neon"/> COLECCIÓN</div><h2 id="garage-heading" className="font-display text-3xl leading-tight font-bold">Tu Garaje</h2><p className="mt-1 text-sm text-muted">Gana créditos en las carreras y desbloquea superautos.</p></div>
          <div className="flex items-center gap-2 rounded-lg border border-line bg-panel px-3 py-2 text-sm text-muted"><Icon name="car" size={17}/><span><strong className="text-white">{owned.length} / {cars.length}</strong> desbloqueados</span></div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {cars.map((item, i) => {
            const unlocked = owned.includes(i), equipped = car === i
            return <article key={item.name} className={`overflow-hidden rounded-xl border bg-panel ${equipped ? 'border-[#a982e1]' : 'border-line'}`}>
              <div className="relative flex h-[105px] items-end justify-center overflow-hidden border-b border-line px-3 pb-1" style={{ background: `radial-gradient(ellipse at 50% 95%, ${item.color}3a, transparent 73%), #1a1427` }}>
                <div className="absolute inset-x-0 bottom-0 h-11 bg-[repeating-linear-gradient(0deg,transparent_0px,transparent_7px,#b78ee32a_8px)]"/>
                <span style={{ color: item.color }} className="absolute top-2.5 left-3 rounded border border-current bg-[#171123] px-1.5 py-0.5 text-xs font-bold tracking-wide">{item.tier}</span>
                {!unlocked && <span className="absolute top-2.5 right-3 text-muted"><Icon name="lock" size={16}/></span>}
                <div className="relative h-[72px] w-full"><div className="flex h-full justify-center"><CarArt i={i} color={item.color}/></div></div>
              </div>
              <div className="p-3"><div className="text-xs font-semibold tracking-wider text-muted">{item.type}</div><h3 className="mt-0.5 font-display text-lg leading-tight font-bold">{item.name}</h3><div className="mt-1 text-sm text-muted">{item.speed} km/h</div>
                <button type="button" aria-label={`${equipped ? 'Equipado:' : unlocked ? 'Equipar' : 'Desbloquear'} ${item.name}${unlocked ? '' : ` por ${fmt(item.price)} créditos`}`} aria-disabled={equipped || undefined} onClick={() => { if (!equipped) choose(i) }} className={`mt-3 flex min-h-11 w-full items-center justify-center gap-2 rounded-md border px-2 text-sm font-bold ${equipped ? 'border-[#674d89] bg-[#2a1e3c] text-[#e4cbff]' : 'border-[#453650] bg-[#211928] text-[#ffd289] hover:bg-[#302139]'}`}><Icon name={equipped ? 'check' : unlocked ? 'arrow' : 'coin'} size={17}/>{equipped ? 'Equipado' : unlocked ? 'Equipar' : `${fmt(item.price)} CR`}</button>
              </div>
            </article>
          })}
        </div>
        <div role="status" className="mt-3 text-sm text-muted">{notice || 'Los créditos y desbloqueos se conservan mientras esta sesión esté abierta.'}</div>
      </section>
    </main>
  </div>
}
