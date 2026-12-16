// Guides added in cycle 2026-12-16 (seo-ops backlog B65, B66).
// Both guides are editorial styling advice and cite no third-party facts.
// Style BFF facts (outfits built from your own closet around your color palette and shown on your photo;
// free Style Profile with a 12-season color analysis from one selfie and a five-question quiz) come only from
// its Google Play listing, opened 2026-12-16.
const a = (href, label) => '<a href="' + href + '">' + label + '</a>';
const table = (head, rows) => '<div class="table-wrap"><table><thead><tr>' + head.map(h => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' + rows.map(r => '<tr>' + r.map(c => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
const PLAY = ['Style BFF on Google Play', 'https://play.google.com/store/apps/details?id=com.bingetry.vitualtryon'];
const APP = ['Style BFF on the App Store', 'https://apps.apple.com/us/app/id6767003047'];

export const guides2026_12_16 = [
  {
    slug: 'what-colors-go-with-brown-burgundy-black-yellow',
    published: '2026-12-16',
    questions: ['Q548', 'Q549', 'Q550', 'Q551'],
    title: 'What Goes With Brown, Burgundy, Black and Yellow',
    h1: 'What colors go with brown, burgundy, black and yellow',
    keyword: 'colors that go with brown',
    answer: 'Brown goes with cream, camel, blue, olive and pink. Burgundy goes with grey, navy, camel, cream, blush and forest green. Black goes with almost everything; it looks sharpest with white, red, cobalt, camel and jewel tones. Yellow goes with navy, grey, white, denim and lilac. Match how bright the shades are and let one color lead.',
    sections: [
      ['Quick pairing table', '__TABLE__'],
      ['What colors go with brown', ['<b>Easy neutrals:</b> cream, ivory, camel, beige and denim. Brown with cream is soft; chocolate with white is crisp.', '<b>Blue:</b> navy, light blue and denim all look relaxed and polished with brown. Light blue with tan is a classic summer pairing.', '<b>Earthy colors:</b> olive, rust, mustard and terracotta keep the outfit warm and tonal.', '<b>Pink and lilac:</b> dusty pink or soft lilac with chocolate brown looks modern and gentle.', '<b>Brown and black:</b> it works when the textures differ (a brown suede jacket over black knit) and the brown is clearly brown, not almost-black.']],
      ['What colors go with burgundy', ['<b>Neutrals:</b> grey, charcoal, navy, camel, cream and denim. Burgundy with grey is the easiest everyday combination.', '<b>Pink and blush:</b> a tonal pairing that looks deliberate, especially in knits.', '<b>Forest green and olive:</b> rich and seasonal; keep the rest of the outfit neutral.', '<b>Mustard and gold:</b> warm accents in a scarf, bag or jewelry.', 'Burgundy is the red that behaves most like a neutral, so it suits office wear: burgundy trousers or loafers with navy and cream.']],
      ['What colors go with black', ['<b>Pure contrast:</b> white and ivory give the sharpest result.', '<b>Bright colors:</b> red, cobalt, emerald, fuchsia and yellow all look stronger next to black.', '<b>Warm neutrals:</b> camel, tan and cognac soften black and keep it from looking severe.', '<b>Pastels:</b> pale pink, powder blue or mint with black look fresh rather than sweet.', 'Head-to-toe black looks expensive when the textures vary (knit, leather, wool). If black looks harsh near your face, wear it lower down and put a softer color at the neckline. ' + a('/blog/what-colors-look-good-on-me/', 'Find the colors that suit you') + '.']],
      ['What colors go with yellow', ['<b>Navy and denim:</b> the most reliable partners for any yellow.', '<b>Grey and white:</b> calm, clean pairings for bright or butter yellow.', '<b>Lilac and purple:</b> yellow and purple sit opposite on the color wheel, so they make each other brighter. Keep one dominant.', '<b>Mustard yellow:</b> olive, rust, chocolate brown, burgundy and cream.', '<b>Butter or pale yellow:</b> white, light grey, sage and powder blue.']],
      ['Outfit ideas', ['<b>Office:</b> burgundy knit, charcoal trousers, black loafers.', '<b>Weekend:</b> chocolate-brown sweater, light-blue jeans, white sneakers.', '<b>Evening:</b> black dress, red lip or red shoes, gold jewelry.', '<b>Summer:</b> butter-yellow top, white jeans, tan sandals.', '<b>Autumn:</b> mustard cardigan, navy shirt, dark denim, brown boots.']],
      ['Check the combination on you', 'A pairing can work in theory and still look wrong on you if the shade near your face fights your coloring. Style BFF builds outfits from your own closet around your color palette and shows them on your photo; the free Style Profile gives you your color season from one selfie and a five-question quiz. ' + a('/blog/color-analysis-chart/', 'Color analysis chart') + ' · ' + a('/blog/what-colors-go-with-red-blue-orange/', 'Colors that go with red, blue and orange') + ' · ' + a('/blog/what-colors-go-with-green-pink-purple/', 'Colors that go with green, pink and purple') + '.']
    ],
    tableInSection: table(['Color', 'Easy neutrals', 'Colors that pair well', 'Use with care'], [
      ['Brown', 'Cream, camel, beige, denim, white', 'Navy, light blue, olive, rust, dusty pink, lilac', 'Brown with black when both are very dark'],
      ['Burgundy', 'Grey, charcoal, navy, camel, cream', 'Blush, forest green, olive, mustard, gold', 'Bright red next to burgundy'],
      ['Black', 'White, ivory, grey, camel, tan', 'Red, cobalt, emerald, fuchsia, yellow, pastels', 'All-black in one flat texture'],
      ['Yellow', 'Navy, denim, grey, white', 'Lilac, purple, olive (with mustard), powder blue (with butter yellow)', 'Neon yellow with other neons']
    ]),
    faq: [
      ['What color goes best with brown?', 'Cream, camel, blue and denim are the easiest. For more color, try olive, rust, dusty pink or lilac.'],
      ['What colors go well with burgundy?', 'Grey, navy, camel, cream, blush pink and forest green. Gold jewelry suits burgundy well.'],
      ['What color goes with black clothes?', 'Almost any color. White gives the sharpest contrast; red, cobalt, emerald and camel are classic partners.'],
      ['What colors go with a yellow top?', 'Navy, denim, white and grey bottoms are the safest. Lilac or purple make a bold color-block.'],
      ['Can you wear brown and black together?', 'Yes, when the textures differ and the brown is clearly lighter or warmer than the black, for example a camel coat over a black outfit.']
    ],
    sources: [PLAY, APP],
    related: ['/blog/what-colors-go-with-red-blue-orange/', '/blog/what-colors-go-with-green-pink-purple/', '/blog/what-colors-look-good-on-me/', '/blog/color-analysis-chart/', '/blog/does-this-outfit-match/']
  },
  {
    slug: 'what-to-wear-with-red-linen-green-pants',
    published: '2026-12-16',
    questions: ['Q552', 'Q553', 'Q554'],
    title: 'What to Wear With Red, Linen and Green Pants',
    h1: 'What to wear with red, linen and green pants',
    keyword: 'what to wear with red pants',
    answer: 'Wear red pants with white, cream, navy, grey or a striped top and neutral shoes. Wear linen pants with fitted tees, tanks, button-down shirts and knit polos, plus sandals, loafers or clean sneakers. Wear green pants with white, cream, navy, camel, denim or pink. Keep the top simpler than the pants and balance a wide leg with a fitted top.',
    sections: [
      ['Quick outfit table', '__TABLE__'],
      ['What to wear with red pants', ['<b>Tops:</b> a white or cream shirt or tee, a navy knit, a grey sweater or a navy-and-white striped top.', '<b>Bolder:</b> pale pink, camel or denim chambray.', '<b>Shoes:</b> nude, tan or white sneakers by day; black or tan heels or loafers in the evening.', '<b>Office:</b> red trousers with a cream blouse and a navy blazer.', 'Let the pants be the only red piece; avoid a different red in the top.']],
      ['What to wear with linen pants', ['<b>Tops:</b> a fitted tee, tank or bodysuit, a relaxed button-down, a knit polo or a light cardigan.', '<b>Proportion:</b> linen pants are usually relaxed or wide, so choose a fitted or tucked top to show your waist.', '<b>Shoes:</b> flat sandals, espadrilles, loafers, mules or clean white sneakers.', '<b>Colors:</b> white, oatmeal and black linen go with everything; olive or rust linen with cream and tan.', '<b>Dressing up:</b> a silk camisole, block heels and gold jewelry for dinner.', 'Linen creases; that is part of its look. Steam it rather than ironing flat if you want it smoother.']],
      ['What to wear with green pants', ['<b>Olive and khaki green:</b> white, cream, black, navy, camel, rust and denim.', '<b>Bright or emerald green:</b> white, black, pink, navy or a soft lilac.', '<b>Sage and mint:</b> white, cream, light grey, blush and butter yellow.', '<b>Shoes:</b> white sneakers, tan or brown loafers and boots, or black boots for darker greens.', 'Green and pink sit opposite each other on the color wheel, so the pairing looks bold; keep the shades equally soft or equally bright.']],
      ['Match the formality', ['<b>Casual:</b> tee or knit, sneakers or sandals.', '<b>Smart casual:</b> button-down or fine knit, loafers.', '<b>Work:</b> blouse or shirt and blazer, loafers or low heels.', '<b>Evening:</b> silk top, heels or sleek flats, one statement accessory.']],
      ['See it on you before you get dressed', 'Style BFF builds outfits from your own closet around your color palette and shows them on your photo, so you can see which top works with your red, linen or green pants before you put them on. ' + a('/features/daily-outfits-on-you/', 'Daily outfits on you') + ' · ' + a('/blog/what-to-wear-with-satin-skirt-white-jeans-leggings/', 'What to wear with a satin skirt, white jeans or leggings') + ' · ' + a('/blog/what-to-wear-with-wide-leg-jeans/', 'What to wear with wide-leg jeans') + '.']
    ],
    tableInSection: table(['Pants', 'Tops', 'Shoes', 'Avoid'], [
      ['Red', 'White, cream, navy, grey, stripes, pale pink', 'Nude, tan, white sneakers, black for evening', 'A second, different red'],
      ['Linen (white, beige, black)', 'Fitted tee, tank, button-down, knit polo, camisole', 'Sandals, espadrilles, loafers, white sneakers', 'A boxy top with very wide pants'],
      ['Olive or khaki green', 'White, cream, black, navy, camel, denim', 'White sneakers, brown loafers or boots', 'Head-to-toe olive in one flat fabric'],
      ['Bright or emerald green', 'White, black, pink, navy, lilac', 'White sneakers, black or nude heels', 'Other bright colors at full strength']
    ]),
    faq: [
      ['What color top goes with red pants?', 'White, cream, navy and grey are the easiest. A navy-and-white stripe or a pale pink top also works.'],
      ['What shoes go with linen pants?', 'Flat sandals, espadrilles, loafers, mules or clean white sneakers; block heels for evening.'],
      ['What top goes with olive green pants?', 'White, cream, black, navy and camel tops, or a denim shirt.'],
      ['Can you wear linen pants in the fall?', 'Yes, in darker linen colors with a fine knit, a light jacket and loafers or ankle boots while it is still mild.']
    ],
    sources: [PLAY, APP],
    related: ['/blog/what-to-wear-with-satin-skirt-white-jeans-leggings/', '/blog/what-to-wear-with-wide-leg-jeans/', '/blog/what-to-wear-with-black-jeans/', '/blog/what-colors-go-with-brown-burgundy-black-yellow/', '/blog/what-colors-go-with-red-blue-orange/']
  }
];
