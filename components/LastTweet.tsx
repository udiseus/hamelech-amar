import type { MatchedTweet } from '@/lib/supabase'
import LeadText from '@/components/LeadText'
import { Cover, formatDate, formatTime, headline, isHebrew } from '@/components/Timeline'

export default function LastTweet({ tweet, photo }: { tweet: MatchedTweet | null; photo?: string }) {
  if (!tweet) return null

  return (
    <article className="lead fade-in-up">
      <div className="tweet-card">
        <Cover tweet={tweet} src={photo} tag="האחרון" />
        <div className="lead-body">
          <h2 className="lead-title">הפעם האחרונה שהמלך אמר לברק</h2>
          <LeadText key={tweet.tweet_id} text={headline(tweet.text)} dir={isHebrew(tweet.text) ? 'rtl' : 'ltr'} />
        </div>
        <div className="tweet-meta">
          <span><b>ברק רביד</b> · {formatDate(tweet.created_at)} · {formatTime(tweet.created_at)}</span>
          <a href={tweet.url} target="_blank" rel="noopener noreferrer" className="lead-link">לציוץ ↗</a>
        </div>
      </div>
    </article>
  )
}
