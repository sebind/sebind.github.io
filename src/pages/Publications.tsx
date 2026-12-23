import { useEffect, useRef, useState } from 'react';
import { Quote, Check, Terminal, Expand, Users, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface PublicationItem {
  title: string;
  authors: string[];
  journal: string;
  details: string;
  doi: string;
  apaCitation: string;
}

interface PublicationGroup {
  year: number;
  items: PublicationItem[];
}

interface CopyFeedbackState {
  key: string;
  status: 'copied' | 'failed';
  message: string;
}

const isSelfAuthor = (author: string) =>
  author === 'Sebin Devasia' || author === 'S Devasia' || author === 'S. Devasia';

function legacyCopyText(text: string): boolean {
  const previousFocus = document.activeElement as HTMLElement | null;
  const field = document.createElement('textarea');
  field.value = text;
  field.setAttribute('readonly', '');
  field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0';
  document.body.append(field);
  field.select();
  try {
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    field.remove();
    previousFocus?.focus?.({ preventScroll: true });
  }
}

export default function Publications() {
  const [showFullList, setShowFullList] = useState(false);
  const [selectedYear, setSelectedYear] = useState<number | 'all'>('all');
  const [copyFeedback, setCopyFeedback] = useState<CopyFeedbackState | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const lastAnnouncementRef = useRef('');

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const years = [2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2015];

  const publications: PublicationGroup[] = [
    {
      year: 2026,
      items: [
        {
          title: "Rational Design of Star-Shaped Donor−Acceptor Organic Small-Molecule/GCN Heterostructures for Superior Photocatalytic Hydrogen Evolution and Photoelectrocatalytic Water Splitting Applications",
          authors: ["Govindasamy Sathiyan", "Gayathri Kumaresan", "Geetha Venkatesan", "Sebin Devasia", "Pachagounder Sakthivel", "Nisha Banerjee", "Ranjith G. Nair", "Abinash Das"],
          journal: "ACS Applied Engineering Materials",
          details: "(2026) 4 (9): 5238–5246.",
          doi: "10.1021/acsaenm.6c00868",
          apaCitation: "Sathiyan, G., Kumaresan, G., Venkatesan, G., Devasia, S., Sakthivel, P., Banerjee, N., Nair, R. G., & Das, A. (2026). Rational design of star-shaped donor−acceptor organic small-molecule/GCN heterostructures for superior photocatalytic hydrogen evolution and photoelectrocatalytic water splitting applications. ACS Applied Engineering Materials, 4(9), 5238–5246. https://doi.org/10.1021/acsaenm.6c00868"
        },
        {
          title: "Ultra-High Selectivity for Hydrogen Production from Formic Acid Over Pd–Ag Alloy Catalysts",
          authors: ["Blessy S", "Anupreethi A", "Sebin Devasia", "Pavul Raj R", "Selvakumar R", "Jun Z", "Johnravindar D"],
          journal: "Reaction Chemistry & Engineering",
          details: "(2026) 11 (10): 2468–2481.",
          doi: "10.1039/d6re00134c",
          apaCitation: "Blessy, S., Anupreethi, A., Devasia, S., Pavul Raj, R., Selvakumar, R., Jun, Z., & Johnravindar, D. (2026). Ultra-high selectivity for hydrogen production from formic acid over Pd–Ag alloy catalysts. Reaction Chemistry & Engineering, 11(10), 2468–2481. https://doi.org/10.1039/d6re00134c"
        },
      ]
    },
    {
      year: 2025,
      items: [
        {
          title: "Surface-Roughened Silver Wires with Uniformly Distributed Plasmonic Hotspots for Highly Sensitive Surface-Enhanced Raman Scattering Applications",
          authors: ["Abhijith Thazhathenair", "Om Prakash", "Sebin Devasia", "Gifty Robert", "Fathima Thanveera Kalathingal", "Udai B Singh", "Santanu Ghosh"],
          journal: "ACS Applied Optical Materials",
          details: "3 (12), (2025) 2971-2981.",
          doi: "10.1021/acsaom.5c00517",
          apaCitation: "Thazhathenair, A., Prakash, O., Devasia, S., Robert, G., Kalathingal, F. T., Singh, U. B., & Ghosh, S. (2025). Surface-roughened silver wires with uniformly distributed plasmonic hotspots for highly sensitive surface-enhanced Raman scattering applications. ACS Applied Optical Materials, 3(12), 2971–2981. https://doi.org/10.1021/acsaom.5c00517"
        },
        {
          title: "Optimization of Hole Transport Layers for Cu2FeSnS4 Solar Cells via SCAPS-1D Simulation: Investigating the Impact of Interface Defects on Practical Efficiency Limits",
          authors: ["MK Jyolsna Raj", "Kallol Mohanta", "Sebin Devasia", "B Geetha Priyadarshini"],
          journal: "Journal of Physics and Chemistry of Solids",
          details: "208 (2) (2025) 113193.",
          doi: "10.1016/j.jpcs.2025.113193",
          apaCitation: "Jyolsna Raj, M. K., Mohanta, K., Devasia, S., & Priyadarshini, B. G. (2025). Optimization of hole transport layers for Cu2FeSnS4 solar cells via SCAPS-1D simulation: Investigating the impact of interface defects on practical efficiency limits. Journal of Physics and Chemistry of Solids, 208(2), 113193. https://doi.org/10.1016/j.jpcs.2025.113193"
        },
        {
          title: "High aspect ratio ZnO nanorods for improved photoelectrochemical (PEC) water splitting performances and efficient photocatalytic hydrogen evolution: an integrated experimental and DFT studies",
          authors: ["Abinash Das", "Sebin Devasia", "Nisha Banerjee", "Ranjith G. Nair"],
          journal: "Applied Surface Science",
          details: "699 (2025) 163160.",
          doi: "10.1016/j.apsusc.2025.163160",
          apaCitation: "Das, A., Devasia, S., Banerjee, N., & Nair, R. G. (2025). High aspect ratio ZnO nanorods for improved photoelectrochemical (PEC) water splitting performances and efficient photocatalytic hydrogen evolution: An integrated experimental and DFT studies. Applied Surface Science, 699, 163160. https://doi.org/10.1016/j.apsusc.2025.163160"
        }
      ]
    },
    {
      year: 2024,
      items: [
        {
          title: "An experimental and theoretical validation of dual role of Fe on improving the photocatalytic performance of doped mixed phase titania",
          authors: ["SK Nikhil", "GR Nair", "A Das", "Sebin Devasia", "RG Nair"],
          journal: "Advanced Powder Technology",
          details: "35 (11) (2024), 104683.",
          doi: "10.1016/j.apt.2024.104683",
          apaCitation: "Nikhil, S. K., Nair, G. R., Das, A., Devasia, S., & Nair, R. G. (2024). An experimental and theoretical validation of dual role of Fe on improving the photocatalytic performance of doped mixed phase titania. Advanced Powder Technology, 35(11), 104683. https://doi.org/10.1016/j.apt.2024.104683"
        },
        {
          title: 'Enhancing thermoelectric properties of spinel ZnFe2O4 by Ni substitution through electron hopping mechanism',
          authors: ["John N.", "Davis N.", "Roshan J.C.", "Hussain S.", "S. Devasia", "Srinivasan B.", "Ashok A.M."],
          journal: "Ceramics International",
          details: "50 (22), 45251-45262",
          doi: "10.1016/j.ceramint.2024.08.365",
          apaCitation: "John, N., Davis, N., Roshan, J. C., Hussain, S., Devasia, S., Srinivasan, B., & Ashok, A. M. (2024). Enhancing thermoelectric properties of spinel ZnFe2O4 by Ni substitution through electron hopping mechanism. Ceramics International, 50(22), 45251–45262. https://doi.org/10.1016/j.ceramint.2024.08.365"
        },
        {
          title: 'Characterisation of Sn-Cl co-doped β-Ga2O3 thin films deposited via spray pyrolysis and their application in UV detector devices',
          authors: ["R Raphael", "S. Devasia", "S. Shaji", "E.I. Anila"],
          journal: "Sensors and Actuators A: Physical",
          details: "376 (2024) 115546",
          doi: "10.1016/j.sna.2024.115546",
          apaCitation: "Raphael, R., Devasia, S., Shaji, S., & Anila, E. I. (2024). Characterisation of Sn-Cl co-doped β-Ga2O3 thin films deposited via spray pyrolysis and their application in UV detector devices. Sensors and Actuators A: Physical, 376, 115546. https://doi.org/10.1016/j.sna.2024.115546"
        },
        {
          title: "In situ grown Bi2S3 nanorods in Cs3Bi2I9 thin films as broadband self-driven photodetector with high responsivity",
          authors: ["Sebin Devasia", "Bindu Krishnan", "S. Shaji", "D.A. Avellaneda"],
          journal: "Optical Materials",
          details: "152, 115532 (2024).",
          doi: "10.1016/j.optmat.2024.115532",
          apaCitation: "Devasia, S., Krishnan, B., Shaji, S., & Avellaneda, D. A. (2024). In situ grown Bi2S3 nanorods in Cs3Bi2I9 thin films as broadband self-driven photodetector with high responsivity. Optical Materials, 152, 115532. https://doi.org/10.1016/j.optmat.2024.115532"
        }
      ]
    },
    {
      year: 2023,
      items: [
        {
          title: "Ultrasonically sprayed Cs3Bi2I9 thin film based self-powered photodetector.",
          authors: ["Sebin Devasia", "S. Shaji", "D.A. Avellaneda", "J.A. Aguilar Martinez", "Bindu Krishnan"],
          journal: "Mater. Chem. Phys.",
          details: "296, 127295 (2023).",
          doi: "10.1016/j.matchemphys.2022.127295",
          apaCitation: "Devasia, S., Shaji, S., Avellaneda, D. A., Aguilar Martinez, J. A., & Krishnan, B. (2023). Ultrasonically sprayed Cs3Bi2I9 thin film based self-powered photodetector. Materials Chemistry and Physics, 296, 127295. https://doi.org/10.1016/j.matchemphys.2022.127295"
        }
      ]
    },
    {
      year: 2022,
      items: [
        {
          title: "Effect of substrate temperature on the properties of spray deposited Ga2O3 thin films, for solar blind UV detector applications",
          authors: ["R. Raphael", "S. Devasia", "S. Shaji", "E.I. Anila"],
          journal: "Optical Materials",
          details: "Vol. 133, 112915",
          doi: "10.1016/j.optmat.2022.112915",
          apaCitation: "Raphael, R., Devasia, S., Shaji, S., & Anila, E. I. (2022). Effect of substrate temperature on the properties of spray deposited Ga2O3 thin films, for solar blind UV detector applications. Optical Materials, 133, 112915. https://doi.org/10.1016/j.optmat.2022.112915"
        }
      ]
    },
    {
      year: 2021,
      items: [
        {
          title: "In situ crystallization of 0D perovskite derivative Cs3Bi2I9 thin films via ultrasonic spray",
          authors: ["S. Devasia", "S. Shaji", "D.A. Avellaneda", "J.A.A. Martinez", "B. Krishnan"],
          journal: "J. Alloys Compd.",
          details: "893 (2021) 162294.",
          doi: "10.1016/j.jallcom.2021.162294",
          apaCitation: "Devasia, S., Shaji, S., Avellaneda, D. A., Martinez, J. A. A., & Krishnan, B. (2021). In situ crystallization of 0D perovskite derivative Cs3Bi2I9 thin films via ultrasonic spray. Journal of Alloys and Compounds, 893, 162294. https://doi.org/10.1016/j.jallcom.2021.162294"
        },
        {
          title: "Monoclinic AgSbS2 thin films for photovoltaic applications: Computation, growth and characterization approaches",
          authors: ["A. Nadukkandy", "S. Devasia", "P. Abraham", "S. Shaji", "D.A. Avellaneda", "J.A. Aguilar-Martínez", "E.G. Martinez", "R.F. Cienfuegos-Pelaes", "B. Krishnan"],
          journal: "Mater. Sci. Semicond. Process.",
          details: "135 (2021) 106074.",
          doi: "10.1016/j.mssp.2021.106074",
          apaCitation: "Nadukkandy, A., Devasia, S., Abraham, P., Shaji, S., Avellaneda, D. A., Aguilar-Martínez, J. A., Martinez, E. G., Cienfuegos-Pelaes, R. F., & Krishnan, B. (2021). Monoclinic AgSbS2 thin films for photovoltaic applications: Computation, growth and characterization approaches. Materials Science in Semiconductor Processing, 135, 106074. https://doi.org/10.1016/j.mssp.2021.106074"
        },
        {
          title: "Photosensitive antimony triiodide thin films by rapid iodization of chemically deposited antimony sulfide",
          authors: ["A.A. Ramachandran", "B. Krishnan", "S. Devasia", "D.A. Avellaneda", "M.I. Mendivil Palma", "J.A. Aguilar Martinez", "S. Shaji"],
          journal: "Mater. Res. Bull.",
          details: "142 (2021) 111382.",
          doi: "10.1016/j.materresbull.2021.111382",
          apaCitation: "Ramachandran, A. A., Krishnan, B., Devasia, S., Avellaneda, D. A., Mendivil Palma, M. I., Aguilar Martinez, J. A., & Shaji, S. (2021). Photosensitive antimony triiodide thin films by rapid iodization of chemically deposited antimony sulfide. Materials Research Bulletin, 142, 111382. https://doi.org/10.1016/j.materresbull.2021.111382"
        },
        {
          title: "Metal–semiconductor–metal visible photodetector based on Al-doped (Cd:Zn)S nano thin films by hydrothermal synthesis",
          authors: ["J. Mathew", "S. Devasia", "S. Shaji", "E.I. Anila"],
          journal: "Optik (Stuttg).",
          details: "241 (2021) 166878.",
          doi: "10.1016/j.ijleo.2021.166878",
          apaCitation: "Mathew, J., Devasia, S., Shaji, S., & Anila, E. I. (2021). Metal–semiconductor–metal visible photodetector based on Al-doped (Cd:Zn)S nano thin films by hydrothermal synthesis. Optik, 241, 166878. https://doi.org/10.1016/j.ijleo.2021.166878"
        }
      ]
    },
    {
      year: 2020,
      items: [
        {
          title: "Tin antimony sulfide (Sn6Sb10S21) thin films by heating chemically deposited Sb2S3/SnS layers: Studies on the structure and their optoelectronic properties",
          authors: ["S. Devasia", "S. Shaji", "D.A. Avellaneda", "J.A. Aguilar Martinez", "B. Krishnan"],
          journal: "J. Alloys Compd.",
          details: "827 (2020) 154256.",
          doi: "10.1016/j.jallcom.2020.154256",
          apaCitation: "Devasia, S., Shaji, S., Avellaneda, D. A., Aguilar Martinez, J. A., & Krishnan, B. (2020). Tin antimony sulfide (Sn6Sb10S21) thin films by heating chemically deposited Sb2S3/SnS layers: Studies on the structure and their optoelectronic properties. Journal of Alloys and Compounds, 827, 154256. https://doi.org/10.1016/j.jallcom.2020.154256"
        }
      ]
    },
    {
      year: 2019,
      items: [
        {
          title: "Spectral and nonlinear optical characterization of blue light emitting gahnite nanorods synthesized through radiation assisted sol-gel method",
          authors: ["P. J. Joffy", "V. G. Sreeja", "S. Devasia", "E. I. Anila"],
          journal: "Solid State Sci.",
          details: "96, 105947 (2019).",
          doi: "10.1016/j.solidstatesciences.2019.105947",
          apaCitation: "Joffy, P. J., Sreeja, V. G., Devasia, S., & Anila, E. I. (2019). Spectral and nonlinear optical characterization of blue light emitting gahnite nanorods synthesized through radiation assisted sol-gel method. Solid State Sciences, 96, 105947. https://doi.org/10.1016/j.solidstatesciences.2019.105947"
        },
        {
          title: "Controlling the zinc oxide unipolarity through dual acceptor doping for spray-cast homojunction diode",
          authors: ["S. Devasia", "P. V. Athma", "E. I. Anila"],
          journal: "Mater. Lett.",
          details: "238, 112–115 (2019).",
          doi: "10.1016/j.matlet.2018.11.157",
          apaCitation: "Devasia, S., Athma, P. V., & Anila, E. I. (2019). Controlling the zinc oxide unipolarity through dual acceptor doping for spray-cast homojunction diode. Materials Letters, 238, 112–115. https://doi.org/10.1016/j.matlet.2018.11.157"
        }
      ]
    },
    {
      year: 2018,
      items: [
        {
          title: "Post-deposition thermal treatment of sprayed ZnO:Al thin films for enhancing the conductivity",
          authors: ["S. Devasia", "P. V. Athma", "M. Shaji", "M. C. S. Kumar", "E. I. Anila"],
          journal: "Phys. B Condens. Matter",
          details: "533, 83–89 (2018).",
          doi: "10.1016/j.physb.2018.01.001",
          apaCitation: "Devasia, S., Athma, P. V., Shaji, M., Kumar, M. C. S., & Anila, E. I. (2018). Post-deposition thermal treatment of sprayed ZnO:Al thin films for enhancing the conductivity. Physica B: Condensed Matter, 533, 83–89. https://doi.org/10.1016/j.physb.2018.01.001"
        }
      ]
    },
    {
      year: 2015,
      items: [
        {
          title: "Investigation on P-N dual acceptor doped p-type ZnO thin films and subsequent growth of pencil-like nanowires",
          authors: ["R. Amiruddin", "S. Devasia", "K. Mohammedali", "M. C. Santhosh Kumar"],
          journal: "Semiconductor Science and Technology",
          details: "30 (2015) 035009.",
          doi: "10.1088/0268-1242/30/3/035009",
          apaCitation: "Amiruddin, R., Devasia, S., Mohammedali, K., & Santhosh Kumar, M. C. (2015). Investigation on P-N dual acceptor doped p-type ZnO thin films and subsequent growth of pencil-like nanowires. Semiconductor Science and Technology, 30, 035009. https://doi.org/10.1088/0268-1242/30/3/035009"
        }
      ]
    }
  ];

  const handleCopyApaCitation = async (pubKey: string, citation: string) => {
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(citation);
        copied = true;
      } else {
        copied = legacyCopyText(citation);
      }
    } catch {
      copied = legacyCopyText(citation);
    }

    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }

    let message = copied ? 'Copied APA' : 'Copy failed';
    if (message === lastAnnouncementRef.current) {
      message += '\u00A0';
    }
    lastAnnouncementRef.current = message;

    setCopyFeedback({
      key: pubKey,
      status: copied ? 'copied' : 'failed',
      message,
    });

    copyTimerRef.current = window.setTimeout(() => {
      setCopyFeedback(null);
      copyTimerRef.current = null;
    }, 2200);
  };

  const filteredPublications = publications.filter(
    (group) => selectedYear === 'all' || group.year === selectedYear
  );

  const visiblePublications = showFullList
    ? filteredPublications
    : filteredPublications.slice(0, 2);

  const remainingCount = filteredPublications
    .slice(visiblePublications.length)
    .reduce((sum, group) => sum + group.items.length, 0);

  const getScholarLink = (title: string) =>
    `https://scholar.google.com/scholar?q=${encodeURIComponent(title)}`;
  const getDoiLink = (doi?: string) => (doi ? `https://doi.org/${doi}` : '#');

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
            Peer-Reviewed Research
          </div>
          <h1 className="text-[#09323c] text-3xl sm:text-4xl md:text-5xl font-black leading-tight tracking-tight">
            Publications
          </h1>
        </div>

        {/* Year Filters */}
        <div className="flex flex-wrap gap-2.5 mb-10 pb-2">
          <button
            type="button"
            onClick={() => setSelectedYear('all')}
            aria-pressed={selectedYear === 'all'}
            className={cn(
              'flex h-10 shrink-0 cursor-pointer items-center justify-center rounded-full px-5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f4c5c]',
              selectedYear === 'all'
                ? 'bg-[#0f4c5c] text-[#faf7f0] font-semibold shadow-md'
                : 'bg-[#fffdf9] border border-[#0f4c5c]/20 text-[#2c4c54] font-medium hover:border-[#0f4c5c]'
            )}
          >
            All Years
          </button>
          {years.map((y) => (
            <button
              key={y}
              type="button"
              onClick={() => setSelectedYear(y)}
              aria-pressed={selectedYear === y}
              className={cn(
                'flex h-10 shrink-0 cursor-pointer items-center justify-center rounded-full px-5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f4c5c]',
                selectedYear === y
                  ? 'bg-[#0f4c5c] text-[#faf7f0] font-semibold shadow-md'
                  : 'bg-[#fffdf9] border border-[#0f4c5c]/20 text-[#2c4c54] font-medium hover:border-[#0f4c5c]'
              )}
            >
              {y}
            </button>
          ))}
        </div>

        {/* Publications Full-Width Horizontal Grid by Year */}
        <div className="space-y-12">
          <AnimatePresence mode="popLayout">
            {visiblePublications.map((group) => (
              <motion.section
                key={group.year}
                aria-labelledby={`publications-year-${group.year}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <h2
                    id={`publications-year-${group.year}`}
                    className="text-3xl font-bold text-[#0f4c5c]"
                  >
                    {group.year}
                  </h2>
                  <div className="h-[2px] grow bg-gradient-to-r from-[#0f4c5c]/30 to-transparent"></div>
                </div>

                <div className="grid grid-cols-1 gap-6">
                  {group.items.map((pub) => {
                    const pubKey = pub.doi || pub.title;
                    const isActiveFeedback = copyFeedback?.key === pubKey;
                    const isCopied = isActiveFeedback && copyFeedback?.status === 'copied';
                    const isFailed = isActiveFeedback && copyFeedback?.status === 'failed';

                    return (
                      <article
                        key={pubKey}
                        className="group flex w-full min-w-0 flex-col bg-[#fffdf9] rounded-xl border border-[#0f4c5c]/15 p-5 lg:p-6 shadow-sm hover:shadow-xl transition-all duration-300"
                      >
                        <div className="flex flex-wrap gap-2 mb-3">
                          <span className="font-display px-2.5 py-0.5 text-[10px] tracking-wider font-bold rounded-full uppercase bg-[#0f4c5c]/10 text-[#0f4c5c]">
                            {group.year}
                          </span>
                          <span className="font-display px-2.5 py-0.5 text-[10px] tracking-wider font-bold rounded-full uppercase bg-[#f0ebe0] text-[#2c4c54]">
                            Journal Article
                          </span>
                        </div>

                        <h3 className="text-lg lg:text-xl font-bold leading-snug text-[#09323c] mb-4 group-hover:text-[#0f4c5c] transition-colors">
                          <a
                            href={pub.doi ? getDoiLink(pub.doi) : getScholarLink(pub.title)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f4c5c]"
                          >
                            {pub.title}
                          </a>
                        </h3>

                        {/* Structured Horizontal Publication Metadata Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-[1.4fr_0.9fr_1.1fr] gap-y-2.5 gap-x-6 mb-4 p-3.5 bg-[#faf7f0] rounded-lg border border-[#0f4c5c]/10">
                          <div className="flex flex-col min-w-0">
                            <span className="font-display text-[10px] uppercase tracking-wider text-[#4f6d75] font-bold">
                              Journal
                            </span>
                            <span className="text-sm text-[#09323c] font-medium italic">
                              {pub.journal}
                            </span>
                          </div>
                          <div className="flex flex-col min-w-0">
                            <span className="font-display text-[10px] uppercase tracking-wider text-[#4f6d75] font-bold">
                              Volume &amp; Pages
                            </span>
                            <span
                              className="text-sm text-[#09323c] font-medium truncate"
                              title={pub.details}
                            >
                              {pub.details}
                            </span>
                          </div>
                          <div className="flex flex-col min-w-0">
                            <span className="font-display text-[10px] uppercase tracking-wider text-[#4f6d75] font-bold">
                              DOI
                            </span>
                            <a
                              href={getDoiLink(pub.doi)}
                              target="_blank"
                              rel="noopener noreferrer"
                              title={pub.doi}
                              className="text-sm text-[#0f4c5c] font-medium truncate hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f4c5c]"
                            >
                              {pub.doi}
                            </a>
                          </div>
                        </div>

                        {/* Card Footer: Authors & Actions */}
                        <footer className="mt-auto flex flex-col gap-3 border-t border-[#0f4c5c]/10 pt-4">
                          <div className="flex items-start gap-2">
                            <Users
                              aria-hidden="true"
                              className="w-4 h-4 text-[#4f6d75] shrink-0 mt-0.5"
                            />
                            <p className="text-[#4f6d75] text-sm leading-snug">
                              {pub.authors.map((a, i) => (
                                <span key={i}>
                                  {isSelfAuthor(a) ? (
                                    <span className="underline decoration-[#0f4c5c] font-semibold text-[#09323c]">
                                      {a}
                                    </span>
                                  ) : (
                                    <span className="text-[#2c4c54]">{a}</span>
                                  )}
                                  {i < pub.authors.length - 1 ? ', ' : ''}
                                </span>
                              ))}
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                            <div className="flex flex-wrap items-center gap-4">
                              <span className="inline-flex items-center gap-2">
                                <button
                                  type="button"
                                  data-copied={isCopied ? '' : undefined}
                                  data-failed={isFailed ? '' : undefined}
                                  onClick={() => handleCopyApaCitation(pubKey, pub.apaCitation)}
                                  className="inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-md text-sm font-bold text-[#0f4c5c] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f4c5c]"
                                >
                                  {isCopied ? (
                                    <Check aria-hidden="true" className="w-4 h-4 text-emerald-700" />
                                  ) : (
                                    <Quote aria-hidden="true" className="w-4 h-4" />
                                  )}
                                  <span>Citations</span>
                                  <span className="sr-only"> (copy APA citation for {pub.title})</span>
                                </button>
                                <span
                                  role="status"
                                  aria-live="polite"
                                  className={cn(
                                    'rounded-full px-2 py-0.5 text-xs font-semibold transition-opacity duration-150',
                                    isActiveFeedback
                                      ? isCopied
                                        ? 'opacity-100 bg-emerald-500/15 text-emerald-800'
                                        : 'opacity-100 bg-red-500/15 text-red-800'
                                      : 'opacity-0 pointer-events-none select-none'
                                  )}
                                >
                                  {isActiveFeedback ? copyFeedback.message : ''}
                                </span>
                              </span>
                              <a
                                className="inline-flex min-h-8 items-center gap-1.5 text-sm font-bold text-[#0f4c5c] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f4c5c]"
                                href={getScholarLink(pub.title)}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <Terminal aria-hidden="true" className="w-4 h-4" />
                                BibTeX
                                <span className="sr-only"> for {pub.title}</span>
                              </a>
                            </div>

                            <a
                              href={getDoiLink(pub.doi)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-2 px-4 py-1.5 bg-[#09323c] text-[#faf7f0] rounded-lg text-sm font-bold hover:bg-[#0f4c5c] transition-all active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f4c5c]"
                            >
                              View Paper
                              <span className="sr-only">: {pub.title}</span>
                              <ArrowRight aria-hidden="true" className="w-4 h-4" />
                            </a>
                          </div>
                        </footer>
                      </article>
                    );
                  })}
                </div>
              </motion.section>
            ))}
          </AnimatePresence>
        </div>

        {!showFullList && remainingCount > 0 && (
          <div className="mt-16 pt-12 border-t border-[#0f4c5c]/15 flex justify-center">
            <button
              type="button"
              onClick={() => setShowFullList(true)}
              className="flex cursor-pointer items-center gap-2 px-6 py-3 rounded-full bg-[#f0ebe0] text-[#09323c] font-semibold hover:bg-[#0f4c5c] hover:text-[#faf7f0] transition-all group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f4c5c]"
            >
              Load older publications ({remainingCount} more)
              <Expand
                aria-hidden="true"
                className="w-4 h-4 rotate-90 group-hover:scale-110 transition-transform"
              />
            </button>
          </div>
        )}
      </div>
    </motion.main>
  );
}
