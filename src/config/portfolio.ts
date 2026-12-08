type Project = {
  name: string;
  summary: string;
  notes: string;
  liveUrl?: string;
  sourceUrl: string;
  image?: { src: string; alt: string; width: number; height: number };
};

export const portfolio = {
  name: "albusrin-dev",
  headline: "AI agents with visible decisions.",
  introduction: "I build AI-agent interfaces that show what the agent proposes, when it needs approval, and what happened after a decision.",
  github: "https://github.com/albusrin-dev",
  source: "https://github.com/albusrin-dev/developer-portfolio",
  projects: [
    {
      name: "Config-Driven AI Agent",
      summary: "Review a proposed edit to a sample document, approve or deny it, and inspect the activity trace.",
      notes: "Python · FastAPI · YAML profiles · Tool approval",
      liveUrl: "https://config-driven-agent-demo.vercel.app",
      sourceUrl: "https://github.com/albusrin-dev/config-driven-ai-agent",
      image: {
        src: "/approval.png",
        alt: "The guided demo shows the proposed edit, Approve and Deny buttons, and an activity trace waiting for approval.",
        width: 1000,
        height: 860,
      },
    },
    {
      name: "JARVIS Desktop Assistant",
      summary: "A Windows voice assistant built on Akrom Rustamov’s JARVIS. An animated curtain opens when the assistant wakes and closes when it goes back to sleep.",
      notes: "Python · PyQt6 · Wake-word detection",
      sourceUrl: "https://github.com/albusrin-dev/JARVIS",
    },
    {
      name: "JARVIS Ultron",
      summary: "Try three suggested prompts in a browser demo that reuses the assistant’s scripted responder.",
      notes: "Python · FastAPI · Assistant interface",
      liveUrl: "https://jarvis-ultron-demo.vercel.app",
      sourceUrl: "https://github.com/albusrin-dev/jarvis-ultron",
    },
    {
      name: "Home OS",
      summary: "Explore a personal dashboard with live weather, a clock, and switchable palettes. Hermes chat requires a locally connected agent.",
      notes: "JavaScript · Open-Meteo · Hermes integration",
      liveUrl: "https://home-os-rouge-eta.vercel.app",
      sourceUrl: "https://github.com/albusrin-dev/home-os",
    },
  ] satisfies Project[] as Project[],
};
