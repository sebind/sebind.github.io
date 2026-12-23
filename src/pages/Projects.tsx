import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, FileText, ChevronDown } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

interface ProjectMetadataItem {
  label: string;
  value: string;
  className?: string;
}

interface Project {
  id: string;
  category: string;
  title: string;
  tags: string[];
  desc: string;
  image: string;
  imageWebp: string;
  imageAlt: string;
  collaborators: string;
  gridCols?: string;
  metadata: ProjectMetadataItem[];
}

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Projects');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleDetails = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const projects: Project[] = [
    {
      id: 'thermoelectrics',
      category: 'Thermoelectrics',
      title: 'Thermoelectrics',
      tags: ['Renewable Energy', 'DFT/Computational'],
      desc: 'An Integrated Approach in Advancement of Quaternary Oxychalcogenide Synthesis for Thermoelectric Application',
      image: '/image/thermo_proj.png',
      imageWebp: '/image/thermo_proj.webp',
      imageAlt: 'Quaternary oxychalcogenide thermoelectric research visualization',
      collaborators: 'Dr. Geetha Priyadharshini',
      metadata: [
        { label: 'Funding Agency', value: 'UGC-CSR' },
        { label: 'Centre', value: 'Kalpakkam' },
        { label: 'Ref. No', value: 'CRS/2023-24/04/1315' },
        { label: 'Duration', value: '2024-2027' },
        { label: 'Grant', value: '12 L' },
        { label: 'Role', value: 'Co-PI' },
      ],
    },
    {
      id: 'hydrogen-carbon-capture',
      category: 'Computational',
      title: 'Hydrogen Storage & Carbon Capture',
      tags: ['DFT', 'Energy storage/conversion'],
      desc: 'Design and Development of Functional Materials for Hydrogen Storage and Carbon Capture via First-Principles Density Functional Theory and Integrated Machine Learning Approaches.',
      image: '/image/comp_proj.png',
      imageWebp: '/image/comp_proj.webp',
      imageAlt: 'First-principles DFT and machine learning materials structure visualization',
      collaborators: 'Dr. Sujay Chakravarty, DAE',
      metadata: [
        { label: 'Funding Agency', value: 'UGC-DAE CSR' },
        { label: 'Centre', value: 'Kalpakkam' },
        { label: 'Ref. No.', value: 'CRS/2024-25/1755' },
        { label: 'Duration', value: '2025-2028' },
        { label: 'Grant', value: 'Facility usage' },
        { label: 'Role', value: 'PI' },
      ],
    },
  ];

  const filteredProjects =
    selectedCategory === 'All Projects'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <motion.main
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-1 justify-center py-8 sm:py-10 px-4 sm:px-6 md:px-10 lg:px-12"
    >
      <div className="layout-content-container flex w-full max-w-[1200px] min-w-0 flex-1 flex-col">
        {/* Page Header Section */}
        <div className="flex flex-col gap-4 mb-8">
          <div className="font-display flex items-center gap-2 text-[#0f4c5c] font-bold text-sm uppercase tracking-widest">
            <span className="h-px w-8 bg-[#0f4c5c]"></span>
            Featured Projects
          </div>
          <h1 className="text-[#09323c] text-3xl sm:text-4xl md:text-5xl font-black leading-tight tracking-tight">
            Research Projects
          </h1>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2.5 sm:gap-3 mb-8 sm:mb-10 pb-2">
          {['All Projects', 'Thermoelectrics', 'Computational'].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              aria-pressed={selectedCategory === cat}
              className={cn(
                'flex h-10 shrink-0 cursor-pointer items-center justify-center px-5 rounded-full text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f4c5c]',
                selectedCategory === cat
                  ? 'bg-[#0f4c5c] text-[#faf7f0] font-semibold shadow-md'
                  : 'bg-[#fffdf9] border border-[#0f4c5c]/20 text-[#2c4c54] font-medium hover:border-[#0f4c5c]'
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-6">
          {filteredProjects.map((project, idx) => {
            const isExpanded = !!expandedIds[project.id];
            return (
              <article
                key={project.id}
                className="group flex min-w-0 flex-col lg:flex-row lg:min-h-[340px] bg-[#fffdf9] rounded-xl overflow-hidden border border-[#0f4c5c]/15 shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="relative aspect-[3/2] lg:aspect-auto lg:w-1/3 shrink-0 overflow-hidden bg-[#09323c]/5">
                  <picture>
                    <source type="image/webp" srcSet={project.imageWebp} />
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      width={960}
                      height={640}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                      className="block h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </picture>
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#09323c]/20 via-transparent to-[#faf7f0]/10 pointer-events-none transition-opacity duration-300 group-hover:opacity-60" />
                </div>

                <div className="flex min-w-0 flex-1 flex-col p-5 lg:p-6">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {project.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className={cn(
                          'font-display px-2.5 py-0.5 text-[10px] tracking-wider font-bold rounded-full uppercase',
                          tIdx === 0
                            ? 'bg-[#0f4c5c]/10 text-[#0f4c5c]'
                            : 'bg-[#f0ebe0] text-[#2c4c54]'
                        )}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#09323c] mb-2 group-hover:text-[#0f4c5c] transition-colors">
                    {project.title}
                  </h2>
                  <p
                    className={cn(
                      'text-sm lg:text-[15px] text-[#2c4c54] mb-4 leading-snug',
                      !isExpanded && 'line-clamp-2'
                    )}
                  >
                    {project.desc}
                  </p>

                  <div
                    className={cn(
                      'grid gap-y-2.5 gap-x-6 mb-4 p-3.5 bg-[#faf7f0] rounded-lg border border-[#0f4c5c]/10',
                      project.gridCols || 'grid-cols-2 sm:grid-cols-3'
                    )}
                  >
                    {project.metadata.map((item, mIdx) => (
                      <div key={mIdx} className={cn('flex min-w-0 flex-col', item.className)}>
                        <span className="font-display text-[10px] uppercase tracking-wider text-[#4f6d75] font-bold">
                          {item.label}
                        </span>
                        <span
                          className="text-sm text-[#09323c] font-medium truncate"
                          title={item.value}
                        >
                          {item.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  <footer className="mt-auto flex flex-col gap-3 border-t border-[#0f4c5c]/10 pt-4">
                    <div className="flex items-start gap-2">
                      <Users aria-hidden="true" className="w-4 h-4 text-[#4f6d75] shrink-0 mt-0.5" />
                      <p className="text-[#4f6d75] text-sm">
                        Collaborator:{' '}
                        <span className="text-[#09323c] font-medium">{project.collaborators}</span>
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-4">
                        <Link
                          to="/publications"
                          className="flex items-center gap-1.5 text-[#0f4c5c] text-sm font-bold hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f4c5c]"
                        >
                          <FileText aria-hidden="true" className="w-4 h-4" />
                          Publications
                        </Link>
                      </div>
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() => toggleDetails(project.id)}
                        className="flex cursor-pointer items-center gap-1.5 px-4 py-1.5 bg-[#09323c] text-[#faf7f0] rounded-lg text-sm font-bold hover:bg-[#0f4c5c] transition-all active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f4c5c]"
                      >
                        <span>{isExpanded ? 'Less' : 'Details'}</span>
                        <ChevronDown
                          aria-hidden="true"
                          className={cn(
                            'w-4 h-4 transition-transform duration-150',
                            isExpanded && 'rotate-180'
                          )}
                        />
                      </button>
                    </div>
                  </footer>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </motion.main>
  );
}
