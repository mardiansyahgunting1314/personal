import type { CSSProperties, ReactNode } from "react";
import type { Visual as VisualT } from "@/content/types";

/**
 * Generative, asset-free mockups. Every visual fills its parent and scales
 * with container-query units (cqmin / cqw / cqh), so the same component
 * works as a carousel card, a gallery tile or a full-width sheet hero.
 * Real photos and diagrams use { kind: "image" }.
 */
export function Visual({ visual, bare = false, className = "" }: { visual: VisualT; bare?: boolean; className?: string }) {
  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`} style={{ containerType: "size" }}>
      {render(visual, bare)}
    </div>
  );
}

function render(v: VisualT, bare: boolean): ReactNode {
  switch (v.kind) {
    case "image":
      // eslint-disable-next-line @next/next/no-img-element
      return <img src={v.src} alt={v.alt} className="h-full w-full" style={{ objectFit: v.fit ?? "cover" }} draggable={false} loading="lazy" />;
    case "screen":
      return <Screen bare={bare} src={v.src} alt={v.alt} />;
    case "iphone":
      return <IPhone bare={bare} src={v.src} alt={v.alt} bar={v.bar} />;
    case "ipad":
      return <IPad bare={bare} src={v.src} alt={v.alt} />;
    case "laptop":
      return <Laptop bare={bare} src={v.src} alt={v.alt} app={v.app} />;
    case "phone":
      return <Phone bare={bare} label={v.label} />;
    case "browser":
      return <Browser bare={bare} />;
    case "darkapp":
      return <Terminal bare={bare} label={v.label} />;
    case "pipeline":
      return <Pipeline bare={bare} />;
    case "transcript":
      return <Transcript bare={bare} />;
    case "flow":
      return <Flow bare={bare} />;
    case "notebook":
      return <Notebook bare={bare} />;
    case "map":
      return <GisMap bare={bare} />;
    case "clinometer":
      return <Clinometer bare={bare} />;
    case "heightapp":
      return <HeightApp bare={bare} />;
    case "gpswalk":
      return <GpsWalk bare={bare} />;
    case "toolkit":
      return <Toolkit bare={bare} />;
    case "toolrun":
      return <ToolRun bare={bare} />;
    case "examquiz":
      return <ExamQuiz bare={bare} />;
    case "examcourse":
      return <ExamCourse bare={bare} />;
    case "examcourses":
      return <ExamCourses bare={bare} />;
    case "dmrv":
      return <Dmrv bare={bare} />;
    case "plotmap":
      return <PlotMap bare={bare} />;
  }
}

/* ───────────── shared bits ───────────── */

const center: CSSProperties = { position: "absolute", inset: 0, display: "grid", placeItems: "center" };
const Stage = ({ bare, children, bg = "#efefed" }: { bare: boolean; children: ReactNode; bg?: string }) => (
  <div style={{ ...center, background: bare ? "transparent" : `radial-gradient(120% 90% at 50% 0%, #fafaf9, ${bg})` }}>{children}</div>
);
const Line = ({ w, h = 0.9, c = "#d9d9d6", r = 99 }: { w: string; h?: number; c?: string; r?: number }) => (
  <span style={{ display: "block", width: w, height: `${h}cqmin`, background: c, borderRadius: r }} />
);
const GREEN = "#1f6b45";

/* ───────────── phone: real screenshot ───────────── */

function Screen({ bare, src, alt }: { bare: boolean; src: string; alt: string }) {
  return (
    <Stage bare={bare}>
      <div
        style={{
          height: "86cqh",
          aspectRatio: "9 / 19",
          borderRadius: "7cqh",
          background: "#141414",
          padding: "1.1cqh",
          boxShadow: "0 3cqh 8cqh -2cqh rgb(0 0 0 / .35)",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} draggable={false} loading="lazy" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", borderRadius: "6cqh" }} />
      </div>
    </Stage>
  );
}

/* ───────────── iPhone: real screenshot under a drawn iOS status bar ───────────── */

/** Screenshots are 612 × 1314 once their own status bar is cropped; the drawn bar adds 6.3% on top. */
const IPHONE_SCREEN = "612 / 1402";

function IPhone({ bare, src, alt, bar = "#ffffff" }: { bare: boolean; src: string; alt: string; bar?: string }) {
  return (
    <Stage bare={bare}>
      <div style={{ position: "relative", height: "88cqh", padding: "0.5cqh", borderRadius: "6.6cqh", background: "linear-gradient(135deg, #8d8f93, #3b3c3f 30%, #6c6e72 60%, #2f3033)", boxShadow: "0 3cqh 8cqh -2cqh rgb(0 0 0 / .35)" }}>
        {/* side buttons: action + volume on the left, power on the right */}
        {[
          { left: "-0.35cqh", top: "16%", h: "4%" },
          { left: "-0.35cqh", top: "24%", h: "7.5%" },
          { left: "-0.35cqh", top: "33%", h: "7.5%" },
          { right: "-0.35cqh", top: "27%", h: "11%" },
        ].map(({ h, ...pos }, i) => (
          <i key={i} style={{ position: "absolute", ...pos, width: "0.55cqh", height: h, borderRadius: 99, background: "#4a4b4e" }} />
        ))}
        <div style={{ height: "100%", padding: "0.9cqh", borderRadius: "6.1cqh", background: "#050505" }}>
          <div style={{ position: "relative", height: "100%", aspectRatio: IPHONE_SCREEN, overflow: "hidden", borderRadius: "5.3cqh", background: bar, containerType: "size", fontFamily: SYSTEM_FONT }}>
            <div style={{ position: "relative", height: "6.3%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 9cqw 0 11cqw", color: "#111", fontSize: "4.1cqw", fontWeight: 600 }}>
              <span>9:41</span>
              <i style={{ position: "absolute", left: "50%", top: "22%", translate: "-50% 0", width: "30cqw", height: "8.6cqw", borderRadius: 99, background: "#050505" }} />
              <span style={{ display: "flex", alignItems: "center", gap: "1.4cqw" }}>
                <span style={{ display: "flex", alignItems: "flex-end", gap: "0.5cqw", height: "2.8cqw" }}>
                  {[35, 55, 78, 100].map((h) => (
                    <i key={h} style={{ width: "0.9cqw", height: `${h}%`, borderRadius: 1, background: "#111" }} />
                  ))}
                </span>
                <svg viewBox="0 0 16 12" style={{ width: "4cqw" }} aria-hidden>
                  <path d="M8 11.5 5.6 9a3.4 3.4 0 0 1 4.8 0Zm-4-4.1L2.5 5.9a7.8 7.8 0 0 1 11 0L12 7.4a5.7 5.7 0 0 0-8 0ZM.6 4 0 3.4a11.3 11.3 0 0 1 16 0l-.6.6-.9.9a10 10 0 0 0-13 0Z" fill="#111" />
                </svg>
                <span style={{ position: "relative", width: "6cqw", height: "2.9cqw", borderRadius: "0.9cqw", border: "0.25cqw solid rgb(17 17 17 / .45)", padding: "0.3cqw" }}>
                  <i style={{ display: "block", width: "70%", height: "100%", borderRadius: "0.4cqw", background: "#111" }} />
                </span>
              </span>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={alt} draggable={false} loading="lazy" style={{ display: "block", width: "100%", height: "93.7%", objectFit: "cover", objectPosition: "top" }} />
            <i style={{ position: "absolute", bottom: "0.8%", left: "50%", translate: "-50% 0", width: "36cqw", height: "1.3cqw", borderRadius: 99, background: "rgb(0 0 0 / .75)" }} />
          </div>
        </div>
      </div>
    </Stage>
  );
}

/* ───────────── iPad: real landscape web screenshot ───────────── */

/** Screen 1180 × 820 plus a 2.4% bezel on every side (padding % is of the width). */
const IPAD_W = "min(88cqw, calc(86cqh * 1.409))";

function IPad({ bare, src, alt }: { bare: boolean; src: string; alt: string }) {
  return (
    <Stage bare={bare}>
      <div style={{ position: "relative", width: IPAD_W, padding: "0.35cqmin", borderRadius: "3.6cqmin", background: "linear-gradient(135deg, #e3e4e6, #a9abaf 40%, #d6d7d9 70%, #9fa1a5)", boxShadow: "0 3cqmin 8cqmin -2cqmin rgb(0 0 0 / .32)" }}>
        {/* top button and volume keys */}
        <i style={{ position: "absolute", top: "-0.35cqmin", left: "8%", width: "7%", height: "0.5cqmin", borderRadius: 99, background: "#a9abaf" }} />
        <i style={{ position: "absolute", right: "-0.35cqmin", top: "10%", width: "0.5cqmin", height: "9%", borderRadius: 99, background: "#a9abaf" }} />
        <div style={{ position: "relative", padding: "2.4%", borderRadius: "3.3cqmin", background: "#0b0b0b" }}>
          {/* front camera on the long edge, as on current iPads */}
          <i style={{ position: "absolute", top: "1%", left: "50%", translate: "-50% 0", width: "0.9%", aspectRatio: "1", borderRadius: 99, background: "radial-gradient(circle at 35% 35%, #2c3a4a, #0e0e10 60%)" }} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={alt} draggable={false} loading="lazy" style={{ display: "block", width: "100%", aspectRatio: "1180 / 820", objectFit: "cover", objectPosition: "top", borderRadius: "1.2cqmin" }} />
        </div>
      </div>
    </Stage>
  );
}

/* ───────────── laptop: real app screenshot as a window on a desktop, inside a MacBook ───────────── */

const LAPTOP_W = "min(90cqw, calc(84cqh * 1.62))";
const SYSTEM_FONT = '-apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif';
/** Generic dock tiles around the app's own icon: plain shapes, no real app icons. */
const DOCK = ["linear-gradient(#6ec3ff,#1e88e5)", "linear-gradient(#ffffff,#e9e9e7)", "linear-gradient(#7ee08a,#2fb344)", "linear-gradient(#ffe27a,#f5b82e)", "app", "linear-gradient(#c7b8ff,#7a5cf0)", "linear-gradient(#bdbdbd,#7d7d7d)"];

function Laptop({ bare, src, alt, app }: { bare: boolean; src: string; alt: string; app: { name: string; title: string; icon: string } }) {
  return (
    <Stage bare={bare}>
      {/* lid 88% of the width with a 16:10 screen, then the thin base; fits both card and sheet */}
      <div style={{ width: LAPTOP_W, display: "flex", flexDirection: "column", alignItems: "center", filter: "drop-shadow(0 3cqmin 4cqmin rgb(0 0 0 / .22))" }}>
        <div style={{ position: "relative", width: "88%", background: "#141414", padding: "1.6% 1.6% 2.4%", borderRadius: "3.2cqmin 3.2cqmin 0 0", boxShadow: "inset 0 0 0 0.25cqmin #3a3a3a" }}>
          <i style={{ position: "absolute", top: 0, left: "50%", translate: "-50% 0", width: "9%", height: "1.8%", minHeight: 3, borderRadius: "0 0 0.8cqmin 0.8cqmin", background: "#141414", zIndex: 2 }} />
          <Desktop src={src} alt={alt} app={app} />
        </div>
        <div style={{ position: "relative", width: "100%", height: `calc(${LAPTOP_W} * 0.035)`, background: "linear-gradient(#e4e4e2, #c9c9c6 55%, #a9a9a6)", borderRadius: "0 0 3cqmin 3cqmin / 0 0 100% 100%" }}>
          <i style={{ position: "absolute", top: 0, left: "50%", translate: "-50% 0", width: "15%", height: "45%", borderRadius: "0 0 1.2cqmin 1.2cqmin", background: "linear-gradient(#bdbdba, #d6d6d3)" }} />
        </div>
      </div>
    </Stage>
  );
}

/** The 16:10 screen: wallpaper, menu bar, the app window and a dock. Units are relative to the screen. */
function Desktop({ src, alt, app }: { src: string; alt: string; app: { name: string; title: string; icon: string } }) {
  return (
    <div style={{ position: "relative", width: "100%", aspectRatio: "16 / 10", containerType: "size", overflow: "hidden", borderRadius: "0.6cqmin", fontFamily: SYSTEM_FONT, background: "radial-gradient(120% 90% at 20% 0%, #e6f2e4, transparent 60%), linear-gradient(160deg, #cfe6d6, #8fbfa6 45%, #3f7a72)" }}>
      {/* menu bar */}
      <div style={{ position: "absolute", inset: "0 0 auto", height: "4cqh", display: "flex", alignItems: "center", gap: "2.2cqw", padding: "0 2cqw", fontSize: "2.2cqh", color: "#1d1d1f", background: "rgb(255 255 255 / .55)", backdropFilter: "blur(8px)" }}>
        <b style={{ fontWeight: 700 }}>{app.name}</b>
        {["File", "Edit", "View", "Window", "Help"].map((m) => (
          <span key={m}>{m}</span>
        ))}
        <span style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: "1.6cqw" }}>
          <i style={{ width: "3.4cqh", height: "1.6cqh", borderRadius: "0.5cqh", border: "0.25cqh solid #1d1d1f", background: "linear-gradient(90deg,#1d1d1f 70%,transparent 70%)", backgroundClip: "content-box", padding: "0.2cqh" }} />
          <span>9:41</span>
        </span>
      </div>
      {/* app window */}
      <div style={{ position: "absolute", top: "6.5cqh", left: "11cqw", width: "78cqw", borderRadius: "1.4cqh", overflow: "hidden", background: "#fff", boxShadow: "0 0 0 0.15cqh rgb(0 0 0 / .12), 0 2.5cqh 6cqh -1cqh rgb(0 0 0 / .4)" }}>
        <div style={{ position: "relative", height: "4.4cqh", display: "flex", alignItems: "center", gap: "0.8cqw", padding: "0 1.2cqw", background: "linear-gradient(#f6f6f4, #ececea)", borderBottom: "0.15cqh solid #d9d9d6" }}>
          {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
            <i key={c} style={{ width: "1.6cqh", height: "1.6cqh", borderRadius: 99, background: c, boxShadow: "inset 0 0 0 0.1cqh rgb(0 0 0 / .12)" }} />
          ))}
          <span style={{ position: "absolute", left: "50%", translate: "-50% 0", display: "flex", alignItems: "center", gap: "0.6cqw", fontSize: "1.9cqh", fontWeight: 600, color: "#4a4a48", whiteSpace: "nowrap" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={app.icon} alt="" style={{ width: "2.2cqh", height: "2.2cqh" }} />
            {app.title}
          </span>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} draggable={false} loading="lazy" style={{ display: "block", width: "100%", aspectRatio: "16 / 10", objectFit: "cover", objectPosition: "top" }} />
      </div>
      {/* dock */}
      <div style={{ position: "absolute", bottom: "1.2cqh", left: "50%", translate: "-50% 0", display: "flex", alignItems: "flex-end", gap: "0.9cqh", padding: "0.9cqh", borderRadius: "2.2cqh", background: "rgb(255 255 255 / .38)", backdropFilter: "blur(10px)", boxShadow: "inset 0 0 0 0.15cqh rgb(255 255 255 / .5)" }}>
        {DOCK.map((d, i) =>
          d === "app" ? (
            <span key={i} style={{ position: "relative", display: "block" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={app.icon} alt="" style={{ display: "block", width: "6.4cqh", height: "6.4cqh" }} />
              <i style={{ position: "absolute", bottom: "-0.7cqh", left: "50%", translate: "-50% 0", width: "0.6cqh", height: "0.6cqh", borderRadius: 99, background: "#1d1d1f" }} />
            </span>
          ) : (
            <i key={i} style={{ display: "block", width: "6.4cqh", height: "6.4cqh", borderRadius: "1.5cqh", background: d, boxShadow: "inset 0 0 0 0.12cqh rgb(0 0 0 / .08)" }} />
          ),
        )}
      </div>
    </div>
  );
}

/* ───────────── phone: field app ───────────── */

function Phone({ bare, label = "TREEO" }: { bare: boolean; label?: string }) {
  const rows = [
    ["Species", "62%"],
    ["Tree health", "78%"],
    ["DBH", "44%"],
    ["GPS walk", "90%"],
  ];
  return (
    <Stage bare={bare}>
      <div
        style={{
          height: "86cqh",
          aspectRatio: "9 / 19",
          borderRadius: "7cqh",
          background: "#141414",
          padding: "1.1cqh",
          boxShadow: "0 3cqh 8cqh -2cqh rgb(0 0 0 / .35)",
        }}
      >
        <div
          style={{
            height: "100%",
            borderRadius: "6cqh",
            background: "#f7f7f5",
            color: "#181818",
            padding: "6cqh 2.6cqh 2cqh",
            display: "flex",
            flexDirection: "column",
            gap: "1.6cqh",
            fontSize: "2.1cqh",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <i style={{ position: "absolute", top: "1.6cqh", left: "50%", translate: "-50% 0", width: "9cqh", height: "2.6cqh", borderRadius: 99, background: "#141414" }} />
          <span style={{ color: "#8a8a86", fontSize: "1.8cqh" }}>Field check</span>
          <span style={{ fontSize: "3.6cqh", fontWeight: 700, lineHeight: 1.05 }}>{label}</span>
          <span style={{ display: "flex", gap: "0.8cqh" }}>
            <span style={{ background: "#e4ede1", color: "#36603a", borderRadius: 99, padding: "0.5cqh 1.4cqh", fontSize: "1.7cqh" }}>ID</span>
            <span style={{ background: "#eeeeec", borderRadius: 99, padding: "0.5cqh 1.4cqh", fontSize: "1.7cqh" }}>EN</span>
          </span>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5cqh", marginTop: "1cqh" }}>
            {rows.map(([n, p]) => (
              <div key={n} style={{ display: "grid", gap: "0.6cqh" }}>
                <span>{n}</span>
                <span style={{ height: "0.9cqh", background: "#e6e6e3", borderRadius: 99 }}>
                  <span style={{ display: "block", height: "100%", width: p, background: GREEN, borderRadius: 99 }} />
                </span>
              </div>
            ))}
          </div>
          <span style={{ marginTop: "auto", alignSelf: "center", background: "#181818", color: "#fff", borderRadius: 99, padding: "1.2cqh 3cqh", fontSize: "1.9cqh" }}>
            Save
          </span>
        </div>
      </div>
    </Stage>
  );
}

/* ───────────── browser: desktop + phone layout ───────────── */

function Browser({ bare }: { bare: boolean }) {
  return (
    <Stage bare={bare} bg="#e9e9e6">
      <div
        style={{
          width: "86cqw",
          height: "78cqh",
          background: "#fff",
          borderRadius: "1.6cqmin",
          boxShadow: "0 0 0 0.2cqmin rgb(0 0 0 / .06), 0 3cqmin 8cqmin -2cqmin rgb(0 0 0 / .2)",
          display: "grid",
          gridTemplateRows: "auto 1fr",
          overflow: "hidden",
          color: "#181818",
          fontSize: "2.3cqmin",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.9cqmin", padding: "1.4cqmin 1.8cqmin", borderBottom: "0.2cqmin solid #efefed" }}>
          {[0, 1, 2].map((i) => (
            <i key={i} style={{ width: "1.4cqmin", height: "1.4cqmin", borderRadius: 99, background: "#ececea" }} />
          ))}
          <span style={{ margin: "0 auto", background: "#f4f4f2", borderRadius: 99, padding: "0.4cqmin 4cqmin", color: "#9a9a96", fontSize: "1.8cqmin" }}>treeo.id</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 26%", gap: "3cqmin", padding: "3cqmin 3.4cqmin", minHeight: 0 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "2cqmin", minHeight: 0 }}>
            <span style={{ fontWeight: 700, color: GREEN }}>TREEO</span>
            <span style={{ display: "block", flex: 1, borderRadius: "1.2cqmin", background: "linear-gradient(135deg, #dfe9e1, #a9c8b3)" }} />
            <Line w="70%" />
            <Line w="54%" />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.4cqmin", height: "18%" }}>
              {["#e9efe6", "#d5e4d8", "#c4d9c9"].map((c) => (
                <span key={c} style={{ background: c, borderRadius: "1cqmin" }} />
              ))}
            </div>
          </div>
          {/* the same page, stacked for a phone */}
          <div style={{ alignSelf: "center", aspectRatio: "9 / 17", borderRadius: "2.4cqmin", border: "0.5cqmin solid #181818", padding: "1.4cqmin", display: "flex", flexDirection: "column", gap: "1cqmin" }}>
            <span style={{ height: "30%", borderRadius: "1cqmin", background: "linear-gradient(135deg, #dfe9e1, #a9c8b3)" }} />
            <Line w="80%" h={0.7} />
            <Line w="60%" h={0.7} />
            <span style={{ height: "18%", borderRadius: "1cqmin", background: "#e9efe6" }} />
            <span style={{ height: "18%", borderRadius: "1cqmin", background: "#d5e4d8" }} />
          </div>
        </div>
      </div>
    </Stage>
  );
}

/* ───────────── terminal: file conversion ───────────── */

function Terminal({ bare, label = "cad-converter" }: { bare: boolean; label?: string }) {
  const rows = [
    ["site_plan.dwg", "site_plan.geojson", true],
    ["parcels.dxf", "parcels.shp", true],
    ["roads.dwg", "roads.geojson", true],
    ["boundary.dxf", "boundary.shp", false],
  ] as const;
  return (
    <Stage bare={bare} bg="#e4e4e1">
      <div
        style={{
          width: "84cqw",
          height: "80cqh",
          background: "#161616",
          color: "#e9e9e7",
          borderRadius: "1.8cqmin",
          boxShadow: "0 3cqmin 9cqmin -2cqmin rgb(0 0 0 / .45)",
          padding: "2.4cqmin",
          display: "flex",
          flexDirection: "column",
          gap: "0.6cqmin",
          fontSize: "2.4cqmin",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", color: "#8b8b88", marginBottom: "1.2cqmin" }}>
          <span style={{ color: "#e9e9e7", fontWeight: 700 }}>{label}</span>
          <span>DWG · DXF → SHP · GeoJSON</span>
        </div>
        {rows.map(([from, to, done], i) => (
          <div
            key={from}
            style={{
              display: "grid",
              gridTemplateColumns: "1fr auto 1fr auto",
              gap: "2cqmin",
              padding: "1.1cqmin 1.4cqmin",
              borderRadius: "1cqmin",
              background: i === 0 ? "#262626" : "transparent",
            }}
          >
            <span>{from}</span>
            <span style={{ color: "#6f6f6c" }}>→</span>
            <span style={{ color: "#9d9d9a" }}>{to}</span>
            <span style={{ color: done ? "#7fc79a" : "#6f6f6c" }}>{done ? "✓" : "…"}</span>
          </div>
        ))}
        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: "4cqmin",
            translate: "-50% 0",
            width: "70%",
            background: "#232323",
            border: "0.2cqmin solid #333",
            borderRadius: "1.4cqmin",
            padding: "1.2cqmin 1.8cqmin",
            display: "flex",
            gap: "1.4cqmin",
            alignItems: "center",
            boxShadow: "0 2cqmin 6cqmin rgb(0 0 0 / .5)",
          }}
        >
          <span style={{ color: "#8b8b88" }}>$</span>
          <span style={{ color: "#bdbdba" }}>python convert.py --to geojson</span>
        </div>
      </div>
    </Stage>
  );
}

/* ───────────── pipeline: ETL from raw files to a clean report ───────────── */

const Card = ({ children, style }: { children: ReactNode; style?: CSSProperties }) => (
  <div
    style={{
      background: "#fff",
      borderRadius: "1.6cqmin",
      boxShadow: "0 0 0 0.2cqmin rgb(0 0 0 / .05), 0 2cqmin 6cqmin -2cqmin rgb(0 0 0 / .18)",
      padding: "2.2cqmin",
      display: "flex",
      flexDirection: "column",
      gap: "1.2cqmin",
      color: "#181818",
      ...style,
    }}
  >
    {children}
  </div>
);
const Arrow = () => <span style={{ color: "#9a9a96", fontSize: "4cqmin", lineHeight: 1 }}>→</span>;
const Sheet = ({ name, tone }: { name: string; tone: string }) => (
  <span style={{ display: "flex", alignItems: "center", gap: "1cqmin", fontSize: "2.2cqmin" }}>
    <i style={{ width: "2.6cqmin", height: "3.2cqmin", borderRadius: "0.4cqmin", background: tone, flexShrink: 0 }} />
    {name}
  </span>
);

function Pipeline({ bare }: { bare: boolean }) {
  const steps = [
    ["Extract", "read raw files"],
    ["Transform", "clean · validate · reformat"],
    ["Load", "write the report"],
  ];
  return (
    <Stage bare={bare} bg="#e9efe6">
      <div style={{ width: "90cqw", height: "80cqh", display: "grid", gridTemplateRows: "1fr auto", gap: "2.4cqmin" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1.3fr auto 1fr", alignItems: "center", gap: "1.6cqmin", minHeight: 0 }}>
          <Card>
            <span style={{ fontSize: "2cqmin", color: "#8a8a86" }}>Input</span>
            <Sheet name="field_data.csv" tone="#d5e4d8" />
            <Sheet name="partners.xlsx" tone="#c4d9c9" />
            <Sheet name="export_raw.csv" tone="#d5e4d8" />
          </Card>
          <Arrow />
          <Card style={{ background: "#161616", color: "#e9e9e7" }}>
            <span style={{ fontSize: "2cqmin", color: "#8b8b88" }}>python main.py</span>
            {steps.map(([t, d], i) => (
              <span key={t} style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: "1.2cqmin", alignItems: "baseline" }}>
                <span style={{ color: "#7fc79a", fontSize: "2.2cqmin" }}>{i + 1}</span>
                <span style={{ fontSize: "2.4cqmin" }}>
                  {t}
                  <span style={{ display: "block", color: "#8b8b88", fontSize: "1.9cqmin" }}>{d}</span>
                </span>
              </span>
            ))}
          </Card>
          <Arrow />
          <Card>
            <span style={{ fontSize: "2cqmin", color: "#8a8a86" }}>Output</span>
            <span style={{ fontSize: "2.6cqmin", fontWeight: 700, color: GREEN }}>report.xlsx</span>
            {[80, 64, 72, 50].map((w, i) => (
              <Line key={i} w={`${w}%`} h={1.1} c={i === 0 ? "#181818" : "#e3e3e0"} />
            ))}
            <span style={{ alignSelf: "flex-start", background: "#e4ede1", color: "#36603a", borderRadius: 99, padding: "0.4cqmin 1.4cqmin", fontSize: "1.8cqmin" }}>✓ ready</span>
          </Card>
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: "2cqmin", fontSize: "2cqmin", color: "#6f6f6c" }}>
          <span style={{ background: "#fff", borderRadius: 99, padding: "0.6cqmin 1.8cqmin" }}>⏱ schedule · every morning</span>
          <span style={{ background: "#fff", borderRadius: 99, padding: "0.6cqmin 1.8cqmin" }}>logging · run.log</span>
        </div>
      </div>
    </Stage>
  );
}

/* ───────────── transcript: audio in, Word document out ───────────── */

function Transcript({ bare }: { bare: boolean }) {
  const wave = [3, 6, 10, 5, 8, 12, 7, 4, 9, 13, 6, 3, 8, 11, 5, 7, 10, 4, 6, 9, 12, 5, 3, 7];
  return (
    <Stage bare={bare} bg="#ecebe7">
      <div style={{ width: "90cqw", height: "78cqh", display: "grid", gridTemplateColumns: "1fr auto 1fr auto 1.15fr", alignItems: "center", gap: "1.6cqmin" }}>
        <Card>
          <span style={{ fontSize: "2cqmin", color: "#8a8a86" }}>Input</span>
          <span style={{ fontSize: "2.4cqmin", fontWeight: 700 }}>meeting.m4a</span>
          <span style={{ display: "flex", alignItems: "center", gap: "0.4cqmin", height: "8cqmin" }}>
            {wave.map((h, i) => (
              <i key={i} style={{ flex: 1, height: `${h * 0.6}cqmin`, background: "#181818", borderRadius: 99 }} />
            ))}
          </span>
          <span style={{ fontSize: "1.9cqmin", color: "#8a8a86" }}>pydub · ffmpeg</span>
        </Card>
        <Arrow />
        <Card style={{ background: "#161616", color: "#e9e9e7" }}>
          <span style={{ fontSize: "2cqmin", color: "#8b8b88" }}>45 s chunks</span>
          {["00:00", "00:45", "01:30", "02:15"].map((t, i) => (
            <span key={t} style={{ display: "flex", justifyContent: "space-between", fontSize: "2.1cqmin" }}>
              <span>{t}</span>
              <span style={{ color: i < 3 ? "#7fc79a" : "#6f6f6c" }}>{i < 3 ? "✓" : "…"}</span>
            </span>
          ))}
          <span style={{ fontSize: "1.9cqmin", color: "#8b8b88" }}>speech recognition · id-ID</span>
        </Card>
        <Arrow />
        <Card style={{ aspectRatio: "0.78", justifyContent: "flex-start" }}>
          <span style={{ display: "flex", justifyContent: "space-between", fontSize: "2cqmin", color: "#8a8a86" }}>
            <span>Output</span>
            <span style={{ color: "#2b579a", fontWeight: 700 }}>W</span>
          </span>
          <span style={{ fontSize: "2.4cqmin", fontWeight: 700 }}>transcript.docx</span>
          {[92, 84, 96, 70, 88, 60, 90, 76].map((w, i) => (
            <Line key={i} w={`${w}%`} h={0.9} c="#d9d9d6" />
          ))}
        </Card>
      </div>
    </Stage>
  );
}

/* ───────────── flow: how the automation works ───────────── */

function Box({ x, y, w, h, badge, title, items, done }: { x: number; y: number; w: number; h: number; badge?: string; title: string; items: string[]; done?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} fill="#fff" stroke="#bdbdb9" strokeWidth={1.2} />
      {badge && (
        <g>
          <rect x={x + 12} y={y - 9} width={badge.length * 7.4 + 22} height={19} rx={9.5} fill="#181818" />
          <text x={x + 23} y={y + 4.5} fontSize={10.5} fill="#fff" fontWeight={700} letterSpacing={0.6}>
            {badge}
          </text>
        </g>
      )}
      <text x={x + 14} y={y + 27} fontSize={15} fontWeight={700} fill="#181818">
        {title}
      </text>
      {done && (
        <g>
          <rect x={x + w - 64} y={y + 13} width={50} height={19} rx={9.5} fill={GREEN} />
          <text x={x + w - 39} y={y + 26.5} fontSize={10.5} fill="#fff" fontWeight={700} textAnchor="middle">
            DONE
          </text>
        </g>
      )}
      <line x1={x + 14} x2={x + w - 14} y1={y + 37} y2={y + 37} stroke="#ececea" />
      {items.map((t, i) => (
        <text key={t} x={x + 14} y={y + 56 + i * 17} fontSize={12.5} fill="#5c5c58">
          {t}
        </text>
      ))}
    </g>
  );
}

function Flow({ bare }: { bare: boolean }) {
  return (
    <Stage bare={bare} bg="#efefec">
      <svg viewBox="0 0 860 360" style={{ width: "94cqw", height: "88cqh" }} role="img" aria-label="How the automation works: source data, validation, Python script, delivered output, on a schedule">
        <defs>
          <pattern id="flow-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20 0H0V20" fill="none" stroke="#e6e6e3" strokeWidth={0.8} />
          </pattern>
          <marker id="flow-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 10 5 0 10z" fill="#6f6f6c" />
          </marker>
        </defs>
        <rect width="860" height="360" fill="url(#flow-grid)" opacity={bare ? 0 : 0.9} />

        <Box x={24} y={28} w={230} h={112} badge="01 · SOURCE" title="Source Data" items={["Spreadsheets", "Cloud exports", "Partner logs"]} />
        <Box x={314} y={28} w={230} h={112} badge="02 · VALIDATE" title="Validation" items={["Format check", "Duplicate scan", "Rules enforced"]} />
        <Box x={604} y={28} w={232} h={112} badge="04 · DELIVER" title="Delivered Output" items={["Formatted reports", "Patched records", "Actionable files"]} done />
        <Box x={24} y={176} w={230} h={86} title="Schedule / Event" items={["on a timer", "on file upload"]} />
        <g>
          <Box x={314} y={176} w={230} h={104} badge="03 · PROCESS" title="Python Script" items={["Extract · Transform · Patch"]} />
          <rect x={330} y={246} width={198} height={22} rx={11} fill="#e4ede1" />
          <text x={429} y={261} fontSize={11.5} fill="#36603a" fontWeight={700} textAnchor="middle">
            repeatable · logged
          </text>
        </g>

        <g fill="none" stroke="#6f6f6c" strokeWidth={1.6} markerEnd="url(#flow-arrow)">
          <path d="M256 84H310" />
          <path d="M546 84H600" />
          <path d="M429 142V172" />
          <path d="M256 219H310" />
          <path d="M546 236C590 236 572 120 600 112" />
          <path d="M720 142C716 330 160 330 139 266" strokeDasharray="6 6" stroke="#a3a3a0" />
        </g>
        <text x="430" y="346" fontSize={14} fill="#6f6f6c" textAnchor="middle">
          You ask once — the script repeats the work for you.
        </text>
      </svg>
    </Stage>
  );
}

/* ───────────── notebook: running the transcriber in Jupyter ───────────── */

function Notebook({ bare }: { bare: boolean }) {
  const cell = (n: number, code: ReactNode, out?: ReactNode) => (
    <div style={{ display: "grid", gridTemplateColumns: "9cqmin 1fr", gap: "1.6cqmin", alignItems: "start" }}>
      <span style={{ color: "#2b6cb0", fontSize: "1.9cqmin", paddingTop: "0.9cqmin" }}>[{n}]:</span>
      <div style={{ display: "grid", gap: "0.8cqmin" }}>
        <div style={{ background: "#f6f6f4", border: "0.2cqmin solid #e6e6e3", borderRadius: "0.8cqmin", padding: "1cqmin 1.4cqmin", fontSize: "2cqmin" }}>{code}</div>
        {out && <div style={{ fontSize: "1.9cqmin", color: "#5c5c58", padding: "0 1.4cqmin", display: "grid", gap: "0.4cqmin" }}>{out}</div>}
      </div>
    </div>
  );
  const kw = (t: string) => <span style={{ color: "#8a3ffc" }}>{t}</span>;
  const str = (t: string) => <span style={{ color: "#1f7a4a" }}>{t}</span>;
  return (
    <Stage bare={bare} bg="#e9ecef">
      <div
        style={{
          width: "86cqw",
          height: "82cqh",
          background: "#fff",
          borderRadius: "1.6cqmin",
          boxShadow: "0 0 0 0.2cqmin rgb(0 0 0 / .06), 0 3cqmin 8cqmin -2cqmin rgb(0 0 0 / .2)",
          display: "grid",
          gridTemplateRows: "auto auto 1fr",
          overflow: "hidden",
          color: "#181818",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "1.4cqmin", padding: "1.4cqmin 2cqmin", borderBottom: "0.2cqmin solid #efefed", fontSize: "2.1cqmin" }}>
          <i style={{ width: "2.6cqmin", height: "2.6cqmin", borderRadius: 99, border: "0.5cqmin solid #f37726" }} />
          <span style={{ fontWeight: 700 }}>audio_transkript.ipynb</span>
          <span style={{ marginLeft: "auto", color: "#8a8a86", fontSize: "1.8cqmin" }}>Python 3 · ● idle</span>
        </div>
        <div style={{ display: "flex", gap: "2cqmin", padding: "0.8cqmin 2cqmin", borderBottom: "0.2cqmin solid #f3f3f1", color: "#8a8a86", fontSize: "1.8cqmin" }}>
          {["File", "Edit", "View", "Run", "Kernel"].map((t) => (
            <span key={t}>{t}</span>
          ))}
          <span style={{ marginLeft: "auto" }}>▶ Run all</span>
        </div>
        <div style={{ padding: "2cqmin 2.4cqmin", display: "grid", gap: "1.8cqmin", alignContent: "start", overflow: "hidden" }}>
          {cell(1, <>{kw("!pip install")} -r requirements.txt</>, <span>Successfully installed SpeechRecognition pydub python-docx</span>)}
          {cell(
            2,
            <>
              {kw("!python")} code/main.py {str("audio_input/meeting.m4a")} {str("output/meeting.docx")} --language {str("id-ID")}
            </>,
            <>
              <span>Loading audio… split into 45 s chunks: 4</span>
              {[1, 2, 3, 4].map((n) => (
                <span key={n} style={{ display: "flex", alignItems: "center", gap: "1.2cqmin" }}>
                  chunk {n}/4
                  <i style={{ flex: 1, maxWidth: "26cqmin", height: "0.8cqmin", background: "#e6e6e3", borderRadius: 99, overflow: "hidden" }}>
                    <b style={{ display: "block", height: "100%", width: "100%", background: GREEN }} />
                  </i>
                  <span style={{ color: GREEN }}>✓</span>
                </span>
              ))}
              <span style={{ color: "#181818" }}>Saved → output/meeting.docx</span>
            </>,
          )}
          {cell(3, <span style={{ color: "#9a9a96" }}> </span>)}
        </div>
      </div>
    </Stage>
  );
}

/* ───────────── map: converted layers in a GIS view ───────────── */

function GisMap({ bare }: { bare: boolean }) {
  const layers: [string, string, boolean][] = [
    ["parcels.shp", "#c9a15a", true],
    ["roads.geojson", "#6f6f6c", true],
    ["boundary.shp", "#c0392b", true],
    ["site_plan.geojson", GREEN, true],
    ["basemap", "#cfe3d4", false],
  ];
  return (
    <Stage bare={bare} bg="#e6ebe7">
      <div
        style={{
          width: "88cqw",
          height: "82cqh",
          background: "#fff",
          borderRadius: "1.6cqmin",
          boxShadow: "0 0 0 0.2cqmin rgb(0 0 0 / .06), 0 3cqmin 8cqmin -2cqmin rgb(0 0 0 / .2)",
          display: "grid",
          gridTemplateRows: "auto 1fr",
          overflow: "hidden",
          color: "#181818",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "1.4cqmin", padding: "1.3cqmin 2cqmin", borderBottom: "0.2cqmin solid #efefed", fontSize: "2cqmin" }}>
          <span style={{ fontWeight: 700 }}>GIS · converted layers</span>
          <span style={{ marginLeft: "auto", color: "#8a8a86", fontSize: "1.8cqmin" }}>EPSG:4326</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "26% 1fr", minHeight: 0 }}>
          <div style={{ borderRight: "0.2cqmin solid #f0f0ee", padding: "2cqmin", display: "grid", gap: "1.4cqmin", alignContent: "start", fontSize: "1.9cqmin" }}>
            <span style={{ color: "#8a8a86" }}>Layers</span>
            {layers.map(([n, c, on]) => (
              <span key={n} style={{ display: "flex", alignItems: "center", gap: "1cqmin", color: on ? "#181818" : "#a3a3a0" }}>
                <i style={{ width: "2cqmin", height: "2cqmin", borderRadius: "0.4cqmin", border: "0.25cqmin solid #181818", display: "grid", placeItems: "center", fontStyle: "normal", fontSize: "1.5cqmin" }}>{on ? "✓" : ""}</i>
                <i style={{ width: "2cqmin", height: "1.2cqmin", background: c, borderRadius: "0.3cqmin" }} />
                {n}
              </span>
            ))}
          </div>
          <div style={{ position: "relative", background: "#eef4ef" }}>
            <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} aria-hidden>
              <path d="M0 200C80 180 120 230 200 210S330 150 400 170V260H0Z" fill="#dbe9df" />
              <path d="M0 40C60 60 90 20 160 34" fill="none" stroke="#b9d3e6" strokeWidth={9} strokeLinecap="round" />
              <g fill="#f3e3c2" stroke="#c9a15a" strokeWidth={1.2}>
                <path d="M70 70L150 62 156 120 76 128Z" />
                <path d="M156 62L232 58 236 112 156 120Z" />
                <path d="M76 128L156 120 160 182 82 190Z" />
                <path d="M160 120L236 112 244 170 160 182Z" />
                <path d="M236 58L300 66 306 120 236 112Z" />
                <path d="M244 170L306 120 330 176 252 214Z" />
              </g>
              <path d="M150 62 160 182M236 58 244 170M70 70 300 66" fill="none" stroke="#6f6f6c" strokeWidth={1.6} />
              <path d="M20 150C90 140 180 150 250 140S360 110 392 96" fill="none" stroke="#6f6f6c" strokeWidth={3} />
              <path d="M20 150C90 140 180 150 250 140S360 110 392 96" fill="none" stroke="#fff" strokeWidth={1} strokeDasharray="6 5" />
              <path d="M56 54 316 50 344 190 70 206Z" fill="none" stroke="#c0392b" strokeWidth={1.8} strokeDasharray="7 5" />
              <path d="M180 86 214 84 216 104 182 106Z" fill={GREEN} fillOpacity={0.8} />
              <circle cx={198} cy={95} r={3} fill="#fff" />
            </svg>
            <div style={{ position: "absolute", right: "2cqmin", top: "2cqmin", display: "grid", placeItems: "center", width: "5cqmin", height: "6cqmin", fontSize: "1.8cqmin", fontWeight: 700 }}>
              <span>▲</span>
              <span>N</span>
            </div>
            <div style={{ position: "absolute", left: "2cqmin", bottom: "2cqmin", display: "flex", alignItems: "center", gap: "1cqmin", fontSize: "1.6cqmin", background: "rgb(255 255 255 / .8)", padding: "0.6cqmin 1cqmin", borderRadius: "0.6cqmin" }}>
              <i style={{ width: "10cqmin", height: "0.8cqmin", background: "linear-gradient(90deg,#181818 50%,#fff 50%)", border: "0.2cqmin solid #181818" }} />
              0 — 200 m
            </div>
          </div>
        </div>
      </div>
    </Stage>
  );
}

