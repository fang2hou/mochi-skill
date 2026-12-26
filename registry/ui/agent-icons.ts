import { createLucideIcon } from "lucide-react";

// The signs of an agent and of what it does, on Lucide's grid and with its stroke, so `Icon` draws them like any other.
// The body is the outline of `voice-face`.

export const AgentIcon = createLucideIcon("agent", [
  [
    "path",
    {
      key: "body",
      d: "M12 4.75C17.58 4.75 22 9.5 22 14.36S18.96 19.25 12 19.25 2 17.2 2 14.36 6.42 4.75 12 4.75Z",
    },
  ],
  ["path", { key: "eyes", d: "M9 11.75v1.5M15 11.75v1.5" }],
]);

// As heavy as the solid marks of products it stands among, for any other agent.
export const AgentFilledIcon = createLucideIcon("agent-filled", [
  [
    "path",
    {
      key: "body",
      fill: "currentColor",
      fillRule: "evenodd",
      stroke: "none",
      d: "M12 3.8C18.28 3.8 23.25 9.17 23.25 14.66S19.83 20.2 12 20.2.75 17.88.75 14.66 5.72 3.8 12 3.8ZM8.75 10.6a1.4 1.4 0 0 0-1.4 1.4v1.4a1.4 1.4 0 0 0 2.8 0V12a1.4 1.4 0 0 0-1.4-1.4ZM15.25 10.6a1.4 1.4 0 0 0-1.4 1.4v1.4a1.4 1.4 0 0 0 2.8 0V12a1.4 1.4 0 0 0-1.4-1.4Z",
    },
  ],
]);

export const SubAgentIcon = createLucideIcon("sub-agent", [
  [
    "path",
    {
      key: "body",
      d: "M15.25 10C19.02 10 22 13.44 22 16.96S19.95 20.5 15.25 20.5 8.5 19.01 8.5 16.96 11.48 10 15.25 10Z",
    },
  ],
  ["path", { key: "eyes", d: "M13.25 15v1M17.25 15v1" }],
  [
    "path",
    {
      key: "sender",
      d: "M4.9 16C3 15.3 2 14.1 2 12 2 7.6 6 3.5 10.9 3.5 13.8 3.5 16.2 4.6 17.9 6.5",
    },
  ],
]);

export const ThinkingIcon = createLucideIcon("thinking", [
  [
    "path",
    {
      key: "body",
      d: "M11 8C16.02 8 20 12.26 20 16.61S17.26 21 11 21 2 19.16 2 16.61 5.98 8 11 8Z",
    },
  ],
  ["path", { key: "eyes", d: "M9 12.75v1.5M15 12.75v1.5" }],
  ["path", { key: "thought", d: "M17.2 5.2h.01" }],
  ["circle", { key: "rising", cx: "20.7", cy: "2.8", r: ".9" }],
]);

export const VoiceIcon = createLucideIcon("voice", [
  [
    "path",
    {
      key: "waves",
      d: "M3 11.5V16M7.5 7v10.5M12 5v13.5M16.5 7v10.5M21 11.5V16",
    },
  ],
]);
