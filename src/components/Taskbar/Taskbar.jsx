import { useMemo, Fragment, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaCloudSun, FaSearch } from 'react-icons/fa';
import { useTime } from '../../hooks/useTime';
import TaskbarItem from './TaskbarItem';
import { TASKBAR_STATIC_ICONS } from '../../data/appConfig';
import { importIcon } from '../../utils/iconMapper';

const Taskbar = ({
    toggleStart,
    isStartOpen,
    openApp,
    activeWindows,
    onWindowClick,
    onWindowContextMenu,
    portfolioData,
    onOpenFileExplorer,
    onToggleSearch,
    isSearchOpen,
}) => {
    const { formattedTime, formattedDate } = useTime();

    // 🔹 State untuk suhu Jakarta
    const [jakartaTemp, setJakartaTemp] = useState(null);
    const [weatherLoading, setWeatherLoading] = useState(true);

    // 🔹 Fetch cuaca Jakarta secara otomatis
    useEffect(() => {
        let isMounted = true;

        const fetchJakartaWeather = async () => {
            try {
                const res = await fetch(
                    `https://api.open-meteo.com/v1/forecast?latitude=-6.2088&longitude=106.8456&current_weather=true&temperature_unit=celsius`
                );
                if (!res.ok) throw new Error('Failed to fetch weather');

                const data = await res.json();
                if (isMounted) {
                    setJakartaTemp(Math.round(data.current_weather.temperature));
                    setWeatherLoading(false);
                }
            } catch (err) {
                console.warn('Weather fetch error:', err);
                if (isMounted) {
                    setJakartaTemp(null);
                    setWeatherLoading(false);
                }
            }
        };

        fetchJakartaWeather();
        const interval = setInterval(fetchJakartaWeather, 30 * 60 * 1000);
        return () => {
            isMounted = false;
            clearInterval(interval);
        };
    }, []);

    const groupedWindows = useMemo(() => {
        const groups = {};
        activeWindows.forEach((win) => {
            const baseType = win.baseType || win.title;
            if (!groups[baseType]) groups[baseType] = [];
            groups[baseType].push(win);
        });
        return groups;
    }, [activeWindows]);

    const handleStaticIconClick = (item) => {
        if (item.action === 'toggleStart') {
            toggleStart();
        } else if (item.action === 'openFileExplorer') {
            openApp('File Explorer');
        } else if (item.link) {
            window.open(item.link, '_blank');
        }
    };

    return (
        <div
            className="fixed bottom-0 left-0 right-0 w-full h-12 sm:h-14 bg-white/70 backdrop-blur-xl border-t border-white/40 z-[150]"
            role="navigation"
            aria-label="Taskbar"
        >
            {/* Grid layout untuk 3 section: Left, Center, Right */}
            <div className="grid grid-cols-[auto_1fr_auto] h-full items-center px-2 sm:px-4 gap-2 sm:gap-4">
                {/* Weather (Left) - Hidden on mobile */}
                <div className="hidden md:flex items-center gap-2 text-xs text-gray-800 bg-white/40 px-3 py-1.5 rounded-full hover:bg-white/60 cursor-default transition-colors min-w-0">
                    <FaCloudSun
                        className={`text-orange-400 transition-opacity flex-shrink-0 ${weatherLoading ? 'animate-pulse opacity-50' : 'opacity-100'}`}
                    />
                    <span className="truncate">
                        {weatherLoading
                            ? 'Loading...'
                            : jakartaTemp !== null
                              ? `${jakartaTemp}°C Jakarta`
                              : 'Jakarta'}
                    </span>
                </div>

                {/* Center Icons - Menggunakan flex-1 agar benar-benar di tengah */}
                <div className="flex items-center justify-center gap-1 sm:gap-2 overflow-x-auto scrollbar-hide">
                    {TASKBAR_STATIC_ICONS.map((item, index) => {
                        const IconComponent = importIcon(item.icon);
                        const hasOpenWindow =
                            item.baseType && groupedWindows[item.baseType]?.length > 0;

                        const isActive = hasOpenWindow || (item.active && isStartOpen);
                        const groupedCount = item.baseType
                            ? groupedWindows[item.baseType]?.length || 0
                            : 0;

                        const itemElement = (
                            <TaskbarItem
                                key={item.id}
                                item={{ ...item, icon: IconComponent }}
                                hasOpenWindow={hasOpenWindow}
                                isActive={isActive}
                                groupedCount={groupedCount}
                                onClick={() => handleStaticIconClick(item)}
                                onContextMenu={(e) => {
                                    e.preventDefault();
                                    if (
                                        item.baseType &&
                                        groupedWindows[item.baseType]?.length > 1
                                    ) {
                                        onWindowContextMenu?.(item.baseType, e);
                                    }
                                }}
                                tooltip={item.tooltip}
                            />
                        );

                        if (index === 0) {
                            return (
                                <Fragment key={item.id}>
                                    {itemElement}
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            e.preventDefault();
                                            onToggleSearch?.();
                                        }}
                                        className={`p-2 sm:p-3 rounded-lg hover:bg-white/50 transition-all relative group flex-shrink-0 ${
                                            isSearchOpen ? 'bg-white/60 shadow-inner' : ''
                                        }`}
                                        aria-label="Search"
                                        title="Search"
                                    >
                                        <FaSearch
                                            size={18}
                                            className="sm:hidden text-gray-700 drop-shadow-sm"
                                        />
                                        <FaSearch
                                            size={20}
                                            className="hidden sm:block text-gray-700 drop-shadow-sm"
                                        />
                                    </button>
                                </Fragment>
                            );
                        }

                        return itemElement;
                    })}

                    {/* Active Windows (Dynamic) */}
                    {activeWindows
                        .filter(
                            (w) =>
                                !w.baseType ||
                                !TASKBAR_STATIC_ICONS.some((s) => s.baseType === w.baseType)
                        )
                        .map((win) => {
                            const IconComponent = win.icon;
                            return (
                                <TaskbarItem
                                    key={win.id}
                                    item={{ icon: IconComponent, color: 'text-gray-700' }}
                                    hasOpenWindow={true}
                                    isActive={win.active}
                                    groupedCount={1}
                                    onClick={() => onWindowClick(win.id)}
                                    tooltip={win.title}
                                />
                            );
                        })}
                </div>

                {/* Clock (Right) - Responsive text size */}
                <div
                    className="flex flex-col items-end text-[10px] sm:text-xs text-gray-800 cursor-default px-1 sm:px-2 min-w-0"
                    aria-label={`Time: ${formattedTime}, Date: ${formattedDate}`}
                >
                    <span className="font-medium leading-tight">{formattedTime}</span>
                    <span className="leading-tight hidden sm:block">{formattedDate}</span>
                </div>
            </div>
        </div>
    );
};

export default Taskbar;
