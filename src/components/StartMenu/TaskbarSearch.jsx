import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FaSearch,
    FaTimes,
    FaFileAlt,
    FaFolder,
    FaBriefcase,
    FaGraduationCap,
    FaAward,
    FaCode,
    FaUser,
    FaFilePdf,
} from 'react-icons/fa';

const CATEGORY_CONFIG = {
    About: { icon: FaUser, color: '#64748b', label: 'About' },
    Resume: { icon: FaFilePdf, color: '#dc2626', label: 'Resume' },
    Skills: { icon: FaCode, color: '#0078d7', label: 'Skills' },
    Projects: { icon: FaFolder, color: '#107c10', label: 'Projects' },
    Experience: { icon: FaBriefcase, color: '#7c3aed', label: 'Experience' },
    Education: { icon: FaGraduationCap, color: '#0891b2', label: 'Education' },
    Certificates: { icon: FaAward, color: '#f59e0b', label: 'Certificates' },
};

const getFileIcon = (category) => {
    const config = CATEGORY_CONFIG[category];
    const Icon = config?.icon || FaFileAlt;
    return <Icon size={18} />;
};

function searchPortfolio(portfolioData, query) {
    if (!query || query.trim().length < 2) return [];
    const q = query.toLowerCase().trim();
    const results = [];
    let idCounter = 0;

    // 1. Search About (Mencari di seluruh teks bio/deskripsi)
    if (portfolioData?.about) {
        const about = portfolioData.about;
        const searchableText =
            typeof about === 'string'
                ? about.toLowerCase()
                : `${about.name || ''} ${about.title || ''} ${about.bio || ''} ${about.description || ''}`.toLowerCase();

        if (searchableText.includes(q)) {
            results.push({
                id: `result-${idCounter++}`,
                category: 'About',
                name: typeof about === 'string' ? 'About Me' : about.name || 'About',
                subtitle: 'Personal Information',
                type: 'about',
                data: about,
            });
        }
    }

    // 2. Search Resume
    if (portfolioData?.resume) {
        const resume = portfolioData.resume;
        const searchableText =
            `${resume.name || ''} ${resume.title || ''} cv resume dokumen lamaran`.toLowerCase();
        if (searchableText.includes(q)) {
            results.push({
                id: `result-${idCounter++}`,
                category: 'Resume',
                name: resume.name || 'Resume.pdf',
                subtitle: 'Curriculum Vitae',
                type: 'resume',
                data: resume,
            });
        }
    }

    // 3. Search Skills (Mencari nama, deskripsi, level, dan kategori folder)
    if (portfolioData?.skills) {
        Object.entries(portfolioData.skills).forEach(([category, skills]) => {
            if (!Array.isArray(skills)) return;
            skills.forEach((skill) => {
                const searchableText =
                    `${skill.name || ''} ${skill.description || ''} ${skill.level || ''} ${category}`.toLowerCase();
                if (searchableText.includes(q)) {
                    results.push({
                        id: `result-${idCounter++}`,
                        category: 'Skills',
                        name: skill.name,
                        subtitle: `${category} - ${skill.level || 'Skill'}`,
                        type: 'skill',
                        data: { ...skill, folderCategory: category },
                    });
                }
            });
        });
    }

    // 4. Search Projects (DITAMBAHKAN: slug, year, agar pencarian tahun atau slug akurat)
    if (portfolioData?.projects) {
        Object.entries(portfolioData.projects).forEach(([category, projects]) => {
            if (!Array.isArray(projects)) return;
            projects.forEach((project) => {
                const techString = Array.isArray(project.tech) ? project.tech.join(' ') : '';
                const searchableText =
                    `${project.name || ''} ${project.slug || ''} ${project.description || ''} ${techString} ${project.year || ''} ${category}`.toLowerCase();

                if (searchableText.includes(q)) {
                    results.push({
                        id: `result-${idCounter++}`,
                        category: 'Projects',
                        name: project.name,
                        subtitle: `${category}${project.year ? ` (${project.year})` : ''} ${project.tech?.length ? `· ${project.tech.slice(0, 3).join(', ')}` : ''}`,
                        type: 'project',
                        data: { ...project, folderCategory: category },
                    });
                }
            });
        });
    }

    // 5. Search Experience (DITAMBAHKAN: period, location, type, agar pencarian lokasi/waktu akurat)
    if (portfolioData?.experience) {
        Object.entries(portfolioData.experience).forEach(([category, experiences]) => {
            if (!Array.isArray(experiences)) return;
            experiences.forEach((exp) => {
                const skillsString = Array.isArray(exp.skills) ? exp.skills.join(' ') : '';
                const searchableText =
                    `${exp.position || ''} ${exp.company || ''} ${exp.period || ''} ${exp.location || ''} ${exp.type || ''} ${exp.description || ''} ${skillsString} ${category}`.toLowerCase();

                if (searchableText.includes(q)) {
                    results.push({
                        id: `result-${idCounter++}`,
                        category: 'Experience',
                        name: exp.position,
                        subtitle: `${exp.company} · ${exp.period || category} · ${exp.location || ''}`,
                        type: 'experience',
                        data: { ...exp, folderCategory: category },
                    });
                }
            });
        });
    }

    // 6. Search Education (DITAMBAHKAN: period/year, gpa, agar pencarian nilai/tahun akurat)
    if (portfolioData?.education) {
        const edu = Array.isArray(portfolioData.education)
            ? portfolioData.education
            : [portfolioData.education];

        edu.forEach((item) => {
            const searchableText =
                `${item.degree || ''} ${item.institution || ''} ${item.period || item.year || ''} ${item.gpa || ''} ${item.description || ''}`.toLowerCase();

            if (searchableText.includes(q)) {
                results.push({
                    id: `result-${idCounter++}`,
                    category: 'Education',
                    name: item.degree || item.institution || 'Education',
                    subtitle: `${item.institution || ''}${item.period || item.year ? ` · ${item.period || item.year}` : ''}${item.gpa ? ` · IPK: ${item.gpa}` : ''}`,
                    type: 'education',
                    data: item,
                });
            }
        });
    }

    // 7. Search Certificates (DITAMBAHKAN: year, description)
    if (portfolioData?.certificates) {
        const certs = Array.isArray(portfolioData.certificates) ? portfolioData.certificates : [];
        certs.forEach((cert) => {
            const searchableText =
                `${cert.name || ''} ${cert.issuer || ''} ${cert.year || ''} ${cert.description || ''}`.toLowerCase();

            if (searchableText.includes(q)) {
                results.push({
                    id: `result-${idCounter++}`,
                    category: 'Certificates',
                    name: cert.name,
                    subtitle: `${cert.issuer || 'Certificate'}${cert.year ? ` · ${cert.year}` : ''}`,
                    type: 'certificate',
                    data: cert,
                });
            }
        });
    }

    // Hapus duplikat jika ada (opsional, untuk keamanan)
    const uniqueResults = results.filter((v, i, a) => a.findIndex((t) => t.id === v.id) === i);

    // Kembalikan maksimal 20 hasil agar tidak membebani UI, tapi cukup banyak untuk pencarian global
    return uniqueResults.slice(0, 20);
}

