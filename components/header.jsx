"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Products", href: "/products" },
  { name: "Manufacturing", href: "/manufacturing" },
  { name: "About", href: "/about" },
  { name: "Jobs", href: "/jobs" },
  { name: "Contact", href: "/contact" },
];

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const trigger = useRef(null);
  useEffect(() => {
    function close(event) {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    }
    if (open) document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [path, open]);

  return (
    <header className="pe-header">
      <div className="pe-wrap pe-bar">
        <Link href="/" aria-label="Power Electrode Ltd home" className="pe-brand" onClick={() => setOpen(false)}>
          <Image src="/images/power-electrode-logo.webp" alt="" width={54} height={54} priority />
          <span>Power<span>Electrode Ltd</span></span>
        </Link>
        <button className="pe-toggle" type="button" aria-expanded={open} aria-controls="site-nav"
          aria-label={open ? "Close menu" : "Open menu"} ref={trigger} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="site-nav" aria-label="Main navigation" data-open={open}>
          {navigation.map(({ name, href }) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}
              aria-current={path === href ? "page" : path.startsWith(href + "/") ? "location" : undefined}>
              {name}
            </Link>
          ))}
        </nav>
        <Link className="pe-btn pe-quote" href="/contact#enquiry" onClick={() => setOpen(false)}>
          Request a quote <ArrowUpRight size={18} />
        </Link>
      </div>
      {open && <button className="pe-scrim" tabIndex={-1} aria-label="Dismiss menu" onClick={() => setOpen(false)} />}
    </header>
  );
}
