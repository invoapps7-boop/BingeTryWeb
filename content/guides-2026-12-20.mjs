// Guides added in cycle 2026-12-20 (seo-ops backlog B63 remainder, B67).
// Baby shower dress-code guidance comes from The Bump, "What to Wear to a Baby Shower (for Every Season)"
// (quoting event planner Emily Butler), opened 2026-12-20. The plus-size body-type guide is editorial styling
// advice and cites no third-party facts.
// Style BFF facts (daily outfit ideas rendered on your own photo, a free color analysis and body type profile,
// virtual try-on, a digital closet built from the clothes you own) come only from its Google Play listing,
// opened 2026-12-20.
const a = (href, label) => '<a href="' + href + '">' + label + '</a>';
const table = (head, rows) => '<div class="table-wrap"><table><thead><tr>' + head.map(h => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' + rows.map(r => '<tr>' + r.map(c => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
const PLAY = ['Style BFF on Google Play', 'https://play.google.com/store/apps/details?id=com.bingetry.vitualtryon'];
const APP = ['Style BFF on the App Store', 'https://apps.apple.com/us/app/id6767003047'];
const BUMP = ['The Bump: What to Wear to a Baby Shower (for Every Season)', 'https://www.thebump.com/a/what-to-wear-baby-shower'];

export const guides2026_12_20 = [
  {
    slug: 'what-to-wear-to-a-baby-shower',
    published: '2026-12-20',
    questions: ['Q099'],
    title: 'What to Wear to a Baby Shower as a Guest',
    h1: 'What to wear to a baby shower',
    keyword: 'what to wear to a baby shower',
    answer: 'Read the invitation and the venue first: a formal invite or a country-club venue calls for a nice dress, a skirt and blouse, or dress pants. A shower at home or in a park can mean jeans with a dressy top or a blazer. If unsure, ask the host when you RSVP and dress one step above what you expect.',
    html: '',
    sections: [
      ['Baby shower outfits at a glance', '__TABLE__'],
      ['How to read the dress code', ['<b>The invitation:</b> a mailed, calligraphed invitation usually means a more formal shower than an email or e-invite.', '<b>The venue:</b> a restaurant, hotel or club leans dressy; a living room, backyard or park leans casual. Look the venue up if you do not know it.', '<b>The host:</b> if you still cannot tell, ask when you RSVP. Hosts would rather answer the question than have a guest feel out of place.', '<b>The tie-breaker:</b> dress one step above what you think it will be. Being slightly overdressed at a shower is easier than being underdressed.']],
      ['Dressy shower (restaurant, club, formal invite)', ['A day dress in a print or a soft color, at knee or midi length.', 'A skirt with a blouse, or tailored dress pants with a nice top, instead of jeans or leggings.', 'Low heels, block heels, smart flats or dressy sandals: showers often involve standing and mingling.', 'One statement piece (earrings, a bag or a bright shoe) is enough.']],
      ['Casual shower (home, backyard, park)', ['Jeans or chinos can work when you pair them with a dressy top or a blazer.', 'A casual sundress or a knit dress with sneakers or sandals.', 'For a backyard or park, skip stilettos that sink into grass; flats, sandals or block heels are easier.', 'Bring a layer in case the shower moves outside.']],
      ['By season', ['<b>Winter:</b> layer a denim or leather jacket, a cozy sweater or a blazer over a dress, or choose trousers in a dressier fabric or pattern.', '<b>Fall:</b> pick an outfit that works with and without a blazer, cardigan or light jacket, especially for an outdoor shower.', '<b>Spring and summer:</b> light dresses, a skirt with a simple top, or linen trousers; ' + a('/blog/what-to-wear-with-red-linen-green-pants/', 'see how to style linen pants') + '.']],
      ['Virtual baby shower', ['Dress as you would for an in-person shower rather than in athleisure; it shows the parent-to-be that you care.', 'You are seen from the waist up, so put the interest on top: a printed blouse, a detailed neckline or a statement necklace.', 'Avoid tops that are very tight or low cut, and check that buttons do not gape when you sit.', 'Face a window rather than sitting with your back to it, for flattering light.']],
      ['Build it from what you own', 'Most shower outfits are already in your closet: a day dress, a skirt or good trousers, and one nice top. Style BFF builds outfits from the clothes you already own and shows them on your own photo, so you can see the dressy and the casual version before you pick one. ' + a('/features/daily-outfits-on-you/', 'Daily outfits on you') + ' · ' + a('/blog/what-to-wear-to-a-wedding-as-a-guest/', 'What to wear to a wedding as a guest') + ' · ' + a('/blog/what-to-wear-to-a-black-tie-event-or-gala/', 'Black tie and gala outfits') + '.']
    ],
    tableInSection: table(['Shower type', 'Safe outfit', 'Shoes', 'Skip'], [
      ['Formal (club, hotel, restaurant, printed invite)', 'Day dress; skirt and blouse; dress pants with a nice top', 'Low or block heels, smart flats, dressy sandals', 'Jeans, leggings, athleisure'],
      ['Casual (home, backyard, park, e-invite)', 'Jeans or chinos with a dressy top or blazer; casual sundress', 'Sandals, clean sneakers, flats', 'Stilettos on grass, gym clothes'],
      ['Winter', 'Dress with a sweater, blazer, or denim or leather jacket; dressy trousers', 'Ankle boots, loafers', 'Summer-only fabrics with no layer'],
      ['Virtual', 'A detailed or printed top, statement necklace', 'Not on camera', 'Athleisure, very tight or low-cut tops']
    ]),
    faq: [
      ['Can I wear jeans to a baby shower?', 'At a casual shower at someone\'s home or in a park, jeans with a dressy top or a blazer are usually fine. For a formal shower, choose dress pants, a skirt or a dress instead.'],
      ['What should a guest not wear to a baby shower?', 'Skip athleisure and anything that looks like gym or lounge wear. At a formal shower, also skip jeans and leggings.'],
      ['How do I know how dressy a baby shower is?', 'Look at the invitation and the venue. If they do not tell you, ask the host when you RSVP, and when in doubt dress one step above what you expect.'],
      ['What should I wear to a winter baby shower?', 'Layer: a dress with a sweater, blazer or denim or leather jacket, or trousers in a dressier fabric or pattern.']
    ],
    sources: [BUMP, PLAY, APP],
    related: ['/blog/what-to-wear-to-a-wedding-as-a-guest/', '/blog/what-to-wear-to-a-black-tie-event-or-gala/', '/blog/what-to-wear-with-satin-skirt-white-jeans-leggings/', '/blog/what-to-wear-with-red-linen-green-pants/']
  },
  {
    slug: 'how-to-dress-for-your-body-type-plus-size',
    published: '2026-12-20',
    questions: ['Q564', 'Q563'],
    title: 'How to Dress for Your Body Type: Plus Size Guide',
    h1: 'How to dress for your body type in plus sizes',
    keyword: 'dress for body type plus size',
    answer: 'Plus-size bodies have the same shapes as any other size: pear, apple, hourglass, rectangle and inverted triangle. Find your shape from your proportions, not your size, then pick a defined waist or a clean line from shoulder to hem, structured fabrics that skim rather than cling, and the right fit at the shoulders and bust. Tailor the rest.',
    html: '',
    sections: [
      ['Plus-size dressing by body shape', '__TABLE__'],
      ['Start with shape, not size', ['Your body shape describes how your shoulders, bust, waist and hips relate to each other. It does not change with your dress size, so the same rules apply at size 16 as at size 6.', 'Measure your bust, waist and hips, or use the ' + a('/tools/body-shape-calculator/', 'free body shape calculator') + ' to get your shape from those three numbers.', 'Many people sit between two shapes. Use the guidance for both and keep what works in the mirror.', 'Dressing for your shape is about balance and comfort, not about looking smaller. Wear what you like; these are tools, not rules.']],
      ['Fit matters more than any rule', ['<b>Buy for the widest part, then tailor:</b> fit the shoulders and bust (or hips, for bottoms) and have the waist taken in. Hemming and waist alterations are quick and inexpensive.', '<b>Skim, do not cling or swamp:</b> very tight fabric shows every line, and very loose fabric adds volume everywhere. Aim for clothes that touch the body lightly.', '<b>Choose fabrics with structure:</b> ponte, crepe, denim with a little stretch, heavier jersey and woven cotton hold their shape better than thin, clingy knits.', '<b>Mind the bust:</b> button-downs that gape at the bust need a size up and a tailor, or a hidden placket; wrap tops and knit shirts avoid the problem.']],
      ['Pieces that work for most plus-size shapes', ['<b>Wrap dresses and wrap tops:</b> they create a waist and a V-neck, and adjust to your bust.', '<b>Wide-leg and straight-leg trousers:</b> a long, clean line from hip to floor; add a slight heel or platform for length.', '<b>Open, longline layers:</b> an unbuttoned blazer, duster cardigan or long shirt makes a vertical line down the body.', '<b>V-necks and scoop necks:</b> they lengthen the neck and open the upper body.', '<b>A-line and midi skirts:</b> they skim the hips and move well.', '<b>Monochrome or tonal outfits:</b> one color from top to toe reads as one long line. ' + a('/blog/what-colors-look-good-on-me/', 'Find your best colors') + '.']],
      ['Pear and hourglass in plus sizes', ['<b>Pear (hips wider than shoulders):</b> add interest on top (prints, color, detailed necklines, structured shoulders) and keep bottoms darker and simple: A-line skirts, wide-leg or bootcut trousers. ' + a('/blog/how-to-dress-a-pear-body-shape/', 'Full pear guide') + '.', '<b>Hourglass (bust and hips balanced, defined waist):</b> mark the waist with wrap dresses, belted coats and high-rise trousers; choose fitted, stretchy fabrics over boxy cuts. ' + a('/blog/how-to-dress-an-hourglass-body-shape/', 'Full hourglass guide') + '.']],
      ['Apple, rectangle and inverted triangle in plus sizes', ['<b>Apple (fuller middle, slimmer legs):</b> empire waists, swing tops, tunic lengths and V-necks; show your legs with straight or slim trousers and knee-length skirts. ' + a('/blog/how-to-dress-an-apple-body-shape/', 'Full apple guide') + '.', '<b>Rectangle (bust, waist and hips similar):</b> create curves or go for a clean column: peplum tops, belted jackets, or a straight dress with a longline blazer. ' + a('/blog/how-to-dress-a-rectangle-body-shape/', 'Full rectangle guide') + '.', '<b>Inverted triangle (shoulders wider than hips):</b> soft, unstructured shoulders and V-necks on top; fuller skirts, wide-leg or printed trousers below. ' + a('/blog/how-to-dress-an-inverted-triangle-body-shape/', 'Full inverted triangle guide') + '.']],
      ['See it on your own body', 'Rules on a chart only go so far; the quickest test is seeing the outfit on you. Style BFF gives you a free color analysis and body type profile, then shows daily outfit ideas from your own closet and looks you find online rendered on your own photo, so you can compare a wrap dress and a column outfit before you buy or put either on. ' + a('/features/body-type/', 'How the body type profile works') + ' · ' + a('/features/virtual-try-on/', 'Virtual try-on') + ' · ' + a('/blog/how-to-dress-for-your-body-type/', 'How to dress for your body type') + '.']
    ],
    tableInSection: table(['Shape', 'Key proportions', 'Reach for', 'Go easy on'], [
      ['Pear', 'Hips wider than bust and shoulders', 'Detailed tops, structured shoulders, A-line skirts, wide-leg or bootcut trousers', 'Skinny jeans with short tops, pockets or prints on the hips'],
      ['Apple', 'Fuller middle, slimmer legs and arms', 'Empire waists, V-necks, tunic lengths, straight trousers, knee-length skirts', 'Clingy knits at the middle, belts at the natural waist'],
      ['Hourglass', 'Bust and hips similar, defined waist', 'Wrap dresses, belted coats, high-rise trousers, fitted stretch fabrics', 'Boxy, shapeless cuts that hide the waist'],
      ['Rectangle', 'Bust, waist and hips similar', 'Peplum tops, belted jackets, straight dresses with longline layers', 'Very clingy dresses with no structure'],
      ['Inverted triangle', 'Shoulders wider than hips', 'V-necks, soft shoulders, fuller skirts, wide-leg or printed trousers', 'Shoulder pads, puff sleeves, boat necks']
    ]),
    faq: [
      ['Do body shape rules apply to plus sizes?', 'Yes. Body shape is about proportions, not size, so pear, apple, hourglass, rectangle and inverted triangle guidance works at every size. Fit and fabric matter even more.'],
      ['How do I find my body type if I am plus size?', 'Measure your bust, waist and hips and compare them, or enter the three numbers in a body shape calculator. Size does not change the method.'],
      ['What is the most flattering dress for plus size?', 'A wrap dress suits most plus-size shapes because it defines the waist, creates a V-neck and adjusts to the bust. A-line and fit-and-flare dresses are close seconds.'],
      ['Should plus-size women avoid horizontal stripes?', 'Not necessarily. Thin, closely spaced stripes in a structured fabric look fine on most people; very wide stripes on a clingy knit are the version to be careful with.']
    ],
    sources: [PLAY, APP],
    related: ['/blog/how-to-dress-for-your-body-type/', '/tools/body-shape-calculator/', '/blog/how-to-dress-an-apple-body-shape/', '/blog/how-to-dress-a-pear-body-shape/', '/features/body-type/']
  }
];
