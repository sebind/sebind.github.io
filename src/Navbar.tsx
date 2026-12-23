import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { cn } from './lib/utils';

interface SubmenuItem {
  id: string;
  label: React.ReactNode;
  href: string;
}

interface SubmenuSection {
  id: string;
  title: string;
  items: SubmenuItem[];
}

const teachingSections: SubmenuSection[] = [
  {
    id: 'courses',
    title: 'Courses',
    items: [
      {
        id: 'basics-of-electronics',
        label: 'Basics of Electronics',
        href: 'https://sebind.github.io/teaching/electronics/',
      },
      {
        id: 'physics',
        label: 'Physics',
        href: 'https://sebind.github.io/teaching/physics/',
      },
    ],
  },
  {
    id: 'workshops',
    title: 'Workshops',
    items: [
      {
        id: 'd3mat-workshop',
        label: (
          <>
            D<sup className="text-[0.7em] leading-none">3</sup>Mat Workshop
          </>
        ),
        href: 'https://d3mat-ws.github.io/',
      },
    ],
  },
];

const digitalLabSections: SubmenuSection[] = [
  {
    id: 'tutorials',
    title: 'Tutorials',
    items: [
      {
        id: 'qe-tutorial',
        label: 'QE tutorial',
        href: 'https://sebind.github.io/abinitio/',
      },
    ],
  },
  {
    id: 'apps',
    title: 'Apps',
    items: [
      {
        id: 'aisa',
        label: 'aiSA',
        href: 'https://sebind.github.io/aiSA/',
      },
      {
        id: 'diffracta',
        label: 'diffracta',
        href: 'https://sebind.github.io/diffracta/',
      },
      {
        id: 'seal4qe',
        label: 'seal4qe',
        href: 'https://sebind.github.io/seal4qe/',
      },
    ],
  },
];

