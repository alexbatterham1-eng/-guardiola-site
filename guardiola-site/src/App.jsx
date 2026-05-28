import React from "react";
import { useState, useRef, useEffect, useCallback } from "react";

const S3 = "https://fcb-abj-pre.s3.amazonaws.com/img/jugadors/";

const SQUAD = [
  { id:"vv",  label:"VV", name:"Víctor Valdés",  pos:"GK",  number:1,  img:`${S3}902_valdes_victor.jpg`,  born:"14 Jan 1982 · L'Hospitalet, Spain",    apps:49, goals:0,  laLiga:{apps:35,goals:0},  ucl:{apps:14,goals:0}, role:"GK — Active outfield participant. Played short every goal kick.", bio:"Guardiola demanded a goalkeeper comfortable with the ball at his feet. Valdés became the first outfield player in every Barça build-up — his short passing under pressure was the foundation of the La Volpe press exit." },
  { id:"da",  label:"DA", name:"Dani Alves",     pos:"RB",  number:20, img:`${S3}31-Alves.jpg`,           born:"6 May 1983 · Juazeiro, Brazil",          apps:54, goals:5,  laLiga:{apps:34,goals:5},  ucl:{apps:12,goals:0}, role:"RB → Auxiliary winger. Creates numerical superiority wherever he appears.", bio:"Signed from Sevilla for €29M. Instantly transformed how Barça attacked the right flank. His marauding runs into advanced positions let Messi operate inside, creating the positional overloads Guardiola needed." },
  { id:"pq",  label:"PQ", name:"Piqué",          pos:"CB",  number:3,  img:`${S3}PIQU%C3%89-min.jpg`,    born:"2 Feb 1987 · Barcelona, Spain",          apps:45, goals:3,  laLiga:{apps:25,goals:1},  ucl:{apps:14,goals:1}, role:"CB — Spread wide in build-up. Active playmaker from deep.", bio:"Returned from Manchester United for €5M. Guardiola immediately used Piqué as a ball-playing CB — his reading of the press and diagonal switching passes were central to how Barça played out from the back." },
  { id:"py",  label:"PY", name:"Puyol",          pos:"CB",  number:5,  img:`${S3}704_puyol.jpg`,         born:"13 Apr 1978 · La Pobla de Segur, Spain",  apps:45, goals:1,  laLiga:{apps:28,goals:1},  ucl:{apps:11,goals:0}, role:"CB / Captain — Defensive anchor. Leader. Spread wide in La Volpe build-up.", bio:"Captain of the treble-winning side. Puyol's leadership, aggression in defensive transitions and aerial dominance provided the defensive backbone that gave Xavi, Iniesta and Messi the security to attack freely." },
  { id:"ab",  label:"AB", name:"Abidal",         pos:"LB",  number:22, img:`${S3}3-Abidal.jpg`,          born:"11 Sep 1979 · Saint-Genis-Laval, France", apps:32, goals:0,  laLiga:{apps:25,goals:0},  ucl:{apps:5,goals:0},  role:"LB — Conservative option. Holds width whilst Alves attacks high.", bio:"The tactical yin to Alves' yang. While Alves pushed high as an auxiliary winger, Abidal held deeper to maintain defensive balance — creating the situational back-three that protected against transitions." },
  { id:"bq",  label:"BQ", name:"Busquets",       pos:"DM",  number:28, img:`${S3}BUSQUETS-min.jpg`,      born:"16 Jul 1988 · Sabadell, Spain",           apps:41, goals:3,  laLiga:{apps:24,goals:1},  ucl:{apps:8,goals:2},  role:"Pivot — Drops between CBs to form situational back 3. Creates 3v2 against press.", bio:"Promoted from Barça B at age 20. His ability to drop between the two CBs created a back three in possession, generating a permanent 3v2 against the opposition's first press line. The most important tactical innovation of the season." },
  { id:"xv",  label:"XV", name:"Xavi",           pos:"CM",  number:6,  img:`${S3}949_xavi.jpg`,          born:"25 Jan 1980 · Terrassa, Spain",           apps:54, goals:10, laLiga:{apps:35,goals:6},  ucl:{apps:14,goals:3}, role:"CM — Deep playmaker. Drops to invite press then plays through it.", bio:"The metronome. Xavi's dropping movement invited the opposition press and then exploited it — the La Volpe principle in its purest form. 54 appearances across all competitions. Named in UEFA's team of the year." },
  { id:"in",  label:"IN", name:"Iniesta",        pos:"CM",  number:8,  img:`${S3}INIESTA 2017-18.jpg`,  born:"11 May 1984 · Fuentealbilla, Spain",      apps:43, goals:5,  laLiga:{apps:26,goals:4},  ucl:{apps:11,goals:1}, role:"CM — Half-space runner. Carries through lines. Links midfield to attack.", bio:"The anti-pivot. Where Busquets dropped, Iniesta drove forward. His goal in the Champions League semi-final at Stamford Bridge — in injury time — sent Barça to Rome. 43 appearances, 3,360 minutes." },
  { id:"ms",  label:"MS", name:"Messi",          pos:"RW",  number:10, img:`${S3}MESSI.jpg`,            born:"24 Jun 1987 · Rosario, Argentina",        apps:51, goals:38, laLiga:{apps:31,goals:23}, ucl:{apps:12,goals:9}, role:"RW / False 9 — 38 goals. Drifts inside creating midfield overloads.", bio:"Top scorer in all competitions with 38 goals. Guardiola gradually moved Messi from RW into a free false-9 role — dropping into the space between opposition midfield and defence to receive, turn and attack. Unstoppable." },
  { id:"et",  label:"ET", name:"Eto'o",          pos:"ST",  number:9,  img:`${S3}ETO%27O.jpg`,          born:"10 Mar 1981 · Nkon, Cameroon",            apps:52, goals:36, laLiga:{apps:36,goals:30}, ucl:{apps:12,goals:6}, role:"ST — 30 La Liga goals. Top scorer in the league. Leads the line brilliantly.", bio:"Top scorer in La Liga with 30 goals. Eto'o's pace, movement and relentless pressing of the defensive line complemented Messi's drifting perfectly. When Messi dropped deep, Eto'o held the line. Scored in the Champions League final." },
  { id:"hn",  label:"HN", name:"Henry",          pos:"LW",  number:14, img:`${S3}386_henry.jpg`,        born:"17 Aug 1977 · Les Ulis, France",          apps:42, goals:26, laLiga:{apps:29,goals:19}, ucl:{apps:12,goals:6}, role:"LW — 26 goals. Wide threat. Diagonal runs behind defensive line.", bio:"26 goals across all competitions. Henry's diagonal runs from the left gave Barça a different threat — direct, deep, pace-based — against opponents who parked against Barça's possession. Played in the Champions League final in Rome." },
  { id:"pd",  label:"PD", name:"Pedro",          pos:"FW",  number:27, img:`${S3}660_pedro.jpg`,        born:"28 Jul 1987 · Santa Cruz de Tenerife",    apps:14, goals:0,  laLiga:{apps:6,goals:0},   ucl:{apps:5,goals:0},  role:"FW — Promoted from Barça B. Relentless pressing from wide.", bio:"Promoted from Barça B alongside Busquets. Pedro made 14 appearances in his breakthrough season — his relentless work rate and pressing ability from wide positions made him a trusted option for Guardiola late in games." },
];

