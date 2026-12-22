// Cycle 2026-12-16 (seo-ops B65, B66): inbound links to the two new guides from related color and outfit pages.
const a = (href, label) => '<a href="' + href + '">' + label + '</a>';
const BROWN = a('/blog/what-colors-go-with-brown-burgundy-black-yellow/', 'Colors that go with brown, burgundy, black and yellow');
const PANTS = a('/blog/what-to-wear-with-red-linen-green-pants/', 'What to wear with red, linen and green pants');
export const depth20261216 = {
  '/blog/what-colors-go-with-red-blue-orange/': { sections: [['More color pairings', BROWN + '.']] },
  '/blog/what-colors-go-with-green-pink-purple/': { sections: [['More color pairings', BROWN + ' · ' + a('/blog/what-colors-go-with-red-blue-orange/', 'Colors that go with red, blue and orange') + '.']] },
  '/blog/what-colors-look-good-on-me/': { sections: [['Putting your colors together', BROWN + '.']] },
  '/blog/what-to-wear-with-satin-skirt-white-jeans-leggings/': { sections: [['More outfit formulas', PANTS + '.']] },
  '/blog/what-to-wear-with-wide-leg-jeans/': { sections: [['More outfit formulas', PANTS + '.']] },
  '/blog/what-to-wear-with-black-jeans/': { sections: [['More outfit formulas', PANTS + ' · ' + BROWN + '.']] }
};