function DesktopNavDropdown({
  label,
  sections,
  pathname,
}: {
  label: string;
  sections: SubmenuSection[];
  pathname: string;
}) {
  const [isOpen, setIsOpen] = React.useState(false);
  const rawId = React.useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const popoverId = `nav-submenu-${rawId}`;
  const anchorName = `--nav-anchor-${rawId}`;

  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const popoverRef = React.useRef<HTMLDivElement>(null);

  const positionPopoverFallback = React.useCallback(() => {
    if (typeof window === 'undefined') return;
    if (window.CSS?.supports?.('position-area', 'block-end')) return;

    const trigger = triggerRef.current;
    const popover = popoverRef.current;
    if (!trigger || !popover) return;

    const triggerRect = trigger.getBoundingClientRect();
    const popoverRect = popover.getBoundingClientRect();
    const gap = 10;
    const margin = 12;

    let top = triggerRect.bottom + gap;
    if (top + popoverRect.height > window.innerHeight - margin) {
      top = Math.max(margin, triggerRect.top - popoverRect.height - gap);
    }

    let left = triggerRect.left;
    if (left + popoverRect.width > window.innerWidth - margin) {
      left = Math.max(margin, window.innerWidth - popoverRect.width - margin);
    }
    left = Math.max(margin, left);

    popover.style.top = `${Math.round(top)}px`;
    popover.style.left = `${Math.round(left)}px`;
  }, []);

  const closePopover = React.useCallback(() => {
    const popover = popoverRef.current;
    if (!popover) return;
    if (popover.matches(':popover-open')) {
      popover.hidePopover();
    }
  }, []);

  React.useEffect(() => {
    const popover = popoverRef.current;
    if (!popover) return;

    const handleToggle = (event: Event) => {
      const nextOpen = (event as ToggleEvent).newState === 'open';
      setIsOpen(nextOpen);
      if (nextOpen) {
        requestAnimationFrame(positionPopoverFallback);
      }
    };

    popover.addEventListener('toggle', handleToggle);
    return () => {
      popover.removeEventListener('toggle', handleToggle);
    };
  }, [positionPopoverFallback]);

  React.useEffect(() => {
    if (!isOpen) return;

    const handleFocusIn = (event: FocusEvent) => {
      const target = event.target as Node | null;
      if (!target) return;
      if (
        triggerRef.current?.contains(target) ||
        popoverRef.current?.contains(target)
      ) {
        return;
      }
      closePopover();
    };

    const handleViewportChange = () => {
      positionPopoverFallback();
    };

    document.addEventListener('focusin', handleFocusIn);
    window.addEventListener('resize', handleViewportChange);
    window.addEventListener('scroll', handleViewportChange, { passive: true });
    return () => {
      document.removeEventListener('focusin', handleFocusIn);
      window.removeEventListener('resize', handleViewportChange);
      window.removeEventListener('scroll', handleViewportChange);
    };
  }, [isOpen, closePopover, positionPopoverFallback]);

  React.useEffect(() => {
    closePopover();
  }, [pathname, closePopover]);

  return (
    <li className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={popoverId}
        popoverTarget={popoverId}
        popoverTargetAction="toggle"
        style={{ anchorName } as React.CSSProperties}
        className={cn(
          'inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-md px-1.5 py-1 text-[0.92rem] xl:text-[1.04rem] font-medium transition-colors hover:text-[#0f4c5c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0f4c5c]',
          isOpen ? 'bg-[#0f4c5c]/8 text-[#0f4c5c]' : 'text-[#2c4c54]'
        )}
      >
        <span>{label}</span>
        <ChevronDown
          aria-hidden="true"
          className={cn(
            'h-4 w-4 transition-transform duration-150',
            isOpen && 'rotate-180'
          )}
        />
      </button>

      <div
        ref={popoverRef}
        id={popoverId}
        {...({ popover: 'auto' } as Record<string, string>)}
        style={{ positionAnchor: anchorName } as React.CSSProperties}
        className="nav-popover w-max min-w-[8rem] rounded-xl border border-[#0f4c5c]/15 bg-[#fffdf9] p-1.5 text-[#09323c] shadow-xl shadow-[#09323c]/10"
      >
        {sections.map((section, sIdx) => {
          const sectionLabelId = `${popoverId}-${section.id}`;
          return (
            <React.Fragment key={section.id}>
              {sIdx > 0 && (
                <hr aria-hidden="true" className="my-1 border-[#0f4c5c]/10" />
              )}
              <div className="p-1">
                <p
                  id={sectionLabelId}
                  className="font-display px-2.5 pb-1 pt-0.5 text-[9px] font-bold uppercase tracking-[0.16em] text-[#4f6d75]"
                >
                  {section.title}
                </p>
                <ul aria-labelledby={sectionLabelId} className="space-y-0.5">
                  {section.items.map((item) => (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={closePopover}
                        className="flex min-h-9 items-center whitespace-nowrap rounded-lg px-2.5 py-1.5 text-sm font-medium text-[#09323c] transition-colors hover:bg-[#0f4c5c]/8 hover:text-[#0f4c5c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f4c5c]"
                      >
                        <span>{item.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </li>
  );
}

function MobileNavDropdown({
  label,
  sections,
  isOpen,
  onToggle,
  onNavigate,
}: {
  label: string;
  sections: SubmenuSection[];
  isOpen: boolean;
  onToggle: () => void;
  onNavigate: () => void;
}) {
  const rawId = React.useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const panelId = `mobile-submenu-${rawId}`;

  return (
    <li>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={onToggle}
        className="flex w-full cursor-pointer items-center justify-between py-1 text-sm font-medium text-[#2c4c54] hover:text-[#0f4c5c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f4c5c]"
      >
        <span>{label}</span>
        <ChevronDown
          aria-hidden="true"
          className={cn(
            'h-4 w-4 transition-transform duration-150',
            isOpen && 'rotate-180'
          )}
        />
      </button>
      <div
        id={panelId}
        hidden={!isOpen}
        className="mt-2 ml-3 space-y-3 border-l-2 border-[#0f4c5c]/15 pl-4"
      >
        {sections.map((section) => {
          const sectionLabelId = `${panelId}-${section.id}`;
          return (
            <div key={section.id}>
              <p
                id={sectionLabelId}
                className="font-display mb-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[#4f6d75]"
              >
                {section.title}
              </p>
              <ul aria-labelledby={sectionLabelId} className="space-y-1">
                {section.items.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={onNavigate}
                      className="flex min-h-9 items-center rounded-md px-1 text-sm text-[#09323c] hover:text-[#0f4c5c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f4c5c]"
                    >
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </li>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [isMobileTeachingOpen, setIsMobileTeachingOpen] = React.useState(false);
  const [isMobileDigitalLabOpen, setIsMobileDigitalLabOpen] = React.useState(false);
  const location = useLocation();

  const primaryLinksStart = [
    { name: 'Home', path: '/' },
    { name: 'Publications', path: '/publications' },
    { name: 'Projects', path: '/projects' },
  ];

  const primaryLinksEnd = [
    { name: 'Contact', path: '/contact' },
    { name: 'Blog', path: '/blog' },
  ];

  // Conditionally load Popover polyfill only in browsers lacking native support
  React.useEffect(() => {
    if (typeof window === 'undefined' || typeof HTMLElement === 'undefined') return;
    if (!Object.hasOwn(HTMLElement.prototype, 'popover')) {
      void import('@oddbird/popover-polyfill');
    }
  }, []);

  React.useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  React.useEffect(() => {
    setIsOpen(false);
    setIsMobileTeachingOpen(false);
    setIsMobileDigitalLabOpen(false);
  }, [location.pathname]);

  const closeMobileMenu = React.useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#0f4c5c]/15 bg-[#faf7f0]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 sm:py-4 xl:px-12">
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2.5 sm:gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0f4c5c]"
        >
          <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg bg-[#36454F] text-[#faf7f0]">
            <picture>
              <source type="image/webp" srcSet="/image/pageicon.webp" />
              <img
                src="/image/pageicon.png"
                alt="Sebin Devasia monogram"
                width={28}
                height={28}
                decoding="async"
                className="h-6 w-6 sm:h-7 sm:w-7 object-contain"
              />
            </picture>
          </div>
          <span className="font-display whitespace-nowrap text-lg sm:text-xl font-bold tracking-tight text-[#09323c]">
            Sebin <span className="text-[#0f4c5c]">Devasia</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-3 xl:gap-6">
            {primaryLinksStart.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  aria-current={location.pathname === link.path ? 'page' : undefined}
                  className={cn(
                    'whitespace-nowrap rounded-md px-1 py-1 text-[0.92rem] xl:text-[1.04rem] font-medium transition-colors hover:text-[#0f4c5c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0f4c5c]',
                    location.pathname === link.path
                      ? 'text-[#0f4c5c] font-bold'
                      : 'text-[#2c4c54]'
                  )}
                >
                  {link.name}
                </Link>
              </li>
            ))}

            <DesktopNavDropdown
              label="Teaching"
              sections={teachingSections}
              pathname={location.pathname}
            />

            <li>
              <Link
                to="/education"
                aria-current={location.pathname === '/education' ? 'page' : undefined}
                className={cn(
                  'whitespace-nowrap rounded-md px-1 py-1 text-[0.92rem] xl:text-[1.04rem] font-medium transition-colors hover:text-[#0f4c5c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0f4c5c]',
                  location.pathname === '/education'
                    ? 'text-[#0f4c5c] font-bold'
                    : 'text-[#2c4c54]'
                )}
              >
                Education
              </Link>
            </li>

            <DesktopNavDropdown
              label="Digital Lab"
              sections={digitalLabSections}
              pathname={location.pathname}
            />

            {primaryLinksEnd.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  aria-current={location.pathname === link.path ? 'page' : undefined}
                  className={cn(
                    'whitespace-nowrap rounded-md px-1 py-1 text-[0.92rem] xl:text-[1.04rem] font-medium transition-colors hover:text-[#0f4c5c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0f4c5c]',
                    location.pathname === link.path
                      ? 'text-[#0f4c5c] font-bold'
                      : 'text-[#2c4c54]'
                  )}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-4 lg:hidden">
          <button
            type="button"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            className="min-h-10 min-w-10 flex items-center justify-center rounded-md p-1.5 text-[#09323c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f4c5c]"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="lg:hidden max-h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain bg-[#fffdf9] border-b border-[#0f4c5c]/15 px-6 py-4 shadow-lg">
          <nav aria-label="Mobile">
            <ul className="flex flex-col gap-3">
              {primaryLinksStart.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    aria-current={location.pathname === link.path ? 'page' : undefined}
                    className={cn(
                      'block py-1 text-sm font-medium',
                      location.pathname === link.path
                        ? 'text-[#0f4c5c] font-bold'
                        : 'text-[#2c4c54]'
                    )}
                    onClick={closeMobileMenu}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}

              <MobileNavDropdown
                label="Teaching"
                sections={teachingSections}
                isOpen={isMobileTeachingOpen}
                onToggle={() => setIsMobileTeachingOpen((prev) => !prev)}
                onNavigate={closeMobileMenu}
              />

              <li>
                <Link
                  to="/education"
                  aria-current={location.pathname === '/education' ? 'page' : undefined}
                  className={cn(
                    'block py-1 text-sm font-medium',
                    location.pathname === '/education'
                      ? 'text-[#0f4c5c] font-bold'
                      : 'text-[#2c4c54]'
                  )}
                  onClick={closeMobileMenu}
                >
                  Education
                </Link>
              </li>

              <MobileNavDropdown
                label="Digital Lab"
                sections={digitalLabSections}
                isOpen={isMobileDigitalLabOpen}
                onToggle={() => setIsMobileDigitalLabOpen((prev) => !prev)}
                onNavigate={closeMobileMenu}
              />

              {primaryLinksEnd.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    aria-current={location.pathname === link.path ? 'page' : undefined}
                    className={cn(
                      'block py-1 text-sm font-medium',
                      location.pathname === link.path
                        ? 'text-[#0f4c5c] font-bold'
                        : 'text-[#2c4c54]'
                    )}
                    onClick={closeMobileMenu}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
