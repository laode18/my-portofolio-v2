import { APP_CONFIG } from '../data/appConfig';
import {
    FaFileAlt,
    FaFolder,
    FaUser,
    FaCode,
    FaBriefcase,
    FaGraduationCap,
    FaAward,
    FaFilePdf,
} from 'react-icons/fa';

export const getWindowConfig = (appName) => {
    return (
        APP_CONFIG[appName] || {
            baseType: appName.toLowerCase(),
            defaultCategory: null,
            icon: FaFileAlt,
        }
    );
};

export const findExistingWindow = (windows, config, appName, category) => {
    if (config.baseType === 'file-explorer') {
        return windows.find(
            (w) =>
                w.baseType === 'file-explorer' &&
                w.category === (category || config.defaultCategory) &&
                !w.minimized
        );
    }
    return windows.find((w) => w.title === appName && !w.minimized);
};

// Component untuk menampilkan detail item berdasarkan tipe
const ItemDetailContent = ({ type, data, category }) => {
    const renderContent = () => {
        switch (type) {
            case 'about':
                return (
                    <div className="p-6">
                        <h2 className="text-2xl font-bold mb-4">{data.name || 'About Me'}</h2>
                        <p className="text-gray-600 mb-2">{data.title}</p>
                        <p className="leading-relaxed">{data.bio || data.description || data}</p>
                    </div>
                );

            case 'skill':
                return (
                    <div className="p-6">
                        <div className="flex items-center gap-3 mb-4">
                            <FaCode className="text-blue-500" size={24} />
                            <div>
                                <h2 className="text-xl font-bold">{data.name}</h2>
                                <p className="text-sm text-gray-500">
                                    {data.folderCategory || category}
                                </p>
                            </div>
                        </div>
                        <p className="text-gray-600 mb-4">{data.description}</p>
                        <div className="bg-gray-100 rounded-lg p-4">
                            <div className="text-sm text-gray-600 mb-2">Proficiency Level</div>
                            <div className="text-2xl font-bold text-blue-600">
                                {data.level || 'N/A'}
                            </div>
                        </div>
                    </div>
                );

            case 'project':
                return (
                    <div className="p-6">
                        <h2 className="text-2xl font-bold mb-2">{data.name}</h2>
                        <p className="text-sm text-gray-500 mb-4">
                            {data.folderCategory || category}
                        </p>
                        <p className="text-gray-600 mb-4 leading-relaxed">{data.description}</p>
                        {data.tech && data.tech.length > 0 && (
                            <div className="mb-4">
                                <h3 className="text-sm font-semibold mb-2">Technologies</h3>
                                <div className="flex flex-wrap gap-2">
                                    {data.tech.map((tech, idx) => (
                                        <span
                                            key={idx}
                                            className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}
                        {data.links && (
                            <div className="flex gap-3">
                                {data.links.demo && (
                                    <a
                                        href={data.links.demo}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                                    >
                                        Live Demo
                                    </a>
                                )}
                                {data.links.github && (
                                    <a
                                        href={data.links.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-800"
                                    >
                                        Source Code
                                    </a>
                                )}
                            </div>
                        )}
                    </div>
                );

            case 'experience':
                return (
                    <div className="p-6">
                        <div className="flex items-start justify-between mb-4">
                            <div>
                                <h2 className="text-2xl font-bold">{data.position}</h2>
                                <p className="text-lg text-gray-600">{data.company}</p>
                            </div>
                            <FaBriefcase className="text-purple-500" size={28} />
                        </div>
                        <p className="text-sm text-gray-500 mb-4">{data.period}</p>
                        <p className="text-gray-600 mb-4 leading-relaxed">{data.description}</p>
                        {data.skills && data.skills.length > 0 && (
                            <div>
                                <h3 className="text-sm font-semibold mb-2">Skills Used</h3>
                                <div className="flex flex-wrap gap-2">
                                    {data.skills.map((skill, idx) => (
                                        <span
                                            key={idx}
                                            className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                );

            case 'education':
                return (
                    <div className="p-6">
                        <div className="flex items-center gap-3 mb-4">
                            <FaGraduationCap className="text-cyan-500" size={24} />
                            <div>
                                <h2 className="text-2xl font-bold">{data.degree}</h2>
                                <p className="text-gray-600">{data.institution}</p>
                            </div>
                        </div>
                        {data.year && <p className="text-sm text-gray-500 mb-4">{data.year}</p>}
                        <p className="text-gray-600 leading-relaxed">{data.description}</p>
                    </div>
                );

            case 'certificate':
                return (
                    <div className="p-6">
                        <div className="flex items-center gap-3 mb-4">
                            <FaAward className="text-yellow-500" size={24} />
                            <div>
                                <h2 className="text-2xl font-bold">{data.name}</h2>
                                <p className="text-gray-600">{data.issuer}</p>
                            </div>
                        </div>
                        {data.year && (
                            <p className="text-sm text-gray-500 mb-4">Issued: {data.year}</p>
                        )}
                        <p className="text-gray-600 leading-relaxed">{data.description}</p>
                        {data.credentialId && (
                            <div className="mt-4 p-3 bg-gray-100 rounded-lg">
                                <div className="text-sm text-gray-600">Credential ID</div>
                                <div className="font-mono font-semibold">{data.credentialId}</div>
                            </div>
                        )}
                    </div>
                );

            case 'resume':
            case 'document':
                return (
                    <div className="p-6">
                        <div className="flex items-center gap-3 mb-6">
                            <FaFilePdf className="text-red-500" size={32} />
                            <div>
                                <h2 className="text-2xl font-bold">{data.name || 'Resume'}</h2>
                                <p className="text-gray-600">Curriculum Vitae</p>
                            </div>
                        </div>
                        <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
                            <p className="text-gray-700 mb-4">Resume document viewer</p>
                            <button className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600">
                                Download PDF
                            </button>
                        </div>
                    </div>
                );

            default:
                return (
                    <div className="p-6">
                        <h2 className="text-2xl font-bold mb-4">{data.name || 'Details'}</h2>
                        <pre className="bg-gray-100 p-4 rounded-lg overflow-auto">
                            {JSON.stringify(data, null, 2)}
                        </pre>
                    </div>
                );
        }
    };

    return renderContent();
};

export const renderAppContent = (
    appName,
    config,
    portfolioData,
    FileExplorerContent,
    defaultCategory = null,
    navigateTo = null
) => {
    let content = <div className="p-4">Loading...</div>;
    let Icon = config.icon;

    // Handle specific item navigation from search
    if (navigateTo && config.baseType === 'file-explorer') {
        const { app, data, folderPath } = navigateTo;

        if (data) {
            content = (
                <ItemDetailContent
                    type={app}
                    data={data}
                    category={folderPath || defaultCategory}
                />
            );
            Icon = config.icon;
        } else {
            content = (
                <FileExplorerContent
                    portfolioData={portfolioData}
                    defaultCategory={defaultCategory || config.defaultCategory || 'public'}
                    navigateTo={navigateTo}
                />
            );
        }
    } else if (config.baseType === 'file-explorer') {
        content = (
            <FileExplorerContent
                portfolioData={portfolioData}
                defaultCategory={defaultCategory || config.defaultCategory || 'public'}
                navigateTo={navigateTo}
            />
        );
        Icon = FaFolder;
    } else {
        // Default app content
        switch (appName) {
            case 'About':
                content = (
                    <div className="p-6">
                        <h2 className="text-2xl font-bold mb-4">About</h2>
                        <p className="leading-relaxed text-gray-700">
                            {typeof portfolioData.about === 'string'
                                ? portfolioData.about
                                : portfolioData.about?.bio ||
                                  portfolioData.about?.description ||
                                  'No information available'}
                        </p>
                    </div>
                );
                Icon = FaUser;
                break;

            case 'Skills':
                content = (
                    <div className="p-6">
                        <h2 className="text-2xl font-bold mb-6">Skills</h2>
                        {Object.entries(portfolioData.skills || {}).map(([category, skills]) => (
                            <div key={category} className="mb-6">
                                <h3 className="text-lg font-semibold mb-3 text-blue-600">
                                    {category}
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    {skills.map((skill, idx) => (
                                        <div
                                            key={idx}
                                            className="bg-gray-50 p-3 rounded-lg border border-gray-200"
                                        >
                                            <div className="font-medium">{skill.name}</div>
                                            <div className="text-sm text-gray-600">
                                                {skill.level}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                );
                Icon = FaCode;
                break;

            case 'Projects':
                content = (
                    <div className="p-6">
                        <h2 className="text-2xl font-bold mb-6">Projects</h2>
                        {Object.entries(portfolioData.projects || {}).map(
                            ([category, projects]) => (
                                <div key={category} className="mb-6">
                                    <h3 className="text-lg font-semibold mb-3 text-green-600">
                                        {category}
                                    </h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {projects.map((project, idx) => (
                                            <div
                                                key={idx}
                                                className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm"
                                            >
                                                <h4 className="font-semibold mb-2">
                                                    {project.name}
                                                </h4>
                                                <p className="text-sm text-gray-600 mb-3">
                                                    {project.description}
                                                </p>
                                                {project.tech && (
                                                    <div className="flex flex-wrap gap-2">
                                                        {project.tech
                                                            .slice(0, 3)
                                                            .map((tech, tidx) => (
                                                                <span
                                                                    key={tidx}
                                                                    className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded"
                                                                >
                                                                    {tech}
                                                                </span>
                                                            ))}
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )
                        )}
                    </div>
                );
                Icon = FaFolder;
                break;

            default:
                content = <div className="p-4">Content for {appName}</div>;
        }
    }

    return { content, Icon };
};
