import { useState, useRef, useEffect } from "react";

// ─── STEEL SECTION DATABASE ───────────────────────────────────────────────────
const STEEL_DB = {
  UC: [
    { name:"UC152x152x23", type:"UC", depth:152.4, width:152.2, tw:6.1, tf:6.8, wpm:23.0 },
    { name:"UC152x152x30", type:"UC", depth:157.6, width:152.9, tw:6.5, tf:9.4, wpm:30.0 },
    { name:"UC152x152x37", type:"UC", depth:161.8, width:154.4, tw:8.0, tf:11.5, wpm:37.0 },
    { name:"UC203x203x46", type:"UC", depth:203.2, width:203.6, tw:7.2, tf:11.0, wpm:46.1 },
    { name:"UC203x203x52", type:"UC", depth:206.2, width:204.3, tw:7.9, tf:12.5, wpm:52.0 },
    { name:"UC203x203x60", type:"UC", depth:209.6, width:205.8, tw:9.4, tf:14.2, wpm:60.0 },
    { name:"UC203x203x71", type:"UC", depth:215.8, width:206.4, tw:10.0, tf:17.3, wpm:71.0 },
    { name:"UC203x203x86", type:"UC", depth:222.2, width:209.1, tw:12.7, tf:20.5, wpm:86.1 },
    { name:"UC254x254x73", type:"UC", depth:254.1, width:254.6, tw:8.6, tf:14.2, wpm:73.1 },
    { name:"UC254x254x89", type:"UC", depth:260.3, width:256.3, tw:10.3, tf:17.3, wpm:88.9 },
    { name:"UC254x254x107",type:"UC", depth:266.7, width:258.3, tw:12.8, tf:20.5, wpm:107.1},
    { name:"UC254x254x132",type:"UC", depth:276.3, width:261.3, tw:15.3, tf:25.3, wpm:132.0},
    { name:"UC254x254x167",type:"UC", depth:289.1, width:265.2, tw:19.2, tf:31.7, wpm:167.1},
    { name:"UC305x305x97", type:"UC", depth:307.9, width:305.3, tw:9.9, tf:15.4, wpm:97.1 },
    { name:"UC305x305x118",type:"UC", depth:314.5, width:307.4, tw:11.9, tf:18.7, wpm:117.9},
    { name:"UC305x305x137",type:"UC", depth:320.5, width:309.2, tw:13.8, tf:21.7, wpm:136.9},
    { name:"UC305x305x158",type:"UC", depth:327.1, width:311.2, tw:15.8, tf:25.0, wpm:158.1},
    { name:"UC305x305x198",type:"UC", depth:339.9, width:314.5, tw:19.1, tf:31.4, wpm:198.1},
    { name:"UC356x368x129",type:"UC", depth:355.6, width:368.6, tw:10.4, tf:17.5, wpm:129.0},
    { name:"UC356x368x153",type:"UC", depth:362.0, width:370.5, tw:12.3, tf:20.7, wpm:152.9},
    { name:"UC356x368x177",type:"UC", depth:368.2, width:372.6, tw:14.4, tf:23.8, wpm:177.0},
    { name:"UC356x368x202",type:"UC", depth:374.6, width:374.7, tw:16.5, tf:27.0, wpm:201.9},
    { name:"UC356x406x235",type:"UC", depth:381.0, width:394.8, tw:18.4, tf:30.2, wpm:235.1},
    { name:"UC356x406x287",type:"UC", depth:393.6, width:399.0, tw:22.6, tf:36.5, wpm:287.1},
    { name:"UC356x406x340",type:"UC", depth:406.4, width:403.0, tw:26.6, tf:42.9, wpm:339.9},
  ],
  UB: [
    { name:"UB127x76x13",  type:"UB", depth:127.0, width:76.0,  tw:4.0, tf:7.6,  wpm:13.0 },
    { name:"UB152x89x16",  type:"UB", depth:152.4, width:88.7,  tw:4.5, tf:7.7,  wpm:16.0 },
    { name:"UB178x102x19", type:"UB", depth:177.8, width:101.2, tw:4.8, tf:7.9,  wpm:19.0 },
    { name:"UB203x102x23", type:"UB", depth:203.2, width:101.8, tw:5.4, tf:9.3,  wpm:23.1 },
    { name:"UB203x133x25", type:"UB", depth:203.2, width:133.2, tw:5.8, tf:7.8,  wpm:25.1 },
    { name:"UB203x133x30", type:"UB", depth:206.8, width:133.9, tw:6.4, tf:9.6,  wpm:29.9 },
    { name:"UB254x102x22", type:"UB", depth:254.0, width:101.6, tw:5.8, tf:6.8,  wpm:22.0 },
    { name:"UB254x102x25", type:"UB", depth:257.2, width:101.9, tw:6.1, tf:8.4,  wpm:25.2 },
    { name:"UB254x102x28", type:"UB", depth:260.4, width:102.1, tw:6.4, tf:10.0, wpm:28.3 },
    { name:"UB254x146x31", type:"UB", depth:251.4, width:146.1, tw:6.0, tf:8.6,  wpm:31.1 },
    { name:"UB254x146x37", type:"UB", depth:256.0, width:146.4, tw:6.4, tf:10.9, wpm:37.0 },
    { name:"UB254x146x43", type:"UB", depth:259.6, width:147.3, tw:7.3, tf:12.7, wpm:43.0 },
    { name:"UB305x102x25", type:"UB", depth:304.8, width:101.6, tw:5.8, tf:6.8,  wpm:24.8 },
    { name:"UB305x102x28", type:"UB", depth:308.7, width:101.8, tw:6.0, tf:8.8,  wpm:28.2 },
    { name:"UB305x102x33", type:"UB", depth:312.7, width:102.4, tw:6.6, tf:10.8, wpm:32.8 },
    { name:"UB305x165x40", type:"UB", depth:303.4, width:165.0, tw:6.0, tf:10.2, wpm:40.3 },
    { name:"UB305x165x46", type:"UB", depth:306.6, width:165.7, tw:6.7, tf:11.8, wpm:46.1 },
    { name:"UB305x165x54", type:"UB", depth:310.4, width:166.9, tw:7.9, tf:13.7, wpm:54.0 },
    { name:"UB356x171x45", type:"UB", depth:351.4, width:171.1, tw:7.0, tf:9.7,  wpm:45.0 },
    { name:"UB356x171x51", type:"UB", depth:355.0, width:171.5, tw:7.4, tf:11.5, wpm:51.0 },
    { name:"UB356x171x57", type:"UB", depth:358.0, width:172.2, tw:8.1, tf:13.0, wpm:57.0 },
    { name:"UB406x140x39", type:"UB", depth:398.0, width:141.8, tw:6.4, tf:8.6,  wpm:39.0 },
    { name:"UB406x140x46", type:"UB", depth:402.0, width:142.2, tw:6.8, tf:11.2, wpm:46.0 },
    { name:"UB406x178x54", type:"UB", depth:402.6, width:177.7, tw:7.7, tf:10.9, wpm:54.1 },
    { name:"UB406x178x60", type:"UB", depth:406.4, width:177.9, tw:7.9, tf:12.8, wpm:60.1 },
    { name:"UB406x178x67", type:"UB", depth:409.4, width:178.8, tw:8.8, tf:14.3, wpm:67.1 },
    { name:"UB457x152x52", type:"UB", depth:449.8, width:152.4, tw:7.6, tf:10.9, wpm:52.3 },
    { name:"UB457x152x60", type:"UB", depth:454.6, width:152.9, tw:8.1, tf:13.3, wpm:59.8 },
    { name:"UB457x191x67", type:"UB", depth:453.4, width:189.9, tw:8.5, tf:12.7, wpm:67.1 },
    { name:"UB457x191x74", type:"UB", depth:457.0, width:190.4, tw:9.0, tf:14.5, wpm:74.3 },
    { name:"UB533x210x82", type:"UB", depth:528.3, width:208.8, tw:9.6, tf:13.2, wpm:82.2 },
    { name:"UB533x210x92", type:"UB", depth:533.1, width:209.3, tw:10.1,tf:15.6, wpm:92.1 },
    { name:"UB610x229x101",type:"UB", depth:602.6, width:227.6, tw:10.5,tf:14.8, wpm:101.2},
    { name:"UB610x229x113",type:"UB", depth:607.6, width:228.2, tw:11.1,tf:17.3, wpm:113.0},
    { name:"UB610x305x149",type:"UB", depth:612.4, width:304.8, tw:11.8,tf:19.7, wpm:149.2},
    { name:"UB610x305x179",type:"UB", depth:620.2, width:307.1, tw:14.1,tf:23.6, wpm:179.0},
  ],
  PFC: [
    { name:"PFC100x50",  type:"PFC", depth:100.0, width:50.0,  tw:5.0, tf:8.5, wpm:10.2 },
    { name:"PFC125x65",  type:"PFC", depth:127.0, width:65.0,  tw:6.0, tf:9.5, wpm:14.8 },
    { name:"PFC150x75",  type:"PFC", depth:152.0, width:76.0,  tw:6.4, tf:9.0, wpm:17.9 },
    { name:"PFC200x75",  type:"PFC", depth:203.2, width:76.2,  tw:7.1, tf:11.2, wpm:23.4 },
    { name:"PFC250x90",  type:"PFC", depth:254.0, width:88.9,  tw:8.1, tf:13.0, wpm:36.3 },
    { name:"PFC300x90",  type:"PFC", depth:304.8, width:88.9,  tw:8.0, tf:13.7, wpm:41.7 },
  ],
  RHS: [
    { name:"RHS100x50x5",  type:"RHS", depth:100, width:50,  t:5,  wpm:11.1 },
    { name:"RHS100x50x6",  type:"RHS", depth:100, width:50,  t:6,  wpm:13.0 },
    { name:"RHS150x100x5", type:"RHS", depth:150, width:100, t:5,  wpm:19.0 },
    { name:"RHS150x100x6", type:"RHS", depth:150, width:100, t:6,  wpm:22.5 },
    { name:"RHS200x100x6", type:"RHS", depth:200, width:100, t:6,  wpm:27.3 },
    { name:"RHS200x100x8", type:"RHS", depth:200, width:100, t:8,  wpm:35.8 },
    { name:"RHS250x150x8", type:"RHS", depth:250, width:150, t:8,  wpm:49.9 },
    { name:"RHS300x200x8", type:"RHS", depth:300, width:200, t:8,  wpm:62.5 },
    { name:"RHS300x200x10",type:"RHS", depth:300, width:200, t:10, wpm:77.4 },
  ],
  SHS: [
    { name:"SHS50x50x5",  type:"SHS", depth:50,  width:50,  t:5,  wpm:6.71 },
    { name:"SHS75x75x5",  type:"SHS", depth:75,  width:75,  t:5,  wpm:10.6 },
    { name:"SHS100x100x5",type:"SHS", depth:100, width:100, t:5,  wpm:14.4 },
    { name:"SHS100x100x6",type:"SHS", depth:100, width:100, t:6,  wpm:17.0 },
    { name:"SHS100x100x8",type:"SHS", depth:100, width:100, t:8,  wpm:22.2 },
    { name:"SHS125x125x6",type:"SHS", depth:125, width:125, t:6,  wpm:21.5 },
    { name:"SHS150x150x6",type:"SHS", depth:150, width:150, t:6,  wpm:26.1 },
    { name:"SHS150x150x8",type:"SHS", depth:150, width:150, t:8,  wpm:34.4 },
    { name:"SHS200x200x8",type:"SHS", depth:200, width:200, t:8,  wpm:46.6 },
    { name:"SHS200x200x10",type:"SHS",depth:200, width:200, t:10, wpm:57.9 },
  ],
  ANGLE: [
    { name:"L75x75x8",   type:"ANGLE", depth:75,  width:75,  t:8,  wpm:9.03 },
    { name:"L100x100x8", type:"ANGLE", depth:100, width:100, t:8,  wpm:12.2 },
    { name:"L100x100x10",type:"ANGLE", depth:100, width:100, t:10, wpm:15.1 },
    { name:"L150x90x10", type:"ANGLE", depth:150, width:90,  t:10, wpm:18.5 },
    { name:"L150x100x10",type:"ANGLE", depth:150, width:100, t:10, wpm:19.4 },
  ],
  IPE: [
    { name:"IPE80",   type:"IPE", depth:80,   width:46,   tw:3.8, tf:5.2,  wpm:6.0  },
    { name:"IPE100",  type:"IPE", depth:100,  width:55,   tw:4.1, tf:5.7,  wpm:8.1  },
    { name:"IPE120",  type:"IPE", depth:120,  width:64,   tw:4.4, tf:6.3,  wpm:10.4 },
    { name:"IPE140",  type:"IPE", depth:140,  width:73,   tw:4.7, tf:6.9,  wpm:12.9 },
    { name:"IPE160",  type:"IPE", depth:160,  width:82,   tw:5.0, tf:7.4,  wpm:15.8 },
    { name:"IPE180",  type:"IPE", depth:180,  width:91,   tw:5.3, tf:8.0,  wpm:18.8 },
    { name:"IPE200",  type:"IPE", depth:200,  width:100,  tw:5.6, tf:8.5,  wpm:22.4 },
    { name:"IPE220",  type:"IPE", depth:220,  width:110,  tw:5.9, tf:9.2,  wpm:26.2 },
    { name:"IPE240",  type:"IPE", depth:240,  width:120,  tw:6.2, tf:9.8,  wpm:30.7 },
    { name:"IPE270",  type:"IPE", depth:270,  width:135,  tw:6.6, tf:10.2, wpm:36.1 },
    { name:"IPE300",  type:"IPE", depth:300,  width:150,  tw:7.1, tf:10.7, wpm:42.2 },
    { name:"IPE330",  type:"IPE", depth:330,  width:160,  tw:7.5, tf:11.5, wpm:49.1 },
    { name:"IPE360",  type:"IPE", depth:360,  width:170,  tw:8.0, tf:12.7, wpm:57.1 },
    { name:"IPE400",  type:"IPE", depth:400,  width:180,  tw:8.6, tf:13.5, wpm:66.3 },
    { name:"IPE450",  type:"IPE", depth:450,  width:190,  tw:9.4, tf:14.6, wpm:77.6 },
    { name:"IPE500",  type:"IPE", depth:500,  width:200,  tw:10.2,tf:16.0, wpm:90.7 },
    { name:"IPE550",  type:"IPE", depth:550,  width:210,  tw:11.1,tf:17.2, wpm:106.0},
    { name:"IPE600",  type:"IPE", depth:600,  width:220,  tw:12.0,tf:19.0, wpm:122.0},
  ],
  UPE: [
    { name:"UPE80",   type:"UPE", depth:80.0,  width:50,  tw:4.0,  tf:7.0,  wpm:7.9  },
    { name:"UPE100",  type:"UPE", depth:100.0, width:55,  tw:4.5,  tf:7.5,  wpm:9.8  },
    { name:"UPE120",  type:"UPE", depth:120.0, width:60,  tw:5.0,  tf:8.0,  wpm:12.1 },
    { name:"UPE140",  type:"UPE", depth:140.0, width:65,  tw:5.0,  tf:9.0,  wpm:14.4 },
    { name:"UPE160",  type:"UPE", depth:160.0, width:70,  tw:5.5,  tf:9.5,  wpm:17.0 },
    { name:"UPE180",  type:"UPE", depth:180.0, width:75,  tw:5.5,  tf:10.5, wpm:19.7 },
    { name:"UPE200",  type:"UPE", depth:200.0, width:80,  tw:6.0,  tf:11.0, wpm:22.8 },
    { name:"UPE220",  type:"UPE", depth:220.0, width:85,  tw:6.5,  tf:12.0, wpm:26.6 },
    { name:"UPE240",  type:"UPE", depth:240.0, width:90,  tw:7.0,  tf:12.5, wpm:30.2 },
    { name:"UPE270",  type:"UPE", depth:270.0, width:95,  tw:7.5,  tf:13.5, wpm:35.2 },
    { name:"UPE300",  type:"UPE", depth:300.0, width:100, tw:9.5,  tf:15.0, wpm:44.4 },
    { name:"UPE330",  type:"UPE", depth:330.0, width:105, tw:11.0, tf:16.0, wpm:53.2 },
    { name:"UPE360",  type:"UPE", depth:360.0, width:110, tw:12.0, tf:17.0, wpm:61.2 },
    { name:"UPE400",  type:"UPE", depth:400.0, width:115, tw:13.5, tf:18.0, wpm:72.1 },
  ],
};

