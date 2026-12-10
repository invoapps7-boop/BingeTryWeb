// Cycle 2026-12-10 (seo-ops B60, B61, B62): inbound links to the new guides, and direct answers on
// /blog/what-colors-look-good-on-brown-skin/ for the brown-skin queries it ranks about 4-15 for in Search Console
// (3 months to 7 Dec 2026: "brown skin tone" 33 impressions at 10.6, "does grey look good on brown skin" 5 at 10,
// "does mint green look good on brown skin" 5 at 14.8, "does brown look good on brown skin" 4 at 8).
// Editorial styling advice; no third-party facts.
const a = (href, label) => '<a href="' + href + '">' + label + '</a>';
export const depth20261210 = {
  '/blog/what-colors-look-good-on-brown-skin/': {
    sections: [
      ['Brown skin tone: which colors to wear', 'Brown skin tones range from light to deep and can be warm, cool or neutral. Whatever your shade, clear jewel tones (emerald, cobalt, fuchsia, teal), rich warm colors (mustard, rust, marigold) and crisp white or ivory near the face are the safest picks. Choose the warm or cool version that matches your undertone.'],
      ['Does grey look good on brown skin?', 'Yes, if you pick the right grey. Charcoal and mid-grey with a blue or cool base suit cool and neutral brown skin; warm greys such as greige and taupe-grey suit warm undertones. Pale, flat grey close to your skin\'s depth can look dull near the face, so add a white collar, a bright scarf or silver or gold jewelry.'],
      ['Does mint green look good on brown skin?', 'Often, yes. Clear mint looks fresh on medium and deep brown skin, especially with cool or neutral undertones. If mint makes you look ashy, choose a deeper, warmer green such as jade, emerald or olive, or wear mint below the waist.'],
      ['Does brown look good on brown skin?', 'Yes, when it contrasts with your skin. Chocolate, espresso and cinnamon look rich on lighter and medium brown skin; on deep skin, lighter browns such as camel and caramel, or a deep brown worn with ivory, keep the outfit from blending into your skin. Avoid a brown that is the same depth as your skin right at the neckline.'],
      ['Find the season behind your palette', a('/blog/color-analysis-chart/', 'Color analysis chart: all 12 seasons at a glance') + '.']
    ],
    faq: [
      ['What color clothes look best on brown skin?', 'Jewel tones such as emerald, cobalt, fuchsia and teal, warm shades such as mustard and rust, and white or ivory near the face. Match warm or cool versions to your undertone.'],
      ['What colors should brown skin avoid?', 'Colors very close to your own skin tone, like some beiges, and greyed pastels near the face. Wear them lower down or break them up with a brighter color.']
    ]
  },
  '/blog/seasonal-color-analysis-explained/': { sections: [['See all 12 on one page', a('/blog/color-analysis-chart/', 'Color analysis chart: the 12 seasons at a glance') + '.']] },
  '/blog/what-colors-look-good-on-me/': { sections: [['The 12 seasons in one chart', a('/blog/color-analysis-chart/', 'Color analysis chart') + ' with undertone, value and signature colors for each season.']] },
  '/features/color-analysis/': { sections: [['Which season are you?', a('/blog/color-analysis-chart/', 'Compare all 12 seasons in one chart') + ', then confirm yours with a selfie.']] },
  '/blog/what-to-wear-with-black-jeans/': { sections: [['More outfit guides', a('/blog/what-to-wear-with-satin-skirt-white-jeans-leggings/', 'What to wear with a satin skirt, white jeans or leggings') + '.']] },
  '/blog/what-to-wear-with-wide-leg-jeans/': { sections: [['More outfit guides', a('/blog/what-to-wear-with-satin-skirt-white-jeans-leggings/', 'What to wear with a satin skirt, white jeans or leggings') + '.']] },
  '/blog/does-this-outfit-match/': { sections: [['Outfit formulas', a('/blog/what-to-wear-with-satin-skirt-white-jeans-leggings/', 'Satin skirt, white jeans and leggings outfits') + ' · ' + a('/blog/what-to-wear-with-black-jeans/', 'black jeans outfits') + '.']] }
};
