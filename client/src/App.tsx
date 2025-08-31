import React, { useState, useEffect } from 'react';
import { GameService } from './services/gameService';
import { IRollResponse } from './types/gameTypes';
import Slots from './components/Slots';
import Controls from './components/Controls';

const App: React.FC = () => {
    const [gameService] = useState(new GameService());
    const [credits, setCredits] = useState(0);
    const [result, setResult] = useState<string[] | null | undefined>(['❓', '❓', '❓']);
    const [message, setMessage] = useState('');
    const [spinning, setSpinning] = useState(false);

    useEffect(() => {
        initGame();
    }, []);

    const initGame = async () => {
        const initialData = await gameService.apiRequest<IRollResponse>('/reset');
        setCredits(initialData.credits);
        setResult(['❓', '❓', '❓']);
        setMessage('Welcome!');
    };

    const roll = async () => {
        setSpinning(true);
        setMessage('Rolling...');
        try {
            const rollResult = await gameService.apiRequest<IRollResponse>('/roll');
            await delayedRenderResult(rollResult.result);
            setCredits(rollResult.credits);
            if (rollResult.result?.every(val => val === rollResult.result?.[0])) {
                setMessage('Win!');
            } else {
                setMessage('');
            }
        } catch (error) {
            console.error('Failed to roll:', error);
            setMessage('Error rolling');
        } finally {
            setSpinning(false);
        }
    };

    const delayedRenderResult = async (result: string[] | null | undefined) => {
        if (!result) return;
        const delayMs = 1000;
        for (let i = 0; i < result.length; i++) {
            await new Promise(resolve => setTimeout(resolve, delayMs));
            setResult(prev => {
                const newResult = [...(prev || [])];
                newResult[i] = result[i];
                return newResult;
            });
        }
    }

    const cashOut = async () => {
        try {
            const cashOutResult = await gameService.apiRequest<IRollResponse>('/cashOut');
            setMessage(`You get: ${cashOutResult.credits}`);
            setCredits(0);
        } catch (error) {
            console.error('Failed to cash out:', error);
            setMessage('Error cashing out');
        }
    };

    return (
        <div className="container">
            <h1>Slot Machine</h1>
            <div id="game">
                <Slots result={result} spinning={spinning} />
                <div id="credits">Credits: {credits}</div>
                <Controls roll={roll} cashOut={cashOut} reset={initGame} credits={credits} />
                <div id="session-message">{message}</div>
            </div>
        </div>
    );
};

export default App;
