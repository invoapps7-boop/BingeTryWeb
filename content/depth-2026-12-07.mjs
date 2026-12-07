// Cycle 2026-12-07 (seo-ops B55, B58, B59): inbound links to the new guides, and direct answers on
// /blog/does-this-outfit-match/ for the "do these match / does this match" queries it ranks 7-14 for
// in Search Console (3 months to 5 Dec 2026). Editorial styling advice; no third-party facts.
const a = (href, label) => '<a href="' + href + '">' + label + '</a>';
export const depth20261207 = {
  '/blog/does-this-outfit-match/': {
    sections: [
      ['Do these match?', 'Two pieces match when they share something: a color, a level of formality or a texture. Hold them together in daylight and check three things: do the colors relate (or is one a neutral), are both pieces equally dressy, and is one fitted while the other is relaxed? Two yeses usually means they match.'],
      ['Does this match this? (top and bottom)', 'A top and bottom match when one of them is plain or neutral, or when they repeat a color. If both are bold, let one print or bright shade lead and pick the quieter version of the other. A tucked or cropped top keeps two loose shapes from looking accidental.'],
      ['Would this match? Shoes and bag', 'Shoes and bag do not need to match each other. They should match the outfit\'s dress level and repeat one color from it. White sneakers, tan, black and metallics go with most outfits.'],
      ['More color pairings', a('/blog/what-colors-go-with-red-blue-orange/', 'What colors go with red, blue and orange') + ' · ' + a('/blog/what-colors-go-with-green-pink-purple/', 'green, pink and purple') + '.']
    ],
    faq: [
      ['Do these colors match?', 'They match if they share an undertone, sit next to each other on the color wheel, or one of them is a neutral. Opposites, like blue and orange, also match when one leads and the other is an accent.'],
      ['How do I know if my outfit matches?', 'Keep to three main colors, balance one fitted and one relaxed piece, and keep every piece at the same dress level.']
    ]
  },
  '/blog/what-colors-go-with-green-pink-purple/': { sections: [['More color pairings', a('/blog/what-colors-go-with-red-blue-orange/', 'What colors go with red, blue and orange (plus gold and teal)') + '.']] },
  '/blog/what-colors-look-good-on-me/': { sections: [['Pairing red, blue and orange', a('/blog/what-colors-go-with-red-blue-orange/', 'What goes with red, blue and orange') + '.']] },
  '/features/color-analysis/': { sections: [['Putting your palette to work', a('/blog/what-colors-go-with-red-blue-orange/', 'What colors go with red, blue and orange') + ' · ' + a('/blog/what-colors-go-with-green-pink-purple/', 'green, pink and purple') + '.']] },
  '/blog/how-to-try-on-pinterest-outfits-on-yourself/': { sections: [['Looks from TikTok', a('/blog/how-to-try-on-tiktok-outfits/', 'How to try on a TikTok outfit on yourself') + '.']] },
  '/blog/how-to-try-on-instagram-outfits-before-you-buy/': { sections: [['Looks from TikTok', a('/blog/how-to-try-on-tiktok-outfits/', 'How to try on TikTok outfits') + '.']] },
  '/features/try-on-from-pinterest-instagram/': { sections: [['Saw it on TikTok?', 'Find the product page from the video\'s shop tag, caption or the creator\'s link in bio, then share that link to try it on. ' + a('/blog/how-to-try-on-tiktok-outfits/', 'Step-by-step guide') + '.']] }
};
