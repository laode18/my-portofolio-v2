import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import BootScreen from './components/BootScreen/BootScreen';
import Window from './components/Window/Window';
import StartMenu from './components/StartMenu/StartMenu';
import Taskbar from './components/Taskbar/Taskbar';
import Desktop from './components/Desktop/Desktop';
import ContextMenu from './components/ContextMenu/ContextMenu';
import FileExplorerContent from './components/FileExplorer/FileExplorerContent';
import TaskbarSearch from './components/StartMenu/TaskbarSearch'; // ← import di sini
import { portfolioData } from './data/portfolioData';
import { useWindows } from './hooks/useWindows';
import { getWindowConfig, findExistingWindow, renderAppContent } from './utils/windowHelpers';

function App() {
    const [booted, setBooted] = useState(false);
    const [isStartOpen, setIsStartOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [contextMenu, setContextMenu] = useState(null);
    const [selectedIcon, setSelectedIcon] = useState(null);

    const {
        windows,
        activeWindowId,
        nextZIndex,
        focusWindow,
        addWindow,
        closeWindow,
        toggleMaximize,
        toggleMinimize,
        restoreWindow,
        getVisibleWindows,
        getActiveWindowsForTaskbar,
        setActiveWindowId,
        setNextZIndex,
        setWindows,
    } = useWindows();

    const handleToggleSearch = useCallback(() => {
        setIsSearchOpen((prev) => !prev);
    }, []);

    useEffect(() => {
        if (isSearchOpen) {
            setIsStartOpen(false);
        }
    }, [isSearchOpen]);

    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape') {
                if (isStartOpen) setIsStartOpen(false);
                if (isSearchOpen) setIsSearchOpen(false);
            }
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [isStartOpen, isSearchOpen]);

    const handleIconClick = useCallback((appName) => {
        setSelectedIcon(appName);
        openApp(appName);
    }, []);

    const openApp = useCallback(
        (appName, category = null, navigateTo = null) => {
            setSelectedIcon(null);
            const config = getWindowConfig(appName);
            const existingWindow = findExistingWindow(windows, config, appName, category);
            if (existingWindow) {
                restoreWindow(existingWindow.id);
                return;
            }
            const { content, Icon } = renderAppContent(
                appName,
                config,
                portfolioData,
                FileExplorerContent,
                category,
                navigateTo
            );
            const newWindowId = addWindow({
                title: config.baseType === 'file-explorer' ? `${appName}` : appName,
                baseType: config.baseType,
                category: category || config.defaultCategory,
                icon: Icon,
                content: content,
            });
            setIsStartOpen(false);
            return newWindowId;
        },
        [windows, addWindow, restoreWindow]
    );

    const handleOpenFileExplorer = useCallback(
        (searchResult) => {
            const { category, app, data } = searchResult;
            const navigateTo = app || data ? { app, data } : null;
            const existingExplorer = windows.find((w) => w.baseType === 'file-explorer');

            if (existingExplorer) {
                restoreWindow(existingExplorer.id);
                focusWindow(existingExplorer.id);
                setWindows((prev) =>
                    prev.map((w) =>
                        w.id === existingExplorer.id
                            ? {
                                  ...w,
                                  content: renderAppContent(
                                      'File Explorer',
                                      getWindowConfig('File Explorer'),
                                      portfolioData,
                                      FileExplorerContent,
                                      category,
                                      navigateTo
                                  ).content,
                              }
                            : w
                    )
                );
            } else {
                openApp('File Explorer', category, navigateTo);
            }
        },
        [windows, restoreWindow, focusWindow, setWindows, openApp]
    );

    const handleTaskbarWindowClick = useCallback(
        (id) => {
            const win = windows.find((w) => w.id === id);
            if (win?.minimized) toggleMinimize(id);
            focusWindow(id);
        },
        [windows, toggleMinimize, focusWindow]
    );

    const handleTaskbarContextMenu = useCallback(
        (baseType, event) => {
            const grouped = windows.filter((w) => w.baseType === baseType && !w.minimized);
            if (grouped.length > 1) {
                setContextMenu({ x: event.clientX, y: event.clientY, windows: grouped, baseType });
            }
        },
        [windows]
    );

    const closeContextMenu = useCallback(() => setContextMenu(null), []);
    const visibleWindows = getVisibleWindows();
    const activeWindowsForTaskbar = getActiveWindowsForTaskbar();

    if (!booted) return <BootScreen onFinish={() => setBooted(true)} />;

    return (
        <div
            className="w-screen h-screen bg-cover bg-center relative overflow-hidden select-none"
            style={{ backgroundImage: "url('/bg-windows.avif')" }}
            role="application"
            aria-label="Portfolio Operating System"
        >
            <Desktop onIconDoubleClick={openApp} onIconClick={handleIconClick} />
            <AnimatePresence>
                {visibleWindows.map((win) => (
                    <Window
                        key={win.id}
                        id={win.id}
                        title={win.title}
                        icon={win.icon}
                        content={win.content}
                        onClose={closeWindow}
                        onMaximize={toggleMaximize}
                        onMinimize={toggleMinimize}
                        zIndex={win.zIndex || (activeWindowId === win.id ? nextZIndex : 10)}
                        onFocus={() => focusWindow(win.id)}
                        position={win.position}
                        isMaximized={win.isMaximized}
                        previousPosition={win.previousPosition}
                        previousSize={win.previousSize}
                    />
                ))}
            </AnimatePresence>
            <AnimatePresence>
                {isStartOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsStartOpen(false)}
                            className="fixed inset-0 z-30 bg-transparent"
                            aria-hidden="true"
                        />
                        <StartMenu
                            isOpen={isStartOpen}
                            onClose={() => setIsStartOpen(false)}
                            openApp={openApp}
                        />
                    </>
                )}
            </AnimatePresence>
            <TaskbarSearch
                isOpen={isSearchOpen}
                onToggle={handleToggleSearch}
                onClose={() => setIsSearchOpen(false)}
                portfolioData={portfolioData}
                openApp={openApp}
                onOpenFileExplorer={(result) => {
                    handleOpenFileExplorer(result);
                    setIsSearchOpen(false);
                }}
            />
            <ContextMenu
                contextMenu={contextMenu}
                activeWindowId={activeWindowId}
                onClose={closeContextMenu}
                onFocus={handleTaskbarWindowClick}
            />
            <Taskbar
                toggleStart={() => setIsStartOpen(!isStartOpen)}
                isStartOpen={isStartOpen}
                openApp={openApp}
                activeWindows={activeWindowsForTaskbar}
                onWindowClick={handleTaskbarWindowClick}
                onWindowContextMenu={handleTaskbarContextMenu}
                portfolioData={portfolioData}
                onOpenFileExplorer={handleOpenFileExplorer}
                onToggleSearch={handleToggleSearch}
                isSearchOpen={isSearchOpen}
            />
        </div>
    );
}

export default App;
