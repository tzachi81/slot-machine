import React from 'react';

interface ControlsProps {
    roll: () => void;
    cashOut: () => void;
    reset: () => void;
    credits: number;
}

const Controls: React.FC<ControlsProps> = ({ roll, cashOut, reset, credits }) => {
    return (
        <div id="buttons">
            <button id="rollButton" onClick={roll} disabled={credits === 0}>
                Roll
            </button>
            <button id="cashOutButton" onClick={cashOut} disabled={credits === 0}>
                Cash Out
            </button>
            <button id="resetButton" onClick={reset}>
                Reset
            </button>
        </div>
    );
};

export default Controls;
