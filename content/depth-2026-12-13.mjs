// Cycle 2026-12-13 (seo-ops B63, B64): an app-choice section on /blog/does-this-outfit-match/ for the outfit-check
// app queries it gets impressions for in Search Console (3 months to 11 Dec 2026: "color matching clothes app free"
// 3 impressions at 12.3 with 1 click, "does this outfit look good" 5 at 60.8, "outfit matcher" 4 at 29.8), plus
// inbound links to the new occasion guides.
// Style BFF facts (outfits on your own photo built from your color analysis and body type; free Style Profile;
// daily outfits, unlimited try-on and the full closet in Style BFF Plus) come only from its Google Play listing,
// opened 2026-12-13. Other app types are described generically; no third-party product claims.
const a = (href, label) => '<a href="' + href + '">' + label + '</a>';
const table = (head, rows) => '<div class="table-wrap"><table><thead><tr>' + head.map(h => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' + rows.map(r => '<tr>' + r.map(c => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
export const depth20261213 = {
  '/blog/does-this-outfit-match/': {
    sections: [
      ['Which app can tell me if my outfit matches?', 'Three kinds of tools help. <b>Outfit-feedback apps</b> rate a photo of what you are wearing. <b>General AI assistants</b> can comment on a photo you upload, but they do not know your colors or closet. <b>AI stylist apps</b> such as Style BFF work the other way round: they learn your color season and body type first, then build outfits that already match and show them on your photo.'],
      ['Outfit check options compared', table(['Option', 'What it does', 'Knows your colors and body type?', 'Shows the outfit on you?'], [
        ['The 60-second check above', 'Colors, proportion and formality, done yourself', 'If you know your season', 'Mirror or photo'],
        ['Outfit-feedback or rating app', 'Scores or comments on a photo of your outfit', 'Usually not', 'Your own photo, as taken'],
        ['General AI assistant', 'Describes what works in an uploaded photo', 'Only what you tell it', 'No'],
        ['Style BFF', 'Builds outfits from your closet around your 12-season color analysis and body type', 'Yes, from a selfie and a five-question quiz', 'Yes, rendered on your photo']
      ])],
      ['Is there a free color matching clothes app?', 'Style BFF\'s Style Profile is free: one selfie and a five-question quiz give you your color season (all 12 seasons), body type and three style rules, which you can use to check any outfit with the color rules above. Daily outfits on you, unlimited virtual try-on and the full digital closet are part of Style BFF Plus. ' + a('/blog/best-free-color-analysis-apps/', 'Best free color analysis apps') + ' · ' + a('/quiz/', 'free color season quiz') + '.'],
      ['Does this outfit look good on me?', 'An outfit can match and still not suit you. It suits you when the colors near your face fit your season and the cut fits your body shape. ' + a('/answers/how-do-i-know-if-an-outfit-suits-me/', 'How to know if an outfit suits you') + ' · ' + a('/blog/color-analysis-chart/', 'Color analysis chart') + '.'],
      ['Dressing for an occasion', a('/blog/what-to-wear-to-a-black-tie-event-or-gala/', 'Black tie and gala outfits') + ' · ' + a('/blog/what-to-wear-to-a-funeral/', 'What to wear to a funeral') + '.']
    ],
    faq: [
      ['What is the best app to check if my outfit matches?', 'It depends on what you want: a rating of the outfit you have on, or outfits that already match your colors. Style BFF does the second: it builds outfits from your closet around your color season and body type and shows them on your photo.'],
      ['Is there a free app that matches clothes colors?', 'Style BFF\'s Style Profile, with your 12-season color analysis, is free; outfit generation on your photo is part of Style BFF Plus. The six-question color quiz on this site is also free.']
    ]
  },
  '/blog/what-to-wear-to-a-wedding-as-a-guest/': { sections: [['More occasion guides', a('/blog/what-to-wear-to-a-black-tie-event-or-gala/', 'What to wear to a black tie event or gala') + ' · ' + a('/blog/what-to-wear-to-a-funeral/', 'What to wear to a funeral') + '.']] },
  '/blog/what-to-wear-to-a-job-interview/': { sections: [['More occasion guides', a('/blog/what-to-wear-to-a-black-tie-event-or-gala/', 'Black tie and gala outfits') + ' · ' + a('/blog/what-to-wear-to-a-funeral/', 'Funeral outfits') + '.']] },
  '/blog/how-to-dress-for-work/': { sections: [['After work: formal events', a('/blog/what-to-wear-to-a-black-tie-event-or-gala/', 'What to wear to a black tie event or gala') + '.']] },
  '/blog/how-to-look-expensive-on-a-budget/': { sections: [['Dressing up for a formal night', a('/blog/what-to-wear-to-a-black-tie-event-or-gala/', 'Black tie and gala outfits from your own closet') + '.']] }
};
