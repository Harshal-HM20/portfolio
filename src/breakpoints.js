// One place that documents the layout breakpoints used across the portfolio.
// CSS inside the styled components repeats these exact numbers.
//
//   Small phones   below 360px        (max-width: 359px)
//   Phones         360 - 599px        (max-width: 599px)
//   Tablets        600 - 899px        (min-width: 600px) and (max-width: 899px)
//   Laptops        900 - 1399px
//   Large screens  1400px and above   (min-width: 1400px)
//
// Height checks are used as well, because landscape phones are wide but very short:
//   short screens       (max-height: 560px)
//   very short screens  (max-height: 380px)
export const mq = {
  phone: '(max-width: 599px)',
  tabletDown: '(max-width: 899px)',
  large: '(min-width: 1400px)',
  short: '(max-height: 560px)',
  veryShort: '(max-height: 380px)',
  // The Work page scrolls sideways only on screens big enough for the cards
  workStacked: '(max-width: 899px), (max-height: 700px)',
}

export const matches = (query) =>
  typeof window !== 'undefined' && window.matchMedia(query).matches

// Height of the introduction card on the home page
export const introHeight = () => {
  if (matches(mq.veryShort)) return '50vh'
  if (matches(mq.short)) return '58vh'
  if (matches(mq.phone) && window.innerHeight <= 700) return '47vh'
  if (matches(mq.phone)) return '40vh'
  return '55vh'
}
