// Guides added in cycle 2026-12-07 (seo-ops backlog B55, B59).
// The color-pairing guide is editorial styling advice and cites no third-party facts.
// Style BFF facts (Instagram, Pinterest and store-link try-on; digital closet; color analysis) come only from
// its Google Play listing, opened 2026-12-07. No claims are made about TikTok features or other apps.
const a = (href, label) => '<a href="' + href + '">' + label + '</a>';
const table = (head, rows) => '<div class="table-wrap"><table><thead><tr>' + head.map(h => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' + rows.map(r => '<tr>' + r.map(c => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
const PLAY = ['Style BFF on Google Play', 'https://play.google.com/store/apps/details?id=com.bingetry.vitualtryon'];
const APP = ['Style BFF on the App Store', 'https://apps.apple.com/us/app/id6767003047'];

export const guides2026_12_07 = [
  {
    slug: 'what-colors-go-with-red-blue-orange',
    published: '2026-12-07',
    questions: ['Q423', 'Q424', 'Q425', 'Q463', 'Q464'],
    title: 'What Colors Go With Red, Blue and Orange',
    h1: 'What colors go with red, blue and orange clothes',
    keyword: 'what colors go with red',
    answer: 'Red, blue and orange all work with white, cream, camel, grey and denim. For more color, red goes with navy, pink, olive and camel; blue goes with white, tan, rust, yellow and pink; orange goes with navy, cobalt, olive, cream and brown. Match how bright the shades are and keep one color in charge.',
    sections: [
      ['Three rules that work for any color', ['<b>Start with a neutral.</b> White, cream, camel, grey, navy, black or denim make almost any color easy to wear.', '<b>Match the intensity.</b> Bright with bright (cobalt with tangerine), soft with soft (powder blue with peach).', '<b>One star, one supporting color.</b> Give one color most of the outfit and repeat the second in a smaller piece such as shoes, a bag or a scarf.', '<b>Near your face, choose what suits you.</b> A red or orange that suits your coloring lifts your skin; the wrong one can look harsh. ' + a('/blog/what-colors-look-good-on-me/', 'Find the colors that suit you') + '.']],
      ['Quick pairing table', '__TABLE__'],
      ['What goes with red', ['<b>Classic:</b> navy, white, black, grey, camel, denim.', '<b>Warm reds (tomato, brick, rust-red):</b> olive, camel, cream, chocolate brown, mustard.', '<b>Cool reds (cherry, raspberry, wine):</b> charcoal, pale pink, cobalt, light grey.', '<b>Red and pink:</b> a confident color-block when both are equally bright; keep shoes and bag neutral.', 'Burgundy is the easiest red for everyday wear: it behaves almost like a neutral with grey, camel and denim.']],
      ['What goes with blue', ['<b>Navy:</b> works as a neutral; pair it with white, camel, burgundy, pale pink, olive or red.', '<b>Light and powder blue:</b> white, beige, grey, blush, butter yellow.', '<b>Cobalt and royal blue:</b> white, black, orange, emerald, fuchsia for a bold look.', '<b>Blue and brown or tan:</b> a relaxed, expensive-looking pairing, especially navy with chocolate or light blue with camel.', 'Denim counts as blue: a denim jacket or jeans goes with almost every color in this guide.']],
      ['What goes with orange', ['<b>Burnt orange and rust:</b> cream, camel, olive, chocolate brown, denim, navy.', '<b>Bright orange and tangerine:</b> cobalt, navy, white, pink for a bold color-block.', '<b>Peach and apricot:</b> white, light grey, powder blue, sage.', 'Orange and blue sit opposite each other on the color wheel, so they make each other look brighter. Keep one dominant: an orange knit with dark jeans, or a navy suit with a rust scarf.']],
      ['Gold and teal', ['<b>Gold</b> (clothes or jewelry) goes with black, navy, emerald, burgundy, cream and white. With warm reds and oranges it looks rich; with cool blues it adds warmth.', '<b>Teal</b> goes with mustard, coral, camel, cream, burgundy and grey. Teal and orange (or rust) is a strong complementary pairing; teal and navy is a quieter, tonal one.']],
      ['Outfit ideas', ['<b>Office:</b> navy trousers, cream knit, burgundy loafers.', '<b>Weekend:</b> light-blue shirt, white jeans, tan sandals.', '<b>Autumn:</b> rust sweater, dark denim, chocolate boots.', '<b>Evening:</b> red dress, black or gold accessories.', '<b>Color-block:</b> cobalt top, tangerine skirt, white sneakers.']],
      ['See the combination on you first', 'Style BFF builds outfits from your own closet around your color palette and shows them on your photo, so you can check a new pairing before you wear it. Your free Style Profile gives you your color season from one selfie and a short quiz. ' + a('/features/color-analysis/', 'Color analysis in Style BFF') + ' · ' + a('/blog/what-colors-go-with-green-pink-purple/', 'What goes with green, pink and purple') + ' · ' + a('/blog/does-this-outfit-match/', 'Does this outfit match?') + '.']
    ],
    tableInSection: table(['Color', 'Easy neutrals', 'Colors that pair well', 'Use with care'], [['Red', 'Navy, white, grey, camel, denim', 'Pink, olive, cobalt, mustard, pale pink', 'Two different bright reds together'], ['Blue', 'White, grey, camel, tan, denim', 'Rust, orange, yellow, pink, emerald', 'Navy with black in low light (they can look the same)'], ['Orange', 'Cream, camel, navy, brown, denim', 'Cobalt, olive, teal, pink, sage', 'Bright orange with bright red near the face'], ['Gold', 'Black, navy, cream, white', 'Emerald, burgundy, teal, rust', 'Gold with lots of silver hardware'], ['Teal', 'Camel, cream, grey, navy', 'Mustard, coral, rust, burgundy', 'Teal with a different bright green']]),
    faq: [
      ['What color goes best with red?', 'Navy, white, black and denim are the easiest. For more color, try pink, olive, camel or cobalt.'],
      ['Do blue and orange go together?', 'Yes. They are complementary colors, so each makes the other look brighter. Let one lead and use the other as an accent.'],
      ['What color shoes go with a red dress?', 'Nude, black or tan are safest. Gold, silver or a matching red shoe work for evenings.'],
      ['What goes with a burnt orange top?', 'Dark denim, cream, camel, olive or chocolate brown trousers, with gold jewelry.'],
      ['What color goes with teal?', 'Mustard, coral, camel, cream, burgundy and grey. Teal with rust is bold; teal with navy is calm.']
    ],
    sources: [PLAY, APP],
    related: ['/blog/what-colors-go-with-green-pink-purple/', '/blog/what-colors-look-good-on-me/', '/blog/does-this-outfit-match/', '/features/color-analysis/', '/blog/what-to-wear-with-black-jeans/']
  },
  {
    slug: 'how-to-try-on-tiktok-outfits',
    published: '2026-12-07',
    questions: ['Q045'],
    title: 'How to Try On TikTok Outfits on Yourself',
    h1: 'How to try on a TikTok outfit on yourself',
    keyword: 'try on tiktok outfits',
    answer: 'To try on a TikTok outfit, first find the actual pieces: check the video for a shop tag, the caption or the creator\'s link in bio. Open the product page and share it to a virtual try-on app that accepts store links, such as Style BFF, to see it on your photo. If you cannot find the pieces, rebuild the look from your own closet.',
    sections: [
      ['Step 1: Find the pieces', ['Look for a shopping tag or product card on the video.', 'Read the caption and pinned comment; creators often list the brand and item.', 'Check the creator\'s link in bio for a storefront or affiliate list.', 'Still nothing? Search the brand plus the item and color (for example "wide-leg cream trousers").']],
      ['Step 2: Try it on your photo', 'Once you have a product page, share the link to a virtual try-on app. Style BFF accepts links from Instagram, Pinterest and product pages from stores, and shows the look on your own photo before you buy. Use a clear, well-lit photo of yourself standing straight. ' + a('/features/virtual-try-on/', 'How virtual try-on works') + '.'],
      ['Step 3: Or rebuild it from your closet', ['Name the outfit formula: for example "oversized blazer + straight jeans + loafers".', 'Find the closest piece you already own for each part.', 'Match the color story first, then the shape; color is what makes a look recognizable.', 'Fill one gap at most. ' + a('/features/complete-the-closet/', 'Complete the closet') + ' shows which piece unlocks the most outfits.']],
      ['Which route to use', '__TABLE__'],
      ['Check the look suits you', ['<b>Color:</b> is the shade near your face one of your colors? ' + a('/features/color-analysis/', 'Free color analysis') + '.', '<b>Shape:</b> does the silhouette balance your proportions? ' + a('/features/body-type/', 'Body type profile') + '.', '<b>Life:</b> would you wear it at least five times this season?']],
      ['Same idea, other apps', 'The steps are the same for looks from Pinterest and Instagram. ' + a('/blog/how-to-try-on-pinterest-outfits-on-yourself/', 'Try on Pinterest outfits') + ' · ' + a('/blog/how-to-try-on-instagram-outfits-before-you-buy/', 'Try on Instagram outfits') + ' · ' + a('/blog/best-virtual-try-on-apps/', 'Best virtual try-on apps') + '.']
    ],
    tableInSection: table(['You have', 'Best route', 'What you see'], [['A product page link', 'Share the link to a try-on app', 'That exact item on your photo'], ['Only the video', 'Find the item via tag, caption or link in bio', 'Then try it on'], ['A look you can\'t buy', 'Rebuild from your closet', 'A similar outfit from clothes you own'], ['A look you like but aren\'t sure about', 'Check color and shape first', 'Whether it suits you before you shop']]),
    faq: [
      ['Can I try on clothes I saw on TikTok?', 'Yes, once you find the product page. Share that link to a virtual try-on app that accepts store links to see the item on your photo.'],
      ['How do I find an outfit from a TikTok video?', 'Check the shop tag, caption, pinned comment and the creator\'s link in bio, then search the brand and item name.'],
      ['Does Style BFF work with Pinterest and Instagram?', 'Yes. Its store listing says you can share an Instagram or Pinterest link, or a store product page, and try the look on yourself.']
    ],
    sources: [PLAY, APP],
    related: ['/blog/how-to-try-on-pinterest-outfits-on-yourself/', '/blog/how-to-try-on-instagram-outfits-before-you-buy/', '/features/try-on-from-pinterest-instagram/', '/features/virtual-try-on/', '/blog/best-virtual-try-on-apps/']
  }
];
