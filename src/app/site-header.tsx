"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { scheduleHomeScrollFrame, subscribeHomeScrollFrame } from "./home-scroll-frame";
import { logoPath, primaryLinks, services, siteName } from "./site";
import styles from "./site-header.module.css";

const compactNavigation = "(width < 1200px)";

export default function SiteHeader() {
  const pathname = usePathname();
  const isServicePage = pathname === "/services" || pathname.startsWith("/services/");
  const usesServiceStyleHeader = isServicePage || pathname === "/about" || pathname === "/pricing" || pathname === "/contact";
  const usesHeroHeader = pathname === "/" || pathname === "/about" || pathname === "/pricing" || pathname === "/contact" || isServicePage;
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuToggle = useRef<HTMLButtonElement>(null);
  const servicesToggle = useRef<HTMLAnchorElement>(null);
  const drawerClose = useRef<HTMLButtonElement>(null);
  const suppressServiceFocus = useRef(false);

  useEffect(() => {
    const header = headerRef.current;
    if (pathname !== "/" || !header) return;

    const phone = window.matchMedia("(width < 768px)");
    let about: HTMLElement | null | undefined;

    const unsubscribe = subscribeHomeScrollFrame(() => {
      if (phone.matches && !about?.isConnected) {
        about = document.getElementById("home-about-title")?.closest("section");
      }
      const bounds = phone.matches ? about?.getBoundingClientRect() : undefined;
      const inView = Boolean(bounds && bounds.top <= header.getBoundingClientRect().bottom && bounds.bottom > 0);
      if (header.hasAttribute("data-about-in-view") !== inView) {
        return () => { header.toggleAttribute("data-about-in-view", inView); };
      }
    });
    phone.addEventListener("change", scheduleHomeScrollFrame);
    return () => {
      unsubscribe();
      phone.removeEventListener("change", scheduleHomeScrollFrame);
      header.removeAttribute("data-about-in-view");
    };
  }, [pathname]);

  useEffect(() => {
    if (!usesHeroHeader || !menuOpen) return;

    const compact = window.matchMedia(compactNavigation);
    function syncFocus() {
      if (compact.matches) drawerClose.current?.focus({ preventScroll: true });
      else menuToggle.current?.focus({ preventScroll: true });
    }

    if (compact.matches) syncFocus();
    compact.addEventListener("change", syncFocus);
    return () => compact.removeEventListener("change", syncFocus);
  }, [usesHeroHeader, menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
    setServicesOpen(false);
  }

  function dismissMenu() {
    menuToggle.current?.focus({ preventScroll: pathname === "/" });
    closeMenu();
  }

  return (
    <header ref={headerRef} data-homepage={pathname === "/" ? "" : undefined} data-services-page={usesServiceStyleHeader ? "" : undefined} data-service-detail={pathname.startsWith("/services/") ? "" : undefined} className={usesHeroHeader ? `${styles.header} ${styles.homeHeader} grid grid-cols-[minmax(0,116px)_minmax(0,1fr)_auto]` : styles.header}>
      <Link className={usesServiceStyleHeader ? `${styles.brand} ${styles.serviceBrand}` : styles.brand} href="/" onNavigate={closeMenu}>
        <Image
          src={usesServiceStyleHeader ? "/vouge-icon.png" : logoPath}
          alt={siteName}
          width={usesServiceStyleHeader ? 128 : 5850}
          height={usesServiceStyleHeader ? 128 : 1665}
          unoptimized
        />
      </Link>
      <div
        className={styles.controls}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) closeMenu();
        }}
        onKeyDown={(event) => {
          if (event.key !== "Escape") return;
          if (!servicesOpen && !menuOpen) return;
          event.preventDefault();
          if (servicesOpen) {
            setServicesOpen(false);
            if (document.activeElement !== servicesToggle.current) {
              suppressServiceFocus.current = true;
              servicesToggle.current?.focus();
            }
          } else {
            dismissMenu();
          }
        }}
      >
        <Link className={`${styles.cta} ${styles.compactCta}`} href="/contact" onNavigate={closeMenu}>
          <span>Get started</span>
        </Link>
        <button
          className={styles.menuToggle}
          type="button"
          ref={menuToggle}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => {
            if (menuOpen) closeMenu();
            else setMenuOpen(true);
          }}
        >
          <span aria-hidden="true" />
        </button>
        <Link className={`${styles.cta} ${styles.wideCta}`} href="/contact" onNavigate={closeMenu}>
          <span>Get started</span>
        </Link>
        {usesHeroHeader && (
          <div
            className={styles.backdrop}
            data-open={menuOpen}
            aria-hidden="true"
            onPointerDown={(event) => event.preventDefault()}
            onClick={dismissMenu}
          />
        )}
        <nav
          id="primary-navigation"
          className={styles.navigation}
          aria-label="Primary"
          hidden={!usesHeroHeader && !menuOpen}
          inert={usesHeroHeader && !menuOpen}
          aria-hidden={usesHeroHeader && !menuOpen ? true : undefined}
          data-open={menuOpen}
          onKeyDown={(event) => {
            if (event.key !== "Tab" || !usesHeroHeader || !menuOpen || !window.matchMedia(compactNavigation).matches) return;

            const first = drawerClose.current;
            const links = event.currentTarget.querySelectorAll<HTMLAnchorElement>("a[href]");
            const last = links[links.length - 1];
            const boundary = event.shiftKey ? first : last;
            const next = event.shiftKey ? last : first;

            if (event.target === boundary && next) {
              event.preventDefault();
              next.focus();
            }
          }}
        >
          {usesHeroHeader && (
            <div className={styles.drawerHeader}>
              <Image
                src={usesServiceStyleHeader ? "/vouge-icon.png" : logoPath}
                alt=""
                width={usesServiceStyleHeader ? 128 : 5850}
                height={usesServiceStyleHeader ? 128 : 1665}
                unoptimized
              />
              <button
                className={styles.menuToggle}
                ref={drawerClose}
                type="button"
                aria-label="Close navigation panel"
                onClick={dismissMenu}
              >
                <span className={styles.closeIcon} aria-hidden="true" />
              </button>
            </div>
          )}
          <ul className={styles.links}>
            {primaryLinks.map(({ label, href }) => (
              <li
                className={styles.item}
                key={href}
                onMouseEnter={href === "/services" ? () => {
                  if (window.matchMedia("(hover: hover)").matches) setServicesOpen(true);
                } : undefined}
                onMouseLeave={href === "/services" ? () => {
                  if (window.matchMedia("(hover: hover)").matches) setServicesOpen(false);
                } : undefined}
                onBlur={href === "/services" ? (event) => {
                  const nextTarget = event.relatedTarget;
                  if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) setServicesOpen(false);
                } : undefined}
              >
                {href === "/services" ? (
                  <>
                    <Link
                      className={styles.servicesToggle}
                      href="/services"
                      ref={servicesToggle}
                      aria-current={pathname.startsWith("/services") ? "page" : undefined}
                      aria-expanded={servicesOpen}
                      aria-controls="service-navigation"
                      onNavigate={closeMenu}
                      onFocus={(event) => {
                        if (!event.currentTarget.matches(":focus-visible")) return;
                        if (suppressServiceFocus.current) {
                          suppressServiceFocus.current = false;
                          return;
                        }
                        setServicesOpen(true);
                      }}
                      onClick={(event) => {
                        if (!window.matchMedia("(hover: none)").matches || servicesOpen) return;
                        event.preventDefault();
                        setServicesOpen(true);
                      }}
                    >
                      <span className={styles.servicesLabel}>Services</span>
                      <span className={styles.servicesArrow} aria-hidden="true" />
                    </Link>
                    <ul id="service-navigation" className={styles.services} hidden={!servicesOpen}>
                      {services.filter(({ id }) => id !== "web-development").map(({ id, label }) => {
                        const serviceHref = `/services/${id}`;
                        const menuLabel = id === "web-design" ? "Web Design & Development" : label;
                        return (
                          <li key={id}>
                            <Link href={serviceHref} aria-current={pathname === serviceHref ? "page" : undefined} onNavigate={closeMenu}>
                              <span>{menuLabel}</span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </>
                ) : (
                  <Link
                    href={href}
                    aria-current={pathname === href ? "page" : undefined}
                    onNavigate={closeMenu}
                  >
                    {label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
