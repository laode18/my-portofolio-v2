import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProjectsGrid from './ProjectsGrid';

// Helper components
const SLabel = ({ children }) => (
    <div
        style={{
            fontSize: 10,
            color: '#888',
            marginBottom: 5,
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.8px',
        }}
    >
        {children}
    </div>
);

const WinBtn = ({ label, danger = false, onClick }) => {
    const [hov, setHov] = useState(false);
    return (
        <button
            onClick={onClick}
            onMouseEnter={() => setHov(true)}
            onMouseLeave={() => setHov(false)}
            style={{
                width: 44,
                height: 28,
                border: 'none',
                borderRadius: 4,
                cursor: 'pointer',
                fontSize: 12,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: hov ? (danger ? '#e81123' : 'rgba(0,0,0,0.09)') : 'transparent',
                color: hov && danger ? 'white' : '#555',
                transition: 'background 0.1s, color 0.1s',
                fontFamily: 'Segoe UI,sans-serif',
            }}
            aria-label={label === '✕' ? 'Close' : label === '─' ? 'Minimize' : 'Maximize'}
        >
            {label}
        </button>
    );
};

const FileModal = ({ file, portfolioData, onClose }) => {
    if (!file) return null;

    const cfgMap = {
        about: { title: 'About.txt – Notepad', emoji: '📄' },
        resume: { title: 'Resume.pdf – Adobe Acrobat', emoji: '📕' },
        skills: { title: 'Skills – Image Viewer', emoji: '🖼️' },
        projects: { title: 'Projects – Image Viewer', emoji: '🖼️' },
        experience: { title: 'Experience – Image Viewer', emoji: '💼' },
        education: { title: 'Education – Image Viewer', emoji: '🎓' },
        certificates: { title: 'Certificates – Image Viewer', emoji: '🏆' },
    };

    const cfg =
        file.app === 'skill-item'
            ? { title: `${file.skillData?.name || 'Skill'} – Image Viewer`, emoji: '🖼️' }
            : file.app === 'project-detail'
              ? { title: `${file.projectData?.name || 'Project'} – Gallery`, emoji: '📁' }
              : file.app === 'project-image'
                ? {
                      title: `${file.imageData?.projectName} - Screenshot ${file.imageData?.idx || ''}`,
                      emoji: '🖼️',
                  }
                : file.app === 'experience-detail'
                  ? {
                        title: `${file.experienceData?.position || 'Experience'} – PDF Viewer`,
                        emoji: '📄',
                    }
                  : file.app === 'education-detail'
                    ? {
                          title: `${file.educationData?.degree || 'Education'} – PDF Viewer`,
                          emoji: '🎓',
                      }
                    : file.app === 'certificate-view'
                      ? {
                            title: `${file.certificateData?.name || 'Certificate'} – Viewer`,
                            emoji: '🏆',
                        }
                      : file.app === 'resume-view'
                        ? {
                              title: `${file.resumeData?.name || 'Resume'} – PDF Viewer`,
                              emoji: '📄',
                          }
                        : cfgMap[file.app] || { title: file.name, emoji: '📁' };

    const renderBody = () => {
        if (file.app === 'about')
            return (
                <div>
                    <div
                        style={{
                            display: 'flex',
                            gap: 12,
                            marginBottom: 8,
                            borderBottom: '1px solid #ebebeb',
                            paddingBottom: 6,
                        }}
                    >
                        {['File', 'Edit', 'Format', 'View', 'Help'].map((m) => (
                            <span
                                key={m}
                                style={{
                                    fontSize: 11,
                                    color: '#444',
                                    cursor: 'default',
                                    userSelect: 'none',
                                }}
                            >
                                {m}
                            </span>
                        ))}
                    </div>
                    <pre
                        style={{
                            fontFamily: "'Consolas','Courier New',monospace",
                            fontSize: 13,
                            color: '#1a1a1a',
                            lineHeight: 1.85,
                            whiteSpace: 'pre-wrap',
                            margin: 0,
                            minHeight: 100,
                        }}
                    >
                        {portfolioData.about}
                    </pre>
                </div>
            );

        if (file.app === 'resume')
            return (
                <div style={{ background: '#525659', padding: 14, borderRadius: 4 }}>
                    <div style={{ background: 'white', padding: '22px 20px' }}>
                        <div
                            style={{
                                borderBottom: '2.5px solid #dc2626',
                                paddingBottom: 12,
                                marginBottom: 14,
                            }}
                        >
                            <div style={{ fontSize: 19, fontWeight: 700, color: '#111' }}>
                                La Ode Muhammad Fitrah
                            </div>
                            <div style={{ fontSize: 12, color: '#555', marginTop: 2 }}>
                                Web Developer
                            </div>
                            <div style={{ fontSize: 11, color: '#888', marginTop: 2 }}>
                                laodemuhammadfitrah18@gmail.com · +62 851 5645 7508
                            </div>
                        </div>
                        <SLabel>Education</SLabel>
                        <div style={{ fontSize: 12, color: '#333', marginBottom: 14 }}>
                            {portfolioData.education}
                        </div>
                        <SLabel>Skills</SLabel>
                        <div
                            style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 14 }}
                        >
                            {Object.values(portfolioData.skills || {})
                                .flat()
                                .map((skill) => (
                                    <span
                                        key={skill.name}
                                        style={{
                                            background: '#dbeafe',
                                            color: '#1d4ed8',
                                            padding: '2px 8px',
                                            borderRadius: 10,
                                            fontSize: 11,
                                        }}
                                    >
                                        {skill.name}
                                    </span>
                                ))}
                        </div>
                        <SLabel>Projects</SLabel>
                        {portfolioData.projects.map((p) => (
                            <div key={p} style={{ fontSize: 12, color: '#333', padding: '2px 0' }}>
                                • {p}
                            </div>
                        ))}
                    </div>
                </div>
            );

        if (file.app === 'skills') {
            // ✅ Handle skills sebagai object dengan kategori
            return (
                <div>
                    <div style={{ fontSize: 11, color: '#999', marginBottom: 10 }}>
                        Klik folder untuk melihat skill, atau double-click skill untuk detail.
                    </div>
                    {Object.entries(portfolioData.skills || {}).map(([category, skills]) => (
                        <div key={category} style={{ marginBottom: 16 }}>
                            <div
                                style={{
                                    fontSize: 13,
                                    fontWeight: 600,
                                    color: '#1f2937',
                                    marginBottom: 8,
                                    padding: '4px 8px',
                                    background: '#F3F4F6',
                                    borderRadius: '4px',
                                    display: 'inline-block',
                                }}
                            >
                                📁 {category} ({skills.length})
                            </div>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                                {skills.map((skill, i) => (
                                    <span
                                        key={skill.name}
                                        style={{
                                            background: `${skill.color}20`,
                                            color: skill.color,
                                            padding: '4px 10px',
                                            borderRadius: '6px',
                                            fontSize: 11,
                                            fontWeight: 500,
                                            border: `1px solid ${skill.color}40`,
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 4,
                                        }}
                                    >
                                        {skill.image && (
                                            <img
                                                src={skill.image}
                                                alt={skill.name}
                                                style={{
                                                    width: 14,
                                                    height: 14,
                                                    objectFit: 'contain',
                                                    borderRadius: 2,
                                                }}
                                            />
                                        )}
                                        {skill.name}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            );
        }

        if (file.app === 'skill-item' && file.skillData) {
            const skill = file.skillData;
            return (
                <div
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 16,
                        padding: '20px 10px',
                    }}
                >
                    {/* Skill Image/Icon */}
                    <div
                        style={{
                            width: 100,
                            height: 100,
                            borderRadius: 16,
                            background: skill.color + '20',
                            border: `3px solid ${skill.color}`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            overflow: 'hidden',
                        }}
                    >
                        {skill.image ? (
                            <img
                                src={skill.image}
                                alt={skill.name}
                                style={{ width: '80%', height: '80%', objectFit: 'contain' }}
                                onError={(e) => {
                                    e.target.style.display = 'none';
                                    e.target.nextSibling.style.display = 'flex';
                                }}
                            />
                        ) : null}
                        <div
                            style={{
                                display: skill.image ? 'none' : 'flex',
                                fontSize: 32,
                                fontWeight: 700,
                                color: skill.color,
                            }}
                        >
                            {skill.name?.substring(0, 2).toUpperCase()}
                        </div>
                    </div>

                    {/* Skill Info */}
                    <div style={{ textAlign: 'center' }}>
                        <h3 style={{ fontSize: 18, fontWeight: 700, color: '#1f2937', margin: 0 }}>
                            {skill.name}
                        </h3>
                        {skill.description && (
                            <p style={{ fontSize: 13, color: '#6b7280', margin: '4px 0 0' }}>
                                {skill.description}
                            </p>
                        )}
                    </div>

                    {/* Badge Category */}
                    <span
                        style={{
                            background: '#e5e7eb',
                            color: '#374151',
                            padding: '4px 12px',
                            borderRadius: 20,
                            fontSize: 11,
                            fontWeight: 500,
                        }}
                    >
                        {Object.entries(portfolioData.skills).find(([_, skills]) =>
                            skills.some((s) => s.name === skill.name)
                        )?.[0] || 'Skills'}
                    </span>
                </div>
            );
        }

        if (file.app === 'projects') return <ProjectsGrid projects={portfolioData.projects} />;

        if (file.app === 'experience')
            return (
                <div>
                    <SLabel>Pengalaman Kerja</SLabel>
                    {portfolioData.experience?.map((exp, i) => (
                        <div
                            key={i}
                            style={{
                                marginBottom: 12,
                                padding: '12px',
                                background: '#f8fafc',
                                borderRadius: 8,
                                border: '1px solid #e2e8f0',
                                borderLeft: '4px solid #7c3aed',
                            }}
                        >
                            <div style={{ fontSize: 14, fontWeight: 600, color: '#1e293b' }}>
                                {exp.role}
                            </div>
                            <div style={{ fontSize: 12, color: '#64748b', marginTop: 4 }}>
                                {exp.company} • {exp.period}
                            </div>
                        </div>
                    ))}
                </div>
            );

        if (file.app === 'education')
            return (
                <div>
                    <SLabel>Pendidikan</SLabel>
                    <div
                        style={{
                            fontSize: 13,
                            color: '#333',
                            padding: '16px',
                            background: '#f0f9ff',
                            borderRadius: 8,
                            border: '1px solid #bae6fd',
                            borderLeft: '4px solid #0891b2',
                        }}
                    >
                        <div style={{ fontWeight: 600, marginBottom: 4 }}>
                            🎓 {portfolioData.education}
                        </div>
                    </div>
                </div>
            );

        if (file.app === 'certificates')
            return (
                <div>
                    <SLabel>Sertifikat & Penghargaan</SLabel>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                        {portfolioData.certificates?.map((cert, i) => (
                            <span
                                key={i}
                                style={{
                                    background: '#fef3c7',
                                    color: '#92400e',
                                    padding: '8px 14px',
                                    borderRadius: 8,
                                    fontSize: 12,
                                    border: '1px solid #fcd34d',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 6,
                                }}
                            >
                                🏆 {cert}
                            </span>
                        ))}
                    </div>
                </div>
            );

        if (file.app === 'project-image' && file.imageData) {
            return (
                <div style={{ textAlign: 'center' }}>
                    <img
                        src={file.imageData.src}
                        alt={`${file.imageData.projectName} - Screenshot ${file.imageData.idx}`}
                        style={{
                            maxWidth: '100%',
                            maxHeight: '60vh',
                            borderRadius: '8px',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                        }}
                    />
                    <div style={{ marginTop: 12, fontSize: 12, color: '#666' }}>
                        📁 {file.imageData.projectName} • Screenshot {file.imageData.idx}
                    </div>
                </div>
            );
        }

        // PROJECT DETAIL VIEW
        if (file.app === 'project-detail' && file.projectData) {
            const project = file.projectData;

            return (
                <div style={{ padding: '16px 0' }}>
                    {/* Project Header */}
                    <div
                        style={{
                            marginBottom: 20,
                            paddingBottom: 16,
                            borderBottom: '2px solid #E5E7EB',
                        }}
                    >
                        <h3
                            style={{
                                fontSize: 18,
                                fontWeight: 700,
                                color: '#1f2937',
                                margin: '0 0 8px',
                            }}
                        >
                            {project.name}
                        </h3>
                        <p style={{ fontSize: 13, color: '#6b7280', margin: 0, lineHeight: 1.5 }}>
                            {project.description}
                        </p>
                    </div>

                    {/* Project Info */}
                    <div style={{ display: 'flex', gap: 16, marginBottom: 20, flexWrap: 'wrap' }}>
                        <div style={{ fontSize: 12, color: '#374151' }}>
                            <span style={{ fontWeight: 600, color: '#6b7280' }}>📅 Year:</span>{' '}
                            {project.year}
                        </div>
                    </div>

                    {/* Images Gallery */}
                    <div style={{ marginBottom: 16 }}>
                        <div
                            style={{
                                fontSize: 12,
                                fontWeight: 600,
                                color: '#374151',
                                marginBottom: 12,
                            }}
                        >
                            📸 Screenshots ({project.images.length})
                        </div>
                        <div style={{ display: 'grid', gap: 12 }}>
                            {project.images.map((img, idx) => (
                                <div
                                    key={idx}
                                    style={{
                                        borderRadius: '8px',
                                        overflow: 'hidden',
                                        border: '2px solid #E5E7EB',
                                        cursor: 'pointer',
                                        transition: 'transform 0.2s, box-shadow 0.2s',
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.transform = 'translateY(-2px)';
                                        e.currentTarget.style.boxShadow =
                                            '0 4px 12px rgba(0,0,0,0.1)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.transform = 'translateY(0)';
                                        e.currentTarget.style.boxShadow = 'none';
                                    }}
                                    onClick={() => {
                                        setOpenedFile({
                                            ...file,
                                            app: 'project-image',
                                            imageData: {
                                                src: img,
                                                idx: idx + 1,
                                                projectName: project.name,
                                            },
                                        });
                                    }}
                                >
                                    <img
                                        src={img}
                                        alt={`${project.name} - Screenshot ${idx + 1}`}
                                        style={{ width: '100%', height: 'auto', display: 'block' }}
                                    />
                                    <div
                                        style={{
                                            padding: '8px 12px',
                                            background: '#F9FAFB',
                                            fontSize: 11,
                                            color: '#6b7280',
                                            textAlign: 'center',
                                        }}
                                    >
                                        Screenshot {idx + 1}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Tech Stack Badges */}
                    <div>
                        <div
                            style={{
                                fontSize: 12,
                                fontWeight: 600,
                                color: '#374151',
                                marginBottom: 8,
                            }}
                        >
                            🛠️ Technology Stack
                        </div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                            {project.tech.map((tech, idx) => (
                                <span
                                    key={idx}
                                    style={{
                                        background: `${project.color}20`,
                                        color: project.color,
                                        padding: '4px 12px',
                                        borderRadius: 12,
                                        fontSize: 11,
                                        fontWeight: 500,
                                        border: `1px solid ${project.color}40`,
                                    }}
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            );
        }

        // EXPERIENCE DETAIL VIEW (PDF-like)
        if (file.app === 'experience-detail' && file.experienceData) {
            const exp = file.experienceData;

            return (
                <div
                    style={{
                        background: '#1e293b',
                        padding: 24,
                        borderRadius: 8,
                        fontFamily: "'Segoe UI', sans-serif",
                    }}
                >
                    {/* Header */}
                    <div
                        style={{
                            background: 'white',
                            padding: 24,
                            borderRadius: 6,
                            marginBottom: 16,
                        }}
                    >
                        {/* Logo & Title */}
                        <div
                            style={{
                                display: 'flex',
                                alignItems: 'flex-start',
                                gap: 16,
                                marginBottom: 16,
                            }}
                        >
                            {exp.logo ? (
                                <img
                                    src={exp.logo}
                                    alt={exp.company}
                                    style={{
                                        width: 64,
                                        height: 64,
                                        objectFit: 'contain',
                                        borderRadius: 8,
                                        background: '#f1f5f9',
                                        padding: 8,
                                    }}
                                />
                            ) : (
                                <div
                                    style={{
                                        width: 64,
                                        height: 64,
                                        borderRadius: 8,
                                        background: `${exp.color}20`,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: 24,
                                        fontWeight: 700,
                                        color: exp.color,
                                    }}
                                >
                                    {exp.company?.charAt(0)}
                                </div>
                            )}
                            <div style={{ flex: 1 }}>
                                <h2
                                    style={{
                                        fontSize: 20,
                                        fontWeight: 700,
                                        color: '#1e293b',
                                        margin: '0 0 4px',
                                    }}
                                >
                                    {exp.position}
                                </h2>
                                <div style={{ fontSize: 14, color: '#64748b', margin: 0 }}>
                                    {exp.company}
                                </div>
                                <div style={{ fontSize: 13, color: '#94a3b8', marginTop: 4 }}>
                                    {exp.period}
                                </div>
                            </div>
                        </div>

                        {/* Meta Info */}
                        <div
                            style={{
                                display: 'flex',
                                gap: 16,
                                marginBottom: 16,
                                flexWrap: 'wrap',
                                fontSize: 12,
                                color: '#64748b',
                            }}
                        >
                            <span>📍 {exp.location}</span>
                            <span>🏷️ {exp.type}</span>
                        </div>

                        {/* Description */}
                        <div
                            style={{
                                fontSize: 13,
                                color: '#334155',
                                lineHeight: 1.7,
                                marginBottom: 16,
                            }}
                        >
                            {exp.description}
                        </div>

                        {/* Skills */}
                        <div>
                            <div
                                style={{
                                    fontSize: 11,
                                    fontWeight: 700,
                                    color: '#64748b',
                                    marginBottom: 8,
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.5px',
                                }}
                            >
                                Skills:
                            </div>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                                {exp.skills.map((skill, idx) => (
                                    <span
                                        key={idx}
                                        style={{
                                            fontSize: 11,
                                            color: '#475569',
                                            padding: '3px 8px',
                                            background: '#f1f5f9',
                                            borderRadius: 4,
                                            border: `1px solid #e2e8f0`,
                                        }}
                                    >
                                        • {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Footer Info */}
                    <div
                        style={{
                            fontSize: 11,
                            color: '#94a3b8',
                            textAlign: 'center',
                            marginTop: 16,
                        }}
                    >
                        📄 Experience Document • {exp.position} at {exp.company}
                    </div>
                </div>
            );
        }

        // EDUCATION DETAIL (PDF-like)
        if (file.app === 'education-detail' && file.educationData) {
            const edu = file.educationData;
            return (
                <div
                    style={{
                        background: '#1e293b',
                        padding: 24,
                        borderRadius: 8,
                        fontFamily: "'Segoe UI', sans-serif",
                    }}
                >
                    <div style={{ background: 'white', padding: 24, borderRadius: 6 }}>
                        <div
                            style={{
                                display: 'flex',
                                alignItems: 'flex-start',
                                gap: 16,
                                marginBottom: 16,
                            }}
                        >
                            {edu.logo ? (
                                <img
                                    src={edu.logo}
                                    alt={edu.institution}
                                    style={{
                                        width: 64,
                                        height: 64,
                                        objectFit: 'contain',
                                        borderRadius: 8,
                                        background: '#f1f5f9',
                                        padding: 8,
                                    }}
                                />
                            ) : (
                                <div
                                    style={{
                                        width: 64,
                                        height: 64,
                                        borderRadius: 8,
                                        background: `${edu.color}20`,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: 24,
                                        fontWeight: 700,
                                        color: edu.color,
                                    }}
                                >
                                    🎓
                                </div>
                            )}
                            <div style={{ flex: 1 }}>
                                <h2
                                    style={{
                                        fontSize: 20,
                                        fontWeight: 700,
                                        color: '#1e293b',
                                        margin: '0 0 4px',
                                    }}
                                >
                                    {edu.degree}
                                </h2>
                                <div style={{ fontSize: 14, color: '#64748b' }}>
                                    {edu.institution}
                                </div>
                                <div style={{ fontSize: 13, color: '#94a3b8', marginTop: 4 }}>
                                    {edu.period}
                                </div>
                            </div>
                        </div>
                        <div
                            style={{
                                display: 'flex',
                                gap: 16,
                                marginBottom: 16,
                                flexWrap: 'wrap',
                                fontSize: 13,
                                color: '#475569',
                            }}
                        >
                            <span>
                                📊 IPK: <strong style={{ color: edu.color }}>{edu.gpa}</strong>
                            </span>
                            <span> {edu.description}</span>
                        </div>
                    </div>
                </div>
            );
        }

        // CERTIFICATE VIEWER
        if (file.app === 'certificate-view' && file.certificateData) {
            const cert = file.certificateData;
            return (
                <div style={{ textAlign: 'center', padding: 20 }}>
                    <div style={{ marginBottom: 12 }}>
                        <h3
                            style={{
                                fontSize: 16,
                                fontWeight: 700,
                                color: '#1e293b',
                                margin: '0 0 4px',
                            }}
                        >
                            {cert.name}
                        </h3>
                        <p style={{ fontSize: 13, color: '#64748b', margin: 0 }}>
                            Issued by {cert.issuer}
                        </p>
                    </div>
                    {cert.image ? (
                        <img
                            src={cert.image}
                            alt={cert.name}
                            style={{
                                maxWidth: '100%',
                                maxHeight: '60vh',
                                borderRadius: 8,
                                boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                                border: '1px solid #e2e8f0',
                            }}
                        />
                    ) : (
                        <div
                            style={{
                                padding: 40,
                                background: '#f1f5f9',
                                borderRadius: 8,
                                color: '#94a3b8',
                            }}
                        >
                            Image not available
                        </div>
                    )}
                </div>
            );
        }

        //  RESUME PDF VIEWER (Iframe)
        if (file.app === 'resume-view' && file.resumeData) {
            return (
                <div
                    style={{
                        height: '60vh',
                        width: '100%',
                        background: '#e2e8f0',
                        borderRadius: 8,
                        overflow: 'hidden',
                        display: 'flex',
                        flexDirection: 'column',
                    }}
                >
                    <div
                        style={{
                            padding: '8px 12px',
                            background: '#1e293b',
                            color: 'white',
                            fontSize: 12,
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                        }}
                    >
                        <span>📄 {file.resumeData.name}</span>
                        <a
                            href={file.resumeData.file}
                            download
                            style={{
                                color: '#38bdf8',
                                textDecoration: 'none',
                                fontSize: 11,
                                display: 'flex',
                                alignItems: 'center',
                                gap: 4,
                            }}
                        >
                            ⬇️ Download PDF
                        </a>
                    </div>
                    <iframe
                        src={`${file.resumeData.file}#toolbar=0&navpanes=0&scrollbar=0`}
                        title="Resume PDF"
                        style={{ flex: 1, border: 'none', width: '100%', height: '100%' }}
                    />
                </div>
            );
        }

        return null;
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
                position: 'absolute',
                inset: 0,
                background: 'rgba(0,0,0,0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 400,
            }}
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-label={cfg.title}
        >
            <motion.div
                initial={{ scale: 0.92, y: 10 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.92 }}
                transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                style={{
                    background: '#f3f3f3',
                    borderRadius: 8,
                    boxShadow: '0 12px 48px rgba(0,0,0,0.3)',
                    width: 'min(520px, 92vw)',
                    overflow: 'hidden',
                }}
                onClick={(e) => e.stopPropagation()}
            >
                <div
                    style={{
                        background: '#f3f3f3',
                        padding: '6px 8px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        borderBottom: '1px solid #ddd',
                    }}
                >
                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 7,
                            fontSize: 12,
                            color: '#222',
                            fontWeight: 500,
                        }}
                    >
                        <span style={{ fontSize: 14 }}>{cfg.emoji}</span>
                        {cfg.title}
                    </div>
                    <div style={{ display: 'flex', gap: 1 }}>
                        <WinBtn label="─" />
                        <WinBtn label="□" />
                        <WinBtn label="✕" danger onClick={onClose} />
                    </div>
                </div>
                <div
                    style={{
                        padding: 16,
                        maxHeight: '70vh',
                        overflowY: 'auto',
                        background: '#fff',
                    }}
                >
                    {renderBody()}
                </div>
            </motion.div>
        </motion.div>
    );
};

export default FileModal;
