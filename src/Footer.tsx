import { Mail, Github, Linkedin, GraduationCap } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-[#0f4c5c]/15 bg-[#f0ebe0]/60 py-10 sm:py-12 print:hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-12">
        <div className="flex flex-col items-center justify-between gap-6 sm:gap-8 md:flex-row">
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center gap-3 md:justify-start">
              <div className="flex h-8 w-8 items-center justify-center rounded bg-[#0f4c5c] text-[#faf7f0]">
                <picture>
                  <source type="image/webp" srcSet="/image/pageicon.webp" />
                  <img
                    src="/image/pageicon.png"
                    alt="Sebin Devasia monogram"
                    width={20}
                    height={20}
                    loading="lazy"
                    decoding="async"
                    className="h-5 w-5 object-contain"
                  />
                </picture>
              </div>
              <span className="font-display text-lg font-bold text-[#09323c]">Sebin Devasia</span>
            </div>
            <p className="mt-3 text-sm text-[#4f6d75]">
              Computational and Experimental Material Researcher.
            </p>
          </div>
          <div className="flex items-center gap-5">
            <a
              href="mailto:sebindevasia@gmail.com"
              aria-label="Email Dr. Sebin Devasia"
              className="rounded-md p-1.5 text-[#4f6d75] transition-colors hover:text-[#0f4c5c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f4c5c]"
            >
              <Mail aria-hidden="true" className="h-5 w-5" />
            </a>
            <a
              href="https://scholar.google.com/citations?user=g2Z77WwAAAAJ&hl=en"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Google Scholar profile"
              className="rounded-md p-1.5 text-[#4f6d75] transition-colors hover:text-[#0f4c5c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f4c5c]"
            >
              <GraduationCap aria-hidden="true" className="h-5 w-5" />
            </a>
            <a
              href="https://github.com/sebind"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="rounded-md p-1.5 text-[#4f6d75] transition-colors hover:text-[#0f4c5c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f4c5c]"
            >
              <Github aria-hidden="true" className="h-5 w-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/sebin-devasia/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="rounded-md p-1.5 text-[#4f6d75] transition-colors hover:text-[#0f4c5c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f4c5c]"
            >
              <Linkedin aria-hidden="true" className="h-5 w-5" />
            </a>
          </div>
        </div>
        <div className="mt-10 border-t border-[#0f4c5c]/10 pt-6 text-center text-xs text-[#4f6d75]">
          © {new Date().getFullYear()} | All rights reserved. Professional Portfolio.
        </div>
      </div>
    </footer>
  );
}
