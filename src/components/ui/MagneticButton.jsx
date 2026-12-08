import React, { useRef, useState } from 'react';

/**
 * MagneticButton — subtle cursor-following button that respects `prefers-reduced-motion`.
 */
const MagneticButton = ({ children, className = '', onClick, type = 'button', ...rest }) => {
    const ref = useRef(null);
    const [offset, setOffset] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e) => {
        if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
            return;
        }
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        const relX = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
        const relY = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
        setOffset({ x: relX, y: relY });
    };

    const handleMouseLeave = () => {
        setOffset({ x: 0, y: 0 });
    };

    return (
        <button
            ref={ref}
            type={type}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
            className={`btn-magnetic relative overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] ${className}`}
            onClick={onClick}
            {...rest}
        >
            <span className="relative z-10 flex items-center justify-center gap-2">
                {children}
            </span>
        </button>
    );
};

export default MagneticButton;
