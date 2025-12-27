import News from '../models/News';
import AuditLog from '../models/AuditLog';

interface ScheduledJob {
  id: string;
  newsId: string;
  scheduledFor: Date;
  timeout: NodeJS.Timeout;
}

class NewsScheduler {
  private jobs: Map<string, ScheduledJob> = new Map();

  /**
   * Schedule a news article to be published at a specific time
   */
  schedulePublish(newsId: string, scheduledFor: Date): void {
    // Cancel existing job if any
    this.cancelJob(newsId);

    const delay = scheduledFor.getTime() - Date.now();
    
    if (delay <= 0) {
      // If scheduled time is in the past, publish immediately
      this.publishNews(newsId);
      return;
    }

    const timeout = setTimeout(() => {
      this.publishNews(newsId);
      this.jobs.delete(newsId);
    }, delay);

    this.jobs.set(newsId, {
      id: newsId,
      newsId,
      scheduledFor,
      timeout,
    });

    console.log(`📅 Scheduled news ${newsId} to publish at ${scheduledFor.toISOString()}`);
  }

  /**
   * Cancel a scheduled job
   */
  cancelJob(newsId: string): void {
    const job = this.jobs.get(newsId);
    if (job) {
      clearTimeout(job.timeout);
      this.jobs.delete(newsId);
      console.log(`❌ Cancelled scheduled publish for news ${newsId}`);
    }
  }

  /**
   * Publish a news article
   */
  private async publishNews(newsId: string): Promise<void> {
    try {
      const news = await News.findById(newsId);
      
      if (!news) {
        console.error(`❌ News ${newsId} not found for scheduled publish`);
        return;
      }

      // Only publish if still in scheduled status
      if (news.status !== 'scheduled') {
        console.log(`⚠️  News ${newsId} is no longer scheduled (status: ${news.status})`);
        return;
      }

      // Check if scheduled time has arrived
      if (news.scheduled_for && news.scheduled_for > new Date()) {
        console.log(`⚠️  News ${newsId} scheduled time not yet reached`);
        return;
      }

      // Publish the news
      news.status = 'published';
      news.published_at = new Date();
      await news.save();

      // Log the action
      await AuditLog.log(
        'auto_publish',
        'news',
        undefined, // System action, no actor
        news._id,
        { title: news.title, scheduled_for: news.scheduled_for }
      );

      console.log(`✅ Auto-published news: ${news.title}`);
    } catch (error) {
      console.error(`❌ Error publishing news ${newsId}:`, error);
    }
  }

  /**
   * Load all scheduled news from database and schedule them
   */
  async loadScheduledNews(): Promise<void> {
    try {
      const scheduledNews = await News.find({
        status: 'scheduled',
        scheduled_for: { $exists: true, $ne: null },
      });

      console.log(`📋 Loading ${scheduledNews.length} scheduled news articles...`);

      for (const news of scheduledNews) {
        if (news.scheduled_for) {
          this.schedulePublish(news._id.toString(), news.scheduled_for);
        }
      }

      console.log(`✅ Loaded ${this.jobs.size} scheduled jobs`);
    } catch (error) {
      console.error('❌ Error loading scheduled news:', error);
    }
  }

  /**
   * Get all active scheduled jobs
   */
  getActiveJobs(): Array<{ newsId: string; scheduledFor: Date }> {
    return Array.from(this.jobs.values()).map((job) => ({
      newsId: job.newsId,
      scheduledFor: job.scheduledFor,
    }));
  }

  /**
   * Clear all scheduled jobs (for shutdown)
   */
  clearAll(): void {
    for (const job of this.jobs.values()) {
      clearTimeout(job.timeout);
    }
    this.jobs.clear();
    console.log('🧹 Cleared all scheduled jobs');
  }
}

// Singleton instance
export const newsScheduler = new NewsScheduler();

// Initialize scheduler on module load
newsScheduler.loadScheduledNews().catch(console.error);
