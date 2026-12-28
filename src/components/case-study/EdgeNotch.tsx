
import React from 'react';

interface EdgeNotchProps {
    children: React.ReactNode;
    className?: string;
    topNotch?: boolean;
    bottomNotch?: boolean;
    notchColor?: string;
    notchSize?: number;
}

interface EdgeNotchShapeProps {
    position: 'top' | 'bottom';
    color: string;
    size: number;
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

const EdgeNotchShape: React.FC<EdgeNotchShapeProps> = ({
    position,
    color,
    size,
}) => (
    <svg
        viewBox="0 0 1440 30"
        preserveAspectRatio="none"
        style={{ height: `${size}px` }}
        className={`absolute left-0 w-full z-30 pointer-events-none ${
            position === 'top' ? 'top-0' : 'bottom-0'
        }`}
        aria-hidden="true"
    >
        <path
            fill={color}
            d={position === 'top' ? TOP_PATH : BOTTOM_PATH}
        />
    </svg>
);

const EdgeNotch: React.FC<EdgeNotchProps> = ({
    children,
    className = '',
    topNotch = false,
    bottomNotch = false,
    notchColor = '#ffffff',
    notchSize = 40,
}) => {
    return (
        <section className={`relative isolate w-full ${className}`}>
            {topNotch && (
                <EdgeNotchShape
                    position="top"
                    color={notchColor}
                    size={notchSize}
                />
            )}

            {children}

            {bottomNotch && (
                <EdgeNotchShape
                    position="bottom"
                    color={notchColor}
                    size={notchSize}
                />
            )}
        </section>
    );
};

export default EdgeNotch;
