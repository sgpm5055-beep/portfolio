"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  forceCenter,
  forceCollide,
  forceLink,
  forceManyBody,
  forceSimulation,
  type Simulation,
  type SimulationLinkDatum,
  type SimulationNodeDatum,
} from "d3-force";

type Node = SimulationNodeDatum & {
  id: string;
  group: "tier1" | "tier2" | "tier3";
  region: "north" | "south" | "east" | "west";
  course: "tech" | "biz" | "design" | "research";
  label: string;
};

type Link = SimulationLinkDatum<Node> & { kind: "region" | "course" | "rank" };

const NODES: Node[] = [
  { id: "IITD", group: "tier1", region: "north", course: "tech", label: "IIT Delhi" },
  { id: "IITB", group: "tier1", region: "west", course: "tech", label: "IIT Bombay" },
  { id: "IITM", group: "tier1", region: "south", course: "tech", label: "IIT Madras" },
  { id: "IITKgp", group: "tier1", region: "east", course: "tech", label: "IIT KGP" },
  { id: "IIMA", group: "tier1", region: "west", course: "biz", label: "IIM Ahmedabad" },
  { id: "IIMB", group: "tier1", region: "south", course: "biz", label: "IIM Bangalore" },
  { id: "IIMC", group: "tier1", region: "east", course: "biz", label: "IIM Calcutta" },
  { id: "ISB", group: "tier1", region: "south", course: "biz", label: "ISB Hyderabad" },
  { id: "BITS", group: "tier1", region: "west", course: "tech", label: "BITS Pilani" },
  { id: "NID", group: "tier1", region: "west", course: "design", label: "NID Ahmedabad" },
  { id: "DU", group: "tier1", region: "north", course: "research", label: "Delhi University" },
  { id: "JNU", group: "tier1", region: "north", course: "research", label: "JNU" },
  { id: "NIT-T", group: "tier2", region: "south", course: "tech", label: "NIT Trichy" },
  { id: "NIT-W", group: "tier2", region: "south", course: "tech", label: "NIT Warangal" },
  { id: "MNNIT", group: "tier2", region: "north", course: "tech", label: "MNNIT Allahabad" },
  { id: "VIT", group: "tier2", region: "south", course: "tech", label: "VIT Vellore" },
  { id: "SRM", group: "tier2", region: "south", course: "tech", label: "SRM Chennai" },
  { id: "MICA", group: "tier2", region: "west", course: "biz", label: "MICA" },
  { id: "XLRI", group: "tier2", region: "east", course: "biz", label: "XLRI" },
  { id: "FMS", group: "tier2", region: "north", course: "biz", label: "FMS Delhi" },
  { id: "NIFT", group: "tier2", region: "north", course: "design", label: "NIFT Delhi" },
  { id: "SP-J", group: "tier2", region: "west", course: "biz", label: "SPJIMR" },
  { id: "DTU", group: "tier2", region: "north", course: "tech", label: "DTU" },
  { id: "MIT-M", group: "tier3", region: "west", course: "tech", label: "MIT Manipal" },
  { id: "AMU", group: "tier3", region: "north", course: "research", label: "AMU" },
  { id: "BHU", group: "tier3", region: "north", course: "research", label: "BHU" },
  { id: "JU", group: "tier3", region: "east", course: "tech", label: "Jadavpur" },
  { id: "Pune", group: "tier3", region: "west", course: "biz", label: "Pune University" },
  { id: "Anna", group: "tier3", region: "south", course: "tech", label: "Anna University" },
  { id: "TISS", group: "tier3", region: "west", course: "research", label: "TISS" },
];

// Mulberry32 — deterministic so SSR and client render the same graph
// (avoids hydration mismatch from Math.random()).
function makeRng(seed: number) {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildLinks(nodes: Node[]): Link[] {
  const rng = makeRng(0x5e57); // fixed seed
  const links: Link[] = [];
  // course edges
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      if (nodes[i].course === nodes[j].course && rng() < 0.18) {
        links.push({ source: nodes[i].id, target: nodes[j].id, kind: "course" });
      }
    }
  }
  // region edges
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      if (nodes[i].region === nodes[j].region && rng() < 0.12) {
        links.push({ source: nodes[i].id, target: nodes[j].id, kind: "region" });
      }
    }
  }
  // rank edges among tier1
  const tier1 = nodes.filter((n) => n.group === "tier1");
  for (let i = 0; i < tier1.length; i++) {
    for (let j = i + 1; j < tier1.length; j++) {
      if (rng() < 0.25) {
        links.push({ source: tier1[i].id, target: tier1[j].id, kind: "rank" });
      }
    }
  }
  return links;
}