const TOOL_TABLE = [
  { tool:1, dia:10 }, { tool:2, dia:14 }, { tool:3, dia:18 },
  { tool:4, dia:22 }, { tool:5, dia:26 }, { tool:6, dia:28 },
];

function diaToTool(dia) {
  const match = TOOL_TABLE.find(t => t.dia === Number(dia));
  return match ? match.tool : null;
}

function lookupSection(name) {
  if (!name) return null;
  const all = Object.values(STEEL_DB).flat();
  return all.find(s => s.name.toLowerCase() === name.toLowerCase()) || null;
}

// ─── SECTION PICKER COMPONENT ────────────────────────────────────────────────
function SectionPicker({ value, onChange }) {
  const [query, setQuery] = useState(value || "");
  const [open, setOpen] = useState(false);
  const ref = useRef();

  const allSections = Object.values(STEEL_DB).flat();
  const filtered = query.length >= 1
    ? allSections.filter(s => s.name.toLowerCase().includes(query.toLowerCase()))
    : allSections;

  // Group filtered results by type
  const grouped = {};
  for (const s of filtered) {
    if (!grouped[s.type]) grouped[s.type] = [];
    grouped[s.type].push(s);
  }

  function select(name) {
    setQuery(name);
    onChange(name);
    setOpen(false);
  }

  // Close on outside click
  useEffect(() => {
    function handler(e) { if (ref.current && !ref.current.contains(e.target)) setOpen(false); }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Sync if value changes externally (e.g. PDF auto-populate)
  useEffect(() => { setQuery(value || ""); }, [value]);

  return (
    <div ref={ref} style={{position:"relative"}}>
      <input
        value={query}
        onChange={e => { setQuery(e.target.value); onChange(e.target.value); setOpen(true); }}
        onFocus={() => setOpen(true)}
        placeholder="Type to search e.g. UB254"
        style={{background:"#0d1117",border:"1px solid var(--border)",borderRadius:3,color:"var(--text)",padding:"6px 10px",fontSize:13,fontFamily:"var(--mono)",outline:"none",width:"100%",transition:"border-color .15s"}}
        onMouseOver={e=>e.target.style.borderColor="var(--accent)"}
        onMouseOut={e=>e.target.style.borderColor=open?"var(--accent)":"var(--border)"}
      />
      {open && filtered.length > 0 && (
        <div style={{
          position:"absolute",zIndex:999,top:"calc(100% + 4px)",left:0,right:0,
          background:"#161b22",border:"1px solid var(--accent)",borderRadius:4,
          maxHeight:260,overflowY:"auto",boxShadow:"0 8px 24px rgba(0,0,0,.6)"
        }}>
          {Object.entries(grouped).map(([type, sections]) => (
            <div key={type}>
              <div style={{padding:"4px 10px",fontSize:10,fontFamily:"var(--mono)",fontWeight:700,textTransform:"uppercase",letterSpacing:"1px",color:"var(--accent)",background:"#1c2128",borderBottom:"1px solid var(--border)"}}>
                {type}
              </div>
              {sections.map(s => (
                <div key={s.name}
                  onMouseDown={() => select(s.name)}
                  style={{
                    padding:"7px 12px",fontFamily:"var(--mono)",fontSize:12,
                    cursor:"pointer",color:"var(--text)",
                    borderBottom:"1px solid #1c2128",
                    display:"grid",gridTemplateColumns:"1fr auto auto",gap:12,alignItems:"center"
                  }}
                  onMouseOver={e=>e.currentTarget.style.background="#1c2128"}
                  onMouseOut={e=>e.currentTarget.style.background="transparent"}
                >
                  <span style={{color:"var(--text)"}}>{s.name}</span>
                  <span style={{color:"var(--text2)",fontSize:11}}>{s.depth}×{s.width}</span>
                  <span style={{color:"var(--text2)",fontSize:11}}>{s.wpm}kg/m</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── DXF PARSER ──────────────────────────────────────────────────────────────
// Parses circles AND line geometry (LINE, LWPOLYLINE, POLYLINE) from DXF.
// Returns { circles: [{x,y,r}], lines: [{x1,y1,x2,y2}] }
function parseDXF(dxfText, parseArcs = false) {
  const circles = [];
  const lines = [];
  const toks = dxfText.split(/\r?\n/).map(l => l.trim());
  let i = 0;

  while (i < toks.length) {
    // ── CIRCLE ──
    if (toks[i] === "0" && toks[i+1] === "CIRCLE") {
      i += 2;
      let cx = null, cy = null, r = null;
      while (i < toks.length && toks[i] === "0" ? false : true) {
        if (toks[i] === "0") break;
        const code = parseInt(toks[i]);
        const val = parseFloat(toks[i+1]);
        if (code === 10) cx = val;
        else if (code === 20) cy = val;
        else if (code === 40) r = val;
        i += 2;
      }
      if (cx != null && cy != null && r != null && r > 0)
        circles.push({ x: parseFloat(cx.toFixed(3)), y: parseFloat(cy.toFixed(3)), r: parseFloat(r.toFixed(3)) });
    }

    // ── ARC (treat as circle when parseArcs enabled) ──
    else if (toks[i] === "0" && toks[i+1] === "ARC" && parseArcs) {
      i += 2;
      let cx = null, cy = null, r = null;
      while (i < toks.length) {
        if (toks[i] === "0") break;
        const code = parseInt(toks[i]);
        const val = parseFloat(toks[i+1]);
        if (code === 10) cx = val;
        else if (code === 20) cy = val;
        else if (code === 40) r = val;
        i += 2;
      }
      // Deduplicate — only add if no existing circle within 1mm at same centre
      if (cx != null && cy != null && r != null && r > 0) {
        const exists = circles.some(c => Math.abs(c.x - cx) < 1 && Math.abs(c.y - cy) < 1 && Math.abs(c.r - r) < 0.1);
        if (!exists)
          circles.push({ x: parseFloat(cx.toFixed(3)), y: parseFloat(cy.toFixed(3)), r: parseFloat(r.toFixed(3)) });
      }
    }

    // ── LINE ──
    else if (toks[i] === "0" && toks[i+1] === "LINE") {
      i += 2;
      let x1=null,y1=null,x2=null,y2=null;
      while (i < toks.length) {
        if (toks[i] === "0") break;
        const code = parseInt(toks[i]);
        const val = parseFloat(toks[i+1]);
        if (code === 10) x1 = val;
        else if (code === 20) y1 = val;
        else if (code === 11) x2 = val;
        else if (code === 21) y2 = val;
        i += 2;
      }
      if (x1!=null&&y1!=null&&x2!=null&&y2!=null)
        lines.push({ x1, y1, x2, y2 });
    }

    // ── LWPOLYLINE ──
    else if (toks[i] === "0" && toks[i+1] === "LWPOLYLINE") {
      i += 2;
      let closed = false;
      const pts = [];
      let px = null, py = null;
      while (i < toks.length) {
        if (toks[i] === "0") break;
        const code = parseInt(toks[i]);
        const val = parseFloat(toks[i+1]);
        if (code === 70) closed = (parseInt(toks[i+1]) & 1) === 1;
        else if (code === 10) { if (px !== null && py !== null) pts.push({x:px,y:py}); px = val; }
        else if (code === 20) py = val;
        i += 2;
      }
      if (px !== null && py !== null) pts.push({x:px,y:py});
      // Convert to line segments
      for (let p = 0; p < pts.length - 1; p++)
        lines.push({ x1:pts[p].x, y1:pts[p].y, x2:pts[p+1].x, y2:pts[p+1].y });
      if (closed && pts.length > 1)
        lines.push({ x1:pts[pts.length-1].x, y1:pts[pts.length-1].y, x2:pts[0].x, y2:pts[0].y });
    }

    // ── POLYLINE / VERTEX ──
    else if (toks[i] === "0" && toks[i+1] === "POLYLINE") {
      i += 2;
      const pts = [];
      while (i < toks.length) {
        if (toks[i] === "0" && toks[i+1] === "SEQEND") { i+=2; break; }
        if (toks[i] === "0" && toks[i+1] === "VERTEX") {
          i += 2;
          let vx=null,vy=null;
          while (i < toks.length && toks[i] !== "0") {
            const code = parseInt(toks[i]);
            if (code === 10) vx = parseFloat(toks[i+1]);
            else if (code === 20) vy = parseFloat(toks[i+1]);
            i += 2;
          }
          if (vx!=null&&vy!=null) pts.push({x:vx,y:vy});
        } else i++;
      }
      for (let p = 0; p < pts.length - 1; p++)
        lines.push({ x1:pts[p].x, y1:pts[p].y, x2:pts[p+1].x, y2:pts[p+1].y });
    }

    else { i++; }
  }

  return { circles, lines };
}

// ─── DXF PROCESSOR ───────────────────────────────────────────────────────────
// useOutlineForY: true for flat plate (outline = true outer face)
//                 false for web face (outline = inner web, misleading for Y)
function processDXFCircles(circles, outlineLines, beamLength, datumCorner, useOutlineForY) {
  if (!circles.length) return { holeGroups: [], warnings: ["No circles found in DXF"] };
  const results = { holeGroups: [], warnings: [] };
  const corner = datumCorner || "BL";

  // X datum: always use outline extents if available (beam length axis is reliable)
  const hasOutline = outlineLines && outlineLines.length > 0;
  const extentX = hasOutline
    ? outlineLines.flatMap(l => [l.x1, l.x2])
    : circles.map(c => c.x);

  // Y datum: use outline only for flat plate; use circles for web (inner web face)
  const extentY = (hasOutline && useOutlineForY)
    ? outlineLines.flatMap(l => [l.y1, l.y2])
    : circles.map(c => c.y);

  const minX = Math.min(...extentX), maxX = Math.max(...extentX);
  const minY = Math.min(...extentY), maxY = Math.max(...extentY);

  // Transform: origin moves to chosen datum corner
  const transform = (c) => {
    let x, y;
    switch(corner) {
      case "BL": x = c.x - minX; y = c.y - minY; break;
      case "BR": x = maxX - c.x; y = c.y - minY; break;
      case "TL": x = c.x - minX; y = maxY - c.y; break;
      case "TR": x = maxX - c.x; y = maxY - c.y; break;
      default:   x = c.x - minX; y = c.y - minY;
    }
    return { x: parseFloat(x.toFixed(3)), y: parseFloat(y.toFixed(3)), r: c.r };
  };

  const transformed = circles.map(transform);

  // Cluster by Y gauge line — merge within 2mm
  const yVals = [...new Set(transformed.map(c => parseFloat(c.y.toFixed(1))))].sort((a,b) => a-b);
  const gaugeClusters = [];
  for (const y of yVals) {
    const existing = gaugeClusters.find(g => Math.abs(g.center - y) < 2);
    if (existing) { existing.vals.push(y); existing.center = parseFloat((existing.vals.reduce((a,b)=>a+b,0)/existing.vals.length).toFixed(3)); }
    else gaugeClusters.push({ center: parseFloat(y.toFixed(3)), vals: [y] });
  }

  for (const cluster of gaugeClusters) {
    const clusterCircles = transformed.filter(c => Math.abs(c.y - cluster.center) < 2);
    const sortedCircles = [...clusterCircles].sort((a,b) => a.x - b.x);
    const absXs = sortedCircles.map(c => parseFloat(c.x.toFixed(3)));
    const gauge = cluster.center;
    const dia = parseFloat((sortedCircles[0].r * 2).toFixed(1));
    const tool = diaToTool(dia);

    if (!tool) results.warnings.push(`Unrecognised hole diameter ${dia}mm — check tool assignment`);

    absXs.forEach((absX, xi) => {
      const prevAbsX = xi === 0 ? null : absXs[xi - 1];
      const revX = beamLength ? parseFloat((beamLength - absX).toFixed(3)) : "";
      const incX = xi === 0 ? absX : parseFloat((absX - prevAbsX).toFixed(3));
      results.holeGroups.push({
        id: results.holeGroups.length + 1,
        absX: String(absX),
        incX: String(incX),
        revX: String(revX),
        gauge: String(gauge),
        face: "Web",
        tool: tool != null ? String(tool) : "",
        dia: String(dia),
        uncertain: !tool,
      });
    });
  }

  const FACE_ORDER = ["Web","TopFlange","BottomFlange","TopFace","BottomFace","LeftFace","RightFace","Leg1","Leg2","UNCLEAR"];
  results.holeGroups.sort((a,b) => {
    const fi = FACE_ORDER.indexOf(a.face) - FACE_ORDER.indexOf(b.face);
    if (fi !== 0) return fi;
    return parseFloat(a.absX) - parseFloat(b.absX);
  });
  results.holeGroups.forEach((r,i) => r.id = i+1);
  return results;
}


// Web DXF processing for Peddimat web face.
// Important: Peddimat web gauge must be from the TOP face down.
// The DXF web outline is often only the inner web panel, not the full section depth,
// so add half the missing section depth as the top flange/web offset.
function processWebDXFCirclesTopGauge(circles, outlineLines, beamLength, datumCorner, sectionDepth) {
  if (!circles.length) return { holeGroups: [], warnings: ["No circles found in DXF"] };
  const results = { holeGroups: [], warnings: [] };
  const corner = datumCorner || "BL";
  const hasOutline = outlineLines && outlineLines.length > 0;

  const extentX = hasOutline
    ? outlineLines.flatMap(l => [l.x1, l.x2])
    : circles.map(c => c.x);
  const extentY = hasOutline
    ? outlineLines.flatMap(l => [l.y1, l.y2])
    : circles.map(c => c.y);

  const minX = Math.min(...extentX), maxX = Math.max(...extentX);
  const minY = Math.min(...extentY), maxY = Math.max(...extentY);
  const outlineHeight = maxY - minY || 0;
  const topOffset = sectionDepth && outlineHeight && sectionDepth > outlineHeight
    ? (sectionDepth - outlineHeight) / 2
    : 0;

  const transformed = circles.map(c => {
    const x = (corner === "BR" || corner === "TR") ? (maxX - c.x) : (c.x - minX);
    let gauge = (maxY - c.y) + topOffset; // TOP of full beam section down to hole centre

    // Clean typical CAD decimal offsets: 76.45/146.45 -> 80/150, etc.
    const snap10 = Math.round(gauge / 10) * 10;
    if (Number.isFinite(gauge) && Math.abs(gauge - snap10) <= 4) gauge = snap10;

    return {
      x: parseFloat(x.toFixed(3)),
      gauge: parseFloat(gauge.toFixed(3)),
      r: c.r
    };
  });

  // Cluster by gauge line — merge within 2mm
  const gaugeVals = [...new Set(transformed.map(c => parseFloat(c.gauge.toFixed(1))))].sort((a,b) => a-b);
  const gaugeClusters = [];
  for (const g of gaugeVals) {
    const existing = gaugeClusters.find(c => Math.abs(c.center - g) < 2);
    if (existing) {
      existing.vals.push(g);
      existing.center = parseFloat((existing.vals.reduce((a,b)=>a+b,0) / existing.vals.length).toFixed(3));
    } else {
      gaugeClusters.push({ center: parseFloat(g.toFixed(3)), vals: [g] });
    }
  }

  for (const cluster of gaugeClusters) {
    const clusterCircles = transformed.filter(c => Math.abs(c.gauge - cluster.center) < 2);
    const sortedCircles = [...clusterCircles].sort((a,b) => a.x - b.x);
    const absXs = sortedCircles.map(c => parseFloat(c.x.toFixed(3)));
    const gauge = cluster.center;
    const dia = parseFloat((sortedCircles[0].r * 2).toFixed(1));
    const tool = diaToTool(dia);

    if (!tool) results.warnings.push(`Unrecognised hole diameter ${dia}mm — check tool assignment`);

    absXs.forEach((absX, xi) => {
      const prevAbsX = xi === 0 ? null : absXs[xi - 1];
      const revX = beamLength ? parseFloat((beamLength - absX).toFixed(3)) : "";
      const incX = xi === 0 ? absX : parseFloat((absX - prevAbsX).toFixed(3));
      results.holeGroups.push({
        id: results.holeGroups.length + 1,
        absX: String(absX),
        incX: String(incX),
        revX: String(revX),
        gauge: String(gauge),
        face: "Web",
        tool: tool != null ? String(tool) : "",
        dia: String(dia),
        uncertain: !tool,
      });
    });
  }

  results.holeGroups.sort((a,b) => parseFloat(a.absX) - parseFloat(b.absX) || parseFloat(a.gauge) - parseFloat(b.gauge));
  results.holeGroups.forEach((r,i) => r.id = i + 1);

  if (sectionDepth && outlineHeight) {
    results.warnings.push(`Web gauge calculated from top of section: outline height ${outlineHeight.toFixed(2)}mm, section depth ${sectionDepth.toFixed(2)}mm, top offset ${topOffset.toFixed(2)}mm.`);
  }

  return results;
}

function DXFPreview({ circles, outlineLines, datumCorner, onCornerSelect }) {
  const canvasRef = useRef();
  const W = 340, H = 180;
  const PAD = 28;

  useEffect(() => {
    if (!canvasRef.current || !circles.length) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, W, H);

    // Compute bounding box from circles + line endpoints combined
    const allX = [
      ...circles.map(c => c.x),
      ...(outlineLines||[]).flatMap(l => [l.x1, l.x2])
    ];
    const allY = [
      ...circles.map(c => c.y),
      ...(outlineLines||[]).flatMap(l => [l.y1, l.y2])
    ];
    const minX = Math.min(...allX), maxX = Math.max(...allX);
    const minY = Math.min(...allY), maxY = Math.max(...allY);
    const spanX = maxX - minX || 1, spanY = maxY - minY || 1;
    const scaleX = (W - PAD*2) / spanX;
    const scaleY = (H - PAD*2) / spanY;
    const scale = Math.min(scaleX, scaleY);
    const offX = PAD + ((W - PAD*2) - spanX*scale)/2;
    const offY = PAD + ((H - PAD*2) - spanY*scale)/2;

    const toCanvas = (x, y) => ({
      cx: offX + (x - minX) * scale,
      cy: H - (offY + (y - minY) * scale) // flip Y: DXF Y-up → canvas Y-down
    });

    // Draw outline lines
    if (outlineLines && outlineLines.length > 0) {
      ctx.strokeStyle = "#58a6ff";
      ctx.lineWidth = 1.5;
      ctx.setLineDash([]);
      outlineLines.forEach(l => {
        const a = toCanvas(l.x1, l.y1), b = toCanvas(l.x2, l.y2);
        ctx.beginPath(); ctx.moveTo(a.cx, a.cy); ctx.lineTo(b.cx, b.cy); ctx.stroke();
      });
    } else {
      // Fallback: dashed bounding box if no outline geometry
      const tl = toCanvas(minX, maxY), br = toCanvas(maxX, minY);
      ctx.strokeStyle = "#30363d"; ctx.lineWidth = 1; ctx.setLineDash([4,3]);
      ctx.strokeRect(tl.cx, tl.cy, br.cx - tl.cx, br.cy - tl.cy);
      ctx.setLineDash([]);
    }

    // Draw hole circles
    circles.forEach(c => {
      const { cx, cy } = toCanvas(c.x, c.y);
      const r = Math.max(c.r * scale, 4);
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI*2);
      ctx.strokeStyle = "#f0a500"; ctx.lineWidth = 1.5;
      ctx.setLineDash([]); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy, 1.5, 0, Math.PI*2);
      ctx.fillStyle = "#f0a500"; ctx.fill();
    });

    // Compute corners from full bounding box
    const tl = toCanvas(minX, maxY), tr = toCanvas(maxX, maxY);
    const bl = toCanvas(minX, minY), br = toCanvas(maxX, minY);

    // Draw corner picker buttons
    const corners = { BL: bl, BR: br, TL: tl, TR: tr };
    Object.entries(corners).forEach(([key, pos]) => {
      const isActive = key === datumCorner;
      ctx.beginPath(); ctx.arc(pos.cx, pos.cy, 8, 0, Math.PI*2);
      ctx.fillStyle = isActive ? "#f0a500" : "#161b22";
      ctx.strokeStyle = isActive ? "#f0a500" : "#58a6ff";
      ctx.lineWidth = 1.5; ctx.setLineDash([]); ctx.fill(); ctx.stroke();
      ctx.font = "bold 8px monospace";
      ctx.fillStyle = isActive ? "#000" : "#8b949e";
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(key, pos.cx, pos.cy);
    });
  }, [circles, outlineLines, datumCorner]);

  const handleClick = (e) => {
    if (!circles.length) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const mx = (e.clientX - rect.left) * (W / rect.width);
    const my = (e.clientY - rect.top)  * (H / rect.height);
    const cx = W/2, cy = H/2;
    const left = mx < cx, top = my < cy;
    if (left && top)   onCornerSelect("TL");
    if (!left && top)  onCornerSelect("TR");
    if (left && !top)  onCornerSelect("BL");
    if (!left && !top) onCornerSelect("BR");
  };

  return (
    <div style={{marginTop:12}}>
      <div style={{fontSize:11,fontFamily:"var(--mono)",color:"var(--text2)",marginBottom:6,textTransform:"uppercase",letterSpacing:"1px"}}>
        Datum Corner — click the corner that is the <b style={{color:"var(--accent)"}}>start of the beam</b>
      </div>
      <canvas ref={canvasRef} width={W} height={H} onClick={handleClick}
        style={{width:"100%",height:"auto",background:"#0d1117",border:"1px solid var(--border)",borderRadius:4,cursor:"crosshair",display:"block"}} />
      <div style={{display:"flex",justifyContent:"space-between",marginTop:6,fontSize:10,fontFamily:"var(--mono)",color:"var(--text2)"}}>
        <span>{circles.length} holes · {(outlineLines||[]).length} outline segments</span>
        <span style={{color:"var(--accent)"}}>Datum: <b>{datumCorner}</b> — {
          datumCorner==="BL"?"Bottom-Left":
          datumCorner==="BR"?"Bottom-Right":
          datumCorner==="TL"?"Top-Left":"Top-Right"
        }</span>
      </div>
    </div>
  );
}

const EMPTY_DXF_FACE = { file: null, circles: [], lines: [], rawText: "" };

const DXF_FACE_CONFIG = [
  { key: "web", label: "Web DXF", face: "Web", icon: "🧱", note: "Web holes. Arc parsing toggle only affects this upload." },
  { key: "topflange", label: "Top Flange DXF", face: "TopFlange", icon: "⬆️", note: "Top flange holes. Arcs are ignored." },
  { key: "bottomflange", label: "Bottom Flange DXF", face: "BottomFlange", icon: "⬇️", note: "Bottom flange holes. Arcs are ignored." },
];

function makeEmptyDxfFaces() {
  return {
    web: { ...EMPTY_DXF_FACE },
    topflange: { ...EMPTY_DXF_FACE },
    bottomflange: { ...EMPTY_DXF_FACE },
  };
}



// ─── DXF AUTO-FILL HELPERS ───────────────────────────────────────────────────
function dxfExtents(circles = [], lines = []) {
  const xs = [];
  const ys = [];
  for (const l of lines || []) {
    xs.push(l.x1, l.x2);
    ys.push(l.y1, l.y2);
  }
  for (const c of circles || []) {
    xs.push(c.x - c.r, c.x + c.r);
    ys.push(c.y - c.r, c.y + c.r);
  }
  const cleanX = xs.filter(Number.isFinite);
  const cleanY = ys.filter(Number.isFinite);
  if (!cleanX.length || !cleanY.length) return null;
  const minX = Math.min(...cleanX), maxX = Math.max(...cleanX);
  const minY = Math.min(...cleanY), maxY = Math.max(...cleanY);
  return {
    minX, maxX, minY, maxY,
    spanX: parseFloat((maxX - minX).toFixed(3)),
    spanY: parseFloat((maxY - minY).toFixed(3))
  };
}

function getDxfCoordinateValues(dxfText = "") {
  const toks = dxfText.split(/\r?\n/).map(l => l.trim());
  const vals = [];
  for (let i = 0; i < toks.length - 1; i += 2) {
    const code = parseInt(toks[i], 10);
    if ([10,11,12,13,20,21,22,23].includes(code)) {
      const val = parseFloat(toks[i + 1]);
      if (Number.isFinite(val) && Math.abs(val) < 1000000) vals.push(val);
    }
  }
  return [...new Set(vals.map(v => parseFloat(v.toFixed(3))))];
}

function findSectionByNameInDXF(fileName = "", dxfText = "") {
  const hay = `${fileName}\n${dxfText}`.toLowerCase().replace(/[\s_*\-]+/g, "x");
  const allSections = Object.values(STEEL_DB).flat();
  return allSections.find(s => {
    const compact = s.name.toLowerCase().replace(/[\s_*\-]+/g, "x");
    return hay.includes(compact);
  }) || null;
}

function detectSectionFromDXF(fileName, dxfText, faceKey, circles, lines) {
  const exact = findSectionByNameInDXF(fileName, dxfText);
  if (exact) return { section: exact, reason: "section name found in DXF/file name" };

  const values = getDxfCoordinateValues(dxfText);
  const spans = [];
  const ext = dxfExtents(circles, lines);
  if (ext) spans.push({ value: ext.spanY, source: "visible DXF height" }, { value: ext.spanX, source: "visible DXF length/width" });

  for (let i = 0; i < values.length; i++) {
    for (let j = i + 1; j < values.length; j++) {
      const diff = Math.abs(values[j] - values[i]);
      if (diff > 20 && diff < 1000) spans.push({ value: parseFloat(diff.toFixed(3)), source: "DXF reference coordinates" });
    }
  }

  const allSections = Object.values(STEEL_DB).flat();
  let best = null;
  for (const s of allSections) {
    for (const span of spans) {
      const checks = [];
      if (faceKey === "web") checks.push({ kind: "depth", target: s.depth, weight: 1.0 });
      if (faceKey === "topflange" || faceKey === "bottomflange") checks.push({ kind: "width", target: s.width, weight: 1.0 });
      checks.push({ kind: "depth", target: s.depth, weight: faceKey === "web" ? 1.0 : 0.7 });
      checks.push({ kind: "width", target: s.width, weight: faceKey === "web" ? 0.7 : 1.0 });

      for (const c of checks) {
        if (!Number.isFinite(c.target)) continue;
        const err = Math.abs(span.value - c.target);
        const tol = Math.max(2.0, c.target * 0.006);
        if (err <= tol) {
          const score = err / c.weight;
          if (!best || score < best.score) best = { section: s, score, span: span.value, kind: c.kind, source: span.source };
        }
      }
    }
  }

  if (!best) return null;
  return {
    section: best.section,
    reason: `${best.source} ${best.span}mm matched ${best.kind} ${best.section[best.kind]}mm`
  };
}

function DXFUploadCard({ cfg, data, inputRef, drag, onDrop, onPick, onClear, datumCorner, onCornerSelect }) {
  const hasFile = !!data?.file;
  const circles = data?.circles || [];
  const lines = data?.lines || [];
  const inputId = `dxf-upload-${cfg.key}`;

  function handleInputChange(e) {
    const picked = e.target.files?.[0];
    onPick(picked, cfg.key);
    // Allow the same DXF to be picked again after a clear/fix without the browser ignoring it.
    e.target.value = "";
  }

  return (
    <div style={{background:"#0d1117",border:"1px solid var(--border)",borderRadius:4,padding:12}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:8,marginBottom:8}}>
        <div>
          <div style={{fontFamily:"var(--mono)",fontSize:12,color:"var(--accent)",textTransform:"uppercase",letterSpacing:"1px"}}>{cfg.label}</div>
          <div style={{fontSize:10,color:"var(--text2)",marginTop:2}}>{cfg.note}</div>
        </div>
        {hasFile && <button className="btn btn-outline btn-sm" type="button" onClick={() => onClear(cfg.key)}>Clear</button>}
      </div>

      <input
        id={inputId}
        ref={inputRef}
        type="file"
        accept=".dxf"
        onChange={handleInputChange}
        style={{display:"none"}}
      />

      <div
        role="button"
        tabIndex={0}
        className={"upload-zone"+(drag?" drag":"")}
        onClick={() => inputRef.current?.click()}
        onKeyDown={e => { if (e.key === "Enter" || e.key === " ") inputRef.current?.click(); }}
        onDragOver={e=>{e.preventDefault();}}
        onDragEnter={e=>{e.preventDefault();}}
        onDrop={e=>onDrop(e, cfg.key)}
        style={{padding:"22px 14px",display:"block"}}
      >
        <div className="upload-icon" style={{fontSize:26,marginBottom:6}}>{cfg.icon}</div>
        <div className="upload-label">
          {hasFile ? <><b>{data.file.name}</b><br/><span>{circles.length} circles · {lines.length} outline segments — Click to change</span></>
            : <><b>Click to upload</b> or drag {cfg.label}<br/><span>Leave blank if there are no holes on this face</span></>}
        </div>
      </div>

      {circles.length > 0 && (
        <DXFPreview circles={circles} outlineLines={lines} datumCorner={datumCorner} onCornerSelect={onCornerSelect} />
      )}
    </div>
  );
}

// ─── STANDARD DSTV NC1 EXPORT ─────────────────────────────────────────────────
// Format confirmed from Advance Steel NC1 file that Peddimat reads successfully.
// Uses Windows CRLF line endings, plain mm values (no ×1000).
// Face codes: v=web, o=bottom flange, u=top flange
// Drill block: BO (web/flange)
// Format per hole: face_code  X  ref  gauge  dia
//   e.g.  v  35.00o  51.20  19.00
// Convert section name to Peddimat * format
// UC254x254x107 → UC152*152*23, PFC200x75 → PFC-200*75
function sectionToPeddimat(section) {
  if (!section) return "UNKNOWN";
  return section
    .replace(/^(UC|UB|IPE)(\d+)x(\d+)x(\d+)$/i, "$1$2*$3*$4")
    .replace(/^(PFC)(\d+)x(\d+)$/i,              "PFC-$2*$3")
    .replace(/^(RHS|SHS)(\d+)x(\d+)x(\d+)$/i,   "$1$2*$3*$4")
    .replace(/^L(\d+)x(\d+)x(\d+)$/i,            "L$1*$2*$3")
    .replace(/x/g, "*");
}

function buildDSTV(pieceMark, section, length, qty, rows) {
  const CRLF = "\r\n";
  const dbSec = lookupSection(section);

  // Profile type character
  const profileType = (() => {
    if (!dbSec) return "I";
    switch(dbSec.type) {
      case "UB":    return "I";
      case "UC":    return "I";
      case "IPE":   return "I";
      case "PFC":   return "U";
      case "UPE":   return "U";
      case "RHS":   return "RK";
      case "SHS":   return "QK";
      case "ANGLE": return "L";
      default:      return "I";
    }
  })();

  // Face code for this Peddimat import:
  // v = web. On this machine/software setup, top and bottom flange import
  // opposite to the standard o/u expectation, so we intentionally swap them
  // here. The UI still says Top Flange / Bottom Flange correctly; only the
  // exported NC1 face code is reversed so Peddimat displays them correctly.
  const faceCode = (face) => {
    switch(face) {
      case "Web":          return "v";
      case "TopFlange":    return "o";
      case "BottomFlange": return "u";
      default:             return "v";
    }
  };

  // Section name in Peddimat format: UC254x254x107 → UC152*152*23
  const sectionName = sectionToPeddimat(section);

  // Section properties for header
  const L       = parseFloat(length || 0).toFixed(2);
  const depth   = dbSec?.depth  ? dbSec.depth.toFixed(2)  : "0.00";
  const width   = dbSec?.width  ? dbSec.width.toFixed(2)  : "0.00";
  const tf      = dbSec?.tf     ? dbSec.tf.toFixed(2)     : "0.00";
  const tw      = dbSec?.tw     ? dbSec.tw.toFixed(2)     : "0.00";
  const wpm     = dbSec?.wpm    ? dbSec.wpm.toFixed(3)    : "0.000";

  // AK geometry outline blocks (3 face outlines — web, bottom flange, top flange)
  // Uses section dimensions to draw the profile outline
  const d = parseFloat(depth), w = parseFloat(width);
  const akWeb = [
    `  v       0.00s      0.00       0.00       0.00       0.00       0.00       0.00`,
    `        ${parseFloat(L).toFixed(2)}       0.00       0.00       0.00       0.00       0.00       0.00`,
    `        ${parseFloat(L).toFixed(2)}     ${d.toFixed(2)}       0.00       0.00       0.00       0.00       0.00`,
    `          0.00     ${d.toFixed(2)}       0.00       0.00       0.00       0.00       0.00`,
    `          0.00       0.00       0.00       0.00       0.00       0.00       0.00`,
  ].join(CRLF);
  const akBtm = [
    `  o       0.00s      0.00       0.00       0.00       0.00       0.00       0.00`,
    `          0.00     ${w.toFixed(2)}       0.00       0.00       0.00       0.00       0.00`,
    `        ${parseFloat(L).toFixed(2)}     ${w.toFixed(2)}       0.00       0.00       0.00       0.00       0.00`,
    `        ${parseFloat(L).toFixed(2)}       0.00       0.00       0.00       0.00       0.00       0.00`,
    `          0.00       0.00       0.00       0.00       0.00       0.00       0.00`,
  ].join(CRLF);
  const akTop = [
    `  u       0.00s      0.00       0.00       0.00       0.00       0.00       0.00`,
    `        ${parseFloat(L).toFixed(2)}       0.00       0.00       0.00       0.00       0.00       0.00`,
    `        ${parseFloat(L).toFixed(2)}     ${w.toFixed(2)}       0.00       0.00       0.00       0.00       0.00`,
    `          0.00     ${w.toFixed(2)}       0.00       0.00       0.00       0.00       0.00`,
    `          0.00       0.00       0.00       0.00       0.00       0.00       0.00`,
  ].join(CRLF);

  // Group rows by face
  const faceMap = {};
  for (const r of rows) {
    const f = r.face || "Web";
    if (!faceMap[f]) faceMap[f] = [];
    faceMap[f].push(r);
  }

  let out = "";
  // Header
  out += "ST" + CRLF;
  out += `** ${pieceMark || "UNKNOWN"}` + CRLF;
  out += `  ${pieceMark || ""}` + CRLF;
  out += `  ${pieceMark || ""}` + CRLF;
  out += `  1` + CRLF;
  out += `  ${pieceMark || ""}` + CRLF;
  out += `  S355` + CRLF;
  out += `  ${qty || 1}` + CRLF;
  out += `  ${sectionName}` + CRLF;
  out += `  ${profileType}` + CRLF;
  out += `     ${L}` + CRLF;
  out += `     ${depth}` + CRLF;
  out += `     ${width}` + CRLF;
  out += `       ${tf}` + CRLF;
  out += `       ${tw}` + CRLF;
  out += `       0.00` + CRLF;
  out += `     ${wpm}` + CRLF;
  out += `      0.000` + CRLF;
  out += `      0.000` + CRLF;
  out += `      0.000` + CRLF;
  out += `      0.000` + CRLF;
  out += `      0.000` + CRLF;
  out += `  ${pieceMark || ""}` + CRLF;
  out += `  ${pieceMark || ""}` + CRLF;
  out += CRLF;
  out += CRLF;

  // AK geometry outline blocks
  out += "AK" + CRLF;
  out += akWeb + CRLF;
  out += "AK" + CRLF;
  out += akBtm + CRLF;
  out += "AK" + CRLF;
  out += akTop + CRLF;

  // Drill operations — grouped by face
  const faceOrder = ["Web","BottomFlange","TopFlange","TopFace","BottomFace","LeftFace","RightFace","Leg1","Leg2","UNCLEAR"];
  for (const face of faceOrder) {
    if (!faceMap[face] || !faceMap[face].length) continue;
    out += "BO" + CRLF;
    for (const r of faceMap[face]) {
      const fc  = faceCode(face);
      const x   = parseFloat(r.absX  || 0).toFixed(2);

      // The app table stores gauges the same way the drawing shows them.
      // Web: drawing gauge is from the TOP of the web/section down, e.g. 80 and 150.
      //      Peddimat imports web face code v from the opposite edge, so export depth - gauge.
      // Top flange: after swapping o/u face codes for this Peddimat setup, the top flange
      //      imports with its gauge origin on the opposite flange edge. Export width - gauge
      //      so a drawing value like 46mm stays 46mm from the correct/top side in Peddimat.
      let gVal = parseFloat(r.gauge || 0);
      if (face === "Web" && dbSec?.depth && Number.isFinite(gVal)) {
        gVal = dbSec.depth - gVal;
      }
      if (face === "TopFlange" && dbSec?.width && Number.isFinite(gVal)) {
        gVal = dbSec.width - gVal;
      }
      const g = Number.isFinite(gVal) ? gVal.toFixed(2) : "0.00";

      const dia = parseFloat(r.dia   || 0).toFixed(2);
      out += `  ${fc}    ${x}o     ${g}      ${dia}` + CRLF;
    }
  }

  out += "EN" + CRLF;
  return out;
}

// ─── STEP 1 PROMPT ───────────────────────────────────────────────────────────
function buildStep1Prompt() {
  return `You are reading a steel fabrication drawing PDF. Extract raw numbers only. Do NOT calculate. Do NOT filter. Just read exactly what you see.

Return ONLY this JSON - no markdown, no backticks, start with { end with }:
{
  "pieceMark": string,
  "section": string,
  "beamLength": number,
  "quantity": number,
  "comments": string,
  "sectionDepth": number or null,
  "sectionWidth": number or null,
  "notchDepth": number or null,
  "notchWidth": number or null,
  "views": [
    {
      "viewType": "WebElevation" | "TopFlangePlan" | "BottomFlangePlan" | "CrossSection",
      "face": "Web" | "TopFlange" | "BottomFlange" | "UNCLEAR",
      "holeDia": number or null,
      "brokenViewOffset": number or null,
      "webGaugeFromTop": [number],
      "flangeGaugePitch": number or null,
      "groups": [
        {
          "anchorDimFromPrevious": number,
          "subDimensions": [number],
          "subDimPattern": "SubtractFromAnchor" | "AddFromAnchor" | "PairPitch" | "SingleHole",
          "holeDia": number or null
        }
      ]
    }
  ]
}

RULES:
- groups: each hole group is one entry. anchorDimFromPrevious is the major spacing dimension from the previous group anchor (or from beam left end for first group).
- READ EACH GROUP SEPARATELY. Different groups on the same beam can have different subDimensions and different subDimPatterns.
- subDimPattern tells the code which direction the holes go relative to the anchor:
  SubtractFromAnchor: holes are LEFT of anchor. Result: [anchor-sub1, anchor-sub2, anchor]. Example: anchor=335, subs=[280,125] gives holes at 55, 210, 335.
  AddFromAnchor: holes are RIGHT of anchor. Result: [anchor, anchor+sub1, anchor+sub2]. Example: anchor=1750.83, subs=[125,280] gives holes at 1750.83, 1875.83, 2030.83.
  PairPitch: simple pair, Result: [anchor, anchor+sub[0]]. Used for web hole pairs like 90mm spacing.
  SingleHole: just anchor, no sub-dimensions.
- To determine SubtractFromAnchor vs AddFromAnchor: look at which side of the anchor the small dimensions point on the drawing. If they point LEFT (back toward beam start) use SubtractFromAnchor. If they point RIGHT (toward beam end) use AddFromAnchor.
- IMPORTANT: Read the sub-dimensions shown next to EACH GROUP individually on the drawing. Do not copy sub-dimensions from one group to another. The last group before the beam end often has different sub-dimensions (e.g. a single value like 202) compared to earlier groups.
- webGaugeFromTop: cumulative distances from TOP FLANGE FACE down to each hole ONLY. Do NOT include section depth or section width here. Example: first hole 80mm from top, second hole 70mm further down = [80, 150].
- flangeGaugePitch: centre-to-centre distance between the two bolt rows across the flange width.
- brokenViewOffset: ONLY set if drawing shows two separate elevation views joined by break lines, with a reference dimension at start of second view showing offset from left end. Do NOT set to beam length. Set null for single-view drawings.
- notchDepth: notch/cope dimension shown identically at BOTH ends. null if none.`;
}

// ─── STEP 2: JS PROCESSING ───────────────────────────────────────────────────
function processRawExtraction(raw, allSections) {
  const results = { holeGroups: [], warnings: [], uncertain: [] };
  if (!raw || !raw.views) return results;

  const beamLength = raw.beamLength || 0;
  const dbSec = allSections.find(s => s.name.toLowerCase() === (raw.section||"").toLowerCase());
  const sectionDepth = raw.sectionDepth || dbSec?.depth || null;
  const sectionWidth = raw.sectionWidth || dbSec?.width || null;
  const notchDepth = raw.notchDepth || null;

  raw.views.forEach(view => {
    if (view.viewType === "CrossSection" || view.face === "UNCLEAR" || !view.holeDia) return;
    const groups = view.groups || [];
    if (groups.length === 0) return;

    let allAbsX = [];
    let cumAnchor = 0;

    groups.forEach(grp => {
      cumAnchor = parseFloat((cumAnchor + (grp.anchorDimFromPrevious || 0)).toFixed(3));
      const effectiveOffset = (view.brokenViewOffset && Math.abs(view.brokenViewOffset - beamLength) > 5)
        ? view.brokenViewOffset : 0;
      const anchor = effectiveOffset
        ? parseFloat((cumAnchor + effectiveOffset).toFixed(3))
        : cumAnchor;

      if (anchor <= 0.5 || anchor >= beamLength - 0.5) {
        results.warnings.push("Skipped out-of-bounds anchor: " + anchor);
        return;
      }
      if (notchDepth && Math.abs(anchor - notchDepth) < 3) return;
      const mirror = parseFloat((beamLength - anchor).toFixed(3));
      const isMirror = allAbsX.some(x => Math.abs(x - mirror) < 5);
      if (isMirror && anchor > beamLength / 2) {
        results.warnings.push("Reverse anchor removed: " + anchor + "mm");
        return;
      }

      const subs = grp.subDimensions || [];
      const pattern = grp.subDimPattern || "SingleHole";
      let holes = [];

      if (pattern === "SubtractFromAnchor" && subs.length > 0) {
        holes = [...subs.map(s => parseFloat((anchor - s).toFixed(3))), anchor];
      } else if (pattern === "AddFromAnchor" && subs.length > 0) {
        holes = [anchor, ...subs.map(s => parseFloat((anchor + s).toFixed(3)))];
      } else if (pattern === "PairPitch" && subs.length > 0) {
        holes = [anchor, parseFloat((anchor + subs[0]).toFixed(3))];
      } else {
        holes = [anchor];
      }

      holes = holes.filter(x => x > 0.5 && x < beamLength - 0.5);
      allAbsX.push(...holes);
    });

    allAbsX = [...new Set(allAbsX.map(x => parseFloat(x.toFixed(3))))].sort((a,b) => a - b);
    if (sectionDepth) allAbsX = allAbsX.filter(x => Math.abs(x - sectionDepth) > 5 && Math.abs(x - sectionWidth) > 5);

    const gauges = [];
    if (view.face === "Web" && sectionDepth && view.webGaugeFromTop?.length > 0) {
      const validGauges = view.webGaugeFromTop.filter(d => Math.abs(d - sectionDepth) > 2 && d < sectionDepth);
      validGauges.forEach(d => gauges.push(parseFloat((sectionDepth - d).toFixed(3))));
    } else if ((view.face === "TopFlange" || view.face === "BottomFlange") && sectionWidth && view.flangeGaugePitch) {
      const hw = sectionWidth / 2;
      const hp = view.flangeGaugePitch / 2;
      gauges.push(parseFloat((hw - hp).toFixed(3)));
      gauges.push(parseFloat((hw + hp).toFixed(3)));
    }

    if (gauges.length === 0) {
      results.uncertain.push("Gauges unclear for " + view.face + " - check manually");
      gauges.push(null);
    }

    const dia = view.holeDia;
    const tool = dia ? diaToTool(dia) : null;

    allAbsX.forEach((absX, xi) => {
      const prevAbsX = xi === 0 ? null : allAbsX[xi - 1];
      const revX = parseFloat((beamLength - absX).toFixed(3));
      gauges.forEach((gauge, gi) => {
        const incX = (xi === 0 && gi === 0) ? absX
          : gi === 0 ? parseFloat((absX - prevAbsX).toFixed(3))
          : 0;
        results.holeGroups.push({
          id: results.holeGroups.length + 1,
          absX: String(absX),
          incX: String(incX),
          revX: String(revX),
          gauge: gauge != null ? String(gauge) : "",
          face: view.face || "UNCLEAR",
          tool: tool != null ? String(tool) : "",
          dia: dia != null ? String(dia) : "",
          uncertain: !dia || gauge == null,
        });
      });
    });
  });

  const FACE_ORDER = ["Web","TopFlange","BottomFlange","TopFace","BottomFace","LeftFace","RightFace","Leg1","Leg2","UNCLEAR"];
  results.holeGroups.sort((a,b) => {
    const fi = FACE_ORDER.indexOf(a.face) - FACE_ORDER.indexOf(b.face);
    if (fi !== 0) return fi;
    return parseFloat(a.absX) - parseFloat(b.absX);
  });
  results.holeGroups.forEach((r,i) => r.id = i+1);
  return results;
}

// ─── CSS ─────────────────────────────────────────────────────────────────────
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=Barlow:wght@400;500;600;700;900&display=swap');
  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
  :root{
    --bg:#0d1117;--panel:#161b22;--border:#30363d;--accent:#f0a500;
    --green:#3fb950;--red:#f85149;--orange:#d29922;--blue:#58a6ff;
    --text:#e6edf3;--text2:#8b949e;
    --mono:'Share Tech Mono',monospace;--sans:'Barlow',sans-serif;
  }
  html,body{height:100%;background:var(--bg);color:var(--text);font-family:var(--sans)}
  #root{min-height:100vh}
  .app-shell{display:grid;grid-template-rows:auto 1fr;min-height:100vh}
  .header{background:var(--panel);border-bottom:2px solid var(--accent);padding:0 24px;display:flex;align-items:center;gap:20px;height:58px}
  .header-logo{font-family:var(--mono);font-size:18px;color:var(--accent);letter-spacing:2px;text-transform:uppercase}
  .header-sub{font-size:12px;color:var(--text2);letter-spacing:1px;text-transform:uppercase}
  .header-badge{margin-left:auto;background:#1c2128;border:1px solid var(--border);padding:4px 10px;border-radius:3px;font-size:11px;color:var(--text2);font-family:var(--mono)}
  .main-layout{display:grid;grid-template-columns:1fr 1fr;gap:1px;background:var(--border);height:calc(100vh - 58px)}
  .left-col,.right-col{background:var(--bg);overflow-y:auto;padding:20px}
  .panel{background:var(--panel);border:1px solid var(--border);border-radius:4px;margin-bottom:16px}
  .panel-head{background:#1c2128;border-bottom:1px solid var(--border);padding:8px 14px;display:flex;align-items:center;gap:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;color:var(--text2)}
  .panel-head .dot{width:8px;height:8px;border-radius:50%;background:var(--accent)}
  .panel-body{padding:16px}
  /* Input mode tabs */
  .input-tabs{display:flex;margin-bottom:14px;border:1px solid var(--border);border-radius:4px;overflow:hidden}
  .input-tab{flex:1;padding:8px 12px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1px;cursor:pointer;border:none;background:transparent;color:var(--text2);font-family:var(--mono);transition:all .15s;text-align:center}
  .input-tab.active{background:var(--accent);color:#000}
  .input-tab:hover:not(.active){background:#1c2128;color:var(--text)}
  .upload-zone{border:2px dashed var(--border);border-radius:4px;padding:40px 20px;text-align:center;cursor:pointer;transition:border-color .2s,background .2s;background:#0d1117}
  .upload-zone:hover,.upload-zone.drag{border-color:var(--accent);background:#161b22}
  .upload-zone input{display:none}
  .upload-icon{font-size:36px;margin-bottom:10px;opacity:.5}
  .upload-label{font-size:13px;color:var(--text2)}
  .upload-label b{color:var(--accent)}
  .dxf-info{background:#0d1f2d;border:1px solid var(--blue);border-radius:4px;padding:10px 14px;font-size:11px;color:var(--blue);font-family:var(--mono);margin-top:10px;line-height:1.7}
  .btn{display:inline-flex;align-items:center;gap:6px;padding:8px 18px;border-radius:3px;font-family:var(--sans);font-size:13px;font-weight:600;cursor:pointer;border:none;text-transform:uppercase;letter-spacing:.8px;transition:all .15s}
  .btn-primary{background:var(--accent);color:#000}
  .btn-primary:hover{background:#ffb627}
  .btn-primary:disabled{background:#555;color:#888;cursor:not-allowed}
  .btn-outline{background:transparent;border:1px solid var(--border);color:var(--text2)}
  .btn-outline:hover{border-color:var(--accent);color:var(--accent)}
  .btn-green{background:var(--green);color:#000}
  .btn-green:hover{background:#56d364}
  .btn-blue{background:var(--blue);color:#000}
  .btn-blue:hover{background:#79baff}
  .btn-sm{padding:5px 12px;font-size:11px}
  .field-group{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px}
  .field{display:flex;flex-direction:column;gap:4px}
  .field label{font-size:11px;text-transform:uppercase;letter-spacing:.8px;color:var(--text2);font-family:var(--mono)}
  .field input,.field select{background:#0d1117;border:1px solid var(--border);border-radius:3px;color:var(--text);padding:6px 10px;font-size:13px;font-family:var(--mono);outline:none;transition:border-color .15s}
  .field input:focus,.field select:focus{border-color:var(--accent)}
  .field input.uncertain{border-color:var(--orange);color:var(--orange)}
  .badge{display:inline-block;padding:2px 8px;border-radius:2px;font-size:11px;font-family:var(--mono);font-weight:700}
  .badge-ok{background:#1a3520;color:var(--green);border:1px solid var(--green)}
  .badge-warn{background:#2d2200;color:var(--orange);border:1px solid var(--orange)}
  .badge-blue{background:#0d1f2d;color:var(--blue);border:1px solid var(--blue)}
  .section-check-grid{display:grid;grid-template-columns:1fr 1fr;gap:6px 16px;font-size:12px;font-family:var(--mono)}
  .sc-label{color:var(--text2)}
  .sc-val{color:var(--text)}
  .sc-val.match{color:var(--green)}
  .sc-val.mismatch{color:var(--red)}
  .tool-grid{display:flex;gap:8px;flex-wrap:wrap}
  .tool-chip{background:#0d1117;border:1px solid var(--border);border-radius:3px;padding:6px 12px;font-family:var(--mono);font-size:12px}
  .tool-chip.active{border-color:var(--accent);color:var(--accent);background:#1c1600}
  .op-table{width:100%;border-collapse:collapse;font-family:var(--mono);font-size:12px}
  .op-table th{background:#1c2128;padding:7px 10px;text-align:left;font-size:10px;text-transform:uppercase;letter-spacing:1px;color:var(--text2);border-bottom:1px solid var(--border);white-space:nowrap}
  .op-table td{padding:6px 10px;border-bottom:1px solid #1c2128;color:var(--text)}
  .op-table tr:hover td{background:#1c2128}
  .op-table td.uncertain{color:var(--orange)}
  .op-table td input{background:transparent;border:none;border-bottom:1px solid var(--border);color:var(--text);font-family:var(--mono);font-size:12px;width:80px;outline:none;padding:2px 4px}
  .op-table td input:focus{border-bottom-color:var(--accent)}
  .op-table td select{background:#0d1117;border:1px solid var(--border);color:var(--text);font-family:var(--mono);font-size:11px;border-radius:2px;padding:2px 4px}
  .warning-box{background:#1c1000;border:1px solid var(--orange);border-radius:4px;padding:12px 16px;font-size:12px;line-height:1.6;color:var(--orange);margin-bottom:16px}
  .warning-box.critical{background:#1c0000;border-color:var(--red);color:var(--red)}
  .warning-box.info{background:#0d1f2d;border-color:var(--blue);color:var(--blue)}
  .final-warning{background:#1a1200;border:2px solid var(--orange);border-radius:4px;padding:16px;font-size:12px;line-height:1.7;color:var(--orange);margin-bottom:16px;font-family:var(--mono)}
  .loader{display:flex;flex-direction:column;align-items:center;gap:12px;padding:32px}
  .spinner{width:36px;height:36px;border:3px solid var(--border);border-top-color:var(--accent);border-radius:50%;animation:spin .7s linear infinite}
  @keyframes spin{to{transform:rotate(360deg)}}
  .loader-text{font-family:var(--mono);font-size:12px;color:var(--text2);letter-spacing:1px}
  .copy-area{background:#0d1117;border:1px solid var(--border);border-radius:3px;padding:12px;font-family:var(--mono);font-size:11px;white-space:pre;overflow-x:auto;color:var(--text2);max-height:240px;overflow-y:auto;margin-bottom:8px}
  .confirmed-banner{background:#0d2a14;border:2px solid var(--green);border-radius:4px;padding:14px;display:flex;align-items:center;gap:12px;margin-bottom:16px}
  .confirmed-banner .msg{font-family:var(--mono);font-size:12px;color:var(--green)}
  .row-actions{display:flex;gap:8px;margin-top:12px;flex-wrap:wrap}
  .step-bar{display:flex;align-items:center;gap:0;margin-bottom:16px}
  .step{flex:1;text-align:center;padding:6px 4px;font-size:10px;text-transform:uppercase;letter-spacing:.8px;color:var(--text2);border-bottom:2px solid var(--border)}
  .step.active{color:var(--accent);border-bottom-color:var(--accent)}
  .step.done{color:var(--green);border-bottom-color:var(--green)}
  .source-badge{display:inline-flex;align-items:center;gap:5px;background:#0d1f2d;border:1px solid var(--blue);border-radius:3px;padding:3px 8px;font-size:10px;font-family:var(--mono);color:var(--blue);margin-left:8px}
  .no-print{}
  @media print{
    .no-print{display:none!important}
    .main-layout{display:block;height:auto}
    .left-col{display:none}
    .right-col{display:block;padding:0}
    body,html{background:white;color:#000}
    :root{--bg:white;--panel:white;--border:#ccc;--text:#000;--text2:#444;--accent:#000;--green:#000;--orange:#c00}
    .panel{border:1px solid #ccc;break-inside:avoid}
    .panel-head{background:#eee;color:#000}
    .op-table th{background:#eee;color:#000}
    .op-table td,.op-table td input,.op-table td select{color:#000;background:white;border:none}
    .warning-box,.final-warning,.step-bar{display:none}
    .btn{display:none!important}
    .copy-area{display:none}
  }
  ::-webkit-scrollbar{width:6px;height:6px}
  ::-webkit-scrollbar-track{background:var(--bg)}
  ::-webkit-scrollbar-thumb{background:var(--border);border-radius:3px}
  @media(max-width:900px){.main-layout{grid-template-columns:1fr;height:auto}}
`;

// ─── APP COMPONENT ────────────────────────────────────────────────────────────
export default function App() {
  const [step, setStep] = useState("upload");
  const [inputMode, setInputMode] = useState("dxf"); // "pdf" | "dxf"
  const [imageFile, setImageFile] = useState(null);
  const [imageURL, setImageURL] = useState(null);
  const [imageB64, setImageB64] = useState(null);
  const [dxfFaces, setDxfFaces] = useState(makeEmptyDxfFaces());
  const [datumCorner, setDatumCorner] = useState("BL");
  const [parseArcs, setParseArcs] = useState(false);
  const [rawAI, setRawAI] = useState(null);
  const [error, setError] = useState(null);
  const [drag, setDrag] = useState(false);
  const [pieceMark, setPieceMark] = useState("");
  const [section, setSection] = useState("");
  const [length, setLength] = useState("");
  const [qty, setQty] = useState("");
  const [leftMiter, setLeftMiter] = useState("0");
  const [rightMiter, setRightMiter] = useState("0");
  const [comments, setComments] = useState("");
  const [rows, setRows] = useState([]);
  const [uncertain, setUncertain] = useState([]);
  const [warnings, setWarnings] = useState([]);
  const [sectionCheck, setSectionCheck] = useState(null);
  const [brokenView, setBrokenView] = useState(false);
  const [sourceMode, setSourceMode] = useState(null); // "pdf" | "dxf"
  const [g1Mark, setG1Mark] = useState({
    face: "Web",
    measureFrom: "Left",
    centreX: "",
    gussetThickness: "12",
    gaugeMode: "G1",
    gaugeA: "",
    gaugeB: "",
    markDia: "0"
  });
  // Galvanising vent holes — 4 corner holes on the Web, inset diagonally from each corner.
  const [galvHolesEnabled, setGalvHolesEnabled] = useState("None");
  const [galvHoleDia, setGalvHoleDia] = useState("14");
  const [galvHoleOffset, setGalvHoleOffset] = useState("10");
  const fileRef = useRef();
  const webDxfRef = useRef();
  const topFlangeDxfRef = useRef();
  const bottomFlangeDxfRef = useRef();
  const dxfRefs = { web: webDxfRef, topflange: topFlangeDxfRef, bottomflange: bottomFlangeDxfRef };

  const STEPS = ["upload","analysing","review","confirmed"];
  const stepIdx = STEPS.indexOf(step);
  const FACE_OPTS = ["Web","TopFlange","BottomFlange","TopFace","BottomFace","LeftFace","RightFace","Leg1","Leg2","UNCLEAR"];

  // ── PDF handlers ──────────────────────────────────────────────────────────
  function handleFile(file) {
    if (!file) return;
    if (file.type !== "application/pdf") { setError("Please upload a PDF file."); return; }
    setImageFile(file);
    setImageURL(URL.createObjectURL(file));
    const reader = new FileReader();
    reader.onload = e => setImageB64(e.target.result.split(",")[1]);
    reader.readAsDataURL(file);
    setStep("upload"); setRawAI(null); setError(null);
  }

  function onDrop(e) {
    e.preventDefault(); setDrag(false);
    const file = e.dataTransfer.files[0];
    if (inputMode === "dxf") handleDXFFile(file, "web");
    else handleFile(file);
  }

  function handleDXFDrop(e, faceKey) {
    e.preventDefault();
    setDrag(false);
    const file = e.dataTransfer.files[0];
    handleDXFFile(file, faceKey);
  }

  function clearDXFFace(faceKey) {
    setDxfFaces(prev => ({ ...prev, [faceKey]: { ...EMPTY_DXF_FACE } }));
    if (dxfRefs[faceKey]?.current) dxfRefs[faceKey].current.value = "";
    setRawAI(null);
    setError(null);
  }

  // Re-parse Web DXF only if parseArcs toggle changes while a web file is loaded.
  // Flange DXFs never use arc parsing because outline radii can create false holes.
  useEffect(() => {
    const web = dxfFaces.web;
    if (!web?.rawText) return;
    const { circles, lines } = parseDXF(web.rawText, parseArcs);
    setDxfFaces(prev => ({
      ...prev,
      web: { ...prev.web, circles, lines }
    }));
  }, [parseArcs]);

  function handleDXFFile(file, faceKey = "web") {
    if (!file) return;
    const fileName = file.name || "";
    // Some browsers/sandboxes do not report DXF MIME types correctly, so only block clearly empty picks.
    if (!fileName) { setError("Please upload a DXF file."); return; }
    setError(null);
    setSourceMode("dxf");
    const reader = new FileReader();
    reader.onload = e => {
      const text = e.target.result;
      const useArcs = faceKey === "web" && parseArcs;
      const { circles, lines } = parseDXF(text, useArcs);

      const ext = dxfExtents(circles, lines);
      if (ext && ext.spanX > 0) {
        // The visible DXF outline length is normally the beam length. Auto-fill it, but do not overwrite a clearly different manual value.
        setLength(prev => {
          const current = parseFloat(prev);
          if (!Number.isFinite(current) || current <= 0) return String(ext.spanX);
          return Math.abs(current - ext.spanX) <= 1 ? String(ext.spanX) : prev;
        });
      }

      setDxfFaces(prev => ({
        ...prev,
        [faceKey]: { file, circles, lines, rawText: text }
      }));
      if (circles.length === 0) {
        setError(`${file.name} imported, but no CIRCLE geometry was found. If this is the Web DXF and the holes are arcs, turn on Parse Arcs as Web Holes and re-import.`);
      } else {
        setError(null);
      }

      const cfg = DXF_FACE_CONFIG.find(f => f.key === faceKey);
      const lengthInfo = ext ? `\nAuto length from DXF outline: ${ext.spanX}mm` : "";
      setRawAI(prev => (prev || "") +
        `\n\n${cfg?.label || faceKey} PARSED: ${circles.length} circles, ${lines.length} outline segments` +
        `\nArc parsing: ${useArcs ? "ON" : "OFF"}` + lengthInfo +
        "\n" +
        circles.slice(0,10).map(c=>`  x=${c.x} y=${c.y} r=${c.r} (dia=${parseFloat((c.r*2).toFixed(1))})`).join("\n") +
        (circles.length > 10 ? `\n  ...and ${circles.length-10} more` : "") +
        (lines.length > 0 ? "\nOUTLINE SEGMENTS:\n" + lines.slice(0,20).map(l=>`  (${l.x1},${l.y1}) → (${l.x2},${l.y2})`).join("\n") + (lines.length > 20 ? `\n  ...and ${lines.length-20} more` : "") : ""));
    };
    reader.readAsText(file);
  }

  function processDXF() {
    const bl = parseFloat(length) || null;
    if (!bl) { setError("Enter the beam length before processing DXFs."); return; }

    const activeFaces = DXF_FACE_CONFIG.filter(cfg => (dxfFaces[cfg.key]?.circles || []).length > 0);
    if (!activeFaces.length) { setError("No circles found. Upload at least one DXF with hole geometry."); return; }

    const dbSec = lookupSection(section);
    const sectionDepth = dbSec?.depth || null;
    const allRows = [];
    const warnings = [];
    const uncertainNotes = [];
    const debugLines = [
      "DXF PROCESSING",
      `Datum: ${datumCorner}`,
      `Beam length shared across faces: ${bl}`,
      `Active faces: ${activeFaces.map(f => f.label).join(", ")}`,
      "Blank DXF sections treated as no holes."
    ];

    for (const cfg of activeFaces) {
      const data = dxfFaces[cfg.key];

      const processed = cfg.key === "web"
        ? processWebDXFCirclesTopGauge(data.circles, data.lines, bl, datumCorner, sectionDepth)
        : processDXFCircles(data.circles, data.lines, bl, datumCorner, true);
      warnings.push(...processed.warnings.map(w => `${cfg.label}: ${w}`));

      const correctedRows = processed.holeGroups.map(r => {
        let gauge = parseFloat(r.gauge);
        let rowUncertain = r.uncertain;

        if (Number.isFinite(gauge)) gauge = parseFloat(gauge.toFixed(3));

        if (cfg.key === "web" && sectionDepth && (gauge < 0 || gauge > sectionDepth)) {
          rowUncertain = true;
          const msg = `${cfg.label}: gauge ${gauge}mm is outside section depth ${sectionDepth}mm — check datum/outline.`;
          if (!warnings.includes(msg)) warnings.push(msg);
        }

        return { ...r, face: cfg.face, gauge: String(gauge), uncertain: rowUncertain };
      });

      allRows.push(...correctedRows);
      debugLines.push(`${cfg.label}: ${correctedRows.length} rows`);
    }

    const FACE_ORDER = ["Web","TopFlange","BottomFlange","TopFace","BottomFace","LeftFace","RightFace","Leg1","Leg2","UNCLEAR"];
    allRows.sort((a,b) => {
      const fi = FACE_ORDER.indexOf(a.face) - FACE_ORDER.indexOf(b.face);
      if (fi !== 0) return fi;
      return parseFloat(a.absX) - parseFloat(b.absX);
    });
    allRows.forEach((r,i) => r.id = i + 1);

    setRawAI(prev => (prev || "") + "\n\n" + debugLines.join("\n") + "\nTotal rows: " + allRows.length + "\nWarnings: " + (warnings.join("; ") || "none"));
    setRows(allRows);
    setWarnings(warnings);
    setUncertain([...new Set(uncertainNotes)]);
    setBrokenView(false);
    setSourceMode("dxf");
    setSectionCheck({ found: !!dbSec, section, db: dbSec });
    setStep("review");
  }

  // ── PDF analysis ─────────────────────────────────────────────────────────
  async function analyse() {
    if (!imageB64) return;
    setStep("analysing"); setError(null);
    try {
      const fileContent = { type:"document", source:{ type:"base64", media_type:"application/pdf", data: imageB64 }};
      const allSections = Object.values(STEEL_DB).flat();

      const resp1 = await fetch("https://api.anthropic.com/v1/messages", {
        method:"POST", headers:{"Content-Type":"application/json"},
        body: JSON.stringify({
          model:"claude-sonnet-4-20250514", max_tokens:3000,
          system: buildStep1Prompt(),
          messages:[{ role:"user", content:[fileContent, { type:"text", text:"Extract all raw numbers from this fabrication drawing exactly as shown. Return only the JSON." }] }]
        })
      });
      const data1 = await resp1.json();
      const step1txt = data1.content?.find(b=>b.type==="text")?.text || "";
      setRawAI("STEP 1 - RAW EXTRACTION:\n" + step1txt);
      if (!step1txt) throw new Error("Step 1 returned nothing. Please try again.");

      let raw;
      try {
        let clean = step1txt.replace(/```json|```/g,"").trim();
        const j1 = clean.indexOf("{"); const j2 = clean.lastIndexOf("}");
        if (j1 !== -1 && j2 !== -1) clean = clean.substring(j1, j2+1);
        raw = JSON.parse(clean);
      } catch(e) { throw new Error("Could not parse Step 1 response. Please try again."); }

      const processed = processRawExtraction(raw, allSections);
      setRawAI(prev => prev + "\n\nSTEP 2 - JS PROCESSED: " + processed.holeGroups.length + " rows\nWarnings: " + (processed.warnings.join("; ")||"none"));

      setPieceMark(raw.pieceMark || ""); setSection(raw.section || "");
      setLength(raw.beamLength != null ? String(raw.beamLength) : "");
      setQty(raw.quantity != null ? String(raw.quantity) : "");
      setLeftMiter("0"); setRightMiter("0"); setComments(raw.comments || "");
      setUncertain(processed.uncertain || []); setWarnings(processed.warnings || []);
      setBrokenView(raw.views?.some(v => v.brokenViewOffset != null) || false);
      setRows(processed.holeGroups);
      setSectionCheck({ found: !!lookupSection(raw.section), section: raw.section, db: lookupSection(raw.section) });
      setSourceMode("pdf");
      setStep("review");
    } catch(e) { setError(e.message || "Analysis failed."); setStep("upload"); }
  }

  // ── Row management ────────────────────────────────────────────────────────
  function updateRow(id, field, val) {
    setRows(prev => prev.map(r => {
      if (r.id !== id) return r;
      const u = { ...r, [field]: val };
      if (field === "dia") { const t = diaToTool(parseFloat(val)); u.tool = t != null ? String(t) : ""; }
      if (field === "absX") { const l = parseFloat(length); const x = parseFloat(val); if (!isNaN(l)&&!isNaN(x)) u.revX = String(parseFloat((l-x).toFixed(3))); }
      return u;
    }));
  }

  function addRow() {
    const newId = rows.length ? Math.max(...rows.map(r=>r.id))+1 : 1;
    setRows(prev => [...prev, { id:newId, absX:"", incX:"", revX:"", gauge:"", face:"Web", tool:"", dia:"", uncertain:false }]);
  }

  function deleteRow(id) { setRows(prev => prev.filter(r => r.id !== id)); }

  function duplicateRow(r) {
    const newId = Math.max(...rows.map(x=>x.id))+1;
    const copy = {...r, id:newId};
    setRows(prev => { const idx = prev.findIndex(x=>x.id===r.id); const n=[...prev]; n.splice(idx+1,0,copy); return n; });
  }

  function recalc() {
    const l = parseFloat(length);
    setRows(prev => {
      const sorted = [...prev].sort((a,b) => parseFloat(a.absX)-parseFloat(b.absX));
      return sorted.map((r,i) => {
        const ax = parseFloat(r.absX);
        const rv = (!isNaN(l)&&!isNaN(ax)) ? parseFloat((l-ax).toFixed(3)) : r.revX;
        const prevAx = i===0 ? null : parseFloat(sorted[i-1].absX);
        const incX = i===0 ? String(ax) : (!isNaN(ax)&&!isNaN(prevAx)?String(parseFloat((ax-prevAx).toFixed(3))):r.incX);
        return {...r, incX, revX:String(rv)};
      });
    });
  }

  // ── Galvanising corner holes ──────────────────────────────────────────────
  // Keeps 4 Web-face rows (tagged r.galv=true) in sync with the dropdown/offset/
  // diameter controls. Corners are inset diagonally by galvHoleOffset from each
  // of the 4 web corners (both ends x top/bottom edge of the web).
  useEffect(() => {
    setRows(prev => {
      const others = prev.filter(r => !r.galv);
      if (galvHolesEnabled !== "4 Corners") return others;
      const l = parseFloat(length);
      const d = sectionCheck?.db?.depth;
      const off = parseFloat(galvHoleOffset);
      if (!Number.isFinite(l) || !Number.isFinite(d) || !Number.isFinite(off)) return others;
      const maxId = prev.length ? Math.max(...prev.map(r => r.id)) : 0;
      const corners = [
        { absX: off,     gauge: off },
        { absX: off,     gauge: d - off },
        { absX: l - off, gauge: off },
        { absX: l - off, gauge: d - off },
      ];
      const t = diaToTool(parseFloat(galvHoleDia));
      const galvRows = corners.map((c, i) => ({
        id: maxId + i + 1,
        absX: String(parseFloat(c.absX.toFixed(3))),
        incX: "",
        revX: String(parseFloat((l - c.absX).toFixed(3))),
        gauge: String(parseFloat(c.gauge.toFixed(3))),
        face: "Web",
        tool: t != null ? String(t) : "",
        dia: String(galvHoleDia),
        uncertain: false,
        galv: true,
      }));
      return [...others, ...galvRows];
    });
  }, [galvHolesEnabled, galvHoleDia, galvHoleOffset, length, sectionCheck]);

  function updateG1Mark(field, value) {
    setG1Mark(prev => ({ ...prev, [field]: value }));
  }

  function getG1GaugePair() {
    // Best source: use the actual Web gauges already imported/typed in the table.
    // This matches the real Peddimat example: G1 marks sit on the same web gauge
    // lines as the bolt holes, e.g. 80mm and 150mm from the drawing.
    const gaugeCounts = {};
    rows
      .filter(r => (r.face || "Web") === "Web" && r.markType !== "G1")
      .forEach(r => {
        const g = parseFloat(r.gauge);
        if (!Number.isFinite(g)) return;
        const key = parseFloat(g.toFixed(2));
        gaugeCounts[key] = (gaugeCounts[key] || 0) + 1;
      });

    const tableGauges = Object.entries(gaugeCounts)
      .map(([g, count]) => ({ gauge: parseFloat(g), count }))
      .sort((a, b) => (b.count - a.count) || (a.gauge - b.gauge))
      .slice(0, 2)
      .map(x => x.gauge)
      .sort((a, b) => a - b);

    if (tableGauges.length >= 2) return tableGauges;

    // Fallback only: if there are no web holes imported yet, make two temporary
    // evenly-spaced web gauges so the tool still works. For accurate jobs, import
    // or type the web holes first so G1 can copy the real gauge lines.
    const dbSec = lookupSection(section);
    const depth = parseFloat(dbSec?.depth || 0);
    if (!Number.isFinite(depth) || depth <= 0) return null;
    return [depth / 3, (depth * 2) / 3].map(v => parseFloat(v.toFixed(2)));
  }

  function addG1GussetMarks() {
    const l = parseFloat(length);
    const centreInput = parseFloat(g1Mark.centreX);
    const plateThkRaw = parseFloat(g1Mark.gussetThickness);
    const plateThk = Number.isFinite(plateThkRaw) && plateThkRaw > 0 ? plateThkRaw : 12;
    const markDiaRaw = parseFloat(g1Mark.markDia || 0);
    const markDia = Number.isFinite(markDiaRaw) ? markDiaRaw : 0;
    const gauges = getG1GaugePair();

    if (!Number.isFinite(l) || l <= 0) { setError("Enter the beam length before adding G1 marks."); return; }
    if (!Number.isFinite(centreInput)) { setError("Type the gusset centre measurement first."); return; }
    if (!gauges) { setError("Select a beam section first so the app can create the automatic G1 gauges."); return; }

    // Simple mode: centre measurement is from the beam start unless the hidden/default setting is changed.
    const centreAbs = g1Mark.measureFrom === "Right"
      ? parseFloat((l - centreInput).toFixed(3))
      : parseFloat(centreInput.toFixed(3));

    const xPositions = [
      parseFloat((centreAbs - plateThk / 2).toFixed(3)),
      parseFloat((centreAbs + plateThk / 2).toFixed(3))
    ].sort((a,b) => a-b);

    if (xPositions.some(x => x <= 0 || x >= l)) {
      setError("G1 marks fall outside the beam length. Check the centre measurement.");
      return;
    }

    const startId = rows.length ? Math.max(...rows.map(r => r.id)) + 1 : 1;
    const newRows = [];
    let counter = 0;
    for (const x of xPositions) {
      for (const gauge of gauges) {
        newRows.push({
          id: startId + counter,
          absX: String(x),
          incX: String(x),
          revX: String(parseFloat((l - x).toFixed(3))),
          gauge: String(parseFloat(gauge.toFixed(3))),
          face: "Web",
          // G1 pop marks use tool 0. Normal drilled holes still use the diameter-to-tool table.
          tool: markDia === 0 ? "0" : (diaToTool(markDia) != null ? String(diaToTool(markDia)) : ""),
          dia: String(markDia),
          uncertain: markDia > 0 && diaToTool(markDia) == null,
          markType: "G1"
        });
        counter++;
      }
    }

    setRows(prev => {
      const combined = [...prev, ...newRows];
      const faceOrder = ["Web","TopFlange","BottomFlange","TopFace","BottomFace","LeftFace","RightFace","Leg1","Leg2","UNCLEAR"];
      combined.sort((a,b) => {
        const fi = faceOrder.indexOf(a.face) - faceOrder.indexOf(b.face);
        if (fi !== 0) return fi;
        return parseFloat(a.absX) - parseFloat(b.absX);
      });
      return combined.map((r,i) => ({ ...r, id: i + 1 }));
    });
    setWarnings(prev => [...prev, `G1 marks added from centre ${centreAbs}mm. X marks ${xPositions.join(" / ")}mm. Auto web gauges ${gauges.join(" / ")}mm.`]);
    setError(null);
    setStep("review");
  }

  function renderG1Panel() {
    const dbSec = lookupSection(section);
    const gPair = getG1GaugePair();
    const l = parseFloat(length);
    const centreInput = parseFloat(g1Mark.centreX);
    const plateThkRaw = parseFloat(g1Mark.gussetThickness);
    const plateThk = Number.isFinite(plateThkRaw) && plateThkRaw > 0 ? plateThkRaw : 12;
    const centreAbs = Number.isFinite(l) && Number.isFinite(centreInput)
      ? (g1Mark.measureFrom === "Right" ? l - centreInput : centreInput)
      : null;
    const xA = Number.isFinite(centreAbs) ? centreAbs - plateThk / 2 : null;
    const xB = Number.isFinite(centreAbs) ? centreAbs + plateThk / 2 : null;

    return (
      <div className="panel">
        <div className="panel-head"><span className="dot" style={{background:"var(--blue)"}}/>G1 Gusset Marks</div>
        <div className="panel-body">
          <div className="dxf-info" style={{marginTop:0,marginBottom:12}}>
            Type the gusset centre measurement only. The app creates four web pop-marks automatically: two X marks around the centre × the existing Web gauge lines from the imported holes.
            Example: if the web holes are on 80mm and 150mm gauges, G1 marks use 80mm and 150mm too. Default gusset thickness is 12mm, so centre 500mm gives X marks at 494mm and 506mm.
          </div>
          <div className="field-group">
            <div className="field">
              <label>Gusset Centre Measurement</label>
              <input value={g1Mark.centreX} onChange={e=>updateG1Mark("centreX", e.target.value)} placeholder="e.g. 500" />
            </div>
            <div className="field">
              <label>Measured From</label>
              <select value={g1Mark.measureFrom} onChange={e=>updateG1Mark("measureFrom", e.target.value)}>
                <option value="Left">Left / Beam Start</option>
                <option value="Right">Right / Beam End</option>
              </select>
            </div>
          </div>
          <details style={{marginBottom:12}}>
            <summary style={{fontFamily:"var(--mono)",fontSize:11,color:"var(--text2)",cursor:"pointer"}}>G1 defaults</summary>
            <div className="field-group" style={{marginTop:10}}>
              <div className="field">
                <label>Gusset Thickness</label>
                <input value={g1Mark.gussetThickness} onChange={e=>updateG1Mark("gussetThickness", e.target.value)} placeholder="12" />
              </div>
              <div className="field">
                <label>Mark Dia — 0 = Pop Mark</label>
                <input value={g1Mark.markDia} onChange={e=>updateG1Mark("markDia", e.target.value)} placeholder="0" />
              </div>
            </div>
          </details>
          <div style={{fontFamily:"var(--mono)",fontSize:11,color:"var(--text2)",lineHeight:1.7,marginBottom:12}}>
            Web face only · Section depth: <b style={{color:"var(--text)"}}>{dbSec?.depth || "—"}</b> mm ·
            X marks: <b style={{color:"var(--accent)"}}>{Number.isFinite(xA)?xA.toFixed(2):"—"}</b> / <b style={{color:"var(--accent)"}}>{Number.isFinite(xB)?xB.toFixed(2):"—"}</b> mm ·
            Auto gauges: <b style={{color:"var(--accent)"}}>{gPair ? gPair.map(v=>v.toFixed(2)).join(" / ") : "—"}</b> mm
          </div>
          <button className="btn btn-blue btn-sm" type="button" onClick={addG1GussetMarks}>+ Add G1 Marks</button>
        </div>
      </div>
    );
  }

  // ── Exports ───────────────────────────────────────────────────────────────
  function buildCopyText() {
    const header = "PIECE MARK : " + pieceMark + "\nSHAPE      : " + section + "\nLENGTH     : " + length + " mm\nQTY        : " + qty + "\nL MITER    : " + leftMiter + " deg\nR MITER    : " + rightMiter + " deg\nCOMMENTS   : " + comments + "\n\n";
    const tools = TOOL_TABLE.map(t => "T"+t.tool+"=O"+t.dia).join("  ");
    const div = "-".repeat(70) + "\n";
    const th = "ROW   ABS-X      INC-X      REV-X      GAGE       S         T\n";
    const body = rows.map(r => String(r.id).padEnd(6)+String(r.absX).padEnd(11)+String(r.incX).padEnd(11)+String(r.revX).padEnd(11)+String(r.gauge).padEnd(11)+String(r.face||"").substring(0,9).padEnd(10)+r.tool).join("\n");
    return header + tools + "\n" + div + th + div + body;
  }

  function copyToClipboard(txt) {
    const el = document.createElement("textarea");
    el.value = txt; el.style.position="fixed"; el.style.opacity="0";
    document.body.appendChild(el); el.select();
    try { document.execCommand("copy"); } catch(e) {}
    document.body.removeChild(el);
    navigator.clipboard.writeText(txt).catch(()=>{});
  }

  function printTable() { window.print(); }


  function exportNC1() {
    const dstv = buildDSTV(pieceMark, section, length, qty, rows);
    const dataUri = "data:text/plain;charset=utf-8," + encodeURIComponent(dstv);
    const a = document.createElement("a");
    a.href = dataUri;
    a.download = (pieceMark || "peddimat") + ".nc1";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  function exportCSV() {
    const meta = "Piece Mark," + pieceMark + "\nShape," + section + "\nLength," + length + "\nQty," + qty + "\n\n";
    const header = "Row,Abs-X,Inc-X,Rev-X,Gage,Face,Tool,Dia\n";
    const body = rows.map(r => [r.id,r.absX,r.incX,r.revX,r.gauge,r.face,r.tool,r.dia].join(",")).join("\n");
    const dataUri = "data:text/csv;charset=utf-8," + encodeURIComponent(meta+header+body);
    const a = document.createElement("a");
    a.href = dataUri;
    a.download = (pieceMark||"peddimat")+"_drillops.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  const copyText = buildCopyText();
  const nc1Text = buildDSTV(pieceMark, section, length, qty, rows);
  const hasUncertain = uncertain.length > 0 || rows.some(r=>r.uncertain);

  const canAnalysePDF = inputMode === "pdf" && imageB64 && step !== "analysing";
  const hasAnyDXFHoles = Object.values(dxfFaces).some(f => f.circles.length > 0);
  const canProcessDXF = inputMode === "dxf" && hasAnyDXFHoles && length;

  return (
    <>
      <style>{CSS}</style>
      <div className="app-shell">
        <header className="header">
          <div className="header-logo">PEDDIMAT</div>
          <div className="header-sub">Drill-Line Entry Assistant</div>
          <div className="header-badge">V3.3 - CULLEN FABRICATIONS</div>
        </header>
        <div className="main-layout">
          {/* ─── LEFT COLUMN ─── */}
          <div className="left-col">
            <div className="step-bar">
              {["Upload","Analyse","Review","Confirmed"].map((s,i)=>(
                <div key={s} className={"step"+(i<stepIdx?" done":i===stepIdx?" active":"")}>{s}</div>
              ))}
            </div>

            <div className="panel">
              <div className="panel-head"><span className="dot"/>Drawing Input</div>
              <div className="panel-body">
                {/* Input mode tabs */}
                <div className="input-tabs">
                  <button className={"input-tab"+(inputMode==="dxf"?" active":"")} onClick={()=>{setInputMode("dxf");setError(null);}}>DXF File</button>
                  <button className={"input-tab"+(inputMode==="pdf"?" active":"")} onClick={()=>{setInputMode("pdf");setError(null);}}>PDF Drawing</button>
                </div>

                {/* PDF upload */}
                {inputMode === "pdf" && <>
                  <div className={"upload-zone"+(drag?" drag":"")}
                    onDragOver={e=>{e.preventDefault();setDrag(true)}} onDragLeave={()=>setDrag(false)} onDrop={onDrop}
                    onClick={()=>fileRef.current.click()}>
                    <input ref={fileRef} type="file" accept="application/pdf" onChange={e=>handleFile(e.target.files[0])} />
                    <div className="upload-icon">📄</div>
                    <div className="upload-label">
                      {imageFile ? <><b>{imageFile.name}</b><br/><span>Click to change</span></>
                        : <><b>Click to upload</b> or drag PDF<br/><span>PDF only — for best results</span></>}
                    </div>
                  </div>
                  {imageURL && <embed src={imageURL} type="application/pdf" style={{width:"100%",height:280,borderRadius:4,border:"1px solid var(--border)",marginTop:12}} />}
                  <div style={{marginTop:14,display:"flex",gap:8,flexWrap:"wrap"}}>
                    <button className="btn btn-primary" disabled={!canAnalysePDF} onClick={analyse}>
                      {step==="analysing" ? "Analysing..." : "Extract Data"}
                    </button>
                    {step!=="upload"&&step!=="analysing"&&(
                      <button className="btn btn-outline" onClick={()=>{setStep("upload");setRows([]);setSectionCheck(null);setImageFile(null);setImageURL(null);setImageB64(null);setSourceMode(null);setRawAI(null);setError(null);setWarnings([]);setUncertain([]);setPieceMark("");setSection("");setLength("");setQty("");setComments("");setBrokenView(false);setG1Mark({face:"Web",measureFrom:"Left",centreX:"",gussetThickness:"12",gaugeMode:"G1",gaugeA:"",gaugeB:"",markDia:"0"});}}>Reset</button>
                    )}
                  </div>
                </>}

                {/* DXF upload */}
                {inputMode === "dxf" && <>
                  <div className="dxf-info">
                    DXF mode reads hole positions directly from geometry.<br/>
                    Upload separate DXFs for <b>Web</b>, <b>Top Flange</b>, and <b>Bottom Flange</b>.<br/>
                    All DXFs must be exported from the same beam start datum corner. Blank DXF sections mean no holes on that face.
                  </div>

                  {/* DXF requires manual header input before processing */}
                  <div style={{marginTop:12,display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
                    <div className="field"><label>Piece Mark</label><input value={pieceMark} onChange={e=>setPieceMark(e.target.value)} placeholder="e.g. B1" /></div>
                    <div className="field"><label>Section</label><SectionPicker value={section} onChange={v=>{setSection(v);setSectionCheck({found:!!lookupSection(v),section:v,db:lookupSection(v)});}} /></div>
                    <div className="field"><label>Length (mm) — auto from DXF outline</label><input value={length} onChange={e=>setLength(e.target.value)} placeholder="Auto from DXF, or type manually" /></div>
                    <div className="field"><label>Quantity</label><input value={qty} onChange={e=>setQty(e.target.value)} placeholder="1" /></div>
                  </div>

                  <div style={{marginTop:10,display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
                    <div className="field">
                      <label>Shared Datum Corner</label>
                      <select value={datumCorner} onChange={e=>setDatumCorner(e.target.value)}
                        style={{background:"#0d1117",border:"1px solid var(--border)",borderRadius:3,color:"var(--text)",padding:"6px 10px",fontSize:13,fontFamily:"var(--mono)",outline:"none"}}>
                        <option value="BL">BL — Bottom Left</option>
                        <option value="BR">BR — Bottom Right</option>
                        <option value="TL">TL — Top Left</option>
                        <option value="TR">TR — Top Right</option>
                      </select>
                    </div>
                    <div style={{display:"flex",alignItems:"center",gap:12,padding:"8px 10px",background:"#0d1117",border:"1px solid var(--border)",borderRadius:3}}>
                      <div style={{flex:1}}>
                        <div style={{fontSize:11,fontFamily:"var(--mono)",color:"var(--text)",textTransform:"uppercase",letterSpacing:"1px"}}>Parse Arcs as Web Holes</div>
                        <div style={{fontSize:10,color:"var(--text2)",marginTop:2}}>Only applies to Web DXF. Top/bottom flange arcs are ignored.</div>
                      </div>
                      <div onClick={()=>setParseArcs(p=>!p)} style={{
                        width:40,height:22,borderRadius:11,cursor:"pointer",position:"relative",flexShrink:0,
                        background:parseArcs?"var(--accent)":"var(--border)",transition:"background .2s"
                      }}>
                        <div style={{
                          position:"absolute",top:3,left:parseArcs?20:3,width:16,height:16,
                          borderRadius:"50%",background:"#fff",transition:"left .2s"
                        }}/>
                      </div>
                    </div>
                  </div>

                  <div style={{marginTop:12,display:"grid",gridTemplateColumns:"1fr",gap:12}}>
                    {DXF_FACE_CONFIG.map(cfg => (
                      <DXFUploadCard
                        key={cfg.key}
                        cfg={cfg}
                        data={dxfFaces[cfg.key]}
                        inputRef={dxfRefs[cfg.key]}
                        drag={drag}
                        onDrop={handleDXFDrop}
                        onPick={handleDXFFile}
                        onClear={clearDXFFace}
                        datumCorner={datumCorner}
                        onCornerSelect={setDatumCorner}
                      />
                    ))}
                  </div>

                  <div style={{marginTop:14,display:"flex",gap:8,flexWrap:"wrap"}}>
                    <button className="btn btn-primary" disabled={!canProcessDXF} onClick={processDXF}>Process DXFs</button>
                    {step!=="upload"&&(
                      <button className="btn btn-outline" onClick={()=>{setStep("upload");setRows([]);setSectionCheck(null);setDxfFaces(makeEmptyDxfFaces());setSourceMode(null);setDatumCorner("BL");setParseArcs(false);setRawAI(null);setError(null);setWarnings([]);setUncertain([]);setPieceMark("");setSection("");setLength("");setQty("");setComments("");setBrokenView(false);setG1Mark({face:"Web",measureFrom:"Left",centreX:"",gussetThickness:"12",gaugeMode:"G1",gaugeA:"",gaugeB:"",markDia:"0"});}}>Reset</button>
                    )}
                  </div>

                  <div style={{marginTop:12}}>
                    {renderG1Panel()}
                  </div>
                </>}

                {error && <div className="warning-box critical" style={{marginTop:12}}>{error}</div>}

                {rawAI && (
                  <div className="panel" style={{marginTop:12}}>
                    <div className="panel-head"><span className="dot" style={{background:"var(--orange)"}}/>Debug — {sourceMode==="dxf"?"DXF Parse":"Raw AI Response"}</div>
                    <div className="panel-body">
                      <div className="copy-area" style={{maxHeight:200,fontSize:10}}>{rawAI}</div>
                      <button className="btn btn-outline btn-sm" style={{marginTop:6}} onClick={()=>copyToClipboard(rawAI)}>Copy Debug</button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {step==="analysing" && (
              <div className="panel"><div className="panel-body">
                <div className="loader"><div className="spinner"/><div className="loader-text">READING DRAWING...</div></div>
              </div></div>
            )}

            {sectionCheck && (
              <div className="panel">
                <div className="panel-head"><span className="dot"/>Section Check</div>
                <div className="panel-body">
                  <div className="section-check-grid">
                    <span className="sc-label">Piece Mark</span><span className="sc-val">{pieceMark||"—"}</span>
                    <span className="sc-label">Section</span><span className="sc-val">{sectionCheck.section||"—"}</span>
                    <span className="sc-label">Database</span>
                    <span className={"sc-val "+(sectionCheck.found?"match":"mismatch")}>{sectionCheck.found?"Found":"Not Found"}</span>
                    {sectionCheck.db && <>
                      <span className="sc-label">Depth</span><span className="sc-val match">{sectionCheck.db.depth} mm</span>
                      <span className="sc-label">Width</span><span className="sc-val match">{sectionCheck.db.width} mm</span>
                      <span className="sc-label">Weight/m</span><span className="sc-val">{sectionCheck.db.wpm} kg/m</span>
                    </>}
                    <span className="sc-label">Status</span>
                    <span>{sectionCheck.found&&!hasUncertain ? <span className="badge badge-ok">MATCHED</span> : <span className="badge badge-warn">CHECK REQUIRED</span>}</span>
                    {sourceMode && <><span className="sc-label">Source</span><span className="sc-val"><span className={"badge "+(sourceMode==="dxf"?"badge-blue":"badge-ok")}>{sourceMode==="dxf"?"DXF GEOMETRY":"PDF + AI"}</span></span></>}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* ─── RIGHT COLUMN ─── */}
          <div className="right-col">
            {step==="confirmed" && (
              <div className="confirmed-banner">
                <span style={{fontSize:22}}>&#10003;</span>
                <div className="msg">TABLE CONFIRMED<br/><span style={{color:"#8b949e"}}>{"Confirmed at "+new Date().toLocaleTimeString()}</span></div>
                <div style={{marginLeft:"auto",display:"flex",gap:8}} className="no-print">
                  <button className="btn btn-outline btn-sm" onClick={printTable}>Print</button>
                  <button className="btn btn-outline btn-sm" onClick={exportCSV}>CSV</button>
                  <button className="btn btn-blue btn-sm" onClick={exportNC1}>NC1</button>
                </div>
              </div>
            )}

            {(step==="review"||step==="confirmed") && <>
              {brokenView && <div className="warning-box">BROKEN VIEW DRAWING — Verify all X positions against the drawing.</div>}
              {sourceMode==="dxf" && <div className="warning-box info">DXF SOURCE — Positions are exact from geometry. Verify gauge lines and face assignments before drilling.</div>}
              {warnings.map((w,i)=><div key={i} className="warning-box">{w}</div>)}

              <div className="panel">
                <div className="panel-head"><span className="dot"/>Job Header</div>
                <div className="panel-body">
                  <div className="field-group">
                    <div className="field"><label>Piece Mark</label><input value={pieceMark} onChange={e=>setPieceMark(e.target.value)} /></div>
                    <div className="field"><label>Section</label><SectionPicker value={section} onChange={v=>{setSection(v);setSectionCheck({found:!!lookupSection(v),section:v,db:lookupSection(v)});}} /></div>
                  </div>
                  <div className="field-group">
                    <div className="field"><label>Length (mm)</label><input value={length} onChange={e=>setLength(e.target.value)} /></div>
                    <div className="field"><label>Quantity</label><input value={qty} onChange={e=>setQty(e.target.value)} /></div>
                  </div>
                  <div className="field-group">
                    <div className="field"><label>Left Miter</label><input value={leftMiter} onChange={e=>setLeftMiter(e.target.value)} /></div>
                    <div className="field"><label>Right Miter</label><input value={rightMiter} onChange={e=>setRightMiter(e.target.value)} /></div>
                  </div>
                  <div className="field"><label>Comments</label><input value={comments} onChange={e=>setComments(e.target.value)} /></div>
                </div>
              </div>

              <div className="panel">
                <div className="panel-head"><span className="dot"/>Galvanising Holes</div>
                <div className="panel-body">
                  <div className="field-group">
                    <div className="field">
                      <label>Corner Holes</label>
                      <select value={galvHolesEnabled} onChange={e=>setGalvHolesEnabled(e.target.value)}>
                        <option value="None">None</option>
                        <option value="4 Corners">4 Corners (Web)</option>
                      </select>
                    </div>
                    <div className="field"><label>Hole Dia (mm)</label><input value={galvHoleDia} onChange={e=>setGalvHoleDia(e.target.value)} /></div>
                    <div className="field"><label>Inset from Corner (mm)</label><input value={galvHoleOffset} onChange={e=>setGalvHoleOffset(e.target.value)} /></div>
                  </div>
                  {galvHolesEnabled==="4 Corners" && !sectionCheck?.db && (
                    <div className="warning-box" style={{marginTop:8}}>Section not matched in database — corner holes need a valid section and length to calculate.</div>
                  )}
                </div>
              </div>

              <div className="panel">
                <div className="panel-head"><span className="dot"/>Tool Reference</div>
                <div className="panel-body">
                  <div className="tool-grid">
                    {TOOL_TABLE.map(t => {
                      const used = rows.some(r=>r.tool===String(t.tool));
                      return <div key={t.tool} className={"tool-chip"+(used?" active":"")}>T{t.tool} = O{t.dia}mm{used?" ✓":""}</div>;
                    })}
                  </div>
                </div>
              </div>

              {renderG1Panel()}

              <div className="panel">
                <div className="panel-head"><span className="dot"/>Operation List</div>
                <div style={{padding:"8px 16px",borderBottom:"1px solid var(--border)",display:"flex",gap:16,fontSize:11,fontFamily:"var(--mono)",color:"var(--text2)"}}>
                  <span>ROWS: <b style={{color:"var(--text)"}}>{rows.length}</b></span>
                  <span>WEB: <b style={{color:"var(--text)"}}>{rows.filter(r=>r.face==="Web").length}</b></span>
                  <span>TOP FLG: <b style={{color:"var(--text)"}}>{rows.filter(r=>r.face==="TopFlange").length}</b></span>
                  <span>BTM FLG: <b style={{color:"var(--text)"}}>{rows.filter(r=>r.face==="BottomFlange").length}</b></span>
                  <span>G1 MARKS: <b style={{color:"var(--text)"}}>{rows.filter(r=>r.markType==="G1").length}</b></span>
                  <span style={{color:"var(--orange)"}}>UNCERTAIN: <b>{rows.filter(r=>r.uncertain).length}</b></span>
                </div>
                <div style={{overflowX:"auto"}}>
                  <table className="op-table">
                    <thead>
                      <tr><th>Row</th><th>Abs-X</th><th>Inc-X</th><th>Rev-X</th><th>Gage</th><th>S</th><th>T</th><th>Dia</th><th></th></tr>
                    </thead>
                    <tbody>
                      {rows.length===0 && <tr><td colSpan={9} style={{textAlign:"center",color:"var(--text2)",padding:16}}>No operations extracted</td></tr>}
                      {rows.map(r => (
                        <tr key={r.id}>
                          <td style={{color:"var(--text2)"}}>{r.id}</td>
                          <td className={r.uncertain?"uncertain":""}><input value={r.absX} onChange={e=>updateRow(r.id,"absX",e.target.value)} /></td>
                          <td><input value={r.incX} onChange={e=>updateRow(r.id,"incX",e.target.value)} /></td>
                          <td><input value={r.revX} onChange={e=>updateRow(r.id,"revX",e.target.value)} /></td>
                          <td className={r.uncertain?"uncertain":""}><input value={r.gauge} onChange={e=>updateRow(r.id,"gauge",e.target.value)} /></td>
                          <td>
                            <select value={r.face} onChange={e=>updateRow(r.id,"face",e.target.value)}>
                              {FACE_OPTS.map(f=><option key={f} value={f}>{f}</option>)}
                            </select>
                          </td>
                          <td><input value={r.tool} onChange={e=>updateRow(r.id,"tool",e.target.value)} style={{width:36}} /></td>
                          <td><input value={r.dia} onChange={e=>updateRow(r.id,"dia",e.target.value)} style={{width:44}} /></td>
                          <td style={{whiteSpace:"nowrap"}}>
                            <button className="btn btn-outline btn-sm" style={{padding:"2px 5px",fontSize:10,marginRight:3}} onClick={()=>duplicateRow(r)} title="Duplicate">+</button>
                            <button className="btn btn-outline btn-sm" style={{padding:"2px 5px",fontSize:10}} onClick={()=>deleteRow(r.id)} title="Delete">x</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="row-actions" style={{padding:"10px 16px",borderTop:"1px solid var(--border)"}}>
                  <button className="btn btn-outline btn-sm" onClick={addRow}>+ Add Row</button>
                  <button className="btn btn-outline btn-sm" onClick={recalc}>Recalc Inc/Rev</button>
                </div>
              </div>

              {step!=="confirmed" && <>
                <div className="final-warning">
                  OPERATOR RESPONSIBILITY: Check ALL values against the fabrication drawing before drilling.
                  This app is an aid only. The operator is responsible for confirming section, orientation,
                  hole side, gauge, X dimensions, tool number and quantity.
                  {hasUncertain && <><br/><br/><span style={{color:"var(--red)"}}>UNCERTAIN VALUES DETECTED — highlighted fields must be confirmed.</span></>}
                </div>
                <div style={{display:"flex",gap:10,flexWrap:"wrap",marginBottom:16}}>
                  <button className="btn btn-green" onClick={()=>setStep("confirmed")}>Confirm and Finalise</button>
                  <button className="btn btn-outline no-print" onClick={printTable}>Print</button>
                  <button className="btn btn-outline no-print" onClick={exportCSV}>Export CSV</button>
                  <button className="btn btn-blue no-print" onClick={exportNC1}>Export NC1</button>
                  <button className="btn btn-outline no-print" onClick={()=>copyToClipboard(copyText)}>Copy Table</button>
                </div>
              </>}

              {/* Peddimat text output */}
              <div className="panel">
                <div className="panel-head"><span className="dot"/>Peddimat Format Output</div>
                <div className="panel-body">
                  <div className="copy-area">{copyText}</div>
                  <button className="btn btn-outline btn-sm" onClick={()=>copyToClipboard(copyText)}>Copy to Clipboard</button>
                </div>
              </div>

              {/* NC1 preview */}
              <div className="panel">
                <div className="panel-head"><span className="dot" style={{background:"var(--blue)"}}/>Peddimat DSTV Export Preview</div>
                <div className="panel-body">
                  <div className="copy-area" style={{color:"var(--blue)"}}>{nc1Text}</div>
                  <div style={{display:"flex",gap:8,marginTop:8}}>
                    <button className="btn btn-blue btn-sm" onClick={exportNC1}>Download .nc1</button>
                    <button className="btn btn-outline btn-sm" onClick={()=>copyToClipboard(nc1Text)}>Copy DSTV</button>
                  </div>
                </div>
              </div>
            </>}

            {step==="upload" && (
              <div className="panel"><div className="panel-body" style={{textAlign:"center",padding:"48px 24px"}}>
                <div style={{fontSize:48,marginBottom:16,opacity:.3}}>&#9881;</div>
                <div style={{color:"var(--text2)",fontSize:13,lineHeight:1.7,fontFamily:"var(--mono)"}}>
                  Upload a DXF or PDF file to begin.<br/>
                  DXF → Hole positions read directly from geometry.<br/>
                  PDF → AI extracts hole positions from the drawing.<br/>
                  Both generate a Peddimat operation table + NC1 export.
                </div>
              </div></div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}