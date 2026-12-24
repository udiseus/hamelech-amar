import type { MatchedTweet } from '@/lib/supabase'
import { assignPhotos } from '@/lib/photos'

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('he-IL', {
    day: 'numeric', month: 'long', year: 'numeric',
    timeZone: 'Asia/Jerusalem',
  })
}

export function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString('he-IL', {
    hour: '2-digit', minute: '2-digit',
    timeZone: 'Asia/Jerusalem',
  })
}

// links only clutter a headline; the whole card already opens the tweet
export const headline = (text: string) => text.replace(/https?:\/\/\S+/g, '').trim()

export function isHebrew(text: string): boolean {
  const hebrewCount = (text.match(/[א-ת]/g) || []).length
  const latinCount  = (text.match(/[a-zA-Z]/g) || []).length
  return hebrewCount >= latinCount
}

// whole words only, so "בלעדיו" doesn't count
const BADGES: [RegExp, string][] = [
  [/\bscoop\b|(?<![א-ת])סקופ(?![א-ת])/i, 'סקופ'],
  [/\bexclusive\b|(?<![א-ת])בלעדי(?![א-ת])/i, 'בלעדי'],
]

export function Cover({ tweet, src, tag }: { tweet: MatchedTweet; src?: string; tag?: string }) {
  return (
    <div className="tweet-cover">
      <img src={src} alt="" loading="lazy" />
      <span className="tweet-id"><i aria-hidden="true">✆</i>שיחה <b className="font-title">#{tweet.count_number}</b></span>
      <div className="tweet-tags">
        {tag && <span>{tag}</span>}
        {BADGES.filter(([re]) => re.test(tweet.text)).map(([, label]) => <span key={label}>{label}</span>)}
      </div>
    </div>
  )
}

const monthLabel = (iso: string) =>
  new Date(iso).toLocaleDateString('he-IL', { month: 'long', year: 'numeric', timeZone: 'Asia/Jerusalem' })

export default function Timeline({ tweets }: { tweets: MatchedTweet[] }) {
  if (tweets.length < 2) return null

  const photos = assignPhotos(tweets)
  const months = new Map<string, MatchedTweet[]>()
  // tweets[0] is the lead story (LastTweet)
  for (const t of tweets.slice(1).sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at))) {
    const key = monthLabel(t.created_at)
    months.set(key, [...(months.get(key) ?? []), t])
  }

  return (
    <section id="all-quotes" className="feed fade-in-up" style={{ animationDelay: '0.4s' }}>
      <h2 className="feed-heading">כל הפעמים שהמלך אמר</h2>

      {[...months].map(([month, list]) => (
        <section key={month} aria-label={month}>
          <h3 className="month">{month}<i aria-hidden="true" /></h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {list.map(tweet => (
              <a
                key={tweet.tweet_id}
                href={tweet.url}
                target="_blank"
                rel="noopener noreferrer"
                className="tweet-card"
              >
                <Cover tweet={tweet} src={photos.get(tweet.count_number)} />

                <p dir={isHebrew(tweet.text) ? 'rtl' : 'ltr'} className="tweet-text line-clamp-5">
                  {headline(tweet.text)}
                </p>

                <div className="tweet-meta">
                  <span><b>ברק רביד</b> · {formatDate(tweet.created_at)}</span>
                  <time dateTime={tweet.created_at}>{formatTime(tweet.created_at)}</time>
                </div>
              </a>
            ))}
          </div>
        </section>
      ))}

      <p className="feed-credit">
        <a href="https://www.pexels.com" target="_blank" rel="noopener noreferrer">Photos provided by Pexels</a>
      </p>
    </section>
  )
}
