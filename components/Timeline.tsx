import type { MatchedTweet } from '@/lib/supabase'
import { assignPhotos } from '@/lib/photos'

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('he-IL', {
    day: 'numeric', month: 'long', year: 'numeric',
    timeZone: 'Asia/Jerusalem',
  })
}

function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString('he-IL', {
    hour: '2-digit', minute: '2-digit',
    timeZone: 'Asia/Jerusalem',
  })
}

function isHebrew(text: string): boolean {
  const hebrewCount = (text.match(/[א-ת]/g) || []).length
  const latinCount  = (text.match(/[a-zA-Z]/g) || []).length
  return hebrewCount >= latinCount
}

// whole words only, so "בלעדיו" doesn't count
const BADGES: [RegExp, string][] = [
  [/\bscoop\b|(?<![א-ת])סקופ(?![א-ת])/i, 'סקופ'],
  [/\bexclusive\b|(?<![א-ת])בלעדי(?![א-ת])/i, 'בלעדי'],
]

export default function Timeline({ tweets }: { tweets: MatchedTweet[] }) {
  if (tweets.length === 0) return null

  const photos = assignPhotos(tweets)

  return (
    <section id="all-quotes" className="feed fade-in-up" style={{ animationDelay: '0.4s' }}>
      <h2 className="font-title feed-heading">כל הפעמים שהמלך אמר</h2>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tweets.map((tweet, i) => (
          <a
            key={tweet.tweet_id}
            href={tweet.url}
            target="_blank"
            rel="noopener noreferrer"
            className="tweet-card"
          >
            <div className="tweet-cover">
              <img src={photos.get(tweet.count_number)} alt="" loading="lazy" />
              <span className="tweet-id"><i aria-hidden="true">✆</i>שיחה <b className="font-title">#{tweet.count_number}</b></span>
              <div className="tweet-tags">
                {i === 0 && <span>האחרון</span>}
                {BADGES.filter(([re]) => re.test(tweet.text)).map(([, label]) => <span key={label}>{label}</span>)}
              </div>
            </div>

            <p dir={isHebrew(tweet.text) ? 'rtl' : 'ltr'} className="tweet-text line-clamp-5">
              {tweet.text}
            </p>

            <div className="tweet-meta">
              <span><b>ברק רביד</b> · {formatDate(tweet.created_at)}</span>
              <time dateTime={tweet.created_at}>{formatTime(tweet.created_at)}</time>
            </div>
          </a>
        ))}
      </div>

      <p className="feed-credit">
        <a href="https://www.pexels.com" target="_blank" rel="noopener noreferrer">Photos provided by Pexels</a>
      </p>
    </section>
  )
}
