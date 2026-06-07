import {
    FaWindows,
    FaSearch,
    FaFolder,
    FaGithub,
    FaLinkedin,
    FaInstagram,
    FaWhatsapp,
    FaUser,
    FaCode,
    FaBriefcase,
    FaCertificate,
    FaGraduationCap,
    FaFileAlt,
    FaTimes,
    FaMinus,
    FaRegWindowMaximize,
    FaRegWindowRestore,
    FaCloudSun,
} from 'react-icons/fa';
import { SiGmail } from 'react-icons/si';

const iconMap = {
    FaWindows,
    FaSearch,
    FaFolder,
    FaGithub,
    FaLinkedin,
    FaInstagram,
    FaWhatsapp,
    FaUser,
    FaCode,
    FaBriefcase,
    FaCertificate,
    FaGraduationCap,
    FaFileAlt,
    FaTimes,
    FaMinus,
    FaRegWindowMaximize,
    FaRegWindowRestore,
    FaCloudSun,
    SiGmail,
};

export const importIcon = (iconName) => {
    return iconMap[iconName] || FaFolder;
};
