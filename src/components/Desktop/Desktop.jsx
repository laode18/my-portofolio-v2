import DesktopIcon from './DesktopIcon';
import { DESKTOP_ICONS } from '../../data/appConfig';

const Desktop = ({ onIconDoubleClick, onIconClick }) => {
    return (
        <div
            className="absolute top-4 left-4 flex flex-col flex-wrap gap-4 z-0 p-4 
                max-h-[calc(100vh-120px)] min-w-[100px] content-start"
            role="region"
            aria-label="Desktop"
        >
            {DESKTOP_ICONS.map((item) => (
                <DesktopIcon
                    key={item.name}
                    item={item}
                    onClick={onIconClick}
                    onDoubleClick={onIconDoubleClick}
                />
            ))}
        </div>
    );
};

export default Desktop;
