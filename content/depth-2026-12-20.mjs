// Cycle 2026-12-20 (seo-ops B63, B67): inbound links to the two new guides from related occasion and body-type pages.
const a = (href, label) => '<a href="' + href + '">' + label + '</a>';
const SHOWER = a('/blog/what-to-wear-to-a-baby-shower/', 'What to wear to a baby shower');
const PLUS = a('/blog/how-to-dress-for-your-body-type-plus-size/', 'How to dress for your body type in plus sizes');
export const depth20261220 = {
  '/blog/what-to-wear-to-a-wedding-as-a-guest/': { sections: [['More occasion guides', SHOWER + '.']] },
  '/blog/what-to-wear-to-a-black-tie-event-or-gala/': { sections: [['More occasion guides', SHOWER + '.']] },
  '/blog/what-to-wear-to-a-funeral/': { sections: [['More occasion guides', SHOWER + '.']] },
  '/blog/how-to-dress-for-your-body-type/': { sections: [['Plus sizes', 'Body shape is about proportions, not size, so the same guidance works at every size; fit and fabric matter even more. ' + PLUS + '.']] },
  '/blog/how-to-dress-a-pear-body-shape/': { sections: [['Plus sizes', PLUS + '.']] },
  '/blog/how-to-dress-an-apple-body-shape/': { sections: [['Plus sizes', PLUS + '.']] },
  '/blog/how-to-dress-an-hourglass-body-shape/': { sections: [['Plus sizes', PLUS + '.']] }
};
