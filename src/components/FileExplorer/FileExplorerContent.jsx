import React, { useState, useRef, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    EdgeIcon,
    LogoDarkIcon,
    LogoLightIcon,
    BgWindowsIcon,
    NotepadIcon,
    PdfIcon,
    ImageFileIcon,
    SidebarNotepad,
    SidebarPdf,
    SidebarImg,
    SidebarFolder,
} from './icons';
import FileModal from './FileModal';

// Icon Folder untuk Skill Categories
const SkillFolderIcon = ({ name, color = '#fbbf24' }) => (
    <svg width="48" height="48" viewBox="0 0 52 52" aria-hidden="true">
        <path
            d="M6 10a2 2 0 012-2h8.5a2 2 0 011.4.6l3.2 3.2a2 2 0 001.4.6H44a2 2 0 012 2v26a2 2 0 01-2 2H8a2 2 0 01-2-2V10z"
            fill={color}
            fillOpacity="0.85" // ← Ganti gradient dengan opacity
            stroke={color}
            strokeWidth="1.5"
        />
        <text
            x="26"
            y="38"
            textAnchor="middle"
            fontSize="8"
            fill="#1f2937"
            fontWeight="600"
            fontFamily="Segoe UI"
        >
            {name?.charAt(0)}
        </text>
    </svg>
);

const SkillItemIcon = ({ name, color = '#0078d7', image }) => (
    <svg width="48" height="48" viewBox="0 0 52 52" aria-hidden="true">
        <rect
            x="4"
            y="6"
            width="44"
            height="36"
            rx="3"
            fill={color + '18'}
            stroke={color + '60'}
            strokeWidth="1"
        />

        {image ? (
            <foreignObject x="10" y="12" width="32" height="24">
                <div
                    xmlns="http://www.w3.org/1999/xhtml"
                    style={{
                        width: '100%',
                        height: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderRadius: '4px',
                        overflow: 'hidden',
                        background: color + '20',
                    }}
                >
                    <img
                        src={image}
                        alt={name}
                        style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'contain',
                            display: 'block',
                        }}
                        onError={(e) => {
                            e.target.style.display = 'none';
                            const fallback = document.createElement('span');
                            fallback.textContent = name?.substring(0, 2).toUpperCase();
                            fallback.style.cssText = `
                                font-size: 10px; 
                                font-weight: 700; 
                                color: ${color};
                                font-family: 'Segoe UI', sans-serif;
                            `;
                            e.target.parentNode.appendChild(fallback);
                        }}
                    />
                </div>
            </foreignObject>
        ) : (
            <>
                <circle cx="15" cy="17" r="5" fill={color + '40'} />
                <circle cx="15" cy="17" r="3" fill={color + '80'} />
                <path d="M4 30 L18 20 L28 28 L36 22 L48 32 L48 42 L4 42z" fill={color + '30'} />
            </>
        )}

        <rect x="30" y="27" width="18" height="13" rx="3" fill={color} />
        <text
            x="39"
            y="38"
            textAnchor="middle"
            fontSize="7"
            fill="white"
            fontFamily="Segoe UI"
            fontWeight="700"
        >
            {name?.substring(0, 3).toUpperCase()}
        </text>
    </svg>
);

const ProjectFolderIcon = ({ name, color = '#3B82F6' }) => {
    const safeId = name?.replace(/[^a-zA-Z0-9]/g, '-').toLowerCase();

    return (
        <svg width="48" height="48" viewBox="0 0 52 52" aria-hidden="true">
            <defs>
                <linearGradient id={`proj-grad-${safeId}`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor={color} stopOpacity="0.9" />
                    <stop offset="100%" stopColor={color} stopOpacity="0.6" />
                </linearGradient>
            </defs>
            <path
                d="M6 10a2 2 0 012-2h8.5a2 2 0 011.4.6l3.2 3.2a2 2 0 001.4.6H44a2 2 0 012 2v26a2 2 0 01-2 2H8a2 2 0 01-2-2V10z"
                fill={`url(#proj-grad-${safeId})`}
                stroke={color}
                strokeWidth="1.5"
            />
            <text
                x="26"
                y="38"
                textAnchor="middle"
                fontSize="8"
                fill="#1f2937"
                fontWeight="600"
                fontFamily="Segoe UI"
            >
                {name?.charAt(0)}
            </text>
        </svg>
    );
};

const ProjectItemIcon = ({ name, color = '#3B82F6', images }) => {
    const safeId = name?.replace(/[^a-zA-Z0-9]/g, '-').toLowerCase();

    return (
        <svg width="48" height="48" viewBox="0 0 52 52" aria-hidden="true">
            <rect
                x="4"
                y="6"
                width="44"
                height="36"
                rx="3"
                fill={color + '18'}
                stroke={color + '60'}
                strokeWidth="1"
            />

            <foreignObject x="6" y="8" width="40" height="32">
                <div
                    xmlns="http://www.w3.org/1999/xhtml"
                    style={{
                        width: '100%',
                        height: '100%',
                        display: 'grid',
                        gridTemplateColumns: 'repeat(3, 1fr)',
                        gap: '2px',
                        padding: '2px',
                        borderRadius: '4px',
                        overflow: 'hidden',
                    }}
                >
                    {images?.slice(0, 3).map((img, idx) => (
                        <img
                            key={idx}
                            src={img}
                            alt={`${name} ${idx + 1}`}
                            style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                borderRadius: '2px',
                            }}
                            onError={(e) => {
                                e.target.style.background = color + '30';
                            }}
                        />
                    ))}
                </div>
            </foreignObject>

            <rect x="30" y="27" width="18" height="13" rx="3" fill={color} />
            <text
                x="39"
                y="38"
                textAnchor="middle"
                fontSize="6"
                fill="white"
                fontFamily="Segoe UI"
                fontWeight="700"
            >
                PRJ
            </text>
        </svg>
    );
};

