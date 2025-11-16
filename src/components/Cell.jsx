import React from 'react';

const Cell = React.memo(({ cell, index, onClick }) => {
    // Tailwind number color mapping for a neon/cosmic look
    const colorClass = [
        'text-fuchsia-400', 'text-cyan-400', 'text-lime-400',
        'text-yellow-400', 'text-red-400', 'text-sky-400',
        'text-pink-400', 'text-emerald-400', 'text-orange-400',
    ][cell.value - 1] || 'text-white';

    const baseClasses = `
        relative flex items-center justify-center aspect-square text-2xl font-black rounded-lg transition-all duration-150 ease-in-out cursor-pointer select-none
    `;

    let stateClasses = '';

    if (cell.isMatched) {
        // Dull/Faded appearance for matched cells when they are still in the array
        stateClasses = 'bg-gray-800 text-gray-700 pointer-events-none opacity-50';
    } else {
        // Active cell styling
        stateClasses = `bg-gray-900 border-2 border-transparent hover:bg-gray-700 ${colorClass}`;
    }

    if (cell.isGlowing) {
        // Highlighted cell
        stateClasses = 'bg-indigo-700 border-4 border-cyan-400 shadow-[0_0_20px_#22d3ee] z-10 scale-105';
    }

    if (cell.isShaking) {
        // Invalid match animation (red flash and shake)
        stateClasses += ' animate-shake bg-red-800 border-red-500 shadow-[0_0_20px_#f87171]';
    }

    return (
        <div
            className={`${baseClasses} ${stateClasses}`}
            onClick={() => onClick(index)}
        >
            {!cell.isMatched && (
                <span className="text-shadow-neon">{cell.value}</span>
            )}
        </div>
    );
});

Cell.displayName = 'Cell';
export default Cell;