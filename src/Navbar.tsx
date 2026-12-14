import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  ChevronDown,
  BookOpen,
  Presentation,
  ExternalLink,
  GraduationCap,
} from 'lucide-react';
import { cn } from './lib/utils';

const teachingCourses = [
  {
    name: 'Basics of Electronics',
    href: 'https://sebind.github.io/teaching/electronics/',
  },
  {
    name: 'Physics',
    href: 'https://sebind.github.io/teaching/physics/',
  },
];

const teachingWorkshops = [
  {
    name: 'D3Mat Workshop',
    href: 'https://d3mat-ws.github.io/',
  },
];

const teachingPortalHref = 'https://sebind.github.io/teaching/';

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [isTeachingOpen, setIsTeachingOpen] = React.useState(false);
  const location = useLocation();

  const rawId = React.useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const teachingPopoverId = `teaching-submenu-${rawId}`;
  const teachingAnchorName = `--teaching-anchor-${rawId}`;
  const coursesLabelId = `teaching-courses-${rawId}`;
  const workshopsLabelId = `teaching-workshops-${rawId}`;
  const mobileCoursesLabelId = `teaching-mobile-courses-${rawId}`;
  const mobileWorkshopsLabelId = `teaching-mobile-workshops-${rawId}`;

  const teachingTriggerRef = React.useRef<HTMLButtonElement>(null);
  const teachingPopoverRef = React.useRef<HTMLDivElement>(null);

  const primaryLinksBeforeTeaching = [
    { name: 'Home', path: '/' },
    { name: 'Publications', path: '/publications' },
    { name: 'Projects', path: '/projects' },
    { name: 'Digital Lab', path: '/digital-lab' },
  ];

  const primaryLinksAfterTeaching = [
    { name: 'Blog', path: '/blog' },
    { name: 'Education', path: '/education' },
    { name: 'Contact', path: '/contact' },
  ];

  // Conditionally load polyfills only in browsers lacking native support
  React.useEffect(() => {
    if (typeof window === 'undefined' || typeof HTMLElement === 'undefined') return;
    if (!Object.hasOwn(HTMLElement.prototype, 'popover')) {
      void import('@oddbird/popover-polyfill');
    }
    if (!('commandForElement' in HTMLButtonElement.prototype)) {
      void import('invokers-polyfill');
    }
  }, []);

  const positionPopoverFallback = React.useCallback(() => {
    if (typeof window === 'undefined') return;
    if (window.CSS?.supports?.('position-area', 'block-end')) return;

    const trigger = teachingTriggerRef.current;
    const popover = teachingPopoverRef.current;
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

  const closeTeachingPopover = React.useCallback(() => {
    const popover = teachingPopoverRef.current;
    if (!popover) return;
    if (popover.matches(':popover-open')) {
      popover.hidePopover();
    }
  }, []);

  React.useEffect(() => {
    const popover = teachingPopoverRef.current;
    if (!popover) return;

    const handleToggle = (event: Event) => {
      const nextOpen = (event as ToggleEvent).newState === 'open';
      setIsTeachingOpen(nextOpen);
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
    if (!isTeachingOpen) return;

    const handleFocusIn = (event: FocusEvent) => {
      const target = event.target as Node | null;
      if (!target) return;
      if (
        teachingTriggerRef.current?.contains(target) ||
        teachingPopoverRef.current?.contains(target)
      ) {
        return;
      }
      closeTeachingPopover();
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
  }, [isTeachingOpen, closeTeachingPopover, positionPopoverFallback]);

  React.useEffect(() => {
    closeTeachingPopover();
    setIsOpen(false);
  }, [location.pathname, closeTeachingPopover]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#0f4c5c]/15 bg-[#faf7f0]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4 xl:px-12">
        <Link
          to="/"
          className="flex shrink-0 items-center gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0f4c5c]"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#36454F] text-[#faf7f0]">
            <img
              src="/image/pageicon.png"
              alt="portfolio-logo"
              className="w-7 h-7 object-contain"
            />
          </div>
          <span className="font-display whitespace-nowrap text-xl font-bold tracking-tight text-[#09323c]">
            Sebin <span className="text-[#0f4c5c]">Devasia</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-3.5 xl:gap-7">
            {primaryLinksBeforeTeaching.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={cn(
                    'whitespace-nowrap rounded-md px-1 py-1 text-[0.95rem] xl:text-[1.08rem] font-medium transition-colors hover:text-[#0f4c5c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0f4c5c]',
                    location.pathname === link.path
                      ? 'text-[#0f4c5c] font-bold'
                      : 'text-[#2c4c54]'
                  )}
                >
                  {link.name}
                </Link>
              </li>
            ))}

            {/* Teaching Submenu Disclosure */}
            <li className="relative">
              <button
                ref={teachingTriggerRef}
                type="button"
                aria-expanded={isTeachingOpen}
                aria-controls={teachingPopoverId}
                style={{ anchorName: teachingAnchorName } as React.CSSProperties}
                {...({
                  commandfor: teachingPopoverId,
                  command: 'toggle-popover',
                } as Record<string, string>)}
                className={cn(
                  'inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-md px-1.5 py-1 text-[0.95rem] xl:text-[1.08rem] font-medium transition-colors hover:text-[#0f4c5c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0f4c5c]',
                  isTeachingOpen ? 'bg-[#0f4c5c]/8 text-[#0f4c5c]' : 'text-[#2c4c54]'
                )}
              >
                <span>Teaching</span>
                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    'h-4 w-4 transition-transform duration-150',
                    isTeachingOpen && 'rotate-180'
                  )}
                />
              </button>

              <div
                ref={teachingPopoverRef}
                id={teachingPopoverId}
                {...({ popover: 'auto' } as Record<string, string>)}
                style={{ positionAnchor: teachingAnchorName } as React.CSSProperties}
                className="teaching-popover w-72 rounded-xl border border-[#0f4c5c]/15 bg-[#fffdf9] p-2 text-[#09323c] shadow-xl shadow-[#09323c]/10"
              >
                <div className="p-1.5">
                  <p
                    id={coursesLabelId}
                    className="font-display px-2.5 pb-1.5 pt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#4f6d75]"
                  >
                    Courses
                  </p>
                  <ul aria-labelledby={coursesLabelId} className="space-y-0.5">
                    {teachingCourses.map((course) => (
                      <li key={course.name}>
                        <a
                          href={course.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={closeTeachingPopover}
                          className="group flex min-h-10 items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-sm font-medium text-[#09323c] transition-colors hover:bg-[#0f4c5c]/8 hover:text-[#0f4c5c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f4c5c]"
                        >
                          <span className="flex items-center gap-2.5">
                            <BookOpen
                              aria-hidden="true"
                              className="h-4 w-4 shrink-0 text-[#0f4c5c]/80 transition-colors group-hover:text-[#0f4c5c]"
                            />
                            <span>{course.name}</span>
                          </span>
                          <ExternalLink
                            aria-hidden="true"
                            className="h-3.5 w-3.5 shrink-0 text-[#4f6d75] opacity-70 transition-opacity group-hover:opacity-100"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <hr aria-hidden="true" className="my-1 border-[#0f4c5c]/10" />

                <div className="p-1.5">
                  <p
                    id={workshopsLabelId}
                    className="font-display px-2.5 pb-1.5 pt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#4f6d75]"
                  >
                    Workshop
                  </p>
                  <ul aria-labelledby={workshopsLabelId} className="space-y-0.5">
                    {teachingWorkshops.map((workshop) => (
                      <li key={workshop.name}>
                        <a
                          href={workshop.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={closeTeachingPopover}
                          className="group flex min-h-10 items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-sm font-medium text-[#09323c] transition-colors hover:bg-[#0f4c5c]/8 hover:text-[#0f4c5c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f4c5c]"
                        >
                          <span className="flex items-center gap-2.5">
                            <Presentation
                              aria-hidden="true"
                              className="h-4 w-4 shrink-0 text-[#0f4c5c]/80 transition-colors group-hover:text-[#0f4c5c]"
                            />
                            <span>{workshop.name}</span>
                          </span>
                          <ExternalLink
                            aria-hidden="true"
                            className="h-3.5 w-3.5 shrink-0 text-[#4f6d75] opacity-70 transition-opacity group-hover:opacity-100"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <hr aria-hidden="true" className="my-1 border-[#0f4c5c]/10" />

                <div className="p-1">
                  <a
                    href={teachingPortalHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeTeachingPopover}
                    className="group flex min-h-9 items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[#0f4c5c] transition-colors hover:bg-[#0f4c5c]/8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f4c5c]"
                  >
                    <span className="flex items-center gap-2">
                      <GraduationCap aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                      <span>All Courseware Portal</span>
                    </span>
                    <ExternalLink
                      aria-hidden="true"
                      className="h-3 w-3 shrink-0 opacity-75 transition-opacity group-hover:opacity-100"
                    />
                  </a>
                </div>
              </div>
            </li>

            {primaryLinksAfterTeaching.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={cn(
                    'whitespace-nowrap rounded-md px-1 py-1 text-[0.95rem] xl:text-[1.08rem] font-medium transition-colors hover:text-[#0f4c5c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0f4c5c]',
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
            className="rounded-md p-1.5 text-[#09323c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f4c5c]"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="lg:hidden bg-[#fffdf9] border-b border-[#0f4c5c]/15 px-6 py-4">
          <nav aria-label="Mobile">
            <ul className="flex flex-col gap-3">
              {primaryLinksBeforeTeaching.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className={cn(
                      'block py-1 text-sm font-medium',
                      location.pathname === link.path
                        ? 'text-[#0f4c5c] font-bold'
                        : 'text-[#2c4c54]'
                    )}
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}

              <li>
                <details className="group">
                  <summary className="teaching-mobile-summary flex cursor-pointer list-none items-center justify-between py-1 text-sm font-medium text-[#2c4c54] hover:text-[#0f4c5c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f4c5c]">
                    <span>Teaching</span>
                    <ChevronDown
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-150 group-open:rotate-180"
                    />
                  </summary>
                  <div className="mt-2 ml-3 space-y-3 border-l-2 border-[#0f4c5c]/15 pl-4">
                    <div>
                      <p
                        id={mobileCoursesLabelId}
                        className="font-display mb-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#4f6d75]"
                      >
                        Courses
                      </p>
                      <ul aria-labelledby={mobileCoursesLabelId} className="space-y-1.5">
                        {teachingCourses.map((course) => (
                          <li key={course.name}>
                            <a
                              href={course.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => setIsOpen(false)}
                              className="flex min-h-9 items-center justify-between gap-2 rounded-md px-1 text-sm text-[#09323c] hover:text-[#0f4c5c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f4c5c]"
                            >
                              <span className="flex items-center gap-2">
                                <BookOpen
                                  aria-hidden="true"
                                  className="h-4 w-4 text-[#0f4c5c]/80"
                                />
                                <span>{course.name}</span>
                              </span>
                              <ExternalLink
                                aria-hidden="true"
                                className="h-3.5 w-3.5 text-[#4f6d75]"
                              />
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p
                        id={mobileWorkshopsLabelId}
                        className="font-display mb-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#4f6d75]"
                      >
                        Workshop
                      </p>
                      <ul aria-labelledby={mobileWorkshopsLabelId} className="space-y-1.5">
                        {teachingWorkshops.map((workshop) => (
                          <li key={workshop.name}>
                            <a
                              href={workshop.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => setIsOpen(false)}
                              className="flex min-h-9 items-center justify-between gap-2 rounded-md px-1 text-sm text-[#09323c] hover:text-[#0f4c5c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f4c5c]"
                            >
                              <span className="flex items-center gap-2">
                                <Presentation
                                  aria-hidden="true"
                                  className="h-4 w-4 text-[#0f4c5c]/80"
                                />
                                <span>{workshop.name}</span>
                              </span>
                              <ExternalLink
                                aria-hidden="true"
                                className="h-3.5 w-3.5 text-[#4f6d75]"
                              />
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href={teachingPortalHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setIsOpen(false)}
                      className="flex min-h-8 items-center justify-between gap-2 rounded-md px-1 pt-1 text-xs font-semibold text-[#0f4c5c] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f4c5c]"
                    >
                      <span className="flex items-center gap-1.5">
                        <GraduationCap aria-hidden="true" className="h-3.5 w-3.5" />
                        <span>All Courseware Portal</span>
                      </span>
                      <ExternalLink aria-hidden="true" className="h-3 w-3 shrink-0" />
                    </a>
                  </div>
                </details>
              </li>

              {primaryLinksAfterTeaching.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className={cn(
                      'block py-1 text-sm font-medium',
                      location.pathname === link.path
                        ? 'text-[#0f4c5c] font-bold'
                        : 'text-[#2c4c54]'
                    )}
                    onClick={() => setIsOpen(false)}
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