function groupByCategory(results) {
    return results.reduce((acc, item) => {
        if (!acc[item.category]) {
            acc[item.category] = [];
        }
        acc[item.category].push(item);
        return acc;
    }, {});
}

const TaskbarSearch = ({
    isOpen,
    onToggle,
    onClose,
    portfolioData,
    openApp,
    onOpenFileExplorer,
}) => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [selectedIndex, setSelectedIndex] = useState(-1);
    const [recentSearches, setRecentSearches] = useState([]);
    const inputRef = useRef(null);
    const panelRef = useRef(null);

    // Load recent searches from localStorage
    useEffect(() => {
        const saved = localStorage.getItem('recentSearches');
        if (saved) {
            try {
                setRecentSearches(JSON.parse(saved));
            } catch (e) {
                console.error('Failed to load recent searches');
            }
        }
    }, []);

    // Focus input when opened
    useEffect(() => {
        if (isOpen) {
            const timer = setTimeout(() => {
                if (inputRef.current) {
                    inputRef.current.focus();
                }
            }, 100);
            return () => clearTimeout(timer);
        } else {
            setQuery('');
            setResults([]);
            setSelectedIndex(-1);
        }
    }, [isOpen]);

    // Real-time search
    useEffect(() => {
        if (query.trim().length >= 2 && portfolioData) {
            const searchResults = searchPortfolio(portfolioData, query);
            setResults(searchResults);
            setSelectedIndex(-1);

            // Save to recent searches
            if (query.trim().length >= 3 && !recentSearches.includes(query.trim())) {
                const updated = [query.trim(), ...recentSearches].slice(0, 5);
                setRecentSearches(updated);
                localStorage.setItem('recentSearches', JSON.stringify(updated));
            }
        } else {
            setResults([]);
        }
    }, [query, portfolioData, recentSearches]);

    // Handle click outside
    useEffect(() => {
        if (!isOpen) return;
        const handleClickOutside = (e) => {
            const searchButton = document.querySelector('[aria-label="Search"]');
            if (searchButton && searchButton.contains(e.target)) {
                return;
            }
            if (panelRef.current && !panelRef.current.contains(e.target)) {
                onClose?.();
            }
        };
        const timer = setTimeout(() => {
            document.addEventListener('mousedown', handleClickOutside);
        }, 100);
        return () => {
            clearTimeout(timer);
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen, onClose]);

    // Keyboard navigation
    const handleKeyDown = (e) => {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setSelectedIndex((prev) => Math.min(prev + 1, results.length - 1));
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setSelectedIndex((prev) => Math.max(prev - 1, -1));
        } else if (e.key === 'Enter') {
            e.preventDefault();
            if (selectedIndex >= 0 && results[selectedIndex]) {
                handleResultClick(results[selectedIndex]);
            } else if (results.length > 0) {
                handleResultClick(results[0]);
            }
        } else if (e.key === 'Escape') {
            onClose?.();
        }
    };

    const handleResultClick = (result) => {
        if (query.trim() && !recentSearches.includes(query.trim())) {
            const updated = [query.trim(), ...recentSearches].slice(0, 5);
            setRecentSearches(updated);
            localStorage.setItem('recentSearches', JSON.stringify(updated));
        }

        if (onOpenFileExplorer) {
            const category = result.category.toLowerCase();

            // Map type dari TaskbarSearch → app/data format yang diexpect FileExplorerContent
            let navigatePayload = { category };

            switch (result.type) {
                case 'skill':
                    navigatePayload = {
                        category,
                        app: 'skill-item',
                        data: {
                            id: `skill-${result.data.folderCategory}-${result.name}`,
                            name: result.name,
                            app: 'skill-item',
                            skillData: result.data,
                            folderPath: result.data.folderCategory || null,
                            folderCategory: result.data.folderCategory || null,
                        },
                    };
                    break;

                case 'project':
                    navigatePayload = {
                        category,
                        app: 'project-detail',
                        data: {
                            id: `proj-${result.data.folderCategory}-${result.data.slug}`,
                            name: result.name,
                            app: 'project-detail',
                            projectData: result.data,
                            folderPath: result.data.folderCategory || null,
                            folderCategory: result.data.folderCategory || null,
                        },
                    };
                    break;

                case 'experience':
                    navigatePayload = {
                        category,
                        app: 'experience-detail',
                        data: {
                            id: `exp-${result.data.folderCategory}-${result.data.id}`,
                            name: result.name,
                            app: 'experience-detail',
                            experienceData: result.data,
                            folderPath: result.data.folderCategory || null,
                            folderCategory: result.data.folderCategory || null,
                        },
                    };
                    break;

                case 'certificate':
                    navigatePayload = {
                        category,
                        app: 'certificate-view',
                        data: {
                            id: `cert-${result.name.replace(/\s+/g, '-')}`,
                            name: result.name,
                            app: 'certificate-view',
                            certificateData: result.data,
                        },
                    };
                    break;

                case 'education':
                    navigatePayload = {
                        category,
                        app: 'education-detail',
                        data: {
                            id: 'education-file',
                            name: result.name,
                            app: 'education-detail',
                            educationData: result.data,
                        },
                    };
                    break;

                case 'resume':
                    navigatePayload = {
                        category,
                        app: 'resume',
                        data: {
                            id: 'resume-file',
                            name: result.name,
                            app: 'resume-view',
                            resumeData: result.data,
                        },
                    };
                    break;

                case 'about':
                    navigatePayload = {
                        category,
                        app: 'about',
                        data: {
                            id: 'about',
                            name: 'About',
                            app: 'about',
                        },
                    };
                    break;

                default:
                    navigatePayload = { category };
            }

            onOpenFileExplorer(navigatePayload);
        }

        setQuery('');
        onClose?.();
    };

    const handleRecentSearchClick = (searchTerm) => {
        setQuery(searchTerm);
        if (inputRef.current) {
            inputRef.current.focus();
        }
    };

    const clearRecentSearches = () => {
        setRecentSearches([]);
        localStorage.removeItem('recentSearches');
    };

    const grouped = groupByCategory(results);
    const isEmpty = query.trim().length === 0;
    const hasResults = results.length > 0;

    return (
        <>
            {/* Panel Search - Fixed Position */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        ref={panelRef}
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                        className="absolute bottom-14 left-4 md:left-1/2 md:-translate-x-1/2 w-[90%] md:w-[600px] h-[500px] bg-white/80 backdrop-blur-2xl rounded-xl shadow-2xl border border-white/40 p-6 z-[200] flex flex-col"
                        onClick={(e) => e.stopPropagation()}
                        role="dialog"
                        aria-label="Search Panel"
                    >
                        {/* Input Field */}
                        <div className="flex items-center gap-3 mb-4 pb-3 border-b border-gray-200/50">
                            <FaSearch className="text-gray-500 flex-shrink-0" size={18} />
                            <input
                                ref={inputRef}
                                type="text"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                onKeyDown={handleKeyDown}
                                placeholder="Search apps, documents, tech stack, year, location..."
                                className="flex-1 bg-transparent border-none outline-none text-gray-800 placeholder-gray-400 text-sm"
                                autoFocus
                            />
                            {query && (
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setQuery('');
                                    }}
                                    className="text-gray-400 hover:text-gray-600 transition-colors p-1"
                                    aria-label="Clear search"
                                >
                                    <FaTimes size={14} />
                                </button>
                            )}
                        </div>

                        {/* Results Container */}
                        <div className="flex-1 overflow-y-auto pr-2 -mr-2">
                            {isEmpty ? (
                                // Empty State - Show Recent Searches and Quick Access
                                <div className="space-y-6">
                                    {recentSearches.length > 0 && (
                                        <div>
                                            <div className="flex justify-between items-center mb-3">
                                                <span className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider">
                                                    Recent Searches
                                                </span>
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        clearRecentSearches();
                                                    }}
                                                    className="text-[11px] text-gray-400 hover:text-gray-600 transition-colors"
                                                >
                                                    Clear
                                                </button>
                                            </div>
                                            <div className="flex flex-wrap gap-2">
                                                {recentSearches.map((term, idx) => (
                                                    <button
                                                        key={idx}
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleRecentSearchClick(term);
                                                        }}
                                                        className="px-3 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-full text-[13px] text-blue-600 hover:bg-blue-500/20 transition-colors"
                                                    >
                                                        {term}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* Quick Access Categories */}
                                    <div>
                                        <span className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider block mb-3">
                                            Quick Access
                                        </span>
                                        <div className="grid grid-cols-4 gap-3">
                                            {Object.entries(CATEGORY_CONFIG).map(
                                                ([key, config]) => (
                                                    <button
                                                        key={key}
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            if (onOpenFileExplorer) {
                                                                onOpenFileExplorer({
                                                                    category: key.toLowerCase(),
                                                                });
                                                            }
                                                            onClose?.();
                                                        }}
                                                        className="flex flex-col items-center gap-2 p-3 hover:bg-white/60 rounded-lg transition-colors group"
                                                    >
                                                        <div
                                                            className="w-10 h-10 rounded-lg flex items-center justify-center"
                                                            style={{
                                                                background: `${config.color}20`,
                                                                border: `2px solid ${config.color}40`,
                                                                color: config.color,
                                                            }}
                                                        >
                                                            <config.icon size={18} />
                                                        </div>
                                                        <span className="text-[11px] font-medium text-gray-700 text-center">
                                                            {config.label}
                                                        </span>
                                                    </button>
                                                )
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ) : hasResults ? (
                                // Search Results
                                <div className="space-y-4">
                                    {Object.entries(grouped).map(([category, items]) => (
                                        <div key={category}>
                                            <div className="flex items-center gap-2 px-2 py-1 mb-1">
                                                <div
                                                    className="w-2 h-2 rounded-full"
                                                    style={{
                                                        background:
                                                            CATEGORY_CONFIG[category]?.color ||
                                                            '#6b7280',
                                                    }}
                                                />
                                                <span className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider">
                                                    {category}
                                                </span>
                                                <span className="text-[10px] text-gray-400">
                                                    ({items.length})
                                                </span>
                                            </div>
                                            {items.map((item, idx) => {
                                                const globalIndex = results.indexOf(item);
                                                const isSelected = globalIndex === selectedIndex;
                                                return (
                                                    <button
                                                        key={item.id}
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleResultClick(item);
                                                        }}
                                                        className={`w-full flex items-center gap-3 p-2 rounded-lg transition-colors text-left ${
                                                            isSelected
                                                                ? 'bg-blue-500/10'
                                                                : 'hover:bg-white/60'
                                                        }`}
                                                    >
                                                        <div
                                                            className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                                                            style={{
                                                                background: `${CATEGORY_CONFIG[category]?.color}15`,
                                                                border: `1px solid ${CATEGORY_CONFIG[category]?.color}30`,
                                                                color: CATEGORY_CONFIG[category]
                                                                    ?.color,
                                                            }}
                                                        >
                                                            {getFileIcon(category)}
                                                        </div>
                                                        <div className="flex-1 min-w-0">
                                                            <div className="text-[13px] font-medium text-gray-800 truncate">
                                                                {item.name}
                                                            </div>
                                                            <div className="text-[11px] text-gray-500 truncate">
                                                                {item.subtitle}
                                                            </div>
                                                        </div>
                                                        <span
                                                            className="text-[10px] px-2 py-0.5 rounded-full font-medium flex-shrink-0"
                                                            style={{
                                                                background: `${CATEGORY_CONFIG[category]?.color}15`,
                                                                color: CATEGORY_CONFIG[category]
                                                                    ?.color,
                                                            }}
                                                        >
                                                            {category}
                                                        </span>
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    ))}
                                    <div className="text-center pt-3 border-t border-gray-200/50">
                                        <span className="text-[11px] text-gray-400">
                                            {results.length} result{results.length !== 1 ? 's' : ''}{' '}
                                            found
                                        </span>
                                    </div>
                                </div>
                            ) : (
                                // No Results
                                <div className="flex flex-col items-center justify-center h-full text-gray-400">
                                    <FaSearch size={32} className="mb-3 opacity-30" />
                                    <div className="text-[13px] font-medium text-gray-600 mb-1">
                                        No results found
                                    </div>
                                    <div className="text-[12px]">Try searching for "{query}"</div>
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default TaskbarSearch;