const ExperienceFolderIcon = ({ name, color = '#3B82F6' }) => {
    const safeId = name?.replace(/[^a-zA-Z0-9]/g, '-').toLowerCase();

    return (
        <svg width="48" height="48" viewBox="0 0 52 52" aria-hidden="true">
            <defs>
                <linearGradient id={`exp-grad-${safeId}`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor={color} stopOpacity="0.9" />
                    <stop offset="100%" stopColor={color} stopOpacity="0.6" />
                </linearGradient>
            </defs>
            <path
                d="M6 10a2 2 0 012-2h8.5a2 2 0 011.4.6l3.2 3.2a2 2 0 001.4.6H44a2 2 0 012 2v26a2 2 0 01-2 2H8a2 2 0 01-2-2V10z"
                fill={`url(#exp-grad-${safeId})`}
                stroke={color}
                strokeWidth="1.5"
            />
            <text
                x="26"
                y="38"
                textAnchor="middle"
                fontSize="8"
                fill="#1f2937"
                fontWeight="600"
                fontFamily="Segoe UI"
            >
                {name?.charAt(0)}
            </text>
        </svg>
    );
};

const ExperienceFileIcon = ({ position, company, color = '#3B82F6' }) => {
    return (
        <svg width="48" height="48" viewBox="0 0 52 52" aria-hidden="true">
            <path d="M8 3h22l10 10v36a2 2 0 01-2 2H10a2 2 0 01-2-2V5a2 2 0 012-2z" fill="#fff8f8" />
            <path d="M30 3l10 10H30V3z" fill={color} opacity="0.3" />
            <rect x="12" y="18" width="18" height="2" rx="1" fill={color} opacity="0.6" />
            <rect x="12" y="23" width="24" height="2" rx="1" fill={color} opacity="0.6" />
            <rect x="12" y="28" width="16" height="2" rx="1" fill={color} opacity="0.6" />
            <circle cx="39" cy="39" r="10" fill={color} />
            <text
                x="39"
                y="43"
                textAnchor="middle"
                fontSize="9"
                fill="white"
                fontFamily="Segoe UI"
                fontWeight="700"
            >
                PDF
            </text>
        </svg>
    );
};

const EducationFileIcon = ({ degree, institution, color = '#0891b2' }) => (
    <svg width="48" height="48" viewBox="0 0 52 52" aria-hidden="true">
        <path d="M8 3h22l10 10v36a2 2 0 01-2 2H10a2 2 0 01-2-2V5a2 2 0 012-2z" fill="#fff8f8" />
        <path d="M30 3l10 10H30V3z" fill={color} opacity="0.3" />
        <rect x="12" y="18" width="18" height="2" rx="1" fill={color} opacity="0.6" />
        <rect x="12" y="23" width="24" height="2" rx="1" fill={color} opacity="0.6" />
        <rect x="12" y="28" width="16" height="2" rx="1" fill={color} opacity="0.6" />
        <circle cx="39" cy="39" r="10" fill={color} />
        <text
            x="39"
            y="43"
            textAnchor="middle"
            fontSize="9"
            fill="white"
            fontFamily="Segoe UI"
            fontWeight="700"
        >
            PDF
        </text>
    </svg>
);

const CertificateIcon = ({ name, color = '#f59e0b', image }) => (
    <svg width="48" height="48" viewBox="0 0 52 52" aria-hidden="true">
        <rect
            x="4"
            y="6"
            width="44"
            height="36"
            rx="3"
            fill={color + '18'}
            stroke={color + '60'}
            strokeWidth="1"
        />
        {image ? (
            <foreignObject x="10" y="12" width="32" height="24">
                <div
                    xmlns="http://www.w3.org/1999/xhtml"
                    style={{
                        width: '100%',
                        height: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderRadius: '4px',
                        overflow: 'hidden',
                        background: color + '20',
                    }}
                >
                    <img
                        src={image}
                        alt={name}
                        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                    />
                </div>
            </foreignObject>
        ) : (
            <path d="M12 20h28v12H12z" fill={color + '40'} />
        )}
        <rect x="30" y="27" width="18" height="13" rx="3" fill={color} />
        <text
            x="39"
            y="38"
            textAnchor="middle"
            fontSize="7"
            fill="white"
            fontFamily="Segoe UI"
            fontWeight="700"
        >
            CERT
        </text>
    </svg>
);

const FOLDER_COLORS = {
    'Front End': '#f97316',
    Backend: '#22c55e',
    'Object-Oriented Programming (OOP)': '#8b5cf6',
    'Web 3.0 & Blockchain': '#06b6d4',
    'Mobile Development & Apps': '#ec4899',
    'Database Management System (DBMS)': '#3b82f6',
    'Graphic & Video Design': '#f43f5e',
    'Administrative & OS': '#64748b',
    'Networking Configuration': '#14b8a6',
};

const PROJECT_FOLDER_COLORS = {
    'Web App': '#3B82F6',
    'Android App': '#10B981',
    'Desktop App': '#8B5CF6',
    'VBA App': '#F59E0B',
};

const EXPERIENCE_FOLDER_COLORS = {
    Work: '#3B82F6',
    Organization: '#8B5CF6',
};

const FileExplorerContent = ({
    portfolioData,
    onMaximize,
    isMaximized = false,
    defaultCategory = 'public',
    navigateTo = null,
}) => {
    const [selected, setSelected] = useState(null);
    const [openedFile, setOpenedFile] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [activeSidebar, setActiveSidebar] = useState(defaultCategory || 'public');
    const [isMobile, setIsMobile] = useState(false);
    const [showSidebar, setShowSidebar] = useState(false);

    const [skillsCurrentFolder, setSkillsCurrentFolder] = useState(null);
    const [projectsCurrentCategory, setProjectsCurrentCategory] = useState(null);
    const [projectsCurrentProject, setProjectsCurrentProject] = useState(null);
    const [experienceCurrentFolder, setExperienceCurrentFolder] = useState(null);

    const [isSearchMode, setIsSearchMode] = useState(false);

    const searchRef = useRef(null);
    const isInitialMount = useRef(true);

    // Detect mobile screen size
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };

        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    // Auto-hide sidebar on mobile when navigating
    useEffect(() => {
        if (isMobile) {
            setShowSidebar(false);
        }
    }, [activeSidebar, isMobile]);

    useEffect(() => {
        if (!navigateTo) return;
        const { app, data } = navigateTo;

        const category = data?.category?.toLowerCase();
        if (category && FILE_CATEGORIES[category]) {
            setActiveSidebar(category);
            setSkillsCurrentFolder(null);
            setProjectsCurrentCategory(null);
            setProjectsCurrentProject(null);
            setExperienceCurrentFolder(null);
            setSearchQuery('');
            setSelected(null);
        }

        if (app === 'skill-item' && data?.folderPath) {
            setSkillsCurrentFolder(data.folderPath);
        }
        if (app === 'project-detail' && data?.folderPath) {
            setProjectsCurrentCategory(data.folderPath);
        }
        if (app === 'experience-detail' && data?.folderPath) {
            setExperienceCurrentFolder(data.folderPath);
        }

        const autoOpenApps = [
            'skill-item',
            'project-detail',
            'experience-detail',
            'certificate-view',
            'education-detail',
            'resume',
            'about',
        ];

        if (autoOpenApps.includes(app) && data) {
            let fileToOpen = null;

            if (app === 'skill-item' && data.skillData) {
                fileToOpen = {
                    id: data.id,
                    name: data.name,
                    app: 'skill-item',
                    type: 'skill-item',
                    skillData: data.skillData,
                };
            } else if (app === 'project-detail' && data.projectData) {
                fileToOpen = {
                    id: data.id,
                    name: data.name,
                    app: 'project-detail',
                    type: 'project-item',
                    projectData: data.projectData,
                };
            } else if (app === 'experience-detail' && data.experienceData) {
                fileToOpen = {
                    id: data.id,
                    name: data.name,
                    app: 'experience-detail',
                    type: 'experience-file',
                    experienceData: data.experienceData,
                };
            } else if (app === 'certificate-view' && data.certificateData) {
                fileToOpen = {
                    id: data.id,
                    name: data.name,
                    app: 'certificate-view',
                    type: 'certificate-item',
                    certificateData: data.certificateData,
                };
            } else if (app === 'education-detail' && data.educationData) {
                fileToOpen = {
                    id: data.id,
                    name: data.name,
                    app: 'education-detail',
                    type: 'education-file',
                    educationData: data.educationData,
                };
            } else if (app === 'resume') {
                fileToOpen = {
                    id: 'resume-file',
                    name: portfolioData?.resume?.name || 'Resume.pdf',
                    app: 'resume-view',
                    type: 'resume-file',
                    resumeData: portfolioData?.resume,
                };
            } else if (app === 'about') {
                fileToOpen = {
                    id: 'about',
                    name: 'About',
                    app: 'about',
                    type: 'about-file',
                };
            }

            if (fileToOpen) {
                setTimeout(() => {
                    setOpenedFile(fileToOpen);
                    setSelected(fileToOpen.id);
                }, 100);
            }
        }
    }, [navigateTo]);

    useEffect(() => {
        if (isInitialMount.current) {
            isInitialMount.current = false;
            if (defaultCategory && FILE_CATEGORIES[defaultCategory]) {
                setActiveSidebar(defaultCategory);
            }
        }
    }, [defaultCategory]);

    useEffect(() => {
        if (activeSidebar !== 'skills') {
            setSkillsCurrentFolder(null);
        }
        if (activeSidebar !== 'projects') {
            setProjectsCurrentCategory(null);
            setProjectsCurrentProject(null);
        }
        if (activeSidebar !== 'experience') {
            setExperienceCurrentFolder(null);
        }
    }, [activeSidebar]);

    const FILE_CATEGORIES = {
        about: ['about'],
        skills: ['skills'],
        projects: ['projects'],
        resume: ['resume'],
        experience: ['experience'],
        education: ['education'],
        certificates: ['certificates'],
        public: [
            'favicon',
            'icons',
            'logos1',
            'logos2',
            'bg-windows',
            'about',
            'resume',
            'skills',
            'projects',
            'experience',
            'education',
            'certificates',
        ],
    };

    const allFiles = [
        {
            id: 'favicon',
            name: 'favicon',
            icon: <EdgeIcon />,
            app: null,
            tags: ['favicon', 'edge', 'browser', 'icon'],
        },
        {
            id: 'icons',
            name: 'icons',
            icon: <EdgeIcon />,
            app: null,
            tags: ['icons', 'edge', 'browser'],
        },
        {
            id: 'logos1',
            name: 'logos1',
            icon: <LogoDarkIcon />,
            app: null,
            tags: ['logo', 'dark', 'brand'],
        },
        {
            id: 'logos2',
            name: 'logos2',
            icon: <LogoLightIcon />,
            app: null,
            tags: ['logo', 'light', 'brand'],
        },
        {
            id: 'bg-windows',
            name: 'bg-windows',
            icon: <BgWindowsIcon />,
            app: null,
            tags: ['background', 'wallpaper', 'windows', 'gambar'],
        },
        {
            id: 'about',
            name: 'About',
            icon: <NotepadIcon />,
            app: 'about',
            tags: ['about', 'notepad', 'text', 'info', 'halo', 'developer'],
        },
        {
            id: 'resume',
            name: 'Resume',
            icon: <PdfIcon />,
            app: 'resume',
            tags: ['resume', 'cv', 'pdf', 'dokumen', 'lamaran'],
        },
        {
            id: 'skills',
            name: 'Skills',
            icon: <ImageFileIcon color="#0078d7" label="SKL" />,
            app: 'skills',
            tags: [
                'skills',
                'react',
                'tailwind',
                'nodejs',
                'typescript',
                'figma',
                'coding',
                'kemampuan',
            ],
        },
        {
            id: 'projects',
            name: 'Projects',
            icon: <ImageFileIcon color="#107c10" label="PRJ" />,
            app: 'projects',
            tags: ['projects', 'ecommerce', 'dashboard', 'portfolio', 'aplikasi', 'project'],
        },
        {
            id: 'experience',
            name: 'Experience',
            icon: <ImageFileIcon color="#7c3aed" label="EXP" />,
            app: 'experience',
            tags: ['experience', 'kerja', 'pengalaman', 'job', 'career'],
        },
        {
            id: 'education',
            name: 'Education',
            icon: <ImageFileIcon color="#0891b2" label="EDU" />,
            app: 'education',
            tags: ['education', 'kuliah', 'pendidikan', 'school', 'university'],
        },
        {
            id: 'certificates',
            name: 'Certificates',
            icon: <ImageFileIcon color="#dc2626" label="CRT" />,
            app: 'certificates',
            tags: ['certificates', 'sertifikat', 'penghargaan', 'award', 'certification'],
        },
    ];

    const sidebarGroups = [
        {
            label: 'Portfolio',
            items: [
                { id: 'about', label: 'About', icon: <SidebarNotepad />, app: 'about' },
                {
                    id: 'skills',
                    label: 'Skills',
                    icon: <SidebarImg color="#0078d7" />,
                    app: 'skills',
                },
                {
                    id: 'projects',
                    label: 'Projects',
                    icon: <SidebarImg color="#107c10" />,
                    app: 'projects',
                },
                {
                    id: 'experience',
                    label: 'Experience',
                    icon: <SidebarImg color="#7c3aed" />,
                    app: 'experience',
                },
                {
                    id: 'education',
                    label: 'Education',
                    icon: <SidebarImg color="#0891b2" />,
                    app: 'education',
                },
                {
                    id: 'certificates',
                    label: 'Certificates',
                    icon: <SidebarImg color="#dc2626" />,
                    app: 'certificates',
                },
                { id: 'resume', label: 'Resume', icon: <SidebarPdf />, app: 'resume' },
            ],
        },
        {
            label: 'Files',
            items: [{ id: 'public', label: 'public', icon: <SidebarFolder />, app: null }],
        },
    ];

    const q = searchQuery.toLowerCase().trim();

    const visibleFiles = useMemo(() => {
        let files = allFiles;

        if (activeSidebar && activeSidebar !== 'public' && FILE_CATEGORIES[activeSidebar] && !q) {
            files = files.filter((f) => FILE_CATEGORIES[activeSidebar].includes(f.id));
        }

        if (activeSidebar === 'skills' && portfolioData?.skills) {
            if (q) {
                const searchResults = [];
                Object.entries(portfolioData.skills).forEach(([categoryName, skills]) => {
                    skills.forEach((skill) => {
                        const searchText =
                            `${skill.name} ${skill.description || ''} ${categoryName}`.toLowerCase();
                        if (searchText.includes(q)) {
                            searchResults.push({
                                id: `skill-search-${categoryName}-${skill.name}`,
                                name: skill.name,
                                icon: (
                                    <SkillItemIcon
                                        name={skill.name}
                                        color={skill.color}
                                        image={skill.image}
                                    />
                                ),
                                app: 'skill-item',
                                type: 'skill-item',
                                skillData: skill,
                                category: categoryName,
                                tags: [
                                    skill.name.toLowerCase(),
                                    skill.description?.toLowerCase() || '',
                                    categoryName.toLowerCase(),
                                ],
                            });
                        }
                    });
                });
                return searchResults;
            } else if (skillsCurrentFolder) {
                const skillsInFolder = portfolioData.skills[skillsCurrentFolder] || [];
                return skillsInFolder.map((skill) => ({
                    id: `skill-${skillsCurrentFolder}-${skill.name}`,
                    name: skill.name,
                    icon: (
                        <SkillItemIcon name={skill.name} color={skill.color} image={skill.image} />
                    ),
                    app: 'skill-item',
                    type: 'skill-item',
                    skillData: skill,
                    tags: [skill.name.toLowerCase(), skill.description?.toLowerCase() || ''],
                }));
            } else {
                return Object.keys(portfolioData.skills).map((folderName) => ({
                    id: `folder-${folderName}`,
                    name: folderName,
                    icon: (
                        <SkillFolderIcon
                            name={folderName}
                            color={FOLDER_COLORS[folderName] || '#fbbf24'}
                        />
                    ),
                    app: null,
                    type: 'skill-folder',
                    folderName: folderName,
                    count: portfolioData.skills[folderName]?.length || 0,
                    tags: [folderName.toLowerCase(), 'folder', 'skills'],
                }));
            }
        }

        if (activeSidebar === 'projects' && portfolioData?.projects) {
            if (q) {
                const searchResults = [];
                Object.entries(portfolioData.projects).forEach(([categoryName, projects]) => {
                    projects.forEach((project) => {
                        const searchText =
                            `${project.name} ${project.description || ''} ${project.tech.join(' ')} ${categoryName}`.toLowerCase();
                        if (searchText.includes(q)) {
                            searchResults.push({
                                id: `proj-search-${categoryName}-${project.slug}`,
                                name: project.name,
                                icon: (
                                    <ProjectItemIcon
                                        name={project.name}
                                        color={project.color}
                                        images={project.images}
                                    />
                                ),
                                app: 'project-detail',
                                type: 'project-item',
                                projectData: project,
                                category: categoryName,
                                tags: [
                                    project.name.toLowerCase(),
                                    project.description?.toLowerCase() || '',
                                    ...project.tech.map((t) => t.toLowerCase()),
                                    categoryName.toLowerCase(),
                                ],
                            });
                        }
                    });
                });
                return searchResults;
            } else if (projectsCurrentCategory && !projectsCurrentProject) {
                const projectsInCategory = portfolioData.projects[projectsCurrentCategory] || [];
                return projectsInCategory.map((project) => ({
                    id: `proj-${projectsCurrentCategory}-${project.slug}`,
                    name: project.name,
                    icon: (
                        <ProjectItemIcon
                            name={project.name}
                            color={project.color}
                            images={project.images}
                        />
                    ),
                    app: 'project-detail',
                    type: 'project-item',
                    projectData: project,
                    tags: [
                        project.name.toLowerCase(),
                        project.description?.toLowerCase() || '',
                        ...project.tech.map((t) => t.toLowerCase()),
                    ],
                }));
            } else if (projectsCurrentCategory && projectsCurrentProject) {
                const project = portfolioData.projects[projectsCurrentCategory]?.find(
                    (p) => p.slug === projectsCurrentProject
                );
                if (!project) return [];
                return project.images.map((img, idx) => ({
                    id: `proj-img-${projectsCurrentProject}-${idx}`,
                    name: `Screenshot ${idx + 1}`,
                    icon: (
                        <svg width="48" height="48" viewBox="0 0 52 52" aria-hidden="true">
                            <rect
                                x="4"
                                y="6"
                                width="44"
                                height="36"
                                rx="3"
                                fill="#E5E7EB"
                                stroke="#9CA3AF"
                                strokeWidth="1"
                            />
                            <image
                                href={img}
                                x="6"
                                y="8"
                                width="40"
                                height="32"
                                preserveAspectRatio="xMidYMid slice"
                                style={{ borderRadius: '2px' }}
                            />
                            <text
                                x="39"
                                y="48"
                                textAnchor="middle"
                                fontSize="6"
                                fill="#6B7280"
                                fontFamily="Segoe UI"
                            >
                                IMG {idx + 1}
                            </text>
                        </svg>
                    ),
                    app: 'project-image',
                    type: 'project-image',
                    imageData: { src: img, idx: idx + 1, projectName: project.name },
                    tags: ['screenshot', 'image', project.name.toLowerCase()],
                }));
            } else {
                return Object.keys(portfolioData.projects).map((categoryName) => ({
                    id: `proj-cat-${categoryName}`,
                    name: categoryName,
                    icon: (
                        <ProjectFolderIcon
                            name={categoryName}
                            color={PROJECT_FOLDER_COLORS[categoryName]}
                        />
                    ),
                    app: null,
                    type: 'project-category',
                    categoryName: categoryName,
                    count: portfolioData.projects[categoryName]?.length || 0,
                    tags: [categoryName.toLowerCase(), 'category', 'projects'],
                }));
            }
        }

        if (activeSidebar === 'experience' && portfolioData?.experience) {
            if (q) {
                const searchResults = [];
                Object.entries(portfolioData.experience).forEach(([categoryName, experiences]) => {
                    experiences.forEach((exp) => {
                        const searchText =
                            `${exp.position} ${exp.company} ${exp.description || ''} ${exp.skills.join(' ')} ${categoryName}`.toLowerCase();
                        if (searchText.includes(q)) {
                            searchResults.push({
                                id: `exp-search-${categoryName}-${exp.id}`,
                                name: `${exp.position} - ${exp.company}`,
                                icon: (
                                    <ExperienceFileIcon
                                        position={exp.position}
                                        company={exp.company}
                                        color={exp.color}
                                    />
                                ),
                                app: 'experience-detail',
                                type: 'experience-file',
                                experienceData: exp,
                                category: categoryName,
                                tags: [
                                    exp.position.toLowerCase(),
                                    exp.company.toLowerCase(),
                                    exp.type?.toLowerCase() || '',
                                    ...exp.skills.map((s) => s.toLowerCase()),
                                    categoryName.toLowerCase(),
                                ],
                            });
                        }
                    });
                });
                return searchResults;
            } else if (experienceCurrentFolder) {
                const experiencesInFolder = portfolioData.experience[experienceCurrentFolder] || [];
                return experiencesInFolder.map((exp) => ({
                    id: `exp-${experienceCurrentFolder}-${exp.id}`,
                    name: `${exp.position} - ${exp.company}`,
                    icon: (
                        <ExperienceFileIcon
                            position={exp.position}
                            company={exp.company}
                            color={exp.color}
                        />
                    ),
                    app: 'experience-detail',
                    type: 'experience-file',
                    experienceData: exp,
                    tags: [
                        exp.position.toLowerCase(),
                        exp.company.toLowerCase(),
                        exp.type?.toLowerCase() || '',
                        ...exp.skills.map((s) => s.toLowerCase()),
                    ],
                }));
            } else {
                return Object.keys(portfolioData.experience).map((folderName) => ({
                    id: `exp-cat-${folderName}`,
                    name: folderName,
                    icon: (
                        <ExperienceFolderIcon
                            name={folderName}
                            color={EXPERIENCE_FOLDER_COLORS[folderName]}
                        />
                    ),
                    app: null,
                    type: 'experience-category',
                    folderName: folderName,
                    count: portfolioData.experience[folderName]?.length || 0,
                    tags: [folderName.toLowerCase(), 'category', 'experience'],
                }));
            }
        }

        if (activeSidebar === 'education' && portfolioData?.education) {
            if (q) {
                const edu = portfolioData.education;
                const searchText =
                    `${edu.degree} ${edu.institution} ${edu.description || ''}`.toLowerCase();
                if (searchText.includes(q)) {
                    return [
                        {
                            id: 'education-file',
                            name: `${edu.degree} - ${edu.institution}`,
                            icon: (
                                <EducationFileIcon
                                    degree={edu.degree}
                                    institution={edu.institution}
                                    color={edu.color}
                                />
                            ),
                            app: 'education-detail',
                            type: 'education-file',
                            educationData: edu,
                            tags: ['education', 'university', 'degree', 'gpa'],
                        },
                    ];
                }
                return [];
            }
            const edu = portfolioData.education;
            return [
                {
                    id: 'education-file',
                    name: `${edu.degree} - ${edu.institution}`,
                    icon: (
                        <EducationFileIcon
                            degree={edu.degree}
                            institution={edu.institution}
                            color={edu.color}
                        />
                    ),
                    app: 'education-detail',
                    type: 'education-file',
                    educationData: edu,
                    tags: ['education', 'university', 'degree', 'gpa'],
                },
            ];
        }

        if (activeSidebar === 'certificates' && portfolioData?.certificates) {
            if (q) {
                return portfolioData.certificates
                    .filter((cert) => {
                        const searchText = `${cert.name} ${cert.issuer}`.toLowerCase();
                        return searchText.includes(q);
                    })
                    .map((cert) => ({
                        id: `cert-${cert.name.replace(/\s+/g, '-')}`,
                        name: cert.name,
                        icon: (
                            <CertificateIcon name={cert.name} color="#f59e0b" image={cert.image} />
                        ),
                        app: 'certificate-view',
                        type: 'certificate-item',
                        certificateData: cert,
                        tags: [
                            cert.name.toLowerCase(),
                            cert.issuer.toLowerCase(),
                            'certificate',
                            'sertifikat',
                        ],
                    }));
            }
            return portfolioData.certificates.map((cert) => ({
                id: `cert-${cert.name.replace(/\s+/g, '-')}`,
                name: cert.name,
                icon: <CertificateIcon name={cert.name} color="#f59e0b" image={cert.image} />,
                app: 'certificate-view',
                type: 'certificate-item',
                certificateData: cert,
                tags: [
                    cert.name.toLowerCase(),
                    cert.issuer.toLowerCase(),
                    'certificate',
                    'sertifikat',
                ],
            }));
        }

        if (activeSidebar === 'resume' && portfolioData?.resume) {
            if (q) {
                const searchText = `${portfolioData.resume.name} resume cv`.toLowerCase();
                if (searchText.includes(q)) {
                    return [
                        {
                            id: 'resume-file',
                            name: portfolioData.resume.name || 'Resume.pdf',
                            icon: <PdfIcon />,
                            app: 'resume-view',
                            type: 'resume-file',
                            resumeData: portfolioData.resume,
                            tags: ['resume', 'cv', 'pdf', 'dokumen', 'lamaran'],
                        },
                    ];
                }
                return [];
            }
            return [
                {
                    id: 'resume-file',
                    name: portfolioData.resume.name || 'Resume.pdf',
                    icon: <PdfIcon />,
                    app: 'resume-view',
                    type: 'resume-file',
                    resumeData: portfolioData.resume,
                    tags: ['resume', 'cv', 'pdf', 'dokumen', 'lamaran'],
                },
            ];
        }

        if (activeSidebar === 'public') {
            const publicFolders = [
                {
                    id: 'pub-folder-about',
                    name: 'About',
                    icon: <SkillFolderIcon name="About" color="#64748b" />,
                    app: null,
                    type: 'public-folder',
                    targetSidebar: 'about',
                    tags: ['about', 'info', 'developer'],
                },
                {
                    id: 'pub-folder-resume',
                    name: 'Resume',
                    icon: <SkillFolderIcon name="Resume" color="#dc2626" />,
                    app: null,
                    type: 'public-folder',
                    targetSidebar: 'resume',
                    tags: ['resume', 'cv', 'pdf'],
                },
                {
                    id: 'pub-folder-skills',
                    name: 'Skills',
                    icon: <SkillFolderIcon name="Skills" color="#0078d7" />,
                    app: null,
                    type: 'public-folder',
                    targetSidebar: 'skills',
                    tags: ['skills', 'coding', 'kemampuan'],
                },
                {
                    id: 'pub-folder-projects',
                    name: 'Projects',
                    icon: <SkillFolderIcon name="Projects" color="#107c10" />,
                    app: null,
                    type: 'public-folder',
                    targetSidebar: 'projects',
                    tags: ['projects', 'portfolio', 'aplikasi'],
                },
                {
                    id: 'pub-folder-experience',
                    name: 'Experience',
                    icon: <SkillFolderIcon name="Experience" color="#7c3aed" />,
                    app: null,
                    type: 'public-folder',
                    targetSidebar: 'experience',
                    tags: ['experience', 'kerja', 'pengalaman'],
                },
                {
                    id: 'pub-folder-education',
                    name: 'Education',
                    icon: <SkillFolderIcon name="Education" color="#0891b2" />,
                    app: null,
                    type: 'public-folder',
                    targetSidebar: 'education',
                    tags: ['education', 'kuliah', 'pendidikan'],
                },
                {
                    id: 'pub-folder-certificates',
                    name: 'Certificates',
                    icon: <SkillFolderIcon name="Certificates" color="#f59e0b" />,
                    app: null,
                    type: 'public-folder',
                    targetSidebar: 'certificates',
                    tags: ['certificates', 'sertifikat', 'award'],
                },
            ];

            if (q) {
                return publicFolders.filter(
                    (f) =>
                        f.name.toLowerCase().includes(q) ||
                        f.tags?.some((t) => t.toLowerCase().includes(q))
                );
            }
            return publicFolders;
        }

        if (q) {
            files = files.filter(
                (f) =>
                    f.name.toLowerCase().includes(q) ||
                    f.tags?.some((t) => t.toLowerCase().includes(q))
            );
        }
        return files;
    }, [
        activeSidebar,
        q,
        skillsCurrentFolder,
        projectsCurrentCategory,
        projectsCurrentProject,
        experienceCurrentFolder,
        portfolioData,
    ]);

    const searchContext = useMemo(() => {
        if (activeSidebar === 'skills' && skillsCurrentFolder) return skillsCurrentFolder;
        if (activeSidebar === 'projects') {
            if (projectsCurrentProject) return projectsCurrentProject;
            if (projectsCurrentCategory) return projectsCurrentCategory;
        }
        return activeSidebar !== 'public' ? activeSidebar : 'public';
    }, [activeSidebar, skillsCurrentFolder, projectsCurrentCategory, projectsCurrentProject]);

    const searchPath = useMemo(() => {
        const paths = [];

        if (activeSidebar === 'skills' && skillsCurrentFolder) {
            paths.push(skillsCurrentFolder);
        }

        if (activeSidebar === 'projects') {
            if (projectsCurrentCategory) {
                paths.push(projectsCurrentCategory);
            }

            if (projectsCurrentProject) {
                paths.push(projectsCurrentProject);
            }
        }

        return paths.join(' > ');
    }, [activeSidebar, skillsCurrentFolder, projectsCurrentCategory, projectsCurrentProject]);

    const activeName =
        activeSidebar && activeSidebar !== 'public'
            ? activeSidebar.charAt(0).toUpperCase() + activeSidebar.slice(1)
            : null;

    const breadcrumbItems = useMemo(() => {
        const items = [
            { label: 'This PC', id: 'root' },
            { label: 'My-Portfolio', id: 'portfolio' },
            { label: activeSidebar === 'public' ? 'public' : activeSidebar, id: activeSidebar },
        ];

        if (activeSidebar === 'skills' && skillsCurrentFolder) {
            items.push({ label: skillsCurrentFolder, id: skillsCurrentFolder });
        }

        if (activeSidebar === 'projects') {
            if (projectsCurrentCategory) {
                items.push({ label: projectsCurrentCategory, id: projectsCurrentCategory });
            }
            if (projectsCurrentProject) {
                const project = portfolioData.projects[projectsCurrentCategory]?.find(
                    (p) => p.slug === projectsCurrentProject
                );
                items.push({
                    label: project?.name || projectsCurrentProject,
                    id: projectsCurrentProject,
                });
            }
        }

        if (activeSidebar === 'experience') {
            if (experienceCurrentFolder) {
                items.push({ label: experienceCurrentFolder, id: experienceCurrentFolder });
            }
        }

        return items;
    }, [
        activeSidebar,
        skillsCurrentFolder,
        projectsCurrentCategory,
        projectsCurrentProject,
        experienceCurrentFolder,
        portfolioData,
    ]);

    const handleSidebarClick = (item) => {
        setActiveSidebar(item.id);
        setSkillsCurrentFolder(null);
        setProjectsCurrentCategory(null);
        setProjectsCurrentProject(null);
        setExperienceCurrentFolder(null);
        setSearchQuery('');
        setSelected(null);
    };

    const handleFileClick = (file) => {
        if (file.type === 'public-folder') {
            setActiveSidebar(file.targetSidebar);
            setSkillsCurrentFolder(null);
            setProjectsCurrentCategory(null);
            setProjectsCurrentProject(null);
            setExperienceCurrentFolder(null);
            setSelected(null);
            return;
        }

        if (file.type === 'skill-folder') {
            setSkillsCurrentFolder(file.folderName);
            setSelected(null);
            return;
        }

        if (file.type === 'project-category') {
            setProjectsCurrentCategory(file.categoryName);
            setSelected(null);
            return;
        }

        if (file.type === 'experience-category') {
            setExperienceCurrentFolder(file.folderName);
            setSelected(null);
            return;
        }

        if (file.app) {
            setOpenedFile(file);
            setSelected(file.id);
            return;
        }

        setSelected(file.id);
    };

    const handleBackNavigation = () => {
        if (activeSidebar === 'skills') {
            setSkillsCurrentFolder(null);
        } else if (activeSidebar === 'projects') {
            if (projectsCurrentProject) {
                setProjectsCurrentProject(null);
            } else if (projectsCurrentCategory) {
                setProjectsCurrentCategory(null);
            }
        } else if (activeSidebar === 'experience') {
            setExperienceCurrentFolder(null);
        }
        setSelected(null);
    };

    const handleBackToProjectsCategory = () => {
        if (projectsCurrentProject) {
            setProjectsCurrentProject(null);
        } else if (projectsCurrentCategory) {
            setProjectsCurrentCategory(null);
        }
        setSelected(null);
    };

    const handleBackToExperienceFolder = () => {
        if (experienceCurrentFolder) {
            setExperienceCurrentFolder(null);
            setSelected(null);
        }
    };

    const handleBreadcrumbClick = (item) => {
        if (item.id === 'skills' && activeSidebar === 'skills') {
            setSkillsCurrentFolder(null);
        }
        if (item.id === 'projects' && activeSidebar === 'projects') {
            setProjectsCurrentCategory(null);
            setProjectsCurrentProject(null);
        }
        if (projectsCurrentCategory && item.id === projectsCurrentCategory) {
            setProjectsCurrentProject(null);
        }
        if (item.id === 'experience' && activeSidebar === 'experience') {
            setExperienceCurrentFolder(null);
        }
    };

    const handleBackToSkillsFolders = () => {
        setSkillsCurrentFolder(null);
        setSelected(null);
    };

    const handleSearchChange = (e) => {
        const value = e.target.value;
        setSearchQuery(value);
        setIsSearchMode(value.length > 0);
    };

    const handleSearchClear = () => {
        setSearchQuery('');
        setIsSearchMode(false);
        if (searchRef.current) {
            searchRef.current.focus();
        }
    };

    return (
        <div
            style={{
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                width: '100%',
                fontSize: 12,
                fontFamily: "'Segoe UI', sans-serif",
                position: 'relative',
                background: '#fff',
                overflow: 'hidden',
            }}
        >
            {/* ── Toolbar ── */}
            <div
                style={{
                    background: '#f3f3f3',
                    padding: isMobile ? '4px 6px' : '4px 8px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: isMobile ? 3 : 4,
                    borderBottom: '1px solid #e0e0e0',
                    flexShrink: 0,
                    flexWrap: 'wrap',
                }}
            >
                {/* Mobile sidebar toggle */}
                {isMobile && (
                    <button
                        onClick={() => setShowSidebar(!showSidebar)}
                        style={{
                            width: 26,
                            height: 26,
                            border: 'none',
                            background: 'transparent',
                            borderRadius: 4,
                            cursor: 'pointer',
                            fontSize: 14,
                            color: '#555',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                        onMouseEnter={(e) =>
                            (e.currentTarget.style.background = 'rgba(0,0,0,0.07)')
                        }
                        onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                        aria-label="Toggle sidebar"
                        title="Menu"
                    >
                        ☰
                    </button>
                )}

                {(activeSidebar === 'skills' && skillsCurrentFolder) ||
                (activeSidebar === 'projects' &&
                    (projectsCurrentCategory || projectsCurrentProject)) ||
                (activeSidebar === 'experience' && experienceCurrentFolder) ||
                isSearchMode ? (
                    <button
                        onClick={() => {
                            if (isSearchMode) {
                                handleSearchClear();
                            } else {
                                handleBackNavigation();
                            }
                        }}
                        style={{
                            width: 26,
                            height: 26,
                            border: 'none',
                            background: 'transparent',
                            borderRadius: 4,
                            cursor: 'pointer',
                            fontSize: 13,
                            color: '#555',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                        onMouseEnter={(e) =>
                            (e.currentTarget.style.background = 'rgba(0,0,0,0.07)')
                        }
                        onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                        aria-label={isSearchMode ? 'Clear search' : 'Back'}
                        title={isSearchMode ? 'Hapus pencarian' : 'Kembali'}
                    >
                        {isSearchMode ? '✕' : '←'}
                    </button>
                ) : null}

                {!isMobile &&
                    ['→', '↑', '↻'].map((b) => (
                        <button
                            key={b}
                            style={{
                                width: 26,
                                height: 26,
                                border: 'none',
                                background: 'transparent',
                                borderRadius: 4,
                                cursor: 'pointer',
                                fontSize: 13,
                                color: '#555',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                            onMouseEnter={(e) =>
                                (e.currentTarget.style.background = 'rgba(0,0,0,0.07)')
                            }
                            onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                            aria-label={`Navigate ${b}`}
                        >
                            {b}
                        </button>
                    ))}

                {/* Breadcrumb */}
                <div
                    style={{
                        flex: 1,
                        background: 'white',
                        border: '1px solid #ccc',
                        borderRadius: 4,
                        height: 26,
                        padding: '0 10px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 3,
                        fontSize: 11,
                        overflow: 'hidden',
                        color: '#555',
                        minWidth: isMobile ? 100 : 0,
                        order: isMobile ? 1 : 0,
                        flexBasis: isMobile ? '100%' : 'auto',
                    }}
                >
                    {breadcrumbItems.map((item, index) => (
                        <React.Fragment key={item.id}>
                            {index > 0 && <span style={{ color: '#bbb' }}>›</span>}
                            <span
                                style={{
                                    color:
                                        index === breadcrumbItems.length - 1 ? '#0078d7' : '#555',
                                    fontWeight: index === breadcrumbItems.length - 1 ? 600 : 400,
                                    cursor:
                                        item.id === 'skills' && activeSidebar === 'skills'
                                            ? 'pointer'
                                            : 'default',
                                    whiteSpace: 'nowrap',
                                }}
                                onClick={() => handleBreadcrumbClick(item)}
                            >
                                {item.label}
                            </span>
                        </React.Fragment>
                    ))}
                </div>

                {/* Search */}
                <div
                    style={{
                        background: 'white',
                        border: `1px solid ${q ? '#0078d7' : '#ccc'}`,
                        borderRadius: 4,
                        height: 26,
                        padding: '0 7px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 5,
                        width: isMobile ? (isSearchMode ? '100%' : 32) : 155,
                        flexShrink: 0,
                        transition: 'width 0.2s ease, border-color 0.2s ease',
                        order: isMobile ? 0 : 1,
                    }}
                >
                    <svg
                        width="11"
                        height="11"
                        viewBox="0 0 16 16"
                        style={{ flexShrink: 0 }}
                        aria-hidden="true"
                    >
                        <circle
                            cx="6.5"
                            cy="6.5"
                            r="5"
                            stroke={q ? '#0078d7' : '#aaa'}
                            strokeWidth="1.5"
                            fill="none"
                        />
                        <line
                            x1="10.5"
                            y1="10.5"
                            x2="14"
                            y2="14"
                            stroke={q ? '#0078d7' : '#aaa'}
                            strokeWidth="1.5"
                        />
                    </svg>
                    <input
                        ref={searchRef}
                        value={searchQuery}
                        onChange={handleSearchChange}
                        placeholder={
                            isMobile && !isSearchMode
                                ? ''
                                : `Search in ${searchContext || 'all'}...`
                        }
                        style={{
                            border: 'none',
                            outline: 'none',
                            background: 'transparent',
                            fontSize: 11,
                            color: '#333',
                            width: '100%',
                            fontFamily: "'Segoe UI', sans-serif",
                            display: isMobile && !isSearchMode ? 'none' : 'block',
                        }}
                        aria-label="Search files"
                    />
                    {searchQuery && (
                        <button
                            onClick={handleSearchClear}
                            style={{
                                border: 'none',
                                background: 'transparent',
                                cursor: 'pointer',
                                color: '#888',
                                fontSize: 11,
                                padding: 0,
                                lineHeight: 1,
                                flexShrink: 0,
                            }}
                            aria-label="Clear search"
                        >
                            ✕
                        </button>
                    )}
                </div>
            </div>

            {/* ── Ribbon ── */}
            {!isMobile && (
                <div
                    style={{
                        background: '#f9f9f9',
                        padding: '2px 6px',
                        display: 'flex',
                        gap: 1,
                        borderBottom: '1px solid #e0e0e0',
                        flexShrink: 0,
                    }}
                >
                    {['New', 'Sort', 'View ∨', '···'].map((b) => (
                        <button
                            key={b}
                            style={{
                                padding: '3px 8px',
                                border: 'none',
                                background: 'transparent',
                                borderRadius: 4,
                                cursor: 'pointer',
                                fontSize: 11,
                                color: '#333',
                                fontFamily: "'Segoe UI',sans-serif",
                            }}
                            onMouseEnter={(e) =>
                                (e.currentTarget.style.background = 'rgba(0,0,0,0.07)')
                            }
                            onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                        >
                            {b}
                        </button>
                    ))}
                    <div style={{ flex: 1 }} />
                    <button
                        style={{
                            padding: '3px 8px',
                            border: 'none',
                            background: 'transparent',
                            borderRadius: 4,
                            cursor: 'pointer',
                            fontSize: 11,
                            color: '#333',
                            fontFamily: "'Segoe UI',sans-serif",
                        }}
                    >
                        Details
                    </button>
                </div>
            )}

            {/* ── Body ── */}
            <div
                style={{
                    display: 'flex',
                    flex: 1,
                    overflow: 'hidden',
                    minHeight: 0,
                    position: 'relative',
                }}
            >
                {/* Sidebar Overlay for Mobile */}
                {isMobile && showSidebar && (
                    <div
                        onClick={() => isMobile && showSidebar && setShowSidebar(false)}
                        style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            background: 'rgba(0,0,0,0.3)',
                            zIndex: 10,
                            opacity: isMobile && showSidebar ? 1 : 0,
                            pointerEvents: isMobile && showSidebar ? 'auto' : 'none',
                            transition: 'opacity 0.2s ease',
                        }}
                    />
                )}

                {/* Sidebar */}
                <div
                    style={{
                        width: isMobile ? 200 : 162,
                        background: '#f3f3f3',
                        borderRight: '1px solid #e0e0e0',
                        padding: '6px 0',
                        overflowY: 'auto',
                        flexShrink: 0,
                        position: isMobile ? 'absolute' : 'relative',
                        left: 0,
                        top: 0,
                        bottom: 0,
                        zIndex: isMobile ? 11 : 1,
                        transform: isMobile
                            ? showSidebar
                                ? 'translateX(0)'
                                : 'translateX(-100%)'
                            : 'none',
                        transition: 'transform 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                        willChange: 'transform',
                        boxShadow: isMobile && showSidebar ? '2px 0 8px rgba(0,0,0,0.1)' : 'none',
                    }}
                    role="navigation"
                    aria-label="File categories"
                >
                    {sidebarGroups.map((group) => (
                        <div key={group.label}>
                            <div
                                style={{
                                    padding: '8px 12px 3px',
                                    fontSize: 10,
                                    color: '#888',
                                    fontWeight: 700,
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.5px',
                                }}
                            >
                                {group.label}
                            </div>
                            {group.items.map((item) => {
                                const isActive = activeSidebar === item.id;
                                return (
                                    <div
                                        key={item.id}
                                        onClick={() => handleSidebarClick(item)}
                                        style={{
                                            padding: '5px 10px',
                                            fontSize: 12,
                                            color: isActive ? '#0078d7' : '#222',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 7,
                                            borderRadius: 4,
                                            margin: '1px 4px',
                                            background: isActive
                                                ? 'rgba(0,120,215,0.1)'
                                                : 'transparent',
                                            fontWeight: isActive ? 600 : 400,
                                            transition: 'background 0.1s',
                                            userSelect: 'none',
                                        }}
                                        onMouseEnter={
                                            !isMobile
                                                ? (e) => {
                                                      if (!isActive)
                                                          e.currentTarget.style.background =
                                                              'rgba(0,0,0,0.05)';
                                                  }
                                                : undefined
                                        }
                                        onMouseLeave={
                                            !isMobile
                                                ? (e) => {
                                                      if (!isActive)
                                                          e.currentTarget.style.background =
                                                              'transparent';
                                                  }
                                                : undefined
                                        }
                                        role="button"
                                        aria-pressed={isActive}
                                    >
                                        {item.icon}
                                        <span
                                            style={{
                                                overflow: 'hidden',
                                                textOverflow: 'ellipsis',
                                                whiteSpace: 'nowrap',
                                            }}
                                        >
                                            {item.label}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    ))}
                </div>

                {/* Main area */}
                <motion.div
                    key={`${activeSidebar}-${skillsCurrentFolder}-${projectsCurrentCategory}-${projectsCurrentProject}-${experienceCurrentFolder}`}
                    initial={isMobile ? { opacity: 0.9 } : { opacity: 0.8, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: isMobile ? 0.05 : 0.15, ease: [0.4, 0, 0.2, 1] }}
                    style={{
                        flex: 1,
                        padding: isMobile ? 8 : 10,
                        overflowY: 'auto',
                        background: 'white',
                        minWidth: 0,
                        willChange: 'transform, opacity',
                    }}
                    role="main"
                    aria-label="File list"
                >
                    {isSearchMode && (
                        <div
                            style={{
                                fontSize: 11,
                                color: '#0078d7',
                                marginBottom: 8,
                                fontWeight: 500,
                                display: 'flex',
                                alignItems: 'center',
                                gap: 6,
                                padding: '6px 10px',
                                background: '#eff6ff',
                                borderRadius: 4,
                            }}
                        >
                            <svg width="12" height="12" viewBox="0 0 16 16" aria-hidden="true">
                                <circle
                                    cx="6.5"
                                    cy="6.5"
                                    r="5"
                                    stroke="#0078d7"
                                    strokeWidth="1.5"
                                    fill="none"
                                />
                                <line
                                    x1="10.5"
                                    y1="10.5"
                                    x2="14"
                                    y2="14"
                                    stroke="#0078d7"
                                    strokeWidth="1.5"
                                />
                            </svg>
                            Found {visibleFiles.length} result{visibleFiles.length !== 1 ? 's' : ''}{' '}
                            for "{searchQuery}"
                            {activeSidebar !== 'public' && ` in ${activeSidebar}`}
                        </div>
                    )}

                    {visibleFiles.length === 0 ? (
                        <div
                            style={{
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                height: 180,
                                gap: 8,
                            }}
                        >
                            <svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true">
                                <circle
                                    cx="18"
                                    cy="18"
                                    r="13"
                                    fill="none"
                                    stroke="#ddd"
                                    strokeWidth="2.5"
                                />
                                <line
                                    x1="28"
                                    y1="28"
                                    x2="40"
                                    y2="40"
                                    stroke="#ddd"
                                    strokeWidth="2.5"
                                    strokeLinecap="round"
                                />
                            </svg>
                            <div
                                style={{
                                    fontSize: 13,
                                    color: '#ccc',
                                    textAlign: 'center',
                                    padding: '0 10px',
                                }}
                            >
                                Tidak ada hasil untuk "{searchQuery}"{' '}
                                {activeSidebar && activeSidebar !== 'public'
                                    ? `di kategori ${activeSidebar}`
                                    : ''}
                                {searchPath ? ` > ${searchPath}` : ''}
                            </div>
                            <button
                                onClick={() => {
                                    setSearchQuery('');
                                    if (skillsCurrentFolder) setSkillsCurrentFolder(null);
                                }}
                                style={{
                                    fontSize: 11,
                                    color: '#0078d7',
                                    border: 'none',
                                    background: 'transparent',
                                    cursor: 'pointer',
                                    textDecoration: 'underline',
                                }}
                            >
                                Hapus pencarian
                            </button>
                        </div>
                    ) : (
                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: isMobile
                                    ? 'repeat(auto-fill, minmax(70px, 1fr))'
                                    : 'repeat(auto-fill, minmax(82px, 1fr))',
                                gap: isMobile ? 1 : 2,
                            }}
                        >
                            {visibleFiles.map((file) => {
                                const isSel = selected === file.id;
                                return (
                                    <div
                                        key={file.id}
                                        onClick={() => handleFileClick(file)}
                                        style={{
                                            display: 'flex',
                                            flexDirection: 'column',
                                            alignItems: 'center',
                                            padding: isMobile ? '8px 4px 6px' : '10px 6px 8px',
                                            borderRadius: 4,
                                            cursor: 'pointer',
                                            gap: isMobile ? 4 : 6,
                                            border: `2px solid ${isSel ? 'rgba(0,120,215,0.45)' : 'transparent'}`,
                                            background: isSel
                                                ? 'rgba(0,120,215,0.12)'
                                                : 'transparent',
                                            transition:
                                                'background-color 0.1s ease, border-color 0.1s ease',
                                            userSelect: 'none',
                                        }}
                                        onMouseEnter={(e) => {
                                            if (!isSel)
                                                e.currentTarget.style.background =
                                                    'rgba(0,120,215,0.07)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.background = isSel
                                                ? 'rgba(0,120,215,0.12)'
                                                : 'transparent';
                                        }}
                                        role="button"
                                        tabIndex={0}
                                        aria-selected={isSel}
                                        title={
                                            file.type === 'skill-folder'
                                                ? 'Click to open folder'
                                                : file.type === 'skill-item'
                                                  ? 'Click to view skill details'
                                                  : file.type === 'project-category'
                                                    ? `Click to view ${file.count} projects`
                                                    : file.type === 'project-item'
                                                      ? 'Click to view project screenshots'
                                                      : file.type === 'project-image'
                                                        ? 'Click to view full screen'
                                                        : file.type === 'experience-category'
                                                          ? `Click to view ${file.count} experiences`
                                                          : file.type === 'experience-file'
                                                            ? 'Click to view experience details'
                                                            : file.app
                                                              ? 'Click to open file'
                                                              : undefined
                                        }
                                    >
                                        {file.icon}
                                        <span
                                            style={{
                                                fontSize: isMobile ? 10 : 11,
                                                color: '#1a1a1a',
                                                textAlign: 'center',
                                                lineHeight: 1.3,
                                                wordBreak: 'break-word',
                                                maxWidth: isMobile ? 66 : 78,
                                            }}
                                        >
                                            {file.name}
                                            {file.count !== undefined && (
                                                <span
                                                    style={{
                                                        display: 'block',
                                                        fontSize: 9,
                                                        color: '#888',
                                                    }}
                                                >
                                                    {file.count} items
                                                </span>
                                            )}
                                            {file.category && isSearchMode && (
                                                <span
                                                    style={{
                                                        display: 'block',
                                                        fontSize: 9,
                                                        color: '#0078d7',
                                                        fontStyle: 'italic',
                                                    }}
                                                >
                                                    in {file.category}
                                                </span>
                                            )}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </motion.div>
            </div>

            {/* ── Status Bar ── */}
            <div
                style={{
                    background: '#f3f3f3',
                    borderTop: '1px solid #e0e0e0',
                    padding: isMobile ? '2px 8px' : '2px 10px',
                    fontSize: isMobile ? 10 : 11,
                    color: '#666',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexShrink: 0,
                }}
                role="status"
            >
                <span
                    style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
                >
                    {q
                        ? `${visibleFiles.length} item ditemukan`
                        : selected
                          ? '1 item dipilih'
                          : `${visibleFiles.length} items`}
                    {skillsCurrentFolder && ` in "${skillsCurrentFolder}"`}
                    {projectsCurrentCategory &&
                        !projectsCurrentProject &&
                        ` > ${projectsCurrentCategory}`}
                    {projectsCurrentProject && ` > ${projectsCurrentProject}`}
                </span>
                {!isMobile && (
                    <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                        <svg width="13" height="13" viewBox="0 0 16 16" aria-hidden="true">
                            <rect
                                x="1"
                                y="1"
                                width="6"
                                height="6"
                                rx="1"
                                fill="none"
                                stroke="#999"
                                strokeWidth="1.2"
                            />
                            <rect
                                x="9"
                                y="1"
                                width="6"
                                height="6"
                                rx="1"
                                fill="none"
                                stroke="#999"
                                strokeWidth="1.2"
                            />
                            <rect
                                x="1"
                                y="9"
                                width="6"
                                height="6"
                                rx="1"
                                fill="none"
                                stroke="#999"
                                strokeWidth="1.2"
                            />
                            <rect
                                x="9"
                                y="9"
                                width="6"
                                height="6"
                                rx="1"
                                fill="none"
                                stroke="#999"
                                strokeWidth="1.2"
                            />
                        </svg>
                        <svg width="13" height="13" viewBox="0 0 16 16" aria-hidden="true">
                            <line x1="1" y1="4" x2="15" y2="4" stroke="#999" strokeWidth="1.2" />
                            <line x1="1" y1="8" x2="15" y2="8" stroke="#999" strokeWidth="1.2" />
                            <line x1="1" y1="12" x2="15" y2="12" stroke="#999" strokeWidth="1.2" />
                        </svg>
                    </div>
                )}
            </div>

            {/* ── File open modal ── */}
            <AnimatePresence>
                {openedFile && (
                    <FileModal
                        file={openedFile}
                        portfolioData={portfolioData}
                        onClose={() => setOpenedFile(null)}
                    />
                )}
            </AnimatePresence>
        </div>
    );
};

export default FileExplorerContent;