/* ───────────── shared phone frame ───────────── */

function PhoneShell({ bare, children }: { bare: boolean; children: ReactNode }) {
  return (
    <Stage bare={bare}>
      <div style={{ height: "86cqh", aspectRatio: "9 / 19", borderRadius: "7cqh", background: "#141414", padding: "1.1cqh", boxShadow: "0 3cqh 8cqh -2cqh rgb(0 0 0 / .35)" }}>
        <div
          style={{
            height: "100%",
            borderRadius: "6cqh",
            background: "#f7f7f5",
            color: "#181818",
            padding: "6cqh 2.6cqh 2.4cqh",
            display: "flex",
            flexDirection: "column",
            gap: "1.4cqh",
            fontSize: "2.1cqh",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <i style={{ position: "absolute", top: "1.6cqh", left: "50%", translate: "-50% 0", width: "9cqh", height: "2.6cqh", borderRadius: 99, background: "#141414" }} />
          {children}
        </div>
      </div>
    </Stage>
  );
}
const Chip = ({ on, children }: { on?: boolean; children: ReactNode }) => (
  <span style={{ background: on ? "#e4ede1" : "#eeeeec", color: on ? "#36603a" : "#181818", borderRadius: 99, padding: "0.5cqh 1.4cqh", fontSize: "1.7cqh" }}>{children}</span>
);

/* ───────────── clinometer: the two-angle method, drawn to scale ───────────── */

// Eye E(112, 300), tree base B(640, 262), tree top T(640, 40); 44 px ≈ 1 m.
// d = 12 m, α = atan(260/528) ≈ 26°, β = atan(38/528) ≈ 4° → H = 12 × (tan 26° − tan 4°) ≈ 5.0 m.
function Clinometer({ bare }: { bare: boolean }) {
  return (
    <Stage bare={bare} bg="#e9efe6">
      <svg
        viewBox="0 0 860 420"
        style={{ width: "94cqw", height: "88cqh" }}
        role="img"
        aria-label="Two-angle clinometer method: distance 12 m, top angle 26°, bottom angle 4°, tree height about 5 m"
      >
        <defs>
          <pattern id="clino-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20 0H0V20" fill="none" stroke="#e1e8de" strokeWidth={0.8} />
          </pattern>
          <marker id="clino-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 10 5 0 10z" fill="#5c5c58" />
          </marker>
        </defs>
        <rect width="860" height="420" fill="url(#clino-grid)" opacity={bare ? 0 : 0.9} />

        {/* the slope: the observer stands lower than the tree, so both angles are sighted upward */}
        <path d="M0 384L110 366 640 262 860 240V420H0Z" fill="#dbe7d8" />
        <path d="M0 384L110 366 640 262 860 240" fill="none" stroke="#9fb79f" strokeWidth={2} />

        {/* tree */}
        <rect x={634} y={150} width={12} height={114} rx={3} fill="#7a5a3a" />
        <circle cx={604} cy={128} r={40} fill="#3d8a60" />
        <circle cx={678} cy={126} r={42} fill="#3d8a60" />
        <circle cx={640} cy={100} r={60} fill={GREEN} />

        {/* observer with a clinometer at eye level */}
        <g stroke="#181818" strokeWidth={3} strokeLinecap="round" fill="none">
          <circle cx={102} cy={300} r={10} fill="#fafaf9" />
          <path d="M102 310V342M102 342 94 366M102 342 110 364M102 318 116 304" />
        </g>
        <rect x={113} y={296} width={14} height={8} rx={2} fill="#181818" />

        {/* sight lines and the level reference */}
        <path d="M120 300H640" fill="none" stroke="#a3a3a0" strokeWidth={1.4} strokeDasharray="3 5" />
        <path d="M120 296L640 40M120 299L640 262" fill="none" stroke="#5c5c58" strokeWidth={1.6} strokeDasharray="7 6" />

        {/* angles */}
        <path d="M202 300A90 90 0 0 0 192.7 260.3" fill="none" stroke="#181818" strokeWidth={1.8} />
        <path d="M262 300A150 150 0 0 0 261.6 289.3" fill="none" stroke="#181818" strokeWidth={1.8} />
        <text x={206} y={276} fontSize={17} fill="#181818">
          α 26°
        </text>
        <text x={270} y={322} fontSize={17} fill="#181818">
          β 4°
        </text>

        {/* horizontal distance d */}
        <path d="M112 370V410M640 266V410" fill="none" stroke="#a3a3a0" strokeWidth={1.2} strokeDasharray="3 4" />
        <path d="M116 398H636" fill="none" stroke="#5c5c58" strokeWidth={1.6} markerStart="url(#clino-arrow)" markerEnd="url(#clino-arrow)" />
        <rect x={334} y={372} width={92} height={22} rx={11} fill="#fff" />
        <text x={380} y={388} fontSize={15} fill="#181818" textAnchor="middle">
          d = 12 m
        </text>

        {/* tree height H */}
        <path d="M646 40H740M646 262H740" fill="none" stroke="#a3a3a0" strokeWidth={1.2} strokeDasharray="3 4" />
        <path d="M730 44V258" fill="none" stroke="#5c5c58" strokeWidth={1.6} markerStart="url(#clino-arrow)" markerEnd="url(#clino-arrow)" />
        <text x={744} y={156} fontSize={17} fontWeight={700} fill={GREEN}>
          H ≈ 5.0 m
        </text>

        {/* the formula */}
        <rect x={24} y={24} width={318} height={104} rx={10} fill="#fff" stroke="#bdbdb9" strokeWidth={1.2} />
        <text x={42} y={58} fontSize={18} fontWeight={700} fill="#181818">
          H = d × (tan α − tan β)
        </text>
        <text x={42} y={86} fontSize={14} fill="#5c5c58">
          12 × (tan 26° − tan 4°)
        </text>
        <text x={42} y={110} fontSize={14} fontWeight={700} fill={GREEN}>
          = 12 × 0.418 ≈ 5.0 m
        </text>
      </svg>
    </Stage>
  );
}

/* ───────────── height app: Clino-Converter on a phone ───────────── */

function HeightApp({ bare }: { bare: boolean }) {
  const fields = [
    ["Distance (m)", "12"],
    ["Top angle (°)", "26"],
    ["Bottom angle (°)", "4"],
  ];
  return (
    <PhoneShell bare={bare}>
      <span style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ color: "#8a8a86", fontSize: "1.8cqh" }}>Clino-Converter</span>
        <span style={{ display: "flex", gap: "0.6cqh" }}>
          <Chip on>ID</Chip>
          <Chip>EN</Chip>
        </span>
      </span>
      <span style={{ fontSize: "3.4cqh", fontWeight: 700, lineHeight: 1.05 }}>Tree height</span>
      {fields.map(([label, value]) => (
        <span key={label} style={{ display: "grid", gap: "0.5cqh" }}>
          <span style={{ fontSize: "1.8cqh", color: "#6f6f6c" }}>{label}</span>
          <span style={{ background: "#fff", border: "0.2cqh solid #e3e3e0", borderRadius: "1.2cqh", padding: "0.8cqh 1.4cqh" }}>{value}</span>
        </span>
      ))}
      <span style={{ alignSelf: "stretch", textAlign: "center", background: "#181818", color: "#fff", borderRadius: 99, padding: "1cqh 0", fontSize: "1.9cqh" }}>Calculate</span>
      <span style={{ background: "#e4ede1", borderRadius: "1.6cqh", padding: "1.2cqh 1.6cqh", display: "grid", gap: "0.2cqh" }}>
        <span style={{ fontSize: "1.7cqh", color: "#36603a" }}>Height</span>
        <span style={{ fontSize: "3.6cqh", fontWeight: 700, color: GREEN, lineHeight: 1 }}>5.0 m</span>
      </span>
      <span style={{ marginTop: "auto", alignSelf: "center", fontSize: "1.7cqh", color: "#8a8a86" }}>How the formula works ›</span>
    </PhoneShell>
  );
}

