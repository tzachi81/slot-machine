import { Router } from 'express';
import { symbols, defaultCredits } from './config';

export const router = Router();

const createCombination = () => {
    const keys = Object.keys(symbols);
    return [
        keys[Math.floor(Math.random() * keys.length)],
        keys[Math.floor(Math.random() * keys.length)],
        keys[Math.floor(Math.random() * keys.length)],
    ];
};

const shouldReroll = (credits: number) => {
    if (credits >= 40 && credits <= 60) {
        return Math.random() <= 0.3;
    }
    if (credits > 60) {
        return Math.random() <= 0.6;
    }
    return false;
};

const isWin = (result: string[]) => {
    return new Set(result).size === 1;
};

router.get('/roll', (req, res) => {
    if (!req.session) {
        return res.status(500).send('Session not initialized');
    }
    let credits = req.session.credits ?? defaultCredits;

    if (credits <= 0) {
        return res.json({ credits: 0, result: [] });
    }

    let result = createCombination();

    if (shouldReroll(credits)) {
        result = createCombination();
    }

    if (isWin(result)) {
        credits += symbols[result[0] as keyof typeof symbols];
    } else {
        credits--;
    }

    req.session.credits = credits;

    res.json({ credits, result });
});

router.get('/cashOut', (req, res) => {
    if (!req.session) {
        return res.status(500).send('Session not initialized');
    }
    const userCash = req.session.credits ?? 0;
    req.session = null;
    res.json({ credits: userCash });
});

router.get('/reset', (req, res) => {
    if (!req.session) {
        return res.status(500).send('Session not initialized');
    }
    req.session.credits = defaultCredits;
    res.json({ credits: defaultCredits, result: [] });
});
