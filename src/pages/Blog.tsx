import { useState } from 'react';
import {
  Calendar,
  Clock,
  ArrowUpRight,
  Atom,
  Cpu,
  Layers,
  ChevronLeft,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface BlogPost {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  content: string[];
  codeSnippet?: {
    title: string;
    lines: string[];
  };
  tags: string[];
  icon: 'atom' | 'cpu' | 'layers';
}

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState<string>('All Posts');
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  const posts: BlogPost[] = [
    {
      id: 'vibecoding-seal4qe',
      title: 'Building Seal: Vibecoding a Browser-Native Quantum ESPRESSO Studio',
      category: 'Vibecoding & Tools',
      date: 'October 2026',
      readTime: '5 min read',
      excerpt:
        'Preparing error-free pw.x input files and visualizing crystal unit cells often requires juggling multiple desktop utilities. Here is how Seal brings interactive 3D structure building and Quantum ESPRESSO configuration directly into the browser.',
      content: [
        'First-principles Density Functional Theory (DFT) calculations using Quantum ESPRESSO are foundational in modern computational materials science. Yet for students and researchers alike, setting up crystal lattices, verifying atomic coordinates from .cif or .xyz files, and formatting namelists (&CONTROL, &SYSTEM, &ELECTRONS) can be error-prone.',
        'With Seal (Quantum ESPRESSO Studio), the goal was to create a zero-install, browser-native environment where researchers can inspect crystal structures like Silicon, Graphene, TiO₂, and SrTiO₃ in real time while dynamically generating clean pw.x input decks.',
        'By combining interactive 3D crystallographic visualization with instant parameter validation, Seal bridges the gap between conceptual materials design and high-performance computing execution.',
      ],
      codeSnippet: {
        title: 'seal4qe — Generated pw.x Workflow',
        lines: [
          "&CONTROL calculation = 'scf', prefix = 'SrTiO3', pseudo_dir = './pseudo/' /",
          '&SYSTEM  ibrav = 1, celldm(1) = 7.37, nat = 5, ntyp = 3, ecutwfc = 60.0 /',
          'K_POINTS automatic',
          '  8 8 8 0 0 0',
        ],
      },
      tags: ['Quantum ESPRESSO', 'Vibecoding', 'Web Tools', 'DFT'],
      icon: 'atom',
    },
    {
      id: 'dft-ml-hydrogen-carbon-capture',
      title: 'First-Principles DFT & Machine Learning for Hydrogen Storage and Carbon Capture',
      category: 'Computational & DFT',
      date: 'September 2026',
      readTime: '6 min read',
      excerpt:
        'Combining ab-initio binding energy calculations with machine learning descriptors allows us to rapidly explore vast chemical spaces for reversible H₂ storage and selective CO₂ adsorption.',
      content: [
        'Addressing global clean-energy challenges requires functional materials capable of storing hydrogen at practical temperatures and capturing carbon dioxide with high selectivity.',
        'While First-Principles Density Functional Theory accurately resolves van der Waals corrected adsorption energies and charge transfer mechanisms, screening thousands of candidate frameworks purely via DFT is computationally expensive.',
        'By training machine learning models on curated DFT electronic and structural descriptors, we can predict gas adsorption capacities orders of magnitude faster and focus experimental synthesis on the most promising candidates.',
      ],
      tags: ['Hydrogen Storage', 'Carbon Capture', 'Machine Learning', 'DFT'],
      icon: 'cpu',
    },
    {
      id: 'quaternary-oxychalcogenides-thermoelectrics',
      title: 'Quaternary Oxychalcogenides & Chalcohalides for Energy Conversion',
      category: 'Materials Science',
      date: 'August 2026',
      readTime: '4 min read',
      excerpt:
        'How mixed-anion chemistry in oxychalcogenides and pnictogen-based chalcohalides unlocks ultralow lattice thermal conductivity alongside favorable carrier mobility.',
      content: [
        'Mixed-anion compounds—such as quaternary oxychalcogenides and pnictogen chalcohalides—offer a rich chemical playground where contrasting bond ionicities and atomic masses coexist within layered crystal architectures.',
        'In thermoelectric applications, this structural hierarchy scatters heat-carrying phonons while preserving electronic transport pathways, enabling higher thermoelectric figure-of-merit (ZT) values.',
        'Integrating ultrasonic spray pyrolysis and solid-state synthesis with DFT band-structure modeling helps us map structure–property relationships for sustainable energy harvesting and broadband photodetection.',
      ],
      tags: ['Thermoelectrics', 'Oxychalcogenides', 'Optoelectronics'],
      icon: 'layers',
    },
  ];

  const categories = [
    'All Posts',
    'Vibecoding & Tools',
    'Computational & DFT',
    'Materials Science',
  ];

  const filteredPosts =
    activeCategory === 'All Posts'
      ? posts
      : posts.filter((post) => post.category === activeCategory);

  const renderCategoryIcon = (type: BlogPost['icon']) => {
    switch (type) {
      case 'atom':
        return <Atom aria-hidden="true" className="h-2.5 w-2.5 shrink-0" />;
      case 'cpu':
        return <Cpu aria-hidden="true" className="h-2.5 w-2.5 shrink-0" />;
      case 'layers':
        return <Layers aria-hidden="true" className="h-2.5 w-2.5 shrink-0" />;
    }
  };

  return (
    <motion.main
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-1 justify-center py-8 sm:py-10 px-4 sm:px-6 md:px-10 lg:px-12"
    >
      <div className="layout-content-container flex w-full max-w-[1200px] min-w-0 flex-1 flex-col">
        {/* Clean Page Header */}
        <div className="mb-8 flex flex-col gap-4">
          <div className="font-display flex items-center gap-2 text-[#0f4c5c] font-bold text-sm uppercase tracking-widest">
            <span className="h-px w-8 bg-[#0f4c5c]"></span>
            Research Notes &amp; Essays
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight tracking-tight text-[#09323c]">
            Lab <span className="text-[#0f4c5c]">Blog</span>
          </h1>
        </div>

        {/* Clean Category Filters */}
        <div className="mb-8 sm:mb-10 flex flex-wrap gap-2.5 pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={activeCategory === cat}
              onClick={() => {
                setSelectedPost(null);
                setActiveCategory(cat);
              }}
              className={cn(
                'flex h-9 sm:h-10 shrink-0 cursor-pointer items-center justify-center rounded-full px-4 sm:px-5 text-xs sm:text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f4c5c]',
                activeCategory === cat
                  ? 'bg-[#0f4c5c] text-[#faf7f0] font-semibold shadow-sm'
                  : 'bg-[#fffdf9] border border-[#0f4c5c]/20 text-[#2c4c54] font-medium hover:border-[#0f4c5c]'
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {selectedPost ? (
            /* Clean Full Article Reader View */
            <motion.article
              key={selectedPost.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="min-w-0 rounded-2xl border border-[#0f4c5c]/15 bg-[#fffdf9] p-5 sm:p-8 md:p-10 shadow-sm"
            >
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                className="mb-6 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#0f4c5c]/20 bg-[#faf7f0] px-4 py-1.5 text-xs font-bold text-[#0f4c5c] transition-colors hover:bg-[#f0ebe0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f4c5c]"
              >
                <ChevronLeft aria-hidden="true" className="h-4 w-4" />
                Back to all articles
              </button>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black leading-tight text-[#09323c]">
                {selectedPost.title}
              </h2>

              <div className="mt-3 mb-7 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-[#0f4c5c]/10 pb-5 text-xs font-medium text-[#4f6d75]">
                <span className="inline-flex items-center gap-1">
                  <Calendar aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                  {selectedPost.date}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                  {selectedPost.readTime}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#0f4c5c]/10 py-0.5 pl-0.5 pr-2 font-display text-[8.5px] font-bold uppercase tracking-wider text-[#0f4c5c]">
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#0f4c5c] text-[#faf7f0]">
                    {renderCategoryIcon(selectedPost.icon)}
                  </span>
                  <span>{selectedPost.category}</span>
                </span>
              </div>

              <div className="space-y-5 text-sm sm:text-base leading-relaxed text-[#2c4c54]">
                {selectedPost.content.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {selectedPost.codeSnippet && (
                <div className="my-6 sm:my-8 overflow-hidden rounded-xl border border-[#09323c]/20 bg-[#09323c] p-4 text-[#faf7f0]">
                  <div className="mb-2.5 border-b border-white/15 pb-2 font-mono text-[11px] text-teal-200/90">
                    {selectedPost.codeSnippet.title}
                  </div>
                  <pre className="whitespace-pre-wrap break-words sm:whitespace-pre sm:overflow-x-auto font-mono text-[11px] sm:text-xs leading-relaxed text-teal-100">
                    {selectedPost.codeSnippet.lines.join('\n')}
                  </pre>
                </div>
              )}

              <footer className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#0f4c5c]/10 pt-6">
                <div className="flex flex-wrap gap-1.5">
                  {selectedPost.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="font-display rounded-full bg-[#faf7f0] border border-[#0f4c5c]/12 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#2c4c54]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                {selectedPost.id === 'vibecoding-seal4qe' && (
                  <a
                    href="https://sebind.github.io/seal4qe/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#09323c] px-4 py-2 text-xs font-bold text-[#faf7f0] transition-colors hover:bg-[#0f4c5c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f4c5c]"
                  >
                    Try Seal Studio <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </a>
                )}
              </footer>
            </motion.article>
          ) : (
            /* Clean Blog Post Grid */
            <motion.div
              key="blog-grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr"
            >
              {filteredPosts.map((post) => (
                <article
                  key={post.id}
                  className="group flex min-w-0 flex-col rounded-xl border border-[#0f4c5c]/15 bg-[#fffdf9] p-5 sm:p-6 shadow-sm transition-all duration-300 hover:border-[#0f4c5c]/30 hover:shadow-lg"
                >
                  {/* Title at the top */}
                  <h2 className="text-lg sm:text-xl font-bold leading-snug tracking-tight text-[#09323c] transition-colors group-hover:text-[#0f4c5c]">
                    <button
                      type="button"
                      onClick={() => setSelectedPost(post)}
                      className="cursor-pointer rounded-sm text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f4c5c]"
                    >
                      {post.title}
                    </button>
                  </h2>

                  {/* Date info & 50%-reduced category symbol/label directly below title */}
                  <div className="mt-2.5 mb-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-[#4f6d75]">
                    <span className="inline-flex items-center gap-1">
                      <Calendar aria-hidden="true" className="h-3 w-3 shrink-0" />
                      {post.date}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock aria-hidden="true" className="h-3 w-3 shrink-0" />
                      {post.readTime}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#0f4c5c]/10 py-0.5 pl-0.5 pr-2 font-display text-[8.5px] font-bold uppercase tracking-wider text-[#0f4c5c]">
                      <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#0f4c5c] text-[#faf7f0]">
                        {renderCategoryIcon(post.icon)}
                      </span>
                      <span>{post.category}</span>
                    </span>
                  </div>

                  {/* Excerpt */}
                  <p className="mb-5 text-sm leading-relaxed text-[#2c4c54]">
                    {post.excerpt}
                  </p>

                  {/* Footer: Minimal Tags + Read Button */}
                  <footer className="mt-auto flex flex-col gap-3 border-t border-[#0f4c5c]/10 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {post.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="font-display rounded-full bg-[#faf7f0] border border-[#0f4c5c]/12 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#4f6d75]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => setSelectedPost(post)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#09323c] px-4 py-1.5 text-xs font-bold text-[#faf7f0] transition-colors hover:bg-[#0f4c5c] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f4c5c]"
                      >
                        Read Article
                        <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </footer>
                </article>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.main>
  );
}
