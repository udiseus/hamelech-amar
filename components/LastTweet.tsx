import type { MatchedTweet } from '@/lib/supabase'
import { Cover, formatDate, formatTime, headline, isHebrew } from '@/components/Timeline'

export default function LastTweet({ tweet, photo }: { tweet: MatchedTweet | null; photo?: string }) {
  if (!tweet) return null

  return (
    <article className="lead fade-in-up">
      <a href={tweet.url} target="_blank" rel="noopener noreferrer" className="tweet-card">
        <Cover tweet={tweet} src={photo} tag="האחרון" />
        <div className="lead-body">
          <span className="lead-kicker">הפעם האחרונה שהמלך אמר</span>
          <p dir={isHebrew(tweet.text) ? 'rtl' : 'ltr'} className="font-title lead-headline">{headline(tweet.text)}</p>
        </div>
        <div className="tweet-meta">
          <span><b>ברק רביד</b> · {formatDate(tweet.created_at)} · {formatTime(tweet.created_at)}</span>
          <span>לציוץ ↗</span>
        </div>
      </a>
    </article>
  )
}
