const Queue = require('bull');
const config = require('../config/config');

class SimpleQueue {
  static queues = new Map();

  static create(name, options = {}) {
    if (this.queues.has(name)) {
      return this.queues.get(name);
    }

    const defaultOptions = {
      redis: config.redis.url,
      defaultJobOptions: {
        removeOnComplete: 100,
        removeOnFail: 50,
        attempts: 3,
        backoff: {
          type: 'exponential',
          delay: 1000,
        },
      },
    };

    const queue = new Queue(name, { ...defaultOptions, ...options });
    this.queues.set(name, queue);

    queue.on('error', (err) => console.error(`Queue ${name} error:`, err));
    queue.on('failed', (job, err) => console.error(`Job ${job.id} failed:`, err));

    return queue;
  }

  static get(name) {
    return this.queues.get(name) || this.create(name);
  }

  static async add(name, data, options = {}) {
    const queue = this.get(name);
    console.log(name, data, 'add');
    return await queue.add(data, options);
  }

  static async addMany(name, jobs) {
    const queue = this.get(name);
    return await queue.addBulk(jobs);
  }

  static process(name, handler, workers = 1) {
    const queue = this.get(name);
    queue.process(workers, async (job) => {
      try {
        return await handler(job.data, job);
      } catch (error) {
        console.error(`Job ${job.id} failed:`, error);
        throw error;
      }
    });
    console.log(`Processing queue "${name}" with ${workers} workers`);
  }

  static async stats(name) {
    const queue = this.get(name);
    const [waiting, active, completed, failed] = await Promise.all([
      queue.getWaitingCount(),
      queue.getActiveCount(),
      queue.getCompletedCount(),
      queue.getFailedCount(),
    ]);

    return {
      waiting,
      active,
      completed,
      failed,
      total: waiting + active + completed + failed,
    };
  }

  static async retryFailed(name, count = 50) {
    const queue = this.get(name);
    const failed = await queue.getFailed(0, count);

    for (const job of failed) {
      await job.retry();
    }

    return { retried: failed.length };
  }

  static async clear(name, type = 'completed') {
    const queue = this.get(name);
    await queue.clean(0, type);
  }

  static async pause(name) {
    const queue = this.get(name);
    await queue.pause();
  }

  static async resume(name) {
    const queue = this.get(name);
    await queue.resume();
  }
}

module.exports = SimpleQueue;