// Formation presets — positions as % of SVG viewBox (0-100)
const FORMATIONS = {
  "4-3-3": {
    label: "4-3-3",
    desc: "Guardiola's base shape. Messi RW, Eto'o CF, Henry LW. Full backs wide, pivot drops.",
    positions: { vv:[50,88], da:[80,70], pq:[65,76], py:[35,76], ab:[20,70], bq:[50,62], xv:[30,50], in:[70,50], ms:[75,30], et:[50,22], hn:[25,30], pd:[60,22] }
  },
  "4-3-3 (pos)": {
    label: "4-3-3 Possession",
    desc: "In-possession shape. Alves high, Abidal tucked, Busquets between CBs (situational 3-4-3).",
    positions: { vv:[50,88], da:[88,42], pq:[62,80], py:[38,80], ab:[25,72], bq:[50,70], xv:[28,52], in:[72,52], ms:[78,25], et:[50,18], hn:[20,25], pd:[60,18] }
  },
  "4-2-3-1": {
    label: "4-2-3-1",
    desc: "Double pivot with Busquets & Touré Yaya. Messi as #10 behind Eto'o.",
    positions: { vv:[50,88], da:[80,72], pq:[63,78], py:[37,78], ab:[20,72], bq:[40,63], xv:[60,63], in:[50,48], ms:[28,40], et:[50,22], hn:[72,40], pd:[50,35] }
  },
  "3-4-3": {
    label: "3-4-3",
    desc: "Situational back 3. Busquets drops between CBs. Full backs become wide midfielders.",
    positions: { vv:[50,88], da:[82,55], pq:[65,78], py:[35,78], ab:[18,55], bq:[50,68], xv:[28,52], in:[72,52], ms:[72,28], et:[50,20], hn:[28,28], pd:[50,36] }
  },
  "4-4-2": {
    label: "4-4-2",
    desc: "Alternate shape. Messi and Eto'o as twin strikers. Xavi & Iniesta in central midfield.",
    positions: { vv:[50,88], da:[82,72], pq:[63,78], py:[37,78], ab:[18,72], bq:[35,60], xv:[50,58], in:[65,60], ms:[35,25], et:[65,25], hn:[15,55], pd:[85,55] }
  },
};

const BASE_ARROWS = [
  { id:"a1", from:"vv", to:"bq",  label:"GK → Pivot (La Volpe)",         type:"pass" },
  { id:"a2", from:"bq", to:"pq",  label:"Pivot → CB spread",              type:"pass" },
  { id:"a3", from:"bq", to:"py",  label:"Pivot → CB spread",              type:"pass" },
  { id:"a4", from:"da", to:"ms",  label:"Alves overlaps Messi",           type:"run"  },
  { id:"a5", from:"xv", to:"bq",  label:"Xavi drops to invite press",     type:"move" },
  { id:"a6", from:"ms", to:"in",  label:"False 9 drift creates overload", type:"move" },
];