/* ───────────── GPS walk: recording a plot boundary on a phone ───────────── */

function GpsWalk({ bare }: { bare: boolean }) {
  // A typical land parcel, not a circle: long straight sides, square-ish corners and one stepped
  // corner where a neighbour's plot cuts in. GPS points fall along each side; the last one is
  // where the walker stands now, on the way back to the start.
  const walk: [number, number][] = [
    [14, 30], [37, 25], [61, 21], [84, 16], [86, 37], [88, 58], [73, 61], [58, 64], [56, 75], [54, 86], [36, 83], [18, 80], [16, 55],
  ];
  const [nowX, nowY] = walk[walk.length - 1];
  const path = walk.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");
  const stats = [
    ["Area", "0.42 ha"],
    ["Perimeter", "268 m"],
    ["Points", "38"],
    ["Accuracy", "± 4 m"],
  ];
  return (
    <PhoneShell bare={bare}>
      <span style={{ display: "flex", alignItems: "center", gap: "0.8cqh", color: "#8a8a86", fontSize: "1.8cqh" }}>
        <i style={{ width: "1.2cqh", height: "1.2cqh", borderRadius: 99, background: "#c0392b" }} />
        Recording
      </span>
      <span style={{ fontSize: "3.2cqh", fontWeight: 700, lineHeight: 1.05 }}>GPS walk</span>
      <span style={{ position: "relative", aspectRatio: "1", borderRadius: "1.8cqh", overflow: "hidden", background: "#eef4ef" }}>
        <svg viewBox="0 0 100 100" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} aria-hidden>
          <path d="M0 74C24 66 44 88 70 80S92 60 100 64V100H0Z" fill="#dbe9df" />
          <path d={`${path} Z`} fill={GREEN} fillOpacity={0.16} stroke={GREEN} strokeWidth={1.6} strokeLinejoin="round" />
          {walk.map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={1.6} fill="#fff" stroke={GREEN} strokeWidth={1} />
          ))}
          <circle cx={nowX} cy={nowY} r={5} fill="#c0392b" fillOpacity={0.2} />
          <circle cx={nowX} cy={nowY} r={2.4} fill="#c0392b" />
        </svg>
      </span>
      <span style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1cqh" }}>
        {stats.map(([k, v]) => (
          <span key={k} style={{ background: "#fff", borderRadius: "1.2cqh", padding: "0.8cqh 1.2cqh", display: "grid" }}>
            <span style={{ fontSize: "1.6cqh", color: "#8a8a86" }}>{k}</span>
            <span style={{ fontSize: "2.2cqh", fontWeight: 700 }}>{v}</span>
          </span>
        ))}
      </span>
      <span style={{ marginTop: "auto", alignSelf: "center", background: "#181818", color: "#fff", borderRadius: 99, padding: "1.1cqh 3cqh", fontSize: "1.9cqh" }}>Finish plot</span>
    </PhoneShell>
  );
}

