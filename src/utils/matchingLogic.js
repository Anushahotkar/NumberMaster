import { GRID_W } from './constants';

/**
 * Checks if two cells are a valid match based on value and linkability.
 */
export const checkMatch = (grid, idx1, idx2) => {
    const cell1 = grid[idx1];
    const cell2 = grid[idx2];

    if (!cell1 || !cell2 || cell1.isMatched || cell2.isMatched || idx1 === idx2) {
        return false;
    }

    // 1. Value Rule: Equal OR Sum to 10
    const valueMatch = cell1.value === cell2.value || cell1.value + cell2.value === 10;
    if (!valueMatch) {
        return false;
    }

    // 2. Linkability Rule: Adjacent (H/V) OR separated only by dulled cells (H/V)

    const [R1, C1] = [Math.floor(idx1 / GRID_W), idx1 % GRID_W];
    const [R2, C2] = [Math.floor(idx2 / GRID_W), idx2 % GRID_W];

    const minR = Math.min(R1, R2);
    const maxR = Math.max(R1, R2);
    const minC = Math.min(C1, C2);
    const maxC = Math.max(C1, C2);

    // Case A: Same Row (Horizontal Link)
    if (R1 === R2) {
        if (Math.abs(C1 - C2) === 1) return true; // Adjacent
        for (let c = minC + 1; c < maxC; c++) {
            const index = R1 * GRID_W + c;
            // Check if intermediate cell exists and is NOT matched (i.e., is active)
            if (grid[index] && !grid[index].isMatched) {
                return false;
            }
        }
        return true;
    }

    // Case B: Same Column (Vertical Link)
    if (C1 === C2) {
        if (Math.abs(R1 - R2) === 1) return true; // Adjacent
        for (let r = minR + 1; r < maxR; r++) {
            const index = r * GRID_W + C1;
            // Check if intermediate cell exists and is NOT matched (i.e., is active)
            if (grid[index] && !grid[index].isMatched) {
                return false;
            }
        }
        return true;
    }
    
    // Case C: Flow/Wrap linkability is not implemented here for simplicity (as per original logic).

    return false; // Not linkable
};