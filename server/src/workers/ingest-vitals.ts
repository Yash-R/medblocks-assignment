const { parentPort } = require('worker_threads');
import { simulateHeavyEncryption } from '../utils/crypto';

// This is your heavy CPU-bound logic
parentPort.on('message', (payload) => {
    const { input } = payload;

    // Example heavy work
    const data = simulateHeavyEncryption();

    parentPort.postMessage({ result: data });
});