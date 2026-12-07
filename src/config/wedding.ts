export const weddingDetails = {
  ceremony: 'Dawat-e-Walima',
  groom: 'Syed Asheer Ali',
  bride: 'Urooj Mirza',
  hosts: 'Mrs. & Mr. Syed Muzaffar Ali',
  groomFamily: 'Grandson of Late Haji Syed Akhtar Ali',
  brideFamily: 'Daughter of Mr. Mirza Niyaz Beig, Prayagraj',
  date: {
    day: 'Tuesday',
    dayNumber: '29',
    month: 'December',
    year: '2026',
    time: '8:00 PM Onwards',
    // 8:00 PM on 29 Dec 2026 in Indian Standard Time (Asia/Kolkata) = 14:30 UTC
    eventDateUTC: '2026-12-29T14:30:00Z',
  },
  venue: {
    name: 'The Four Season',
    address: 'Karelabagh, Kareli, Prayagraj',
    mapsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=' +
      encodeURIComponent('The Four Season, Karelabagh, Kareli, Prayagraj'),
  },
  rsvp: ['Asia Timber Traders', 'Prayagraj Timber House'],
  compliments: 'Syed\u2019s Family',
} as const;

export function useWalimaDate() {
  return new Date(weddingDetails.date.eventDateUTC);
}
