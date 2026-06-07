import { memo } from 'react';

// ─── SVG ICONS ───────────────────────────────────────────────

export const EdgeIcon = memo(({ size = 52 }) => (
    <svg width={size} height={size} viewBox="0 0 52 52" aria-hidden="true">
        <circle cx="26" cy="26" r="22" fill="#0078d7" />
        <path
            d="M10 26c0-8.8 7.2-16 16-16 5.5 0 10.4 2.8 13.3 7H20c-4.4 0-8 3.6-8 8s3.6 8 8 8h24c-1.5 5-6 8.5-11.5 9.5-9.2 1.6-18-4.4-19.5-13z"
            fill="#fff"
        />
        <path d="M44 26H20c0 4.4 3.6 8 8 8h16.5c.3-1.3.5-2.6.5-4v-4z" fill="#1ba1e2" />
    </svg>
));

export const LogoDarkIcon = memo(({ size = 52 }) => (
    <svg width={size} height={size} viewBox="0 0 52 52" aria-hidden="true">
        <rect width="52" height="52" fill="#0d0d0d" rx="4" />
        <circle cx="26" cy="20" r="10" fill="none" stroke="#00bcd4" strokeWidth="2" />
        <path d="M20 32 L26 46 L32 32" fill="none" stroke="#00bcd4" strokeWidth="2" />
        <circle cx="26" cy="20" r="3" fill="#00bcd4" />
    </svg>
));

export const LogoLightIcon = memo(({ size = 52 }) => (
    <svg width={size} height={size} viewBox="0 0 52 52" aria-hidden="true">
        <circle cx="26" cy="20" r="10" fill="none" stroke="#00bcd4" strokeWidth="2" />
        <path d="M20 32 L26 46 L32 32" fill="none" stroke="#00bcd4" strokeWidth="2" />
        <circle cx="26" cy="20" r="3" fill="#00bcd4" />
    </svg>
));

export const BgWindowsIcon = memo(({ size = 52 }) => (
    <svg width={size} height={size} viewBox="0 0 52 52" aria-hidden="true">
        <defs>
            <linearGradient id="bgGradFE" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#9c6fe4" />
                <stop offset="60%" stopColor="#c86dd7" />
                <stop offset="100%" stopColor="#f4845f" />
            </linearGradient>
        </defs>
        <rect width="52" height="52" fill="url(#bgGradFE)" rx="3" />
        <ellipse cx="30" cy="28" rx="18" ry="14" fill="rgba(255,255,255,0.08)" />
        <ellipse cx="22" cy="24" rx="14" ry="10" fill="rgba(255,255,255,0.06)" />
    </svg>
));

export const NotepadIcon = memo(({ size = 52 }) => (
    <svg width={size} height={size} viewBox="0 0 52 52" aria-hidden="true">
        <rect
            x="8"
            y="5"
            width="30"
            height="38"
            rx="2"
            fill="#fafaf2"
            stroke="#d0cfc0"
            strokeWidth="1"
        />
        <rect x="10" y="13" width="26" height="1.5" rx="0.5" fill="#e0dfd0" />
        <rect x="10" y="18" width="26" height="1.5" rx="0.5" fill="#e0dfd0" />
        <rect x="10" y="23" width="20" height="1.5" rx="0.5" fill="#e0dfd0" />
        <rect x="10" y="28" width="24" height="1.5" rx="0.5" fill="#e0dfd0" />
        <rect x="10" y="33" width="16" height="1.5" rx="0.5" fill="#e0dfd0" />
        <rect x="16" y="5" width="14" height="7" rx="1" fill="#c0bfb0" />
        <rect x="17" y="5" width="12" height="6" rx="1" fill="#e8e8dc" />
        <circle cx="39" cy="39" r="10" fill="#2563eb" />
        <text
            x="39"
            y="44"
            textAnchor="middle"
            fontSize="13"
            fill="white"
            fontFamily="Segoe UI,sans-serif"
            fontWeight="700"
        >
            A
        </text>
    </svg>
));

export const PdfIcon = memo(({ size = 52 }) => (
    <svg width={size} height={size} viewBox="0 0 52 52" aria-hidden="true">
        <path d="M8 3h22l10 10v36a2 2 0 01-2 2H10a2 2 0 01-2-2V5a2 2 0 012-2z" fill="#fff8f8" />
        <path d="M30 3l10 10H30V3z" fill="#fca5a5" />
        <rect x="12" y="18" width="18" height="2" rx="1" fill="#fca5a5" />
        <rect x="12" y="23" width="24" height="2" rx="1" fill="#fca5a5" />
        <rect x="12" y="28" width="16" height="2" rx="1" fill="#fca5a5" />
        <rect x="12" y="33" width="20" height="2" rx="1" fill="#fca5a5" />
        <circle cx="39" cy="39" r="10" fill="#dc2626" />
        <text
            x="39"
            y="43"
            textAnchor="middle"
            fontSize="9"
            fill="white"
            fontFamily="Segoe UI,sans-serif"
            fontWeight="700"
        >
            PDF
        </text>
    </svg>
));

