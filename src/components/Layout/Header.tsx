"use client";

import React, { useRef, useEffect } from "react";
import { ExternalLink, ChevronDown } from "lucide-react";
import BlurIn from "../ui/blur-in";
import { prefersReducedMotion } from "@/lib/motion";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";

interface NavItem {
  label: string;
  href: string;
  isExternal?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/#home" },
  { label: "Stacks", href: "/#stacks" },
  { label: "Experiences", href: "/#experiences" },
  { label: "Projects", href: "/#projects" },
  { label: "Contact", href: "/#contact" },
];

interface NavContentProps {
  onLinkClick: (e: React.MouseEvent<HTMLAnchorElement>, href: string, isExternal?: boolean) => void;
}

const NavContent: React.FC<NavContentProps> = ({ onLinkClick }) => {
  return (
    <>
      {NAV_ITEMS.map(item => (
        <li key={item.href}>
          <a
            href={item.href}
            onClick={e => onLinkClick(e, item.href, item.isExternal)}
            target={item.isExternal ? "_blank" : undefined}
            rel={item.isExternal ? "noopener noreferrer" : undefined}
            className="tw-inline-flex tw-items-center tw-gap-1.5 !tw-rounded-sm tw-px-4 tw-py-2 tw-transition hover:!tw-bg-transparent hover:tw-text-primary-500 focus:!tw-bg-transparent focus:!tw-text-primary-300 focus:!tw-outline-current"
          >
            <BlurIn word={item.label} />
            {item.isExternal && <ExternalLink className="tw-h-3.5 tw-w-3.5" />}
          </a>
        </li>
      ))}
    </>
  );
};

