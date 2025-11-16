import React from 'react';
import Cell from './Cell';
import { GRID_W } from '../utils/constants';

const GridDisplay = React.memo(({ grid, handleCellClick }) => (
    <div
        className="w-full grid gap-1 p-2 rounded-xl bg-gray-900/50 shadow-inner shadow-gray-900 overflow-hidden"
        style={{ gridTemplateColumns: `repeat(${GRID_W}, minmax(0, 1fr))` }}
    >
        {/*
          The grid is a flat array, but the CSS grid layout handles the 9-column wrapping.
          Matched cells are filtered out in handleAddRow, so this only maps active numbers.
        */}
        {grid.map((cell, index) => (
            <Cell key={cell.id} cell={cell} index={index} onClick={handleCellClick} />
        ))}
    </div>
));

GridDisplay.displayName = 'GridDisplay';
export default GridDisplay;