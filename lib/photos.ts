// Hand-checked Pexels photo IDs per topic (Pexels license: free to use). No API key needed.
// Append new IDs at the END of a list, so tweets keep their photo.
const PHOTOS: Record<string, number[]> = {
  'telephone': [774448, 34160686, 13921125, 7580825, 8072986, 20017107, 29554783, 17402495, 28248427, 2284177, 10347148, 13758303, 35663544, 3339216, 821754, 38104133, 37276787, 19100360, 17792590, 13768924, 8715128, 13688368, 35286031, 37871547, 209659, 36238556, 4549408, 209663, 37871980, 6048010, 13533952, 20523844, 30164722, 13417047, 36650036, 36650037, 13533950, 15508209, 37871573, 35881602, 1006122, 37871630, 6537799, 37360996, 11895888, 41594574, 41808379, 14735559, 11354630, 14207912, 7964566, 17368040, 37275437, 3576004, 11826757, 1207953, 3835607, 11454029, 5372487, 6183902, 6032825, 346743, 951291, 6862836, 8121691, 3850202, 12199411, 3850269, 204475, 4959754, 7563459, 16621507, 5240180, 4959782, 11391948, 11341268, 5609766, 19223902, 1581613, 5609765, 3348724, 6415573, 1654691, 8036661, 17424909, 17733323, 5609767, 17306142, 7351142, 15260732, 2820966],
  'iran flag': [14227138, 7514249, 38982182, 40621210, 16033963, 15656894, 7147498, 40621207, 13955050, 36167546, 14227074, 14413072, 13953270, 14136506, 13955047, 35710201, 14728405, 15521024, 13955046, 14030237, 14136477, 14030214, 14136510],
  'israel flag': [17558879, 5499191, 4386443, 30284224, 11733643, 2087395, 30849038, 4033852, 17594309, 5807072, 6851497, 41727982, 8706503, 4386445, 4386403, 15880780, 41727981, 37293999],
  'handshake': [33175650, 9870223, 9951885, 7792841, 13116381, 8112160, 7979601, 4963359, 4344906, 9301860, 3182784, 7736028, 5398879, 6918529, 4963437, 36729862, 12903031, 8276364, 5673459, 7964468, 33175672, 6814523],
  'white house': [129112, 34331368, 16701076, 14320543, 28279114, 28279106, 12319862, 5535476],
  'fighter jet': [12584013, 27080761, 6977698, 2665150, 37876807, 41103700, 19271254, 18815037, 39523760, 35033986, 19237305, 40210806, 34351646, 7517882, 40011157, 34098901, 41825210, 31754249, 30028225],
  'oil tanker sea': [33284879, 39012056, 36563588, 27275198, 1036866, 15647002, 38646186, 27629100, 18597927, 35757999, 20097614, 12355310, 32237794, 19217421, 32294161, 14494820],
  'ruined city': [16823935, 32388301, 36798299, 10932618, 36798300, 21819928, 29610173, 16698073, 21767577, 29610174, 39924083, 15803720, 11511587, 36340576, 11734711],
  'nuclear power plant': [16705829, 4185120, 16705852, 12276056, 10165869, 3044471, 18335700, 10165692, 3044470, 34285434],
  'ballot box': [8846070, 7103091, 1550337, 7103201, 5926265, 5926417, 7103185, 5926283, 7103203, 7103098],
  'lebanon flag': [10091339, 41504346, 10100077, 41504355, 38319477, 5638882],
  'syria flag': [29768587, 30230052, 15454945, 10629489, 6965853, 29886739, 5069998, 7183523, 30390245, 36477084],
  'saudi arabia flag': [39470815, 16136381, 15483696, 20301562],
  'doha skyline': [19748320, 38941832, 10742619, 34944535, 6501897, 31405737, 35413462, 31583097, 35158210, 31732873],
  'turkey flag': [12624886, 1441021, 15404682, 8127005, 23358583, 3331499, 3184775, 22754354],
  'kremlin moscow': [417374, 11467043, 36767209, 9875714, 11955344, 30484740, 10000075, 8612083, 6440503, 36767216],
  'ukraine flag': [16058666, 11932845, 37032315, 13156971, 11543921, 30473231, 11622835, 11322894, 11739000, 13487040],
  'china flag': [30644691, 36529011, 27829498, 4386345, 40670214, 32469234, 28890198, 34266996],
  'yellow ribbon': [8385472, 33699796],
}

// first match wins: specific topics before general ones
const TOPICS: [RegExp, string][] = [
  [/hostage|חטוף|חטופים/i,                          'yellow ribbon'],
  [/iran|tehran|איראן|טהראן/i,                      'iran flag'],
  [/hormuz|tanker|\boil\b|נפט|הורמוז/i,             'oil tanker sea'],
  [/nuclear|uranium|גרעין|אורניום/i,                'nuclear power plant'],
  [/gaza|hamas|עזה|חמאס/i,                          'ruined city'],
  [/lebanon|hezbollah|לבנון|חיזבאללה/i,             'lebanon flag'],
  [/syria|סוריה/i,                                  'syria flag'],
  [/saudi|סעודי/i,                                  'saudi arabia flag'],
  [/qatar|doha|קטאר|דוחא/i,                         'doha skyline'],
  [/turkey|erdogan|טורקיה|ארדואן/i,                 'turkey flag'],
  [/russia|putin|רוסיה|פוטין/i,                     'kremlin moscow'],
  [/ukraine|zelensk|אוקראינה|זלנסקי/i,              'ukraine flag'],
  [/china|xi jinping|סין/i,                         'china flag'],
  [/ceasefire|peace|deal|agreement|talks|הסכם|עסקה|הפסקת אש|שיחות/i, 'handshake'],
  [/strike|attack|military|\bwar\b|תקיפה|מלחמה|צבא/i, 'fighter jet'],
  [/election|vote|בחירות/i,                         'ballot box'],
  [/netanyahu|israel|נתניהו|ישראל/i,                'israel flag'],
  [/white house|congress|בית הלבן|קונגרס/i,         'white house'],
]

// Oldest tweet picks first, so a new tweet never changes an older one's photo.
// No photo is used twice until the topic and the telephone pool are both exhausted.
export function assignPhotos(tweets: { text: string; count_number: number }[]): Map<number, string> {
  const used = new Set<number>()
  const result = new Map<number, string>()
  for (const t of [...tweets].sort((a, b) => a.count_number - b.count_number)) {
    const pool = PHOTOS[TOPICS.find(([re]) => re.test(t.text))?.[1] ?? 'telephone']
    const id = pool.find(p => !used.has(p))
      ?? PHOTOS.telephone.find(p => !used.has(p))
      ?? pool[t.count_number % pool.length]
    used.add(id)
    result.set(t.count_number, `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop`)
  }
  return result
}
