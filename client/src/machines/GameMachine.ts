import { createMachine, assign } from 'xstate';
import { IRollResponse } from '../types/gameTypes';


interface SlotMachineContext {
  credits: number;
  result: string[] | null;
  errorMessage: string | undefined;
}


type SlotMachineEvent =
  | { type: 'SPIN' }
  | { type: 'CASH_OUT' }
  | { type: 'NEW_GAME' }
  | { type: 'CONTINUE' };

const spinService = (context: SlotMachineContext): Promise<IRollResponse> => {
  return new Promise((resolve, reject) => {
  
    setTimeout(() => {
   
      const isSuccess = Math.random() > 0.1; // 90% chance of success
      if (isSuccess) {
       
        const reels = ['🍒', '🍊', '🔔', '💎'];
        const results = [
          reels[Math.floor(Math.random() * reels.length)],
          reels[Math.floor(Math.random() * reels.length)],
          reels[Math.floor(Math.random() * reels.length)],
        ];

        const isWinning = results[0] === results[1] && results[1] === results[2];
        const creditChange = isWinning ? 20 : -1;
        const newCredits = context.credits + creditChange;
        
        resolve({ result: results, credits: newCredits });
      } else {
        reject('Network error. Please try again.');
      }
    }, 1500);
  });
};

const updateCredits = assign((context, event: { type: string; data: IRollResponse }) => {
  const IRollResponse = event.data;
  return {
    credits: IRollResponse.credits,
    result: IRollResponse.result || null,
    errorMessage: undefined,
  };
});

const cashOut = assign<SlotMachineContext, SlotMachineEvent>({
  credits: 0,
  results: null,
});

const clearResults = assign<SlotMachineContext, SlotMachineEvent>({
  results: null
});

import { createMachine, assign } from 'xstate';
import { IRollResponse } from '../types/gameTypes';
import { GameService } from '../services/gameService';

interface SlotMachineContext {
  credits: number;
  result: string[] | null;
  errorMessage: string | undefined;
  gameService: GameService;
}


type SlotMachineEvent =
  | { type: 'SPIN' }
  | { type: 'CASH_OUT' }
  | { type: 'NEW_GAME' }
  | { type: 'CONTINUE' };

const updateCredits = assign((context, event: { type: string; data: IRollResponse }) => {
  const IRollResponse = event.data;
  return {
    credits: IRollResponse.credits,
    result: IRollResponse.result || null,
    errorMessage: undefined,
  };
});

const cashOut = assign<SlotMachineContext, SlotMachineEvent>({
  credits: 0,
  results: null,
});

const clearResults = assign<SlotMachineContext, SlotMachineEvent>({
  results: null
});

export const createSlotMachine = (gameService: GameService) => createMachine<SlotMachineContext, SlotMachineEvent>({
  /** @xstate-layout N4IgpgJg5mDOIC5SwDYHsAuBZAhgYwAsBLAOzADoiIUwBiAZQAUBJAOQG0AGAXUVAAc0sIhiJoSfEAA9EAJgCcAFnKcAHADYArLM6b58tWoA0IAJ5zNy9QGZZigOwBGResc7V9gL6eTqTLkJSCioaWgBhAEF6AAkAfQB5AFUAFS5eJBBBYVFxSRkEa11ya0VORUdLMs5Oa2sTcwLXcnlVeVlHe1tNQqdvX3RsfGIyclh+UhJSKFoIcWCSADc0AGsKMdJ6MAAnBaI8MDTJLJExCQz8+3byVVlVRTvHCtl7eXV6uTtyTU0yu0Vb2S1Fp9EB+QaBEbrEiTEjTbZbNBbcj8FA4DAAM0RAFtRuMSJsdnsDjwjkITrlznIPM1VLTKopXo43mZEM51ORbtYKvpCjV1B4QWCAsMKBAiGNUaYpgAlOAAVxQGFg4XirGSbESAFFDhljjkzqB8j9OORXIofvZupx1Apze8EFoOR4GT91IprDaBSCSGgIHBJEKhkFSdlTnlEKpHKambIbVz5IVNOp5PaALSyWQctw-Ll6ewveyqQUDYVBSjUMAh8kG6SshTRm1xxwJ3T2e2OIqcS7fWM2VudYv+IOQvEwqBV-XhhD3ezkCr2GceR5aOz2jOZ7T2ap3LQJ-mD8Ei8hiiU4KWw2WwBVKidhykIVRFVS2G3yK1tWPtzvd7TqPuafNrAPUsRjwHBYGGKB4jlDBbwpQ1EHueRyC3G5NDQ619E-FkCmsVRyCQ9paXsflXA0bxvCAA */
  id: 'slotMachine',
  initial: 'idle',
  context: {
    credits: 10,
    results: null,
    errorMessage: undefined,
    gameService
  },
  states: {
    idle: {
      on: {
        CASH_OUT: {
          target: 'cashingOut',
        },
        SPIN: {
          target: "spinning",
          cond: (context) => context.credits > 0,
        },
      },
    },

    spinning: {
      invoke: {
        id: 'spinService',
        src: (context) => context.gameService.apiRequest<IRollResponse>('/roll'),
        onDone: {
          target: 'displayingResults',
          actions: assign({
            credits: (context, event) => event.data.credits,
            result: (context, event) => event.data.result || null,
            errorMessage: (context, event) => undefined,
          }),
          
        },
        onError: {
          target: 'idle',
          actions: assign({
            errorMessage: (context, event: any) => typeof event.data === 'string' ? event.data : 'An unknown error occurred.',
          }),
        },
      },
    },

    displayingResults: {
      on: {
        CONTINUE: {
          target: 'idle',
          actions: [clearResults],
        },
      },
    },

    cashingOut: {
      entry: [cashOut],
      target: 'idle',
    }
  },
});