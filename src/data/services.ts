import { ServiceItem } from "@/types";

export const SERVICES: ServiceItem[] = [
  {
    id: "home-internet",
    title: "Home Internet",
    shortDesc: "Bufferless streaming, smart-home connectivity, and seamless video calls for the entire family.",
    fullDesc:
      "Engineered specifically for busy modern households with simultaneous 4K streams, multiple smartphones, smart TVs, and uninterrupted Zoom classroom sessions.",
    badge: "Residential Fiber",
    iconName: "Home",
    accentColor: "blue",
    features: [
      "Buffer-free 4K & Full HD Streaming",
      "Online Classes, Zoom & Google Meet",
      "Seamless Social Media & Browsing",
      "Multi-Device Home Wi-Fi Coverage",
      "Parental Controls & Content Security",
      "BDIX Ultra-Speed Content Routing",
    ],
    sla: "99.8% Uptime Guarantee with Same-Day Support",
  },
  {
    id: "gaming-internet",
    title: "Gaming Internet",
    shortDesc: "Ultra-low latency, jitter-free dedicated routes, and zero packet loss for serious esports and streaming.",
    fullDesc:
      "Direct international routing to Singapore, India, and Frankfurt gaming servers. Optimized for Valorant, CS2, Dota 2, PUBG, and high-bitrate Twitch / YouTube live broadcasting.",
    badge: "Low-Ping Direct Route",
    iconName: "Gamepad2",
    accentColor: "cyan",
    features: [
      "Ultra-low latency to Southeast Asia gaming servers",
      "Zero packet loss optical fiber routing",
      "High-bitrate 1080p60 / 4K Live Twitch & YouTube Streaming",
      "Gigabit-speed game patch downloads",
      "Dedicated gamer DNS with anti-DDoS shielding",
      "Static IPv6 allocation included",
    ],
    sla: "< 25ms Ping Guarantee to Singapore Nodes",
  },
  {
    id: "business-internet",
    title: "Business Internet",
    shortDesc: "Enterprise-grade dedicated bandwidth, real static IP, and mission-critical 99.9% uptime SLA.",
    fullDesc:
      "Scalable corporate fiber solutions with redundant gateway rings, symmetric 1:1 CIR bandwidth, dedicated relationship managers, and 30-minute emergency response times.",
    badge: "Corporate & SME",
    iconName: "Building2",
    accentColor: "yellow",
    features: [
      "Symmetric 1:1 Dedicated Bandwidth (CIR)",
      "Multi-WAN Redundant Fiber Ring Infrastructure",
      "Multiple Real Static IPs included",
      "High-definition video conference priority (Teams, Zoom)",
      "24/7 Dedicated Network Operations Center (NOC) support",
      "Custom enterprise firewalls and cloud VPN tunnels",
    ],
    sla: "99.95% Network Availability SLA",
  },
];