/* ───────────── dMRV: carbon plots dashboard on a phone (illustrative figures) ───────────── */

const AMBER = "#b7791f";

function Dmrv({ bare }: { bare: boolean }) {
  const tiles = [
    ["Plots", "24"],
    ["Trees", "1,280"],
    ["Measured", "92%"],
    ["To verify", "3"],
  ];
  const plots: [string, string, boolean][] = [
    ["Plot A-12", "0.42 ha", true],
    ["Plot A-13", "0.38 ha", false],
    ["Plot B-02", "0.51 ha", true],
  ];
  return (
    <PhoneShell bare={bare}>
      <span style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ color: "#8a8a86", fontSize: "1.8cqh" }}>AKAR dMRV</span>
        <Chip on>Synced</Chip>
      </span>
      <span style={{ fontSize: "3.4cqh", fontWeight: 700, lineHeight: 1.05 }}>Carbon plots</span>
      <span style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1cqh" }}>
        {tiles.map(([k, v]) => (
          <span key={k} style={{ background: "#fff", borderRadius: "1.2cqh", padding: "0.8cqh 1.2cqh", display: "grid" }}>
            <span style={{ fontSize: "1.6cqh", color: "#8a8a86" }}>{k}</span>
            <span style={{ fontSize: "2.4cqh", fontWeight: 700 }}>{v}</span>
          </span>
        ))}
      </span>
      <span style={{ display: "grid", gap: "0.9cqh", marginTop: "0.6cqh" }}>
        {plots.map(([name, area, ok]) => (
          <span key={name} style={{ background: "#fff", borderRadius: "1.2cqh", padding: "0.9cqh 1.2cqh", display: "flex", alignItems: "center", gap: "1cqh" }}>
            <i style={{ width: "1.2cqh", height: "1.2cqh", borderRadius: 99, background: ok ? GREEN : AMBER, flexShrink: 0 }} />
            <span style={{ display: "grid", lineHeight: 1.2 }}>
              <span style={{ fontSize: "1.9cqh" }}>{name}</span>
              <span style={{ fontSize: "1.5cqh", color: "#8a8a86" }}>{area}</span>
            </span>
            <span style={{ marginLeft: "auto", fontSize: "1.5cqh", color: ok ? "#36603a" : AMBER }}>{ok ? "Verified" : "Review"}</span>
          </span>
        ))}
      </span>
      <span style={{ marginTop: "auto", alignSelf: "center", background: "#181818", color: "#fff", borderRadius: 99, padding: "1.1cqh 3cqh", fontSize: "1.9cqh" }}>New measurement</span>
    </PhoneShell>
  );
}

