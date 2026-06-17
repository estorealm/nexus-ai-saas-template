"use client";

import { useEffect, useState } from "react";
import { Zap, Mail, Database, Bell, BarChart3, Users } from "lucide-react";

const nodes = [
  { id: "trigger", x: 50, y: 50, icon: Zap, label: "Trigger", color: "#6C47FF", delay: 0 },
  { id: "email", x: 200, y: 20, icon: Mail, label: "Send Email", color: "#00D4FF", delay: 0.3 },
  { id: "db", x: 200, y: 100, icon: Database, label: "Update DB", color: "#6C47FF", delay: 0.6 },
  { id: "notify", x: 350, y: 50, icon: Bell, label: "Notify Team", color: "#FF47A3", delay: 0.9 },
  { id: "analytics", x: 350, y: 130, icon: BarChart3, label: "Log Event", color: "#00D4FF", delay: 1.2 },
  { id: "crm", x: 500, y: 80, icon: Users, label: "Update CRM", color: "#6C47FF", delay: 1.5 },
];

const connections = [
  { from: "trigger", to: "email" },
  { from: "trigger", to: "db" },
  { from: "email", to: "notify" },
  { from: "db", to: "analytics" },
  { from: "notify", to: "crm" },
  { from: "analytics", to: "crm" },
];

function getNodeCenter(id: string): { x: number; y: number } {
  const n = nodes.find((n) => n.id === id);
  if (!n) return { x: 0, y: 0 };
  return { x: n.x + 30, y: n.y + 30 };
}

export function WorkflowDiagram() {
  const [animated, setAnimated] = useState(false);
  const [activeNode, setActiveNode] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(true), 300);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!animated) return;
    let i = 0;
    const ids = nodes.map((n) => n.id);
    const interval = setInterval(() => {
      setActiveNode(ids[i % ids.length]);
      i++;
    }, 800);
    return () => clearInterval(interval);
  }, [animated]);

  return (
    <div className="relative w-full max-w-lg">
      <div className="relative bg-white/[0.03] border border-white/[0.08] rounded-2xl p-6 shadow-glow-violet">
        {/* Header bar */}
        <div className="flex items-center gap-2 mb-4 pb-4 border-b border-white/[0.08]">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/60" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
            <div className="w-3 h-3 rounded-full bg-green-500/60" />
          </div>
          <span className="text-xs text-[#8B8BA7] ml-2 font-mono">nexus — workflow editor</span>
          <div className="ml-auto flex items-center gap-1.5">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-xs text-green-400 font-medium">Live</span>
          </div>
        </div>

        {/* SVG Canvas */}
        <div className="relative overflow-hidden rounded-xl bg-[#0A0A0F]/50" style={{ height: 220 }}>
          <svg
            width="100%"
            height="220"
            viewBox="0 0 580 180"
            className="absolute inset-0"
            aria-hidden="true"
          >
            {connections.map((conn, i) => {
              const from = getNodeCenter(conn.from);
              const to = getNodeCenter(conn.to);
              return (
                <g key={i}>
                  <line
                    x1={from.x} y1={from.y} x2={to.x} y2={to.y}
                    stroke="rgba(108,71,255,0.15)"
                    strokeWidth="1.5"
                  />
                  <line
                    x1={from.x} y1={from.y} x2={to.x} y2={to.y}
                    stroke="url(#lineGradient)"
                    strokeWidth="1.5"
                    strokeDasharray="6 4"
                    strokeDashoffset={animated ? 0 : 100}
                    style={{ transition: `stroke-dashoffset ${1 + i * 0.2}s ease-out` }}
                    opacity={animated ? 0.7 : 0}
                  />
                </g>
              );
            })}

            {animated && connections.map((conn, i) => {
              const from = getNodeCenter(conn.from);
              const to = getNodeCenter(conn.to);
              return (
                <circle key={`dot-${i}`} r="3" fill="#00D4FF" opacity="0.8">
                  <animateMotion
                    dur={`${1.5 + i * 0.3}s`}
                    repeatCount="indefinite"
                    begin={`${i * 0.4}s`}
                  >
                    <mpath>
                      <path d={`M${from.x},${from.y} L${to.x},${to.y}`} />
                    </mpath>
                  </animateMotion>
                </circle>
              );
            })}

            <defs>
              <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#6C47FF" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#00D4FF" stopOpacity="0.8" />
              </linearGradient>
            </defs>
          </svg>

          {nodes.map((node) => {
            const Icon = node.icon;
            const isActive = activeNode === node.id;
            return (
              <div
                key={node.id}
                className="absolute flex flex-col items-center gap-1 cursor-pointer"
                style={{
                  left: node.x,
                  top: node.y,
                  opacity: animated ? 1 : 0,
                  transform: animated ? "scale(1)" : "scale(0.8)",
                  transition: `all 0.4s ease ${node.delay}s`,
                }}
              >
                <div
                  className="w-[60px] h-[60px] rounded-xl flex items-center justify-center transition-all duration-300"
                  style={{
                    background: isActive
                      ? `linear-gradient(135deg, ${node.color}33, ${node.color}22)`
                      : "rgba(255,255,255,0.04)",
                    border: `1px solid ${isActive ? node.color + "66" : "rgba(255,255,255,0.08)"}`,
                    boxShadow: isActive ? `0 0 20px ${node.color}44` : "none",
                  }}
                >
                  <Icon
                    className="w-5 h-5 transition-colors duration-300"
                    style={{ color: isActive ? node.color : "#8B8BA7" }}
                  />
                </div>
                <span className="text-[10px] text-[#8B8BA7] font-medium whitespace-nowrap">
                  {node.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Stats bar */}
        <div className="mt-4 grid grid-cols-3 gap-3">
          {[
            { label: "Workflows Active", value: "23" },
            { label: "Tasks Today", value: "14,382" },
            { label: "Success Rate", value: "99.8%" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-[#0A0A0F]/60 rounded-xl p-3 border border-white/[0.06] text-center"
            >
              <div className="text-white font-bold text-lg">{stat.value}</div>
              <div className="text-[#8B8BA7] text-[10px]">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating badge */}
      <div className="absolute -top-4 -right-4 bg-white/[0.03] border border-cyan-500/20 rounded-xl px-4 py-2.5 shadow-glow-cyan animate-float">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
          <span className="text-xs text-cyan-300 font-semibold">Workflow just ran</span>
        </div>
        <div className="text-xs text-[#8B8BA7] mt-0.5">4,821 tasks completed</div>
      </div>
    </div>
  );
}
