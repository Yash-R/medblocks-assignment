const { Worker } = require('worker_threads');
const os = require('os');

class WorkerPool {
    constructor(workerPath, size = os.cpus().length) {
        this.workerPath = workerPath;
        this.size = size;
        this.workers = [];
        this.freeWorkers = [];

        for (let i = 0; i < size; i++) {
            const worker = new Worker(workerPath);
            worker.on('message', (result) => {
                worker._resolve(result);
                this.freeWorkers.push(worker);
            });
            worker.on('error', (err) => console.error(err));
            this.freeWorkers.push(worker);
            this.workers.push(worker);
        }
    }

    runTask(payload) {
        return new Promise((resolve, reject) => {
            if (this.freeWorkers.length === 0) {
                return reject(new Error("All workers are busy"));
            }

            const worker = this.freeWorkers.pop();
            worker._resolve = resolve;
            worker.postMessage(payload);
        });
    }
}

module.exports = WorkerPool;
