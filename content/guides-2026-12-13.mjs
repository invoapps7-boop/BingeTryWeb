// Guides added in cycle 2026-12-13 (seo-ops backlog B63).
// Dress-code facts come from the Emily Post Institute's black tie and attire-guide pages, and funeral attire
// guidance from Legacy.com's "What to Wear (and Not) to a Funeral", all opened 2026-12-13.
// Style BFF facts (outfits built from your own closet, guided by your color palette and shown on your photo;
// free Style Profile) come only from its Google Play listing, opened 2026-12-13.
const a = (href, label) => '<a href="' + href + '">' + label + '</a>';
const table = (head, rows) => '<div class="table-wrap"><table><thead><tr>' + head.map(h => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' + rows.map(r => '<tr>' + r.map(c => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
const PLAY = ['Style BFF on Google Play', 'https://play.google.com/store/apps/details?id=com.bingetry.vitualtryon'];
const EP_BT = ['Emily Post Institute: Black Tie Dress Code', 'https://emilypost.com/advice/black-tie-dress-code'];
const EP_GUIDE = ['Emily Post Institute: Attire guide, dress codes from casual to white tie', 'https://emilypost.com/advice/attire-guide-dress-codes-from-casual-to-white-tie'];
const LEGACY = ['Legacy.com: What to Wear (and Not) to a Funeral', 'https://www.legacy.com/advice/what-to-wear-and-not-to-a-funeral'];

export const guides2026_12_13 = [
  {
    slug: 'what-to-wear-to-a-black-tie-event-or-gala',
    published: '2026-12-13',
    questions: ['Q503', 'Q427'],
    title: 'What to Wear to a Black Tie Event or Gala',
    h1: 'What to wear to a black tie event or gala',
    keyword: 'what to wear to a black tie event',
    answer: 'Black tie means a floor-length evening gown, a dressy cocktail dress or your dressiest little black dress for women, and a black tuxedo with a white formal shirt and black bow tie for men. Most galas follow the dress code on the invitation; if it says black tie optional, a dark suit or dressy separates also work.',
    html: '',
    sections: [
      ['Black tie and related dress codes at a glance', '__TABLE__'],
      ['Black tie for women', ['<b>Length:</b> a floor-length gown is the classic choice; a dressy cocktail dress or an elegant little black dress is also accepted under black tie, according to the Emily Post Institute.', '<b>Fabric:</b> choose fabrics that read as evening wear, such as satin, velvet, silk or crepe, rather than cotton or jersey.', '<b>Colors:</b> black, deep jewel tones or the strongest color in your palette. Evening light is kind to rich colors. ' + a('/blog/color-analysis-chart/', 'Find your season') + '.', '<b>Shoes and bag:</b> heels or dressy flats and a small clutch; bring a wrap or coat that is as dressy as the outfit.', '<b>Dressy separates</b> (a silk top with a long skirt or wide-leg trousers) fit black tie optional and creative black tie.']],
      ['Black tie for men', ['A black tuxedo jacket and matching trousers.', 'A formal white shirt with a pique or pleated front, with studs and cufflinks.', 'A black bow tie and a matching cummerbund or vest.', 'Black patent shoes and black dress socks.', 'For summer, tropical or cruise events, Emily Post notes that a white dinner jacket with black tuxedo trousers is correct.']],
      ['What to wear to a gala', 'A gala is an occasion, not a dress code, so read the invitation. Many galas and benefits are black tie or black tie optional; some say "festive" or "creative black tie", which leave room for color, texture and statement accessories. If the invitation gives no code, an evening event at a formal venue usually calls for at least a cocktail dress or a dark suit and tie. When in doubt, ask the host: being slightly overdressed is easier than the opposite.'],
      ['Black tie optional and creative black tie', ['<b>Black tie optional:</b> guests choose between the black tie outfits and one step down: a dark suit, white shirt and conservative tie, or a cocktail dress or dressy separates.', '<b>Creative black tie:</b> start from black tie and add flair, such as a colored or patterned bow tie and cummerbund, a black shirt, or a gown in an unusual texture with fun accessories.', '<b>White tie</b> is the one step above black tie: floor-length gowns, and a tailcoat with white waistcoat and white bow tie.']],
      ['Mistakes to avoid', ['Daytime fabrics (cotton, linen, jersey) at an evening black tie event.', 'A business suit with a regular tie when the invitation says black tie, not black tie optional.', 'Shoes you have never walked in: galas involve standing and dancing.', 'A casual coat over a formal outfit.']],
      ['Plan the look from your closet', 'Before you buy or rent, check what you already own. Style BFF builds outfits from the clothes in your closet, guided by your color palette, and shows them on your own photo, so you can compare two gala looks before the night. ' + a('/features/daily-outfits-on-you/', 'Daily outfits on you') + ' · ' + a('/blog/what-to-wear-to-a-wedding-as-a-guest/', 'What to wear to a wedding') + ' · ' + a('/blog/what-to-wear-to-a-funeral/', 'What to wear to a funeral') + '.']
    ],
    tableInSection: table(['Dress code', 'Women', 'Men'], [
      ['White tie', 'Floor-length evening gown; long gloves optional', 'Black tailcoat, white wing-collar shirt, white vest and bow tie'],
      ['Black tie', 'Floor-length gown, dressy cocktail dress or dressiest little black dress', 'Black tuxedo, white formal shirt, black bow tie, cummerbund or vest'],
      ['Creative black tie', 'Black tie options plus fun textures, colors and accessories', 'Tuxedo with a colored or patterned bow tie and cummerbund, or a black shirt'],
      ['Black tie optional', 'Gown, cocktail dress or dressy separates', 'Tuxedo, or a dark suit with a white shirt and conservative tie'],
      ['Semi-formal / cocktail', 'Cocktail dress, little black dress or dressy separates', 'Dark suit, dress shirt and tie']
    ]),
    faq: [
      ['Can I wear a short dress to a black tie event?', 'Yes, if it is a dressy cocktail dress or an elegant little black dress; the Emily Post Institute lists both as black tie options. A floor-length gown is the safest choice.'],
      ['What is the difference between black tie and black tie optional?', 'Black tie expects tuxedos and evening gowns. Black tie optional lets guests choose those or one step down: a dark suit and tie, a cocktail dress or dressy separates.'],
      ['Can women wear pants to a black tie event?', 'Dressy separates, such as silk wide-leg trousers with an evening top, fit black tie optional and creative black tie. For strict black tie, choose a gown or dressy cocktail dress unless the host says otherwise.'],
      ['What should I wear to a gala if no dress code is given?', 'Dress for an evening formal event: at least a cocktail dress or dressy separates, or a dark suit and tie. Ask the host if you are unsure.'],
      ['What colors are best for a black tie event?', 'Black, navy and deep jewel tones are classic. Pick the deepest or brightest color that suits your coloring.']
    ],
    sources: [EP_BT, EP_GUIDE, PLAY],
    related: ['/blog/what-to-wear-to-a-wedding-as-a-guest/', '/blog/what-to-wear-to-a-funeral/', '/blog/how-to-dress-for-work/', '/blog/how-to-look-expensive-on-a-budget/', '/blog/color-analysis-chart/']
  },
  {
    slug: 'what-to-wear-to-a-funeral',
    published: '2026-12-13',
    questions: ['Q097'],
    title: 'What to Wear to a Funeral: Respectful Outfits',
    h1: 'What to wear to a funeral',
    keyword: 'what to wear to a funeral',
    answer: 'Wear dark or neutral, conservative clothes that do not draw attention away from the family. A dark dress, a skirt or trousers with a blouse, or a dark suit is always safe; neat business casual in neutral colors is also fine. Avoid jeans, shorts, sneakers, flip-flops and anything revealing, and follow any dress request from the family.',
    html: '',
    sections: [
      ['Funeral outfits at a glance', '__TABLE__'],
      ['Colors', ['Dark and neutral colors are the default: black, navy, charcoal, grey, dark brown and muted tones.', 'Some color is generally fine; avoid bright or flashy pieces.', 'Subtle patterns such as small florals or thin stripes are acceptable if they are not loud.', 'If the obituary or family asks for something specific, such as a favorite color or team gear, follow it.', 'Traditions differ between faiths and cultures. If you are unsure, ask a family member or the funeral home.']],
      ['For women', ['A dark dress, a skirt suit, or a skirt or trousers with a blouse.', 'Neutral business casual, such as a knit with tailored trousers.', 'Avoid plunging necklines, very short skirts and sparkly or slinky party dresses.', 'Keep jewelry, makeup and fragrance quiet.']],
      ['For men', ['A conservative dark suit with a subdued tie.', 'Neat business casual is also acceptable: slacks or chinos with a polo, a sweater or a sport coat in neutral tones.', 'Dress shoes in good condition; clean or replace scuffed pairs.']],
      ['Shoes, weather and graveside services', ['Very high heels sink into grass at a graveside service: choose block heels, low heels or flats.', 'Winter: a dark or neutral dress coat looks more appropriate than a puffer or parka.', 'Summer: a short-sleeved dress, blouse or button-down is fine; shorts and flip-flops are not.', 'Children: dark or neutral trousers or a skirt with a nice shirt; in hot weather, dark shorts (not denim) can be acceptable.']],
      ['What not to wear', ['Jeans, shorts, sweatshirts, yoga pants and t-shirts.', 'Sneakers and flip-flops.', 'Clothes that show a lot of skin.', 'Anything dirty, rumpled or torn.']],
      ['Build it from what you own', 'Most people already own a funeral outfit: a dark knit, trousers or a skirt and plain shoes. Style BFF builds outfits from the clothes in your closet and shows them on your photo, which helps when you need something appropriate at short notice. ' + a('/features/digital-closet/', 'How the digital closet works') + ' · ' + a('/blog/what-to-wear-to-a-black-tie-event-or-gala/', 'Black tie and gala outfits') + ' · ' + a('/blog/how-to-dress-for-work/', 'How to dress for work') + '.']
    ],
    tableInSection: table(['Who', 'Safe outfit', 'Avoid'], [
      ['Women', 'Dark dress; skirt suit; skirt or trousers with a blouse; neutral business casual', 'Plunging necklines, very short skirts, sparkly party dresses'],
      ['Men', 'Dark suit with a subdued tie; slacks with a sweater or sport coat', 'Loud ties, t-shirts, jeans'],
      ['Children', 'Dark or neutral trousers or skirt with a nice shirt', 'Denim shorts, flip-flops'],
      ['Everyone', 'Clean dress shoes; dark dress coat in winter', 'Sneakers, very high heels on grass, rumpled clothes']
    ]),
    faq: [
      ['Is it OK to wear color to a funeral?', 'Some color is generally fine, as long as it is not bright or flashy. If the family asks guests to wear a specific color, follow their request.'],
      ['Can I wear black jeans to a funeral?', 'Jeans are on most "avoid" lists. Choose dark trousers or a skirt instead.'],
      ['What shoes should I wear to a funeral?', 'Clean, conservative dress shoes. For a graveside service, choose low or block heels or flats, since very high heels sink into grass.'],
      ['What should I wear to a celebration of life?', 'Follow the family\'s request. Without one, dress as for a funeral: neat, conservative and in calm colors.']
    ],
    sources: [LEGACY, PLAY],
    related: ['/blog/what-to-wear-to-a-black-tie-event-or-gala/', '/blog/how-to-dress-for-work/', '/blog/what-to-wear-to-a-job-interview/', '/blog/does-this-outfit-match/']
  }
];