export const ImageFileIcon = memo(({ color = '#0078d7', label = 'IMG', size = 52 }) => (
    <svg width={size} height={size} viewBox="0 0 52 52" aria-hidden="true">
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
        <circle cx="15" cy="17" r="5" fill={color + '40'} />
        <circle cx="15" cy="17" r="3" fill={color + '80'} />
        <path d="M4 30 L18 20 L28 28 L36 22 L48 32 L48 42 L4 42z" fill={color + '30'} />
        <path
            d="M4 34 L18 24 L28 32 L36 26 L48 36"
            fill="none"
            stroke={color}
            strokeWidth="2"
            strokeLinejoin="round"
        />
        <rect x="30" y="27" width="18" height="13" rx="3" fill={color} />
        <text
            x="39"
            y="38"
            textAnchor="middle"
            fontSize="8"
            fill="white"
            fontFamily="Segoe UI,sans-serif"
            fontWeight="700"
        >
            {label}
        </text>
    </svg>
));

// Sidebar mini icons
export const SidebarNotepad = memo(() => (
    <svg width="15" height="15" viewBox="0 0 52 52" style={{ flexShrink: 0 }} aria-hidden="true">
        <rect
            x="8"
            y="5"
            width="30"
            height="38"
            rx="2"
            fill="#fafaf2"
            stroke="#d0cfc0"
            strokeWidth="2"
        />
        <rect x="10" y="14" width="26" height="3" rx="1" fill="#e0dfd0" />
        <rect x="10" y="21" width="20" height="3" rx="1" fill="#e0dfd0" />
        <circle cx="39" cy="39" r="10" fill="#2563eb" />
        <text
            x="39"
            y="45"
            textAnchor="middle"
            fontSize="14"
            fill="white"
            fontFamily="Segoe UI,sans-serif"
            fontWeight="700"
        >
            A
        </text>
    </svg>
));

export const SidebarPdf = memo(() => (
    <svg width="15" height="15" viewBox="0 0 52 52" style={{ flexShrink: 0 }} aria-hidden="true">
        <path d="M8 3h22l10 10v36a2 2 0 01-2 2H10a2 2 0 01-2-2V5a2 2 0 012-2z" fill="#fff8f8" />
        <path d="M30 3l10 10H30V3z" fill="#fca5a5" />
        <circle cx="39" cy="39" r="10" fill="#dc2626" />
        <text
            x="39"
            y="44"
            textAnchor="middle"
            fontSize="12"
            fill="white"
            fontFamily="Segoe UI,sans-serif"
            fontWeight="700"
        >
            P
        </text>
    </svg>
));

export const SidebarImg = memo(({ color = '#0078d7' }) => (
    <svg width="15" height="15" viewBox="0 0 52 52" style={{ flexShrink: 0 }} aria-hidden="true">
        <rect
            x="4"
            y="6"
            width="44"
            height="36"
            rx="3"
            fill={color + '30'}
            stroke={color + '80'}
            strokeWidth="2"
        />
        <circle cx="15" cy="17" r="5" fill={color + '80'} />
        <path
            d="M4 34 L18 24 L28 32 L36 26 L48 36"
            fill="none"
            stroke={color}
            strokeWidth="3"
            strokeLinejoin="round"
        />
    </svg>
));

export const SidebarFolder = memo(() => (
    <svg width="15" height="15" viewBox="0 0 16 16" style={{ flexShrink: 0 }} aria-hidden="true">
        <path
            d="M1 3.5A1.5 1.5 0 012.5 2h3.764c.415 0 .813.166 1.107.46L8.914 4H13.5A1.5 1.5 0 0115 5.5v7a1.5 1.5 0 01-1.5 1.5h-11A1.5 1.5 0 011 12.5v-9z"
            fill="#ffc107"
        />
    </svg>
));

EdgeIcon.displayName = 'EdgeIcon';
LogoDarkIcon.displayName = 'LogoDarkIcon';
LogoLightIcon.displayName = 'LogoLightIcon';
BgWindowsIcon.displayName = 'BgWindowsIcon';
NotepadIcon.displayName = 'NotepadIcon';
PdfIcon.displayName = 'PdfIcon';
ImageFileIcon.displayName = 'ImageFileIcon';
SidebarNotepad.displayName = 'SidebarNotepad';
SidebarPdf.displayName = 'SidebarPdf';
SidebarImg.displayName = 'SidebarImg';
SidebarFolder.displayName = 'SidebarFolder';
