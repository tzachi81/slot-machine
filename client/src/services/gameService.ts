import { IRollResponse } from '../types/gameTypes';

export class GameService {
    private readonly baseUrl: string;

    constructor(baseUrl: string = 'http://localhost:8000') {
        this.baseUrl = baseUrl;
    }

    private gameData: IRollResponse = {
        credits: 0,
        result: [],
    };

    public getCredits(): number {
        return this.gameData.credits;
    }

    public updateCredits(credits: number): void {
        this.gameData.credits = credits;
    }

    public async apiRequest<T>(endpoint: string, method: string = 'GET', data: unknown = null): Promise<T> {
        const url = `${this.baseUrl}${endpoint}`;
        const options: RequestInit = {
            method,
            headers: {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*',                
            },
        };

        if (data && method !== 'GET') {
            options.body = JSON.stringify(data);
        }

        try {
            const response = await fetch(url, options);
            if (!response.ok) {
                throw new Error(`API request failed: ${response.statusText}`);
            }
            return response.json() as Promise<T>;
        } catch (error) {
            console.error('API request error:', error);
            throw error;
        }
    }
}
