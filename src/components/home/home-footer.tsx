"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  footerCompanyLinks,
  footerLegalLinks,
  footerResourceLinks,
  socialLinks,
} from "@/content/navigation";

export function HomeFooter() {
  const pathname = usePathname();

  return (
    <footer className="footer-footer footer-visible" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div className="footer-pattern" aria-hidden>
        <Image src="/svg/hero-pattern.svg" alt="" fill className="object-cover" />
      </div>
      <div className="footer-container">
        <div className="footer-topSection">
          <div className="footer-brand">
            <div className="footer-logoWrapper">
              <Image src="/svg/logo.svg" alt="Fitrah Academy Logo" width={24} height={32} />
              <h3 className="footer-logoText">Fitrah</h3>
            </div>
            <p className="footer-description">
              Empowering the next generation with interactive Islamic education that
              nurtures the mind and soul.
            </p>
          </div>
          <div className="footer-linksContainer">
            <div className="footer-linkGroup">
              <b className="footer-groupTitle">Company</b>
              <ul className="footer-linkList">
                {footerCompanyLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={
                        pathname === link.href
                          ? "footer-link footer-activeLink"
                          : "footer-link"
                      }
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="footer-linkGroup">
              <b className="footer-groupTitle">Resources</b>
              <ul className="footer-linkList">
                {footerResourceLinks.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="footer-link">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="footer-linkGroup">
              <b className="footer-groupTitle">Legal</b>
              <ul className="footer-linkList">
                {footerLegalLinks.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="footer-link">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="footer-divider" aria-hidden />
        <div className="footer-bottomSection">
          <p className="footer-copyright">© 2024 Fitrah Education. All rights reserved.</p>
          <div className="footer-socialIcons">
            {socialLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                className="footer-socialLink"
              >
                <Image src={item.icon} alt="" width={20} height={20} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}