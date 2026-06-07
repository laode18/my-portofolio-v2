import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ProjectsGrid = ({ projects }) => {
    const [zoom, setZoom] = useState(null);

    return (
        <div>
            <div style={{ fontSize: 11, color: '#999', marginBottom: 10 }}>
                Double-klik kartu untuk membuka tampilan penuh. Ganti placeholder dengan gambar
                asli.
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
                {projects.map((p, i) => (
                    <div
                        key={p}
                        onDoubleClick={() => setZoom(p)}
                        onClick={() => setZoom(p)}
                        style={{
                            background: '#f0fdf4',
                            border: '1px solid #bbf7d0',
                            borderRadius: 8,
                            overflow: 'hidden',
                            cursor: 'pointer',
                            transition: 'box-shadow 0.15s',
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.boxShadow = '0 2px 12px rgba(22,163,74,0.2)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.boxShadow = 'none';
                        }}
                    >
                        <div
                            style={{
                                height: 80,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                background: `hsl(${(i * 61 + 120) % 360}, 45%, 88%)`,
                                fontSize: 28,
                                fontWeight: 700,
                                color: `hsl(${(i * 61 + 120) % 360}, 40%, 35%)`,
                            }}
                        >
                            {p[0]}
                        </div>
                        <div style={{ padding: '8px 10px' }}>
                            <div style={{ fontSize: 12, fontWeight: 600, color: '#14532d' }}>
                                {p}
                            </div>
                            <div style={{ fontSize: 10, color: '#86efac', marginTop: 2 }}>
                                Project #{i + 1}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Windows Photo Viewer Modal */}
            <AnimatePresence>
                {zoom && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        style={{
                            position: 'fixed',
                            inset: 0,
                            background: 'rgba(0,0,0,0.76)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            zIndex: 600,
                        }}
                        onClick={() => setZoom(null)}
                        role="dialog"
                        aria-modal="true"
                        aria-label={`Project viewer: ${zoom}`}
                    >
                        <motion.div
                            initial={{ scale: 0.88 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0.88 }}
                            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                            style={{
                                background: '#1a1a1a',
                                borderRadius: 8,
                                overflow: 'hidden',
                                width: 'min(500px, 90vw)',
                                boxShadow: '0 20px 64px rgba(0,0,0,0.6)',
                            }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div
                                style={{
                                    background: '#2a2a2a',
                                    padding: '6px 10px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                }}
                            >
                                <span style={{ fontSize: 12, color: '#ccc' }}>
                                    📸 {zoom} — Windows Photo Viewer
                                </span>
                                <button
                                    onClick={() => setZoom(null)}
                                    style={{
                                        width: 32,
                                        height: 24,
                                        border: 'none',
                                        background: 'transparent',
                                        color: '#aaa',
                                        cursor: 'pointer',
                                        fontSize: 13,
                                        borderRadius: 4,
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.background = '#e81123';
                                        e.currentTarget.style.color = 'white';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.background = 'transparent';
                                        e.currentTarget.style.color = '#aaa';
                                    }}
                                    aria-label="Close viewer"
                                >
                                    ✕
                                </button>
                            </div>
                            <div
                                style={{
                                    height: 280,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    background: '#0f0f0f',
                                    flexDirection: 'column',
                                    gap: 10,
                                }}
                            >
                                <div style={{ fontSize: 52 }}>🖼️</div>
                                <div style={{ fontSize: 14, color: '#555', fontWeight: 600 }}>
                                    {zoom}
                                </div>
                                <div style={{ fontSize: 11, color: '#3a3a3a' }}>
                                    Ganti dengan &lt;img src=&#123;project.image&#125; /&gt;
                                </div>
                            </div>
                            <div
                                style={{
                                    background: '#222',
                                    padding: '8px',
                                    display: 'flex',
                                    justifyContent: 'center',
                                    gap: 6,
                                }}
                            >
                                {['◀', '❤️', '🗑️', '✏️', '⋯', '▶'].map((btn) => (
                                    <button
                                        key={btn}
                                        style={{
                                            padding: '4px 12px',
                                            border: 'none',
                                            background: '#333',
                                            color: '#ccc',
                                            borderRadius: 4,
                                            cursor: 'pointer',
                                            fontSize: 13,
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.background = '#444';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.background = '#333';
                                        }}
                                    >
                                        {btn}
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default ProjectsGrid;