/* ───────────── plot map: plot boundaries checked on a phone ───────────── */

function PlotMap({ bare }: { bare: boolean }) {
  const plots: [string, boolean][] = [
    ["M14 22 40 16 46 40 18 46Z", true],
    ["M46 14 78 18 80 42 50 40Z", true],
    ["M18 52 46 46 50 74 22 80Z", true],
    ["M54 46 84 48 86 76 56 78Z", false],
  ];
  const legend: [string, string, string][] = [
    ["Boundary checked", "21", GREEN],
    ["Needs review", "3", AMBER],
  ];
  return (
    <PhoneShell bare={bare}>
      <span style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ color: "#8a8a86", fontSize: "1.8cqh" }}>AKAR dMRV</span>
        <Chip on>EUDR</Chip>
      </span>
      <span style={{ fontSize: "3.2cqh", fontWeight: 700, lineHeight: 1.05 }}>Plot map</span>
      <span style={{ position: "relative", aspectRatio: "1", borderRadius: "1.8cqh", overflow: "hidden", background: "#eef4ef" }}>
        <svg viewBox="0 0 100 100" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} aria-hidden>
          <path d="M0 84C22 78 46 94 72 88S92 80 100 82V100H0Z" fill="#dbe9df" />
          <path d="M0 8C30 16 54 2 100 10" fill="none" stroke="#b9d3e6" strokeWidth={4} strokeLinecap="round" />
          {plots.map(([d, ok]) => (
            <path key={d} d={d} fill={ok ? GREEN : AMBER} fillOpacity={0.16} stroke={ok ? GREEN : AMBER} strokeWidth={1.4} strokeLinejoin="round" strokeDasharray={ok ? undefined : "3 2"} />
          ))}
          <circle cx={70} cy={62} r={5} fill={AMBER} fillOpacity={0.2} />
          <circle cx={70} cy={62} r={2.2} fill={AMBER} />
        </svg>
      </span>
      <span style={{ display: "grid", gap: "0.9cqh" }}>
        {legend.map(([k, v, c]) => (
          <span key={k} style={{ background: "#fff", borderRadius: "1.2cqh", padding: "0.8cqh 1.2cqh", display: "flex", alignItems: "center", gap: "1cqh", fontSize: "1.8cqh" }}>
            <i style={{ width: "1.2cqh", height: "1.2cqh", borderRadius: 99, background: c }} />
            {k}
            <span style={{ marginLeft: "auto", fontWeight: 700 }}>{v}</span>
          </span>
        ))}
      </span>
      <span style={{ marginTop: "auto", alignSelf: "center", background: "#181818", color: "#fff", borderRadius: 99, padding: "1.1cqh 3cqh", fontSize: "1.9cqh" }}>Open plot</span>
    </PhoneShell>
  );
}

