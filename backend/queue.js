const { Queue } = require('bullmq');
const IORedis = require('ioredis');

const connection = new IORedis(process.env.REDIS_URL || 'redis://localhost:6379');

const scrapeQueue = new Queue('scrape', { connection });

async function enqueueScrape(payload) {
  // payload e.g. { type: 'navigation' } or { type: 'category_products', target: 'books' }
  await scrapeQueue.add('scrape-job', payload, { removeOnComplete: true, attempts: 3, backoff: { type: 'exponential', delay: 500 } });
  return true;
}

module.exports = { enqueueScrape, scrapeQueue };