const Header: React.FC = () => {
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const desktopDetailsRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (detailsRef.current && !detailsRef.current.contains(target)) {
        detailsRef.current.removeAttribute("open");
      }
      if (desktopDetailsRef.current && !desktopDetailsRef.current.contains(target)) {
        desktopDetailsRef.current.removeAttribute("open");
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    isExternal?: boolean,
  ) => {
    if (isExternal) {
      detailsRef.current?.removeAttribute("open");
      desktopDetailsRef.current?.removeAttribute("open");
      return;
    }

    detailsRef.current?.removeAttribute("open");
    desktopDetailsRef.current?.removeAttribute("open");

    // on other pages there is nothing to scroll to, so the link opens the home page
    const element = document.getElementById(href.replace("/#", ""));
    if (element) {
      e.preventDefault();
      element.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
    }
  };

  return (
    <header className="glass-bg-primary tw-fixed tw-z-10 tw-flex tw-w-full tw-justify-center tw-border-b tw-border-primary-800 tw-bg-opacity-75 tw-px-6 tw-py-3 sm:tw-px-12 lg:tw-px-24">
      <div className="tw-mr-auto tw-flex tw-items-center">
        <p className="tw-select-none tw-py-2 tw-font-semibold tw-text-primary-100">
          <BlurIn word="M Aryo Muzakki" />
        </p>
      </div>
      <nav className="tw-my-auto tw-text-primary-100">
        <ul className="tw-hidden tw-items-center tw-justify-center md:tw-flex lg:tw-gap-x-4">
          <NavContent onLinkClick={handleLinkClick} />
          <li className="tw-du-dropdown tw-du-dropdown-end">
            <details
              ref={desktopDetailsRef}
              className="tw-group"
            >
              <summary className="tw-inline-flex tw-cursor-pointer tw-list-none tw-items-center tw-gap-1.5 !tw-rounded-sm tw-px-4 tw-py-2 tw-transition after:tw-content-none hover:!tw-bg-transparent hover:tw-text-primary-500 focus:!tw-bg-transparent focus:!tw-text-primary-300 focus:!tw-outline-current [&::-webkit-details-marker]:tw-hidden">
                <BlurIn word="WA Extensions" />
                <ChevronDown className="tw-h-3.5 tw-w-3.5 tw-transition-transform group-open:tw-rotate-180" />
              </summary>
              <ul className="glass-bg-primary tw-du-menu tw-du-dropdown-content tw-z-[20] tw-mt-2 tw-w-56 tw-overflow-hidden tw-rounded-lg tw-p-2 tw-shadow-lg">
                <li>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <a
                        href="https://pfwa.muzakki.id"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="tw-flex tw-w-full tw-items-center tw-justify-between !tw-rounded-sm hover:tw-text-primary-500"
                        onClick={() => desktopDetailsRef.current?.removeAttribute("open")}
                      >
                        <span>PFWA (Classic)</span>
                        <ExternalLink className="tw-h-3 tw-w-3" />
                      </a>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="tw-text-xs">Original Privacy Extension for WhatsApp™ Web</p>
                    </TooltipContent>
                  </Tooltip>
                </li>
                <li>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <a
                        href="https://blurwa.muzakki.id"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="tw-flex tw-w-full tw-items-center tw-justify-between !tw-rounded-sm hover:tw-text-primary-500"
                        onClick={() => desktopDetailsRef.current?.removeAttribute("open")}
                      >
                        <span>Blur WA (Modern)</span>
                        <ExternalLink className="tw-h-3 tw-w-3" />
                      </a>
                    </TooltipTrigger>
                    <TooltipContent side="bottom">
                      <p className="tw-text-xs">Modern Privacy for WhatsApp Web</p>
                    </TooltipContent>
                  </Tooltip>
                </li>
              </ul>
            </details>
          </li>
        </ul>
        <details
          ref={detailsRef}
          className="tw-du-dropdown tw-du-dropdown-end md:!tw-hidden"
        >
          <summary aria-label="Open navigation menu" className="tw-du-btn tw-du-btn-circle tw-du-btn-ghost tw-du-btn-sm tw-h-10 tw-w-10 hover:!tw-bg-transparent hover:tw-text-primary-500">
            {/* navigation-20-filled */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width={20}
              height={20}
              viewBox="0 0 20 20"
            >
              <path
                fill="currentColor"
                d="M2 4.75A.75.75 0 0 1 2.75 4h14.5a.75.75 0 0 1 0 1.5H2.75A.75.75 0 0 1 2 4.75m0 5A.75.75 0 0 1 2.75 9h14.5a.75.75 0 0 1 0 1.5H2.75A.75.75 0 0 1 2 9.75M2.75 14a.75.75 0 0 0 0 1.5h14.5a.75.75 0 0 0 0-1.5z"
              />
            </svg>
          </summary>
          <ul className="glass-bg-primary tw-du-menu tw-du-dropdown-content tw-z-[1] tw-mt-8 tw-w-52 tw-overflow-hidden tw-rounded-lg tw-p-2 tw-shadow">
            <NavContent onLinkClick={handleLinkClick} />
            <li>
              <details className="tw-w-full">
                <summary className="tw-inline-flex tw-w-full tw-items-center tw-justify-between !tw-rounded-sm tw-px-4 tw-py-2 tw-transition hover:!tw-bg-transparent hover:tw-text-primary-500 focus:!tw-bg-transparent focus:!tw-text-primary-300">
                  <BlurIn word="WA Extensions" />
                </summary>
                <ul className="tw-ml-4 tw-mt-1 tw-border-l tw-border-primary-800 tw-pl-2">
                  <li>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <a
                          href="https://pfwa.muzakki.id"
                          onClick={e => handleLinkClick(e, "https://pfwa.muzakki.id", true)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="tw-inline-flex tw-w-full tw-items-center tw-justify-between !tw-rounded-sm hover:tw-text-primary-500"
                        >
                          <span>PFWA (Classic)</span>
                          <ExternalLink className="tw-h-3 tw-w-3" />
                        </a>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p className="tw-text-xs">
                          Original Privacy Extension for WhatsApp™ Web
                        </p>
                      </TooltipContent>
                    </Tooltip>
                  </li>
                  <li>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <a
                          href="https://blurwa.muzakki.id"
                          onClick={e => handleLinkClick(e, "https://blurwa.muzakki.id", true)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="tw-inline-flex tw-w-full tw-items-center tw-justify-between !tw-rounded-sm hover:tw-text-primary-500"
                        >
                          <span>Blur WA (Modern)</span>
                          <ExternalLink className="tw-h-3 tw-w-3" />
                        </a>
                      </TooltipTrigger>
                      <TooltipContent side="bottom">
                        <p className="tw-text-xs">Modern Privacy for WhatsApp Web</p>
                      </TooltipContent>
                    </Tooltip>
                  </li>
                </ul>
              </details>
            </li>
          </ul>
        </details>
      </nav>
    </header>
  );
};

export default Header;
