
import React from 'react';

interface EdgeSectionWrapperProps {
    children: React.ReactNode;
    className?: string;
    topNotch?: boolean;
    bottomNotch?: boolean;
    notchColor?: string;
    edgeHeight?: number;
}

const TOP_PATH = `
    M 0,0
    L 203.69,0
    A 61.91,61.91 0 0 1 227.36,4.73
    L 276.64,25.27
    A 61.54,61.54 0 0 0 300.31,30
    L 1139.69,30
    A 61.54,61.54 0 0 0 1163.36,25.27
    L 1212.64,4.73
    A 61.91,61.91 0 0 1 1236.31,0
    L 1440,0
    Z
`;

const BOTTOM_PATH = `
    M 0,30
    L 203.69,30
    A 61.91,61.91 0 0 0 227.36,25.27
    L 276.64,4.73
    A 61.54,61.54 0 0 1 300.31,0
    L 1139.69,0
    A 61.54,61.54 0 0 1 1163.36,4.73
    L 1212.64,25.27
    A 61.91,61.91 0 0 0 1236.31,30
    L 1440,30
    Z
`;

const EdgeSectionWrapper: React.FC<EdgeSectionWrapperProps> = ({
    children,
    className = '',
    topNotch = false,
    bottomNotch = false,
    notchColor = '#ffffff',
    edgeHeight = 32,
}) => {
    const renderNotch = (position: 'top' | 'bottom') => (
        <svg
            viewBox="0 0 1440 30"
            preserveAspectRatio="none"
            style={{ height: `${edgeHeight}px` }}
            className={`absolute ${position}-0 left-0 w-full z-30 pointer-events-none`}
            aria-hidden="true"
        >
            <path
                fill={notchColor}
                d={position === 'top' ? TOP_PATH : BOTTOM_PATH}
            />
        </svg>
    );

    return (
        <section className={`relative isolate w-full ${className}`}>
            {topNotch && renderNotch('top')}

            {children}

            {bottomNotch && renderNotch('bottom')}
        </section>
    );
};

export default EdgeSectionWrapper;