/* ───────────── toolkit: five small tools, one per chore ───────────── */

const TOOLS = [
  ["folder-compress", "only the files a backup needs", "#d5e4d8", "⇣"],
  ["folder-mover", "merge folders, never overwrite", "#ece3cc", "⇄"],
  ["PDF-password", "lock a copy with a password", "#e2dcef", "✱"],
  ["merge-link", "plot ID → TREEO Cloud link", "#d4e2ee", "↗"],
  ["wa-broadcast", "one message, many contacts", "#d9ecd9", "✉"],
] as const;

function Toolkit({ bare }: { bare: boolean }) {
  return (
    <Stage bare={bare} bg="#ecebe7">
      <div style={{ width: "90cqw", height: "80cqh", display: "grid", gridTemplateRows: "auto 1fr 1fr", gap: "2.4cqmin" }}>
        <span style={{ justifySelf: "center", background: "#161616", color: "#e9e9e7", borderRadius: 99, padding: "0.8cqmin 2.4cqmin", fontSize: "2.1cqmin" }}>
          python · 5 tools · one chore each
        </span>
        {[TOOLS.slice(0, 3), TOOLS.slice(3)].map((row, r) => (
          <div key={r} style={{ display: "flex", justifyContent: "center", gap: "2.4cqmin", minHeight: 0 }}>
            {row.map(([name, what, tone, glyph]) => (
              <Card key={name} style={{ width: "27cqw", justifyContent: "center" }}>
                <span style={{ width: "6cqmin", height: "6cqmin", borderRadius: "1.4cqmin", background: tone, display: "grid", placeItems: "center", fontSize: "3cqmin" }}>{glyph}</span>
                <span style={{ fontSize: "2.5cqmin", fontWeight: 700 }}>{name}</span>
                <span style={{ fontSize: "2cqmin", color: "#6f6f6c", lineHeight: 1.3 }}>{what}</span>
              </Card>
            ))}
          </div>
        ))}
      </div>
    </Stage>
  );
}

