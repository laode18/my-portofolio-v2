import {
    FaUser,
    FaCode,
    FaBriefcase,
    FaCertificate,
    FaGraduationCap,
    FaFileAlt,
    FaFolder,
} from 'react-icons/fa';

export const APP_CONFIG = {
    About: { baseType: 'file-explorer', defaultCategory: 'about', icon: FaUser },
    Skills: { baseType: 'file-explorer', defaultCategory: 'skills', icon: FaCode },
    Projects: { baseType: 'file-explorer', defaultCategory: 'projects', icon: FaBriefcase },
    Resume: { baseType: 'file-explorer', defaultCategory: 'resume', icon: FaFileAlt },
    'File Explorer': { baseType: 'file-explorer', defaultCategory: 'public', icon: FaFolder },
    Experience: { baseType: 'file-explorer', defaultCategory: 'experience', icon: FaBriefcase },
    Education: { baseType: 'file-explorer', defaultCategory: 'education', icon: FaGraduationCap },
    Certificates: {
        baseType: 'file-explorer',
        defaultCategory: 'certificates',
        icon: FaCertificate,
    },
};

export const DESKTOP_ICONS = [
    { name: 'About', icon: FaUser },
    { name: 'Skills', icon: FaCode },
    { name: 'Projects', icon: FaBriefcase },
    { name: 'Experience', icon: FaBriefcase },
    { name: 'Education', icon: FaGraduationCap },
    { name: 'Certificates', icon: FaCertificate },
    { name: 'Resume', icon: FaFileAlt },
];

export const START_MENU_APPS = [
    'About',
    'Skills',
    'Projects',
    'Experience',
    'Education',
    'Certificates',
    'Resume',
];

export const TASKBAR_STATIC_ICONS = [
    {
        id: 'start',
        icon: 'FaWindows',
        action: 'toggleStart',
        active: 'isStartOpen',
        color: 'text-blue-500',
        tooltip: 'Start',
    },
    {
        id: 'files',
        icon: 'FaFolder',
        action: 'openFileExplorer',
        color: 'text-yellow-500',
        tooltip: 'File Explorer',
        baseType: 'file-explorer',
    },
    {
        id: 'github',
        icon: 'FaGithub',
        link: 'https://github.com/laode18',
        color: 'text-gray-800',
        tooltip: 'GitHub',
    },
    {
        id: 'linkedin',
        icon: 'FaLinkedin',
        link: 'https://www.linkedin.com/in/la-ode-muhammad-fitrah-197a24294',
        color: 'text-blue-700',
        tooltip: 'LinkedIn',
    },
    {
        id: 'whatsapp',
        icon: 'FaWhatsapp',
        link: 'https://wa.me/6285156457508',
        color: 'text-green-500',
        tooltip: 'WhatsApp',
    },
    {
        id: 'instagram',
        icon: 'FaInstagram',
        link: 'https://www.instagram.com/laode_mf18/',
        color: 'text-pink-500',
        tooltip: 'Instagram',
    },
    {
        id: 'gmail',
        icon: 'SiGmail',
        link: 'https://mail.google.com/mail/u/0/?fs=1&to=laodemuhammadfitrah18@gmail.com&tf=cm',
        color: 'text-red-500 bg-white p-1 rounded',
        tooltip: 'Gmail',
    },
];
