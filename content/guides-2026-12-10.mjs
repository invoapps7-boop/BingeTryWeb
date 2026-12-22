// Guides added in cycle 2026-12-10 (seo-ops backlog B60, B62).
// The outfit guide is editorial styling advice and cites no third-party facts.
// The color analysis chart is built from this site's own 12-season palette data (content/seasons.mjs).
// Style BFF facts (free Style Profile with a color season from one selfie and a short quiz; outfits from your own
// closet shown on your photo) come only from its Google Play listing, opened 2026-12-10.
const a = (href, label) => '<a href="' + href + '">' + label + '</a>';
const table = (head, rows) => '<div class="table-wrap"><table><thead><tr>' + head.map(h => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' + rows.map(r => '<tr>' + r.map(c => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
const PLAY = ['Style BFF on Google Play', 'https://play.google.com/store/apps/details?id=com.bingetry.vitualtryon'];
const APP = ['Style BFF on the App Store', 'https://apps.apple.com/us/app/id6767003047'];
const season = (slug, name) => a('/quiz/result/' + slug + '/', name);

export const guides2026_12_10 = [
  {
    slug: 'what-to-wear-with-satin-skirt-white-jeans-leggings',
    published: '2026-12-10',
    questions: ['Q466', 'Q372', 'Q284'],
    title: 'Satin Skirt, White Jeans and Leggings Outfits',
    h1: 'What to wear with a satin skirt, white jeans or leggings',
    keyword: 'what to wear with a satin skirt',
    answer: 'Balance the piece with its opposite. A shiny satin skirt looks best with a matte, textured top such as a knit, a tee or a denim jacket. White jeans work with soft neutrals, navy, camel and one color from your palette. Leggings need length and structure on top: a long shirt, an oversized knit or a longline blazer, plus clean sneakers or boots.',
    html: '',
    sections: [
      ['Outfit formulas at a glance', '__TABLE__'],
      ['What to wear with a satin skirt', ['<b>Contrast the shine.</b> Pair satin with matte texture: a chunky or fine knit, a cotton tee, a sweatshirt or a denim jacket. Two shiny pieces together can look like sleepwear.', '<b>Keep the top fitted or tucked.</b> A satin midi skirt is fluid, so a tucked tee, a cropped cardigan or a bodysuit keeps your waist visible.', '<b>Daytime:</b> white tee, denim jacket, white sneakers or loafers.', '<b>Office:</b> fine-knit sweater, long coat, block heels or loafers.', '<b>Evening:</b> a fitted black top or bodysuit, a leather jacket and heeled sandals or boots.', '<b>Winter:</b> a long chunky knit, tights and knee-high or ankle boots.']],
      ['What to wear with white jeans', ['<b>Easy colors:</b> navy, camel, chocolate brown, olive, cream and denim blue. Black-and-white is sharp; all-white with cream adds softness.', '<b>Add one color you suit.</b> White jeans are a blank canvas, so let a top in your best color lead. ' + a('/blog/what-colors-look-good-on-me/', 'Find the colors that suit you') + '.', '<b>Tops:</b> a striped shirt, a navy knit, a linen shirt or a camel sweater.', '<b>Shoes:</b> tan sandals, loafers, white sneakers or ankle boots in brown or black.', '<b>All seasons:</b> white jeans are not only for summer; with a camel coat and brown boots they work in winter too.']],
      ['What to wear with leggings', ['<b>Cover the hips for everyday wear.</b> A long shirt, tunic, oversized sweater or sweatshirt that reaches mid-thigh looks more finished than a short top.', '<b>Add structure.</b> A longline blazer, a denim or utility jacket or a long cardigan turns leggings into an outfit.', '<b>Choose thick, opaque leggings</b> for anything beyond the gym; matte black is the most versatile.', '<b>Shoes:</b> clean sneakers, ankle boots, knee-high boots or ballet flats.', '<b>Kurtis and tunics:</b> leggings are a classic base for a kurti; pick the kurti in a color from your palette and keep the leggings neutral.']],
      ['Mistakes to avoid', ['Satin with a shiny satin or sequin top in the daytime: one shine at a time.', 'Visible underwear lines under white jeans or thin leggings: choose no-show, skin-tone underwear.', 'Short, tight tops with leggings outside the gym if you want a polished look.', 'Too many colors with white jeans: two colors plus white is plenty.']],
      ['See the outfit on you first', 'Style BFF builds outfits from clothes you already own, in your color palette, and shows them on your own photo, so you can check a satin-skirt or white-jeans outfit before you get dressed. ' + a('/features/daily-outfits-on-you/', 'Daily outfits on you') + ' · ' + a('/blog/what-to-wear-with-black-jeans/', 'What to wear with black jeans') + ' · ' + a('/blog/what-to-wear-with-wide-leg-jeans/', 'What to wear with wide-leg jeans') + '.']
    ],
    tableInSection: table(['Piece', 'Top', 'Layer', 'Shoes', 'Avoid'], [['Satin skirt', 'Knit, tee or bodysuit (matte)', 'Denim jacket, leather jacket or long coat', 'Sneakers, loafers, boots or heeled sandals', 'Another shiny top in daytime'], ['White jeans', 'Striped shirt, navy knit, linen shirt', 'Camel coat or denim jacket', 'Tan sandals, loafers, white sneakers', 'More than two extra colors'], ['Leggings', 'Long shirt, tunic, kurti or oversized knit', 'Longline blazer or long cardigan', 'Sneakers, ankle or knee boots, flats', 'Short tight tops, thin see-through fabric']]),
    faq: [
      ['What top goes with a satin skirt?', 'A matte top: a fine or chunky knit, a plain tee, a bodysuit or a sweatshirt. Tuck it in or choose a cropped cut so the waist shows.'],
      ['What shoes go with a satin midi skirt?', 'White sneakers or loafers for daytime, ankle or knee-high boots in cold weather, and heeled sandals or pointed flats for evenings.'],
      ['What color top goes with white jeans?', 'Navy, camel, black, olive and stripes are easiest. After that, choose a color from your own palette.'],
      ['Can you wear white jeans in winter?', 'Yes. Pair them with a camel or grey coat, a cream or navy knit and brown or black boots.'],
      ['What should I wear with leggings to look put together?', 'A top that covers the hips, a structured layer such as a longline blazer, and clean sneakers or boots.']
    ],
    sources: [PLAY, APP],
    related: ['/blog/what-to-wear-with-black-jeans/', '/blog/what-to-wear-with-wide-leg-jeans/', '/blog/does-this-outfit-match/', '/blog/what-colors-look-good-on-me/', '/blog/how-to-look-good-every-day/']
  },
  {
    slug: 'color-analysis-chart',
    published: '2026-12-10',
    questions: ['Q499', 'Q059', 'Q377'],
    title: 'Color Analysis Chart: All 12 Seasons at a Glance',
    h1: 'Color analysis chart: the 12 seasons at a glance',
    keyword: 'color analysis chart',
    answer: 'A color analysis chart sorts people into 12 seasons by three traits: undertone (warm or cool), value (light or deep) and chroma (bright or soft). Spring is warm and clear, Summer is cool and soft, Autumn is warm and muted, and Winter is cool and high-contrast. Find the row that matches your coloring, then use its colors near your face.',
    html: '',
    sections: [
      ['How to read the chart', ['<b>Undertone:</b> warm (golden, peachy) or cool (pink, blue). Neutral undertones usually fit a Soft, Light or Deep season.', '<b>Value:</b> how light or deep your hair, eyes and skin are together.', '<b>Chroma:</b> whether clear, bright colors or soft, dusty colors look more natural on you.', 'Each season has one main trait. Light seasons are led by value, Bright seasons by chroma, True seasons by undertone, and so on.']],
      ['The 12-season color analysis chart', '__TABLE__'],
      ['Four quick tests before you choose a row', ['<b>Gold or silver:</b> hold both near your face in daylight; the one that looks more natural points to warm or cool.', '<b>White or cream:</b> crisp white tends to suit Winter and Summer; cream tends to suit Spring and Autumn.', '<b>Bright or dusty:</b> compare a bright pink with a dusty rose. Bright suits Bright and True Winter or Spring; dusty suits Soft Summer and Soft Autumn.', '<b>Contrast:</b> take a black-and-white photo. Strong contrast between hair, eyes and skin points to Winter or Bright seasons; low contrast to Light or Soft seasons.']],
      ['Common mistakes', ['Judging under warm indoor light, which makes everyone look warmer.', 'Using hair color alone: dyed hair can push you toward the wrong season.', 'Assuming deeper skin must be Autumn or Winter. Deep skin appears in several seasons; undertone and chroma still decide. ' + a('/blog/what-colors-look-good-on-brown-skin/', 'Colors for brown skin') + '.']],
      ['Get your season from a selfie', 'Take the free six-question ' + a('/quiz/', 'color season quiz') + ' for a starting season, or use Style BFF\'s free Style Profile, which gives you a 12-season result from one selfie and a short quiz and then uses that palette for outfit ideas from your own closet, shown on your photo. ' + a('/blog/seasonal-color-analysis-explained/', 'All 12 seasons, explained') + ' · ' + a('/blog/best-free-color-analysis-apps/', 'Best free color analysis apps') + '.']
    ],
    tableInSection: table(['Season', 'Undertone', 'Value and chroma', 'Signature colors'], [
      [season('light-spring', 'Light Spring'), 'Warm-leaning', 'Light, clear', 'Peach, light apricot, light aqua, mint, butter yellow, periwinkle'],
      [season('true-spring', 'True (Warm) Spring'), 'Warm', 'Medium, clear', 'Warm orange, golden yellow, warm green, turquoise, coral pink'],
      [season('bright-spring', 'Bright Spring'), 'Warm-leaning', 'Bright, high contrast', 'Poppy red, coral, bright teal, clear royal blue, lemon'],
      [season('light-summer', 'Light Summer'), 'Cool-leaning', 'Light, soft', 'Lavender, powder blue, rose pink, sky blue, soft mint'],
      [season('true-summer', 'True (Cool) Summer'), 'Cool', 'Medium, soft', 'Cornflower blue, raspberry pink, cool teal, slate blue'],
      [season('soft-summer', 'Soft Summer'), 'Cool-leaning', 'Muted, low contrast', 'Dusty lavender, dusty rose, sage teal, blue-grey'],
      [season('soft-autumn', 'Soft Autumn'), 'Warm-leaning', 'Muted, low to medium contrast', 'Soft olive, warm sand, muted terracotta, muted teal'],
      [season('true-autumn', 'True (Warm) Autumn'), 'Warm', 'Medium, rich', 'Rust, mustard, olive, brick red, burnt orange'],
      [season('deep-autumn', 'Deep (Dark) Autumn'), 'Warm-leaning', 'Deep, medium to high contrast', 'Oxblood, forest green, deep rust, copper, espresso'],
      [season('deep-winter', 'Deep (Dark) Winter'), 'Cool-leaning', 'Deep, high contrast', 'Deep navy, deep purple, burgundy, deep teal, true red'],
      [season('true-winter', 'True (Cool) Winter'), 'Cool', 'Clear, high contrast', 'True blue, blue red, fuchsia, royal blue, emerald, icy blue'],
      [season('bright-winter', 'Bright (Clear) Winter'), 'Cool-leaning', 'Bright, very high contrast', 'Hot pink, electric blue, bright aqua, violet, bright emerald']
    ]),
    faq: [
      ['What are the 12 color seasons?', 'Light, True and Bright Spring; Light, True and Soft Summer; Soft, True and Deep Autumn; Deep, True and Bright Winter.'],
      ['How do I know my color season without an expert?', 'Check undertone with gold and silver, compare white with cream, compare bright with dusty colors, and look at your contrast in a black-and-white photo. A selfie-based color analysis can confirm the result.'],
      ['Is there a free color analysis test?', 'Yes. The six-question quiz on this site is free and runs in your browser, and Style BFF\'s Style Profile, including the color season, is free.'],
      ['What is the difference between 4-season and 12-season color analysis?', 'The 4-season system only splits warm or cool and light or deep. The 12-season system adds a main trait (light, deep, bright, soft, warm or cool) to each season, so the palettes fit more people.']
    ],
    sources: [PLAY, APP],
    related: ['/blog/seasonal-color-analysis-explained/', '/quiz/', '/blog/what-colors-look-good-on-me/', '/blog/best-free-color-analysis-apps/', '/features/color-analysis/']
  }
];
