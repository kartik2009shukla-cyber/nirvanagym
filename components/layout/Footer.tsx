"use client";

import Link from "next/link";

const footerLinks = {
  Programs: [
    { label: "Elite Power", href: "#programs" },
    { label: "Flow State", href: "#programs" },
    { label: "Apex Endurance", href: "#programs" },
  ],
  Company: [
    { label: "Our Story", href: "#philosophy" },
    { label: "Facilities", href: "#facilities" },
    { label: "Community", href: "#community" },
  ],
  Connect: [
    { label: "Instagram", href: "#" },
    { label: "Twitter / X", href: "#" },
    { label: "YouTube", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-surface-container-lowest border-t border-white/5 relative overflow-hidden">
      {/* Ambient gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="max-w-[1280px] mx-auto px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <h3 className="font-headline text-[36px] tracking-[0.06em] text-primary mb-4 text-glow-primary">
              NIRVANA
            </h3>
            <p className="font-body text-sm text-on-surface-variant leading-relaxed max-w-xs mb-6">
              The apex of high-end performance. Elevate your physical and mental
              state in our ultra-luxury ecosystem.
            </p>
            {/* Social icons */}
            <div className="flex gap-3">
              {["Instagram", "X", "YouTube"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-10 h-10 rounded-md border border-white/10 flex items-center justify-center
                    hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 group"
                  aria-label={social}
                >
                  <span className="font-body text-xs text-on-surface-variant group-hover:text-primary transition-colors">
                    {social[0]}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Link Groups */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h4 className="font-body text-xs font-semibold tracking-[0.2em] text-on-surface uppercase mb-6">
                {group}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="font-body text-sm text-on-surface-variant hover:text-primary transition-colors duration-300 hover:translate-x-1 inline-block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="mt-16 pt-8 border-t border-white/5">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <h4 className="font-headline text-[20px] tracking-[0.04em] mb-1">
                STAY IN THE LOOP
              </h4>
              <p className="font-body text-xs text-on-surface-variant">
                Get exclusive content, early access to events, and performance tips.
              </p>
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <input
                type="email"
                placeholder="your@email.com"
                className="bg-surface-container border border-white/10 rounded-sm px-4 py-3
                  font-body text-sm text-on-surface placeholder:text-on-surface-variant/40
                  focus:border-primary/50 focus:outline-none transition-colors duration-300
                  w-full md:w-[280px]"
              />
              <button className="bg-primary text-on-primary font-headline tracking-[0.05em] text-sm px-6 py-3 rounded-sm hover:shadow-[0_0_20px_0px_rgba(208,188,255,0.3)] transition-shadow duration-300 whitespace-nowrap cursor-pointer">
                SUBSCRIBE
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-body text-xs text-on-surface-variant/60">
            © {new Date().getFullYear()} NIRVANA Prestige Performance. All
            rights reserved.
          </p>
          <div className="flex gap-6">
            <Link
              href="#"
              className="font-body text-xs text-on-surface-variant/60 hover:text-primary transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              className="font-body text-xs text-on-surface-variant/60 hover:text-primary transition-colors"
            >
              Terms of Service
            </Link>
            <Link
              href="#"
              className="font-body text-xs text-on-surface-variant/60 hover:text-primary transition-colors"
            >
              Cookie Settings
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