/* ───────────── tool run: a terminal session ───────────── */

function ToolRun({ bare }: { bare: boolean }) {
  const runs: [string, string[]][] = [
    ["python folder-mover/main.py", ["✓ 128 files moved · 4 already there, skipped", "✓ 9 empty folders removed"]],
    ["python PDF-password/main.py report.pdf", ["password: ••••••••", "✓ saved → report_protected.pdf"]],
    ["python merge-link/main.py plots.csv", ["✓ 312 plots → plot_urls.csv"]],
  ];
  return (
    <Stage bare={bare} bg="#e4e4e1">
      <div
        style={{
          width: "84cqw",
          height: "80cqh",
          background: "#161616",
          color: "#e9e9e7",
          borderRadius: "1.8cqmin",
          boxShadow: "0 3cqmin 9cqmin -2cqmin rgb(0 0 0 / .45)",
          padding: "2.4cqmin 3cqmin",
          display: "flex",
          flexDirection: "column",
          gap: "0.9cqmin",
          fontSize: "2.3cqmin",
          overflow: "hidden",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.9cqmin", color: "#8b8b88", marginBottom: "1.2cqmin" }}>
          {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
            <i key={c} style={{ width: "1.5cqmin", height: "1.5cqmin", borderRadius: 99, background: c }} />
          ))}
          <span style={{ marginLeft: "1.4cqmin" }}>~/tools</span>
        </div>
        {runs.map(([cmd, out]) => (
          <div key={cmd} style={{ display: "grid", gap: "0.5cqmin", marginBottom: "1.2cqmin" }}>
            <span>
              <span style={{ color: "#7fc79a" }}>$</span> {cmd}
            </span>
            {out.map((o) => (
              <span key={o} style={{ color: o.startsWith("✓") ? "#9d9d9a" : "#bdbdba", paddingLeft: "2.4cqmin" }}>
                {o}
              </span>
            ))}
          </div>
        ))}
        <span>
          <span style={{ color: "#7fc79a" }}>$</span> <span style={{ display: "inline-block", width: "1.2cqmin", height: "2.4cqmin", background: "#e9e9e7", verticalAlign: "middle" }} />
        </span>
      </div>
    </Stage>
  );
}

/* ───────────── exam practice: a wrong answer on a phone ───────────── */