const COLOR: Record<Node["course"], string> = {
  tech: "#5eead4",
  biz: "#bef264",
  design: "#fb923c",
  research: "#f472b6",
};

const SIZE: Record<Node["group"], number> = {
  tier1: 10,
  tier2: 7,
  tier3: 5,
};

export function FindMyCollegeGraph() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [size, setSize] = useState({ w: 600, h: 420 });

  const links = useMemo(() => buildLinks(NODES), []);
  const nodes = useMemo(
    () => NODES.map((n) => ({ ...n })),
    []
  );

  // Track 1-hop neighbors
  const neighbors = useMemo(() => {
    const map = new Map<string, Set<string>>();
    NODES.forEach((n) => map.set(n.id, new Set()));
    links.forEach((l) => {
      const s = typeof l.source === "string" ? l.source : (l.source as Node).id;
      const t = typeof l.target === "string" ? l.target : (l.target as Node).id;
      map.get(s)?.add(t);
      map.get(t)?.add(s);
    });
    return map;
  }, [links]);

  useEffect(() => {
    const onResize = () => {
      if (!wrapRef.current) return;
      const w = wrapRef.current.clientWidth;
      const h = Math.max(360, Math.min(520, w * 0.7));
      setSize({ w, h });
    };
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const sim: Simulation<Node, Link> = forceSimulation<Node>(nodes)
      .force(
        "link",
        forceLink<Node, Link>(links)
          .id((d) => d.id)
          .distance((l) =>
            l.kind === "rank" ? 110 : l.kind === "course" ? 140 : 170
          )
          .strength(0.32)
      )
      .force("charge", forceManyBody<Node>().strength(-520).distanceMax(420))
      .force("center", forceCenter(size.w / 2, size.h / 2))
      .force(
        "collide",
        forceCollide<Node>().radius((d) => SIZE[d.group] + 22).strength(0.95)
      )
      .alpha(1)
      .alphaDecay(0.025);

    const render = () => {
      if (!svgRef.current) return;
      const svg = svgRef.current;
      // Clamp nodes to the visible viewport.
      const pad = 32;
      nodes.forEach((n) => {
        n.x = Math.max(pad, Math.min(size.w - pad, n.x ?? size.w / 2));
        n.y = Math.max(pad, Math.min(size.h - pad, n.y ?? size.h / 2));
      });
      // Update line positions
      const lineEls = svg.querySelectorAll<SVGLineElement>("line[data-link]");
      lineEls.forEach((el, i) => {
        const l = links[i];
        const s = l.source as Node;
        const t = l.target as Node;
        if (typeof s === "object" && typeof t === "object") {
          el.setAttribute("x1", String(s.x ?? 0));
          el.setAttribute("y1", String(s.y ?? 0));
          el.setAttribute("x2", String(t.x ?? 0));
          el.setAttribute("y2", String(t.y ?? 0));
        }
      });
      // Update node positions
      const groupEls = svg.querySelectorAll<SVGGElement>("g[data-node]");
      groupEls.forEach((el, i) => {
        const n = nodes[i];
        el.setAttribute("transform", `translate(${n.x ?? 0},${n.y ?? 0})`);
      });
    };

    sim.on("tick", render);
    return () => {
      sim.stop();
    };
  }, [nodes, links, size.w, size.h]);

  const isHighlighted = (id: string) => {
    if (!hovered) return true;
    return id === hovered || neighbors.get(hovered)?.has(id);
  };

  const linkHighlighted = (l: Link) => {
    if (!hovered) return false;
    const s = typeof l.source === "string" ? l.source : (l.source as Node).id;
    const t = typeof l.target === "string" ? l.target : (l.target as Node).id;
    return s === hovered || t === hovered;
  };

  return (
    <div className="grid lg:grid-cols-[1.4fr_1fr]">
      <div ref={wrapRef} className="relative bg-surface-2/40 border-b lg:border-b-0 lg:border-r border-border">
        <svg
          ref={svgRef}
          width={size.w}
          height={size.h}
          className="block"
          role="img"
          aria-label="Knowledge graph of colleges with region, course, and ranking edges"
        >
          {links.map((l, i) => (
            <line
              key={i}
              data-link
              stroke={
                linkHighlighted(l)
                  ? l.kind === "rank"
                    ? "#5eead4"
                    : l.kind === "course"
                    ? "#bef264"
                    : "#fb923c"
                  : "#26262b"
              }
              strokeOpacity={hovered ? (linkHighlighted(l) ? 0.7 : 0.08) : 0.35}
              strokeWidth={linkHighlighted(l) ? 1.2 : 0.6}
              style={{ transition: "stroke 200ms, stroke-opacity 200ms" }}
            />
          ))}
          {nodes.map((n) => {
            const hl = isHighlighted(n.id);
            const r = SIZE[n.group];
            return (
              <g
                key={n.id}
                data-node
                onMouseEnter={() => setHovered(n.id)}
                onMouseLeave={() => setHovered(null)}
                style={{ cursor: "pointer", opacity: hl ? 1 : 0.25, transition: "opacity 200ms" }}
              >
                <circle
                  r={r}
                  fill={COLOR[n.course]}
                  fillOpacity={n.group === "tier1" ? 0.95 : 0.6}
                  stroke={hovered === n.id ? "#fff" : "transparent"}
                  strokeWidth={1.5}
                />
                {(hovered === n.id || n.group === "tier1") && (
                  <text
                    y={-r - 6}
                    textAnchor="middle"
                    fontSize={10}
                    fontFamily="var(--font-geist-mono)"
                    fill="#e8e8ea"
                    style={{ pointerEvents: "none" }}
                  >
                    {n.label}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
        <div className="absolute bottom-3 left-3 mono-label text-muted-2">
          {hovered ? `Showing ${hovered} + neighbors` : "Hover any node"}
        </div>
      </div>

      <div className="p-6 sm:p-8 flex flex-col gap-5">
        <div>
          <div className="mono-label mb-2">Graph traversal</div>
          <p className="text-sm text-foreground/85 leading-relaxed">
            Personalization isn't a list — it's a path. Region, ranking, and
            course overlap form the edges. Recommendation collapses to graph
            traversal across 10,900+ colleges.
          </p>
        </div>

        <div>
          <div className="mono-label mb-2">Edge legend</div>
          <ul className="space-y-2 text-sm">
            <Legend color="#5eead4" label="Ranking neighbor" />
            <Legend color="#bef264" label="Course overlap" />
            <Legend color="#fb923c" label="Region cluster" />
          </ul>
        </div>

        <div>
          <div className="mono-label mb-2">Node color = course</div>
          <ul className="flex flex-wrap gap-3 text-xs">
            <Dot color={COLOR.tech} label="Tech" />
            <Dot color={COLOR.biz} label="Business" />
            <Dot color={COLOR.design} label="Design" />
            <Dot color={COLOR.research} label="Research" />
          </ul>
        </div>

        <div className="mt-auto pt-4 border-t border-border">
          <div className="mono-label mb-1">In production</div>
          <div className="text-2xl text-accent font-medium tabular-nums">
            10,900+
            <span className="text-sm text-muted ml-2">colleges, indexed</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <li className="flex items-center gap-3">
      <span
        className="inline-block h-px w-8"
        style={{ background: color }}
        aria-hidden
      />
      <span className="text-foreground/80">{label}</span>
    </li>
  );
}

function Dot({ color, label }: { color: string; label: string }) {
  return (
    <li className="inline-flex items-center gap-2">
      <span
        className="inline-block h-2.5 w-2.5 rounded-full"
        style={{ background: color }}
        aria-hidden
      />
      <span className="text-foreground/80">{label}</span>
    </li>
  );
}
