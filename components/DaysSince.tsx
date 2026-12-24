interface Props {
  latestTweetDate: string | null
  totalCount: number
}

function calcDaysSince(iso: string): { days: number; label: string } {
  const tz = 'Asia/Jerusalem'
  const now = new Date()
  const diffMs = now.getTime() - new Date(iso).getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHrs = Math.floor(diffMins / 60)

  const todayStr = now.toLocaleDateString('he-IL', { timeZone: tz })
  const tweetStr = new Date(iso).toLocaleDateString('he-IL', { timeZone: tz })
  const toMidnight = (s: string) => {
    const [day, month, year] = s.split('.').map(Number)
    return new Date(year, month - 1, day).getTime()
  }
  const diffDays = Math.round((toMidnight(todayStr) - toMidnight(tweetStr)) / 86400000)

  let label: string
  if (diffMins < 60) label = `לפני ${diffMins} דקות`
  else if (diffHrs < 24) label = `לפני ${diffHrs} שעות`
  else if (diffDays === 1) label = 'אתמול'
  else label = `לפני ${diffDays} ימים`

  return { days: diffDays, label }
}

function getMood(days: number): { color: string; mood: string } {
  if (days === 0)  return { color: '#ef4444', mood: 'המלך דיבר היום' }
  if (days <= 2)   return { color: '#f97316', mood: 'המלך דיבר לאחרונה' }
  if (days <= 7)   return { color: '#d97706', mood: 'שקט חשוד' }
  if (days <= 14)  return { color: '#6366f1', mood: 'המלך ישן' }
  if (days <= 30)  return { color: '#8b5cf6', mood: 'כבר מאובק קצת' }
  return           { color: '#b08010',        mood: 'המלך בחופשה' }
}

export default function DaysSince({ latestTweetDate, totalCount }: Props) {
  if (!latestTweetDate) return null

  const { days } = calcDaysSince(latestTweetDate)
  const { color, mood } = getMood(days)

  return (
    <section className="card side-box fade-in-up">
      <h2>כמה זמן עבר מאז שהמלך דיבר עם ברק?</h2>
      <span className="font-title side-number" style={{ color }}>{days}</span>
      <p>{days === 1 ? 'יום' : 'ימים'} {days === 0 ? '· כבר דיבר היום' : 'ללא ציוץ חדש'}</p>
      <p className="side-strong" style={{ color }}>{mood}</p>
      {days >= 7 && (
        <small>{days >= 30 ? 'האם טראמפ חדל לדבר איתו? האם ברק נרדם?' : 'ברק, אנחנו מחכים...'}</small>
      )}
    </section>
  )
}