const ARROW_STYLES = {
  pass: { color:"#00e5a0", dash:"none", label:"Pass" },
  run:  { color:"#f0d060", dash:"6,3",  label:"Run"  },
  move: { color:"#ff6b6b", dash:"4,4",  label:"Move" },
};

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Mono:ital,wght@0,400;0,500;1,400&family=Fraunces:ital,wght@0,300;0,700;1,300;1,600&display=swap');
  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
  :root{--bg:#0b0e14;--surface:#111520;--border:rgba(255,255,255,0.07);--accent:#00e5a0;--text:#e8eaf0;--muted:#5a6070;--barca:#a50044}
  body{background:var(--bg);color:var(--text);font-family:'DM Mono',monospace}
  ::-webkit-scrollbar{width:3px}::-webkit-scrollbar-thumb{background:var(--accent)}
  .trophy-chip{display:inline-flex;align-items:center;gap:.3rem;background:rgba(255,215,0,.08);border:1px solid rgba(255,215,0,.2);color:#f0d060;font-size:.62rem;letter-spacing:.08em;padding:.25rem .6rem;margin:.2rem}
  .sl{font-size:.58rem;letter-spacing:.25em;text-transform:uppercase;color:var(--muted);border-bottom:1px solid var(--border);padding-bottom:.5rem;margin-bottom:1rem}
  .np{display:flex;align-items:flex-start;gap:.6rem;padding:.7rem 1rem;background:rgba(255,255,255,.02);border-left:2px solid var(--accent);margin-bottom:.4rem;font-size:.75rem;color:var(--text);line-height:1.5;cursor:pointer}
  .np::before{content:"→";color:var(--accent);flex-shrink:0}
  .pc{cursor:pointer;border:1px solid var(--border);background:var(--surface);transition:border-color .15s,transform .1s;display:flex;flex-direction:column;align-items:center}
  .pc:hover{border-color:rgba(165,0,68,.6);transform:translateY(-2px)}
  .pc.sel{border-color:var(--barca);background:rgba(165,0,68,.08)}
  .sbb{background:rgba(255,255,255,.06);height:4px;border-radius:2px;overflow:hidden}
  .sbf{height:4px;border-radius:2px;transition:width .6s ease}
  .ti{border-left:3px solid #00e5a0}
  .to{border-left:3px solid #ff6b6b}
  .fmn-btn{padding:.5rem 1rem;font-family:'DM Mono',monospace;font-size:.65rem;letter-spacing:.08em;text-transform:uppercase;cursor:pointer;border:1px solid var(--border);background:transparent;color:var(--muted);transition:all .15s;white-space:nowrap}
  .fmn-btn:hover{border-color:rgba(165,0,68,.5);color:var(--text)}
  .fmn-btn.active{background:rgba(165,0,68,.12);border-color:var(--barca);color:var(--barca)}
  .tool-btn{padding:.4rem .7rem;font-family:monospace;font-size:.68rem;cursor:pointer;border:1px solid rgba(255,255,255,.08);background:transparent;color:#5a6070;text-align:left;margin-bottom:.2rem;width:100%;letter-spacing:.03em;transition:all .15s}
  .tool-btn.active{background:rgba(0,229,160,.1);border-color:#00e5a0;color:#00e5a0}
  .drag-hint{font-size:.58rem;color:var(--muted);text-align:center;margin-top:.4rem;letter-spacing:.05em}
`;

// ─── HELPERS ─────────────────────────────────────────────────────────────────
function StatBar({value,max,color="#a50044"}){
  return <div className="sbb" style={{marginTop:".3rem"}}><div className="sbf" style={{width:`${Math.min(100,(value/max)*100)}%`,background:color}}/></div>;
}
function BigStat({value,label,color="#a50044"}){
  return(
    <div style={{textAlign:"center",padding:"1rem .5rem",background:"rgba(255,255,255,.02)",border:"1px solid var(--border)"}}>
      <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"2.2rem",letterSpacing:".05em",color,lineHeight:1}}>{value}</div>
      <div style={{fontSize:".55rem",letterSpacing:".18em",textTransform:"uppercase",color:"var(--muted)",marginTop:".3rem",lineHeight:1.3}}>{label}</div>
    </div>
  );
}

// ─── PLAYER PROFILE PANEL ────────────────────────────────────────────────────
function PlayerProfile({player,onClose}){
  if(!player)return null;
  return(
    <div style={{background:"var(--surface)",border:"1px solid var(--border)",borderTop:"3px solid var(--barca)",padding:"1.5rem",marginBottom:"1.5rem"}}>
      <div style={{display:"flex",gap:"1.5rem",flexWrap:"wrap",alignItems:"flex-start"}}>
        <div style={{flexShrink:0}}>
          <div style={{width:100,height:120,overflow:"hidden",border:"2px solid var(--barca)",background:"#1a1a2e"}}>
            <img src={player.img} alt={player.name} style={{width:"100%",height:"100%",objectFit:"cover",objectPosition:"center top"}} onError={e=>{e.target.style.display="none"}}/>
          </div>
          <div style={{marginTop:".5rem",textAlign:"center"}}>
            <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"1.1rem",letterSpacing:".08em",color:"var(--barca)"}}>{player.number}</div>
            <div style={{fontSize:".55rem",color:"var(--muted)",letterSpacing:".1em"}}>{player.pos}</div>
          </div>
        </div>
        <div style={{flex:1,minWidth:200}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:".8rem"}}>
            <div>
              <div style={{fontFamily:"'Fraunces',serif",fontSize:"1.5rem",fontWeight:700,color:"#e8eaf0",lineHeight:1.1}}>{player.name}</div>
              <div style={{fontSize:".6rem",color:"var(--muted)",marginTop:".2rem"}}>{player.born}</div>
            </div>
            <button onClick={onClose} style={{background:"transparent",border:"1px solid var(--border)",color:"var(--muted)",cursor:"pointer",padding:".2rem .5rem",fontSize:".7rem"}}>✕</button>
          </div>
          <div style={{fontSize:".72rem",color:"rgba(255,255,255,.55)",lineHeight:1.7,marginBottom:"1rem"}}>{player.bio}</div>
          <div style={{fontSize:".65rem",color:"var(--accent)",borderLeft:"2px solid var(--accent)",paddingLeft:".6rem",lineHeight:1.5}}>{player.role}</div>
        </div>
        <div style={{minWidth:200,flexShrink:0}}>
          <div className="sl">2008–09 Stats</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:".5rem",marginBottom:"1rem"}}>
            <BigStat value={player.apps} label="All Apps" color="var(--accent)"/>
            <BigStat value={player.goals} label="Goals" color="var(--barca)"/>
            <BigStat value={player.laLiga.apps} label="Liga Apps" color="#f0d060"/>
          </div>
          <div style={{marginBottom:".5rem"}}>
            <div style={{display:"flex",justifyContent:"space-between",fontSize:".6rem",color:"var(--muted)",marginBottom:".2rem"}}><span>Appearances</span><span style={{color:"var(--text)"}}>{player.apps}/54</span></div>
            <StatBar value={player.apps} max={54} color="var(--accent)"/>
          </div>
          <div>
            <div style={{display:"flex",justifyContent:"space-between",fontSize:".6rem",color:"var(--muted)",marginBottom:".2rem"}}><span>Goals</span><span style={{color:"var(--text)"}}>{player.goals}/38</span></div>
            <StatBar value={player.goals} max={38} color="var(--barca)"/>
          </div>
          <div style={{marginTop:".8rem",display:"grid",gridTemplateColumns:"1fr 1fr",gap:".4rem"}}>
            {[["UCL Apps",player.ucl.apps,"var(--text)"],["UCL Goals",player.ucl.goals,"var(--barca)"]].map(([l,v,c])=>(
              <div key={l} style={{fontSize:".58rem",color:"var(--muted)",background:"rgba(255,255,255,.02)",border:"1px solid var(--border)",padding:".4rem .5rem"}}>
                <div style={{color:c,fontSize:".85rem",fontFamily:"'Bebas Neue',sans-serif"}}>{v}</div><div>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── PITCH DIAGRAM ────────────────────────────────────────────────────────────
function PitchDiagram({selectedPlayer, onSelectPlayer}){
  // Positions state — stored as {id: [x,y]}
  const defaultPositions = () => {
    const pos = {};
    const base = FORMATIONS["4-3-3"].positions;
    SQUAD.forEach(p => { pos[p.id] = base[p.id] ? [...base[p.id]] : [50, 50]; });
    return pos;
  };

  const [positions, setPositions] = useState(defaultPositions);
  const [activeFormation, setActiveFormation] = useState("4-3-3");
  const [customName, setCustomName] = useState("");
  const [savedFormations, setSavedFormations] = useState({});
  const [editingName, setEditingName] = useState(false);
  const [currentLabel, setCurrentLabel] = useState("4-3-3");

  // Arrow state
  const [activeArrows, setActiveArrows] = useState(new Set(BASE_ARROWS.map(a=>a.id)));
  const [userArrows, setUserArrows] = useState([]);
  const [mode, setMode] = useState("select"); // select | drag | draw
  const [drawType, setDrawType] = useState("pass");
  const [drawStart, setDrawStart] = useState(null);
  const [animFrame, setAnimFrame] = useState(0);

  // Drag state
  const [dragging, setDragging] = useState(null); // player id being dragged
  const [dragOffset, setDragOffset] = useState({x:0,y:0});
  const svgRef = useRef(null);

  useEffect(()=>{const id=setInterval(()=>setAnimFrame(f=>(f+1)%100),50);return()=>clearInterval(id)},[]);

  // Convert client coords to SVG % coords
  const toSvgCoords = (clientX, clientY) => {
    const r = svgRef.current.getBoundingClientRect();
    return {
      x: Math.max(4, Math.min(96, ((clientX - r.left) / r.width) * 100)),
      y: Math.max(4, Math.min(96, ((clientY - r.top) / r.height) * 100)),
    };
  };

  // Apply a formation preset
  const applyFormation = (key) => {
    const f = key.startsWith("__saved__") ? savedFormations[key] : FORMATIONS[key];
    if (!f) return;
    setPositions(prev => {
      const next = {...prev};
      Object.entries(f.positions).forEach(([id, xy]) => { next[id] = [...xy]; });
      return next;
    });
    setActiveFormation(key);
    setCurrentLabel(f.label);
  };

  const saveCurrentFormation = () => {
    const name = customName.trim() || `Custom ${Object.keys(savedFormations).length + 1}`;
    const key = `__saved__${Date.now()}`;
    setSavedFormations(prev => ({...prev, [key]: { label: name, desc: "Custom formation", positions: {...positions} }}));
    setCustomName("");
  };

  const resetPositions = () => applyFormation(activeFormation.startsWith("__saved__") ? "4-3-3" : activeFormation);

  // Mouse handlers for dragging
  const handleMouseDown = (e, playerId) => {
    if (mode !== "select") return;
    e.stopPropagation();
    e.preventDefault();
    const pos = toSvgCoords(e.clientX, e.clientY);
    const cur = positions[playerId];
    setDragging(playerId);
    setDragOffset({ x: pos.x - cur[0], y: pos.y - cur[1] });
    setActiveFormation("custom");
    setCurrentLabel("Custom");
  };

  const handleMouseMove = useCallback((e) => {
    if (!dragging) return;
    const pos = toSvgCoords(e.clientX, e.clientY);
    setPositions(prev => ({...prev, [dragging]: [pos.x - dragOffset.x, pos.y - dragOffset.y]}));
  }, [dragging, dragOffset]);

  const handleMouseUp = useCallback(() => { setDragging(null); }, []);

  // Touch handlers
  const handleTouchStart = (e, playerId) => {
    if (mode !== "select") return;
    e.stopPropagation();
    const t = e.touches[0];
    const pos = toSvgCoords(t.clientX, t.clientY);
    const cur = positions[playerId];
    setDragging(playerId);
    setDragOffset({ x: pos.x - cur[0], y: pos.y - cur[1] });
    setActiveFormation("custom");
    setCurrentLabel("Custom");
  };

  const handleTouchMove = useCallback((e) => {
    if (!dragging) return;
    e.preventDefault();
    const t = e.touches[0];
    const pos = toSvgCoords(t.clientX, t.clientY);
    setPositions(prev => ({...prev, [dragging]: [pos.x - dragOffset.x, pos.y - dragOffset.y]}));
  }, [dragging, dragOffset]);

  const handleTouchEnd = useCallback(() => { setDragging(null); }, []);

  // SVG click for draw mode
  const handleSvgClick = (e) => {
    if (mode !== "draw") return;
    const pos = toSvgCoords(e.clientX, e.clientY);
    if (drawStart) {
      setUserArrows(a => [...a, { id:`ua${Date.now()}`, x1:drawStart.x, y1:drawStart.y, x2:pos.x, y2:pos.y, type:drawType }]);
      setDrawStart(null);
    } else {
      setDrawStart(pos);
    }
  };

  const handlePlayerClick = (e, player) => {
    e.stopPropagation();
    if (mode === "select" && !dragging) onSelectPlayer(player);
  };

  const renderArrow = (x1,y1,x2,y2,style,key,anim=true) => {
    const dx=x2-x1, dy=y2-y1, len=Math.sqrt(dx*dx+dy*dy);
    if(len<2)return null;
    const ux=dx/len, uy=dy/len;
    const off = anim ? (animFrame*0.4)%9 : 0;
    return(
      <g key={key}>
        <defs><marker id={`a-${key}`} markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto"><polygon points="0 0,6 3,0 6" fill={style.color} opacity=".9"/></marker></defs>
        <line x1={x1+ux*4} y1={y1+uy*4} x2={x2-ux*4} y2={y2-uy*4}
          stroke={style.color} strokeWidth=".8" strokeDasharray={style.dash}
          strokeDashoffset={style.dash!=="none"?-off:0}
          markerEnd={`url(#a-${key})`} opacity=".85"/>
      </g>
    );
  };

  const pitchIds = ["vv","da","pq","py","ab","bq","xv","in","ms","et","hn"];
  const pitchPlayers = SQUAD.filter(p => pitchIds.includes(p.id));

  const allFormations = {
    ...FORMATIONS,
    ...Object.fromEntries(Object.entries(savedFormations)),
  };

  return(
    <div>
      {/* Formation selector row */}
      <div style={{marginBottom:"1rem"}}>
        <div className="sl" style={{marginBottom:".6rem"}}>Formation Presets · Click to Apply</div>
        <div style={{display:"flex",gap:".4rem",flexWrap:"wrap",marginBottom:".8rem"}}>
          {Object.entries(FORMATIONS).map(([key,f])=>(
            <button key={key} className={`fmn-btn${activeFormation===key?" active":""}`} onClick={()=>applyFormation(key)}>{f.label}</button>
          ))}
          {Object.entries(savedFormations).map(([key,f])=>(
            <button key={key} className={`fmn-btn${activeFormation===key?" active":""}`} onClick={()=>applyFormation(key)}>
              ★ {f.label}
              <span onClick={e=>{e.stopPropagation();setSavedFormations(prev=>{const n={...prev};delete n[key];return n})}} style={{marginLeft:".4rem",opacity:.5}}>✕</span>
            </button>
          ))}
        </div>
        {/* Formation description */}
        {activeFormation && allFormations[activeFormation] && (
          <div style={{fontSize:".65rem",color:"rgba(255,255,255,.45)",marginBottom:".6rem",paddingLeft:".5rem",borderLeft:"2px solid var(--barca)"}}>
            {allFormations[activeFormation].desc}
          </div>
        )}
        {/* Save custom row */}
        <div style={{display:"flex",gap:".5rem",alignItems:"center",flexWrap:"wrap"}}>
          <input
            value={customName} onChange={e=>setCustomName(e.target.value)}
            placeholder="Name this formation..."
            style={{background:"var(--bg)",border:"1px solid var(--border)",color:"var(--text)",fontFamily:"'DM Mono',monospace",fontSize:".7rem",padding:".35rem .7rem",outline:"none",flex:1,minWidth:160}}
            onKeyDown={e=>e.key==="Enter"&&saveCurrentFormation()}
          />
          <button onClick={saveCurrentFormation} style={{background:"rgba(165,0,68,.15)",border:"1px solid var(--barca)",color:"var(--barca)",fontFamily:"'DM Mono',monospace",fontSize:".65rem",padding:".35rem .8rem",cursor:"pointer",letterSpacing:".06em",textTransform:"uppercase"}}>Save Formation</button>
          <button onClick={resetPositions} style={{background:"transparent",border:"1px solid var(--border)",color:"var(--muted)",fontFamily:"'DM Mono',monospace",fontSize:".65rem",padding:".35rem .8rem",cursor:"pointer",letterSpacing:".06em",textTransform:"uppercase"}}>Reset</button>
        </div>
      </div>

      {/* Pitch + sidebar */}
      <div style={{display:"flex",gap:"1.5rem",alignItems:"flex-start",flexWrap:"wrap"}}>
        {/* Sidebar */}
        <div style={{display:"flex",flexDirection:"column",gap:".4rem",minWidth:130}}>
          <div style={{fontSize:".6rem",letterSpacing:".2em",textTransform:"uppercase",color:"#5a6070",marginBottom:".3rem"}}>Mode</div>
          <button className={`tool-btn${mode==="select"?" active":""}`}
            style={{...(mode==="select"?{borderColor:"#00e5a0",color:"#00e5a0",background:"rgba(0,229,160,.1)"}:{})}}
            onClick={()=>{setMode("select");setDrawStart(null)}}>👆 Select & Drag</button>
          <button className={`tool-btn${mode==="draw"?" active":""}`}
            style={{...(mode==="draw"?{borderColor:"#f0d060",color:"#f0d060",background:"rgba(240,208,96,.1)"}:{})}}
            onClick={()=>{setMode("draw");setDragging(null)}}>✏️ Draw Arrow</button>

          {mode==="draw"&&(
            <div style={{marginTop:".3rem"}}>
              <div style={{fontSize:".58rem",letterSpacing:".15em",textTransform:"uppercase",color:"#5a6070",marginBottom:".3rem"}}>Arrow Type</div>
              {Object.entries(ARROW_STYLES).map(([k,v])=>(
                <button key={k} onClick={()=>setDrawType(k)}
                  style={{padding:".3rem .5rem",fontFamily:"monospace",fontSize:".6rem",cursor:"pointer",border:`1px solid ${drawType===k?v.color:"rgba(255,255,255,.08)"}`,background:drawType===k?`${v.color}18`:"transparent",color:drawType===k?v.color:"#5a6070",textAlign:"left",marginBottom:".2rem",width:"100%",transition:"all .15s"}}>{v.label}</button>
              ))}
              <div style={{fontSize:".6rem",color:drawStart?"#f0d060":"#5a6070",marginTop:".4rem"}}>{drawStart?"→ click end":"→ click start"}</div>
            </div>
          )}

          <div style={{marginTop:".8rem",fontSize:".6rem",letterSpacing:".15em",textTransform:"uppercase",color:"#5a6070"}}>Arrows</div>
          {BASE_ARROWS.map(a=>(
            <button key={a.id}
              onClick={()=>setActiveArrows(s=>{const n=new Set(s);n.has(a.id)?n.delete(a.id):n.add(a.id);return n})}
              style={{padding:".3rem .5rem",fontFamily:"monospace",fontSize:".55rem",cursor:"pointer",border:`1px solid ${activeArrows.has(a.id)?ARROW_STYLES[a.type].color:"rgba(255,255,255,.08)"}`,background:activeArrows.has(a.id)?`${ARROW_STYLES[a.type].color}18`:"transparent",color:activeArrows.has(a.id)?ARROW_STYLES[a.type].color:"#5a6070",textAlign:"left",marginBottom:".2rem",width:"100%",lineHeight:1.3,transition:"all .15s"}}
            >{a.label}</button>
          ))}

          {userArrows.length>0&&(
            <>
              <div style={{marginTop:".5rem",fontSize:".6rem",letterSpacing:".15em",textTransform:"uppercase",color:"#5a6070"}}>Your Arrows</div>
              {userArrows.map((a,i)=>(
                <button key={a.id} onClick={()=>setUserArrows(arr=>arr.filter(x=>x.id!==a.id))}
                  style={{padding:".3rem .5rem",fontFamily:"monospace",fontSize:".58rem",cursor:"pointer",border:`1px solid ${ARROW_STYLES[a.type].color}`,background:`${ARROW_STYLES[a.type].color}18`,color:ARROW_STYLES[a.type].color,textAlign:"left",marginBottom:".2rem",width:"100%",transition:"all .15s"}}>✕ Arrow {i+1}</button>
              ))}
            </>
          )}

          <button onClick={()=>setUserArrows([])} style={{marginTop:".4rem",padding:".3rem .5rem",fontFamily:"monospace",fontSize:".58rem",cursor:"pointer",border:"1px solid rgba(255,107,107,.3)",background:"transparent",color:"rgba(255,107,107,.6)",width:"100%"}}>Clear Arrows</button>
        </div>

        {/* Pitch SVG */}
        <div style={{flex:1,minWidth:280,userSelect:"none"}}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <svg ref={svgRef} viewBox="0 0 100 100"
            style={{width:"100%",background:"#1a3a2a",border:"1px solid rgba(255,255,255,.1)",cursor:mode==="draw"?"crosshair":dragging?"grabbing":"default",display:"block",touchAction:"none"}}
            onClick={handleSvgClick}
          >
            {/* Pitch markings */}
            <rect x="3" y="3" width="94" height="94" fill="none" stroke="rgba(255,255,255,.2)" strokeWidth=".5"/>
            <line x1="3" y1="50" x2="97" y2="50" stroke="rgba(255,255,255,.2)" strokeWidth=".4"/>
            <circle cx="50" cy="50" r="10" fill="none" stroke="rgba(255,255,255,.2)" strokeWidth=".4"/>
            <circle cx="50" cy="50" r=".8" fill="rgba(255,255,255,.3)"/>
            <rect x="25" y="3" width="50" height="18" fill="none" stroke="rgba(255,255,255,.15)" strokeWidth=".4"/>
            <rect x="35" y="3" width="30" height="10" fill="none" stroke="rgba(255,255,255,.15)" strokeWidth=".4"/>
            <rect x="25" y="79" width="50" height="18" fill="none" stroke="rgba(255,255,255,.15)" strokeWidth=".4"/>
            <rect x="35" y="87" width="30" height="10" fill="none" stroke="rgba(255,255,255,.15)" strokeWidth=".4"/>
            <rect x="40" y="1" width="20" height="3" fill="none" stroke="rgba(255,255,255,.4)" strokeWidth=".5"/>
            <rect x="40" y="96" width="20" height="3" fill="none" stroke="rgba(255,255,255,.4)" strokeWidth=".5"/>

            {/* Formation label watermark */}
            <text x="50" y="50" textAnchor="middle" dominantBaseline="middle"
              style={{fontSize:"18px",fill:"rgba(255,255,255,.04)",fontFamily:"'Bebas Neue',sans-serif",letterSpacing:"4px",pointerEvents:"none"}}
            >{currentLabel}</text>

            {/* Arrows */}
            {BASE_ARROWS.filter(a=>activeArrows.has(a.id)).map(a=>{
              const f=SQUAD.find(p=>p.id===a.from), t=SQUAD.find(p=>p.id===a.to);
              if(!f||!t)return null;
              const [fx,fy]=positions[f.id]||[f.x,f.y];
              const [tx,ty]=positions[t.id]||[t.x,t.y];
              return renderArrow(fx,fy,tx,ty,ARROW_STYLES[a.type],a.id,true);
            })}
            {userArrows.map(a=>renderArrow(a.x1,a.y1,a.x2,a.y2,ARROW_STYLES[a.type],a.id,false))}
            {drawStart&&<circle cx={drawStart.x} cy={drawStart.y} r="1.5" fill="#f0d060" opacity=".8"/>}

            {/* Players */}
            {pitchPlayers.map(p=>{
              const [px,py] = positions[p.id] || [50,50];
              const isSel = selectedPlayer?.id===p.id;
              const isDrag = dragging===p.id;
              const r = isSel||isDrag ? 5.5 : 3.8;
              return(
                <g key={p.id}
                  style={{cursor: mode==="select" ? (isDrag?"grabbing":"grab") : "default"}}
                  onMouseDown={e=>handleMouseDown(e,p.id)}
                  onTouchStart={e=>handleTouchStart(e,p.id)}
                  onClick={e=>handlePlayerClick(e,p)}
                >
                  <defs><clipPath id={`cp-${p.id}`}><circle cx={px} cy={py} r={r}/></clipPath></defs>
                  <circle cx={px} cy={py} r={r}
                    fill={isDrag?"#c0392b":"#a50044"}
                    stroke={isSel?"#fff":isDrag?"#f0d060":"rgba(255,255,255,.5)"}
                    strokeWidth={isSel||isDrag?.8:.5}
                    style={{transition:isDrag?"none":"r .15s"}}
                    opacity={.9}
                  />
                  <image href={p.img} x={px-5} y={py-6} width="10" height="12"
                    clipPath={`url(#cp-${p.id})`} preserveAspectRatio="xMidYMin slice"/>
                  <text x={px} y={py+7.5} textAnchor="middle"
                    style={{fontSize:"2px",fill:isSel?"#00e5a0":isDrag?"#f0d060":"rgba(255,255,255,.9)",fontFamily:"monospace",fontWeight:"bold",pointerEvents:"none"}}
                  >{p.label}</text>
                  {isSel&&<circle cx={px} cy={py} r="7.2" fill="none" stroke="#00e5a0" strokeWidth=".6" strokeDasharray="2 1.5"/>}
                  {isDrag&&<circle cx={px} cy={py} r="7.5" fill="none" stroke="#f0d060" strokeWidth=".5" opacity=".6"/>}
                </g>
              );
            })}
          </svg>

          <div className="drag-hint">
            {mode==="select" ? "Drag players to reposition · Click to view stats" : "Click start then end point to draw arrows"}
          </div>

          {/* Arrow legend */}
          <div style={{display:"flex",gap:"1rem",marginTop:".5rem",flexWrap:"wrap"}}>
            {Object.entries(ARROW_STYLES).map(([k,v])=>(
              <div key={k} style={{display:"flex",alignItems:"center",gap:".3rem",fontSize:".62rem",color:v.color}}>
                <div style={{width:20,height:2,background:v.color,opacity:.8}}/>{v.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── SQUAD GRID ───────────────────────────────────────────────────────────────
function SquadGrid({selectedPlayer,onSelectPlayer}){
  return(
    <div>
      <div className="sl">Full Squad · Click a Player to View Stats</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(90px,1fr))",gap:".6rem"}}>
        {SQUAD.map(p=>(
          <div key={p.id} className={`pc${selectedPlayer?.id===p.id?" sel":""}`} onClick={()=>onSelectPlayer(selectedPlayer?.id===p.id?null:p)}>
            <div style={{width:"100%",height:80,overflow:"hidden",background:"#1a1a2e"}}>
              <img src={p.img} alt={p.name} style={{width:"100%",height:"100%",objectFit:"cover",objectPosition:"center top"}} onError={e=>{e.target.style.display="none"}}/>
            </div>
            <div style={{padding:".4rem .5rem",width:"100%"}}>
              <div style={{fontSize:".6rem",color:"var(--barca)",fontWeight:"bold",letterSpacing:".05em"}}>{p.number} · {p.label}</div>
              <div style={{fontSize:".58rem",color:"var(--text)",lineHeight:1.2,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{p.name}</div>
              <div style={{fontSize:".55rem",color:"var(--muted)"}}>{p.pos} · {p.goals} gls</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── SEASON DATA ─────────────────────────────────────────────────────────────
function SeasonStatsPanel(){
  return(
    <div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:"1rem",marginBottom:"1rem"}}>
        <div style={{background:"var(--surface)",border:"1px solid var(--border)",borderTop:"3px solid var(--barca)",padding:"1.2rem"}}>
          <div className="sl">La Liga 2008–09</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr repeat(7,auto)",gap:".3rem .8rem",alignItems:"center"}}>
            {["Club","P","W","D","L","GF","GA","Pts"].map(h=><div key={h} style={{fontSize:".55rem",color:"var(--muted)",letterSpacing:".1em",textAlign:h!=="Club"?"center":"left"}}>{h}</div>)}
            {["Barcelona","38","27","6","5","105","35","87"].map((v,i)=><div key={i} style={{fontSize:i===0?".72rem":".8rem",fontFamily:i===7?"'Bebas Neue',sans-serif":"inherit",color:i===7?"var(--barca)":i===0?"var(--accent)":"var(--text)",textAlign:i!==0?"center":"left"}}>{v}</div>)}
            {["Real Madrid","38","25","3","10","83","52","78"].map((v,i)=><div key={`rm${i}`} style={{fontSize:".65rem",color:"rgba(255,255,255,.35)",textAlign:i!==0?"center":"left"}}>{v}</div>)}
            {["Sevilla","38","21","7","10","54","39","70"].map((v,i)=><div key={`sv${i}`} style={{fontSize:".65rem",color:"rgba(255,255,255,.25)",textAlign:i!==0?"center":"left"}}>{v}</div>)}
          </div>
          <div style={{marginTop:".8rem",display:"flex",flexDirection:"column",gap:".25rem"}}>
            <div style={{fontSize:".62rem",color:"var(--accent)"}}>▲ Biggest win: Barcelona 6–0 Málaga</div>
            <div style={{fontSize:".62rem",color:"#ff6b6b"}}>▼ Biggest defeat: Atlético Madrid 4–3 Barcelona</div>
          </div>
        </div>
        <div style={{background:"var(--surface)",border:"1px solid var(--border)",borderTop:"3px solid #f0d060",padding:"1.2rem"}}>
          <div className="sl">Top Scorers 2008–09</div>
          {[{name:"Messi",all:38,liga:23,ucl:9,color:"#a50044"},{name:"Eto'o",all:36,liga:30,ucl:6,color:"#f0d060"},{name:"Henry",all:26,liga:19,ucl:6,color:"#00e5a0"},{name:"Xavi",all:10,liga:6,ucl:3,color:"rgba(255,255,255,.5)"},{name:"Iniesta",all:5,liga:4,ucl:1,color:"rgba(255,255,255,.4)"}].map(p=>(
            <div key={p.name} style={{marginBottom:".6rem"}}>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:".68rem",marginBottom:".2rem"}}>
                <span style={{color:"var(--text)"}}>{p.name}</span>
                <span style={{color:p.color,fontFamily:"'Bebas Neue',sans-serif",letterSpacing:".05em",fontSize:".85rem"}}>{p.all} goals</span>
              </div>
              <StatBar value={p.all} max={38} color={p.color}/>
              <div style={{display:"flex",gap:".8rem",marginTop:".15rem",fontSize:".55rem",color:"var(--muted)"}}>
                <span>Liga: {p.liga}</span><span>UCL: {p.ucl}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))",gap:"1rem",marginBottom:"1rem"}}>
        <div style={{background:"var(--surface)",border:"1px solid var(--border)",borderTop:"2px solid #00e5a0",padding:"1.2rem"}}>
          <div className="sl">Arrivals · Summer 2008 · €88M</div>
          {[{name:"Dani Alves",from:"Sevilla",fee:"€29M"},{name:"Cáceres",from:"Villarreal",fee:"€16.5M"},{name:"Keita",from:"Sevilla",fee:"€14M"},{name:"Hleb",from:"Arsenal",fee:"€11.8M"},{name:"Piqué",from:"Man Utd",fee:"€5M"},{name:"Busquets",from:"Barça B",fee:"Free"},{name:"Pedro",from:"Barça B",fee:"Free"}].map((t,i)=>(
            <div key={i} className="ti" style={{display:"flex",justifyContent:"space-between",padding:".4rem .6rem",marginBottom:".3rem",background:"rgba(0,229,160,.03)"}}>
              <div><span style={{fontSize:".7rem",color:"var(--text)"}}>{t.name}</span><span style={{fontSize:".6rem",color:"var(--muted)",marginLeft:".5rem"}}>from {t.from}</span></div>
              <span style={{fontSize:".65rem",color:"#00e5a0"}}>{t.fee}</span>
            </div>
          ))}
        </div>
        <div style={{background:"var(--surface)",border:"1px solid var(--border)",borderTop:"2px solid #ff6b6b",padding:"1.2rem"}}>
          <div className="sl">Departures · Summer 2008 · €49.5M</div>
          {[{name:"Ronaldinho",to:"AC Milan",fee:"€21M"},{name:"Deco",to:"Chelsea",fee:"€10M"},{name:"Zambrotta",to:"AC Milan",fee:"€9M"},{name:"Dos Santos",to:"Tottenham",fee:"€6M"},{name:"Oleguer",to:"Ajax",fee:"€3M"},{name:"Edmílson",to:"Villarreal",fee:"Free"},{name:"Thuram",to:"Retired",fee:"Free"}].map((t,i)=>(
            <div key={i} className="to" style={{display:"flex",justifyContent:"space-between",padding:".4rem .6rem",marginBottom:".3rem",background:"rgba(255,107,107,.03)"}}>
              <div><span style={{fontSize:".7rem",color:"var(--text)"}}>{t.name}</span><span style={{fontSize:".6rem",color:"var(--muted)",marginLeft:".5rem"}}>to {t.to}</span></div>
              <span style={{fontSize:".65rem",color:"#ff6b6b"}}>{t.fee}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{background:"var(--surface)",border:"1px solid var(--border)",borderTop:"2px solid var(--barca)",padding:"1.2rem"}}>
        <div className="sl">Coaching Staff 2008–09</div>
        <div style={{display:"flex",flexWrap:"wrap",gap:".7rem"}}>
          {[["Head Coach","Pep Guardiola"],["Assistant","Tito Vilanova"],["Goalkeeping","Juan Carlos Unzué"],["Lead Fitness","Paco Seirul·lo"],["Fitness","Lorenzo Buenaventura"],["Field Work","Aureli Altimira"]].map(([r,n])=>(
            <div key={r} style={{background:"rgba(255,255,255,.02)",border:"1px solid var(--border)",padding:".6rem 1rem",minWidth:150}}>
              <div style={{fontSize:".55rem",letterSpacing:".15em",textTransform:"uppercase",color:"var(--muted)",marginBottom:".2rem"}}>{r}</div>
              <div style={{fontSize:".75rem",color:"var(--text)"}}>{n}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── MAIN ─────────────────────────────────────────────────────────────────────
export default function GuardiolaProfile(){
  const [selectedPlayer,setSelectedPlayer]=useState(null);
  const [activeTab,setActiveTab]=useState("formation");
  const [notes,setNotes]=useState([
    "La Liga: P38 W27 D6 L5 — 105 goals scored, 35 conceded, +70 GD, 87 pts — 1st place",
    "Busquets drops between Piqué & Puyol → situational back 3 → forces 3v2 against press",
    "Xavi drops deep to invite press, then plays through it — La Volpe principle in action",
    "Alves becomes auxiliary winger (54 apps, 5 goals) — Abidal holds conservative to balance",
    "Goal kicks never punted long — Valdés plays short to CBs or pivot every time",
    "Messi: 38 goals all comps. Eto'o: 36. Henry: 26. Unstoppable attacking trio",
  ]);
  const [newNote,setNewNote]=useState("");

  const handleSelect=(p)=>setSelectedPlayer(prev=>prev?.id===p?.id?null:p);

  const TABS=[{id:"formation",label:"Formation"},{id:"squad",label:"Squad"},{id:"season",label:"Season Data"},{id:"notes",label:"Tactical Notes"}];

  return(
    <>
      <style>{CSS}</style>
      <div style={{minHeight:"100vh",background:"var(--bg)"}}>
        {/* HERO */}
        <div style={{position:"relative",overflow:"hidden",background:"#0b0e14",borderBottom:"1px solid var(--border)"}}>
          <div style={{position:"absolute",inset:0,backgroundImage:"linear-gradient(rgba(0,229,160,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(0,229,160,.03) 1px,transparent 1px)",backgroundSize:"30px 30px"}}/>
          <div style={{position:"relative",maxWidth:1100,margin:"0 auto",padding:"3rem 2rem",display:"flex",gap:"2.5rem",alignItems:"flex-start",flexWrap:"wrap"}}>
            <div style={{flexShrink:0}}>
              <div style={{width:160,height:160,overflow:"hidden",border:"3px solid var(--barca)",background:"linear-gradient(135deg,#1a1a2e,#2a1020)",display:"flex",alignItems:"center",justifyContent:"center"}}>
                <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"3rem",color:"var(--barca)",opacity:.5}}>PEP</div>
              </div>
            </div>
            <div style={{flex:1,minWidth:260}}>
              <div style={{fontFamily:"'DM Mono',monospace",fontSize:".62rem",letterSpacing:".25em",textTransform:"uppercase",color:"var(--accent)",marginBottom:".5rem"}}>EPQ Tactical Analysis · Coach Profile</div>
              <div style={{fontFamily:"'Fraunces',serif",fontSize:"3rem",fontWeight:700,lineHeight:1.05,marginBottom:".3rem"}}>Pep Guardiola</div>
              <div style={{fontFamily:"'DM Mono',monospace",fontSize:".72rem",letterSpacing:".1em",color:"rgba(255,255,255,.45)",marginBottom:"1.2rem"}}>SPAIN · MANAGER · FC BARCELONA 2008–09</div>
              <div>{["La Liga","Copa del Rey","Champions League","Treble 2009"].map(t=><span key={t} className="trophy-chip">🏆 {t}</span>)}</div>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:".6rem",minWidth:240}}>
              <BigStat value="87" label="La Liga Points" color="var(--barca)"/>
              <BigStat value="105" label="Goals Scored" color="var(--accent)"/>
              <BigStat value="38" label="Messi Goals" color="#f0d060"/>
            </div>
          </div>
        </div>

        {/* TABS */}
        <div style={{maxWidth:1100,margin:"0 auto"}}>
          <div style={{display:"flex",gap:0,borderBottom:"1px solid var(--border)",overflowX:"auto"}}>
            {TABS.map(t=>(
              <button key={t.id} onClick={()=>setActiveTab(t.id)}
                style={{padding:".8rem 1.4rem",fontFamily:"'DM Mono',monospace",fontSize:".7rem",letterSpacing:".1em",textTransform:"uppercase",cursor:"pointer",border:"none",background:activeTab===t.id?"rgba(165,0,68,.06)":"transparent",color:activeTab===t.id?"var(--barca)":"var(--muted)",borderBottom:`2px solid ${activeTab===t.id?"var(--barca)":"transparent"}`,transition:"all .15s",whiteSpace:"nowrap"}}
              >{t.label}</button>
            ))}
          </div>

          <div style={{padding:"2rem"}}>
            {selectedPlayer&&<PlayerProfile player={selectedPlayer} onClose={()=>setSelectedPlayer(null)}/>}

            {activeTab==="formation"&&(
              <div style={{background:"var(--surface)",border:"1px solid var(--border)",padding:"1.5rem"}}>
                <div className="sl">Drag Players · Switch Formations · Save Custom Shapes</div>
                <PitchDiagram selectedPlayer={selectedPlayer} onSelectPlayer={handleSelect}/>
              </div>
            )}

            {activeTab==="squad"&&(
              <div style={{background:"var(--surface)",border:"1px solid var(--border)",padding:"1.5rem"}}>
                <SquadGrid selectedPlayer={selectedPlayer} onSelectPlayer={handleSelect}/>
              </div>
            )}

            {activeTab==="season"&&<SeasonStatsPanel/>}

            {activeTab==="notes"&&(
              <div style={{background:"var(--surface)",border:"1px solid var(--border)",padding:"1.5rem"}}>
                <div className="sl">Tactical Notes — {notes.length} entries</div>
                {notes.map((n,i)=><div key={i} className="np" onClick={()=>setNotes(ns=>ns.filter((_,j)=>j!==i))} title="Click to remove">{n}</div>)}
                <div style={{display:"flex",gap:".5rem",marginTop:"1rem"}}>
                  <input style={{flex:1,background:"var(--bg)",border:"1px solid var(--border)",color:"var(--text)",fontFamily:"'DM Mono',monospace",fontSize:".75rem",padding:".5rem .8rem",outline:"none"}}
                    value={newNote} onChange={e=>setNewNote(e.target.value)}
                    onKeyDown={e=>e.key==="Enter"&&newNote.trim()&&(setNotes(n=>[...n,newNote.trim()]),setNewNote(""))}
                    placeholder="Add a tactical observation..."/>
                  <button style={{background:"var(--accent)",color:"#0b0e14",border:"none",fontFamily:"'DM Mono',monospace",fontSize:".68rem",padding:".5rem 1rem",cursor:"pointer",letterSpacing:".08em",textTransform:"uppercase"}}
                    onClick={()=>newNote.trim()&&(setNotes(n=>[...n,newNote.trim()]),setNewNote(""))}>+ Add</button>
                </div>
                <div style={{fontSize:".6rem",color:"var(--muted)",marginTop:".5rem"}}>Click any note to remove it</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