function ExamQuiz({ bare }: { bare: boolean }) {
  const options: [string, string, "wrong" | "right" | ""][] = [
    ["A", "Sanctioning staff who break the rules", "wrong"],
    ["B", "Gathering and evaluating evidence against set criteria", "right"],
    ["C", "Recording every transaction in order", ""],
    ["D", "Drafting the yearly budget", ""],
  ];
  return (
    <PhoneShell bare={bare}>
      <span style={{ display: "flex", justifyContent: "space-between", fontSize: "1.6cqh", color: "#8a8a86" }}>
        <span>Question 1 of 100</span>
        <span>0 correct</span>
      </span>
      <span style={{ height: "0.6cqh", borderRadius: 99, background: "#e8e8e5" }}>
        <span style={{ display: "block", width: "4%", height: "100%", borderRadius: 99, background: "#181818" }} />
      </span>
      <span style={{ fontSize: "2.1cqh", fontWeight: 700, lineHeight: 1.2 }}>According to Arens et al. (2008), an audit is best defined as …</span>
      {options.map(([letter, text, state]) => (
        <span
          key={letter}
          style={{
            display: "grid",
            gridTemplateColumns: "auto 1fr",
            gap: "1cqh",
            alignItems: "start",
            padding: "0.9cqh 1.1cqh",
            borderRadius: "1.2cqh",
            fontSize: "1.6cqh",
            lineHeight: 1.25,
            background: state === "right" ? "#181818" : state === "wrong" ? "#efefed" : "#fff",
            color: state === "right" ? "#fff" : state === "wrong" ? "#181818" : "#9a9a96",
            border: state === "wrong" ? "0.2cqh dashed #181818" : state === "right" ? "0.2cqh solid #181818" : "0.2cqh solid #ececea",
          }}
        >
          <span style={{ width: "2.3cqh", height: "2.3cqh", borderRadius: 99, border: "0.2cqh solid currentColor", display: "grid", placeItems: "center", fontSize: "1.3cqh" }}>
            {state === "right" ? "✓" : state === "wrong" ? "✕" : letter}
          </span>
          {text}
        </span>
      ))}
      <span style={{ fontSize: "1.8cqh", fontWeight: 700 }}>✕ Not quite. Correct answer: B</span>
      <span style={{ background: "#efefed", borderRadius: "1.2cqh", padding: "1cqh 1.2cqh", display: "grid", gap: "0.3cqh", fontSize: "1.55cqh", lineHeight: 1.3 }}>
        <span style={{ fontSize: "1.3cqh", fontWeight: 700, letterSpacing: "0.1em", color: "#6f6f6c" }}>HINT</span>
        Evidence, criteria, and a report on how well they match.
      </span>
      <span style={{ background: "#efefed", borderRadius: "1.2cqh", padding: "1cqh 1.2cqh", display: "grid", gap: "0.3cqh", fontSize: "1.55cqh", lineHeight: 1.3 }}>
        <span style={{ fontSize: "1.3cqh", fontWeight: 700, letterSpacing: "0.1em", color: "#6f6f6c" }}>REASONING</span>
        Only B gathers evidence and compares it with criteria; the rest are sanctions, bookkeeping or planning.
      </span>
    </PhoneShell>
  );
}

/* ───────────── exam practice: browser frame for the course pages ───────────── */

function ExamWindow({ bare, url, children }: { bare: boolean; url: string; children: ReactNode }) {
  return (
    <Stage bare={bare} bg="#e9e9e6">
      <div
        style={{
          width: "86cqw",
          height: "82cqh",
          background: "#fff",
          borderRadius: "1.6cqmin",
          boxShadow: "0 0 0 0.2cqmin rgb(0 0 0 / .06), 0 3cqmin 8cqmin -2cqmin rgb(0 0 0 / .2)",
          display: "grid",
          gridTemplateRows: "auto auto 1fr",
          overflow: "hidden",
          color: "#181818",
          fontSize: "2.2cqmin",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.9cqmin", padding: "1.4cqmin 1.8cqmin", borderBottom: "0.2cqmin solid #efefed" }}>
          {[0, 1, 2].map((i) => (
            <i key={i} style={{ width: "1.4cqmin", height: "1.4cqmin", borderRadius: 99, background: "#ececea" }} />
          ))}
          <span style={{ margin: "0 auto", background: "#f4f4f2", borderRadius: 99, padding: "0.4cqmin 4cqmin", color: "#9a9a96", fontSize: "1.8cqmin" }}>{url}</span>
        </div>
        <span style={{ padding: "1.6cqmin 4cqmin", borderBottom: "0.2cqmin solid #efefed", fontWeight: 700 }}>Latihan Ujian</span>
        <div style={{ padding: "2.6cqmin 4cqmin", display: "flex", flexDirection: "column", gap: "1.8cqmin", minHeight: 0, overflow: "hidden" }}>{children}</div>
      </div>
    </Stage>
  );
}
const Code = ({ children }: { children: ReactNode }) => (
  <span style={{ alignSelf: "flex-start", border: "0.2cqmin solid #e3e3e0", borderRadius: 99, padding: "0.3cqmin 1.4cqmin", fontSize: "1.7cqmin", color: "#5c5c58" }}>{children}</span>
);

/* ───────────── exam practice: one course, summarised session by session ───────────── */

function ExamCourse({ bare }: { bare: boolean }) {
  const sessions = [
    "Audit basics and competency-based HR audit",
    "Compatibility, planning and recruitment audit",
    "Development, competency and culture audit",
    "Research models and instruments for HR audit",
  ];
  return (
    <ExamWindow bare={bare} url="practice-test / audit-sdm">
      <Code>EMBS4322</Code>
      <span style={{ fontSize: "4cqmin", fontWeight: 700, lineHeight: 1 }}>Audit SDM</span>
      <span style={{ display: "flex", alignItems: "center", justifyContent: "space-between", border: "0.2cqmin solid #e3e3e0", borderRadius: "1.4cqmin", padding: "1.4cqmin 2cqmin" }}>
        <span style={{ display: "grid", gap: "0.3cqmin" }}>
          <span style={{ fontWeight: 700 }}>100 practice questions</span>
          <span style={{ fontSize: "1.8cqmin", color: "#6f6f6c" }}>Wrong? A hint and the reasoning appear at once.</span>
        </span>
        <span style={{ background: "#181818", color: "#fff", borderRadius: 99, padding: "0.8cqmin 2.2cqmin", fontSize: "1.9cqmin", flexShrink: 0 }}>Start</span>
      </span>
      <span style={{ fontWeight: 700, marginTop: "0.6cqmin" }}>Material by session</span>
      <div style={{ display: "grid" }}>
        {sessions.map((t, i) => (
          <span key={t} style={{ display: "grid", gridTemplateColumns: "9cqmin 1fr auto", alignItems: "center", padding: "1.1cqmin 0", borderTop: "0.2cqmin solid #efefed" }}>
            <span style={{ fontSize: "1.8cqmin", color: "#8a8a86" }}>Session {i + 1}</span>
            <span style={{ fontWeight: 600 }}>{t}</span>
            <span style={{ fontSize: "2.6cqmin" }}>{i === 0 ? "−" : "+"}</span>
          </span>
        ))}
      </div>
    </ExamWindow>
  );
}

/* ───────────── exam practice: four courses on the home page ───────────── */

function ExamCourses({ bare }: { bare: boolean }) {
  const courses = [
    ["EMBS4326", "Akuntansi Manajemen"],
    ["EMBS4322", "Audit SDM"],
    ["EKMA4371", "Manajemen Rantai Pasokan"],
  ];
  return (
    <ExamWindow bare={bare} url="practice-test">
      <span style={{ fontSize: "3.6cqmin", fontWeight: 700, lineHeight: 1 }}>Study & exam practice</span>
      <span style={{ fontSize: "1.9cqmin", color: "#6f6f6c" }}>Pick a course, read the summaries, then practise.</span>
      {courses.map(([code, name]) => (
        <span key={code} style={{ display: "grid", gridTemplateColumns: "1fr auto", alignItems: "center", gap: "2cqmin", border: "0.2cqmin solid #e3e3e0", borderRadius: "1.4cqmin", padding: "1.4cqmin 2cqmin" }}>
          <span style={{ display: "flex", flexDirection: "column", gap: "0.6cqmin" }}>
            <Code>{code}</Code>
            <span style={{ fontWeight: 700, fontSize: "2.5cqmin" }}>{name}</span>
            <span style={{ fontSize: "1.8cqmin", color: "#8a8a86" }}>8 sessions · 100 questions</span>
          </span>
          <span style={{ display: "flex", gap: "1cqmin", fontSize: "1.9cqmin" }}>
            <span style={{ border: "0.2cqmin solid #181818", borderRadius: 99, padding: "0.7cqmin 2cqmin" }}>Material</span>
            <span style={{ background: "#181818", color: "#fff", borderRadius: 99, padding: "0.7cqmin 2cqmin" }}>Practice</span>
          </span>
        </span>
      ))}
      <span style={{ fontSize: "1.8cqmin", color: "#8a8a86" }}>+ 1 more course</span>
    </ExamWindow>
  );
}
