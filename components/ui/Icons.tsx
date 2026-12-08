const p = { className: "icon", viewBox: "0 0 48 48", "aria-hidden": true } as const;
export const icons: Record<string, React.ReactNode> = {
  "corporate-website-development": <svg {...p}><rect x="5" y="9" width="38" height="30" /><path d="M5 17h38M11 13h.01M16 13h.01M12 25h14M12 31h9M31 24h7v9h-7z" /></svg>,
  "e-commerce-development": <svg {...p}><path d="M6 8h6l5 22h20l4-15H14" /><circle cx="19" cy="38" r="2.5" /><circle cx="35" cy="38" r="2.5" /></svg>,
  "custom-web-applications": <svg {...p}><path d="M24 5 41 14v20L24 43 7 34V14z" /><path d="M24 24 41 14M24 24 7 14M24 24v19" /></svg>,
  "business-automation": <svg {...p}><circle cx="24" cy="24" r="7" /><path d="M24 5v7M24 36v7M5 24h7M36 24h7M10.5 10.5l5 5M32.5 32.5l5 5M37.5 10.5l-5 5M15.5 32.5l-5 5" /></svg>,
  "api-systems-integration": <svg {...p}><rect x="4" y="17" width="12" height="14" /><rect x="32" y="17" width="12" height="14" /><path d="M16 21h16M16 27h16M28 17l4 4-4 4" /></svg>,
  "website-maintenance-optimization": <svg {...p}><path d="M6 36 18 24l6 6 18-18M32 12h10v10" /><path d="M6 42h36" /></svg>,
};
