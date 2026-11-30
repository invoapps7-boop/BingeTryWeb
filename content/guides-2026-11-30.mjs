// Guides added in cycle 2026-11-30 (seo-ops backlog B48, B50).
// Third-party facts come only from the pages linked in each guide's sources, opened 2026-11-30:
// the TryDrobe and Fits Google Play listings (US), fits-app.com, fitroom.app and Google's India try-on post.
// Style BFF facts from its Google Play listing, same day. The style-identification guide is editorial.
const a = (href, label) => '<a href="' + href + '">' + label + '</a>';
const table = (head, rows) => '<div class="table-wrap"><table><thead><tr>' + head.map(h => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' + rows.map(r => '<tr>' + r.map(c => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
const PLAY = ['Style BFF on Google Play', 'https://play.google.com/store/apps/details?id=com.bingetry.vitualtryon'];
const APP = ['Style BFF on the App Store', 'https://apps.apple.com/us/app/id6767003047'];

export const guides2026_11_30 = [
  {
    slug: 'virtual-fitting-room-apps',
    published: '2026-11-30',
    questions: ['Q035', 'Q054', 'Q287'],
    title: 'Virtual Fitting Room Apps Compared (2026)',
    h1: 'Virtual fitting room apps: TryDrobe, Fits, FitRoom and more',
    keyword: 'virtual fitting room app',
    answer: 'A virtual fitting room app shows clothes on a photo of you before you buy or get dressed. TryDrobe and FitRoom put a garment image on your photo; Fits is mainly an outfit planner and closet; Google\'s "try it on" works on supported shopping listings; Style BFF tries looks from Pinterest, Instagram or store links on your photo and builds outfits from your closet. None of them measures your size.',
    html: '<p class="editorial-meta"><b>Disclosure:</b> Style BFF publishes this guide and makes one of the apps listed. Other apps are described only from their own store listings and websites, linked below and checked on November 30, 2026. Features and prices change, so check the listing before you pay.</p>',
    sections: [
      ['What a virtual fitting room can and cannot tell you', ['<b>Good for:</b> color near your face, overall silhouette, and comparing two or three outfit ideas quickly.', '<b>Not good for:</b> exact size and fit. TryDrobe\'s own listing says its previews are visual inspiration and do not measure size or guarantee fit; the same holds for every app here.', 'Use one clear, full-length photo in daylight for every comparison so you compare clothes, not lighting. ' + a('/blog/is-ai-virtual-try-on-accurate/', 'How accurate is AI try-on?') + '.']],
      ['Apps compared', '__TABLE__'],
      ['TryDrobe', 'TryDrobe (Intuico Digital LLC) describes itself as an AI virtual try-on app, digital closet and outfit planner. You add a photo of yourself, choose one garment or combine two, and get an AI preview; you can also share a clothing screenshot to it. It has a closet for clothes you own and want, an outfit planner, a wishlist with price-drop alerts for supported items, and credits for AI generations. On November 30, 2026 its Google Play listing showed 500+ downloads and said it contains ads.'],
      ['Fits', 'Fits (L. &amp; J. Henne UG) is an outfit planner and closet: clip items from the web, tag them by brand, color and price, build outfits on a canvas, schedule outfits and packing lists, and get outfit recommendations from its AI stylist. It is on iOS and Android and free to download. Choose it if you mostly want to organize and plan; it is not mainly a photo try-on app.'],
      ['FitRoom', 'FitRoom offers AI try-on on the web and in an iOS app: upload a clothing image and a full-body photo of yourself (or a model) and it renders the garment on the photo. It also sells an API to clothing sellers.'],
      ['Google "try it on"', 'On supported apparel listings in Google Shopping, a "try it on" icon lets you upload one photo and see tops, bottoms, dresses, jackets and shoes on yourself. It is free but limited to what Google lists.'],
      ['Style BFF', 'Style BFF starts from inspiration and your own wardrobe: share a Pinterest, Instagram or store link and see the look on your photo, or let your AI stylist build a daily outfit from clothes you own and show it on you. A free Style Profile (one selfie and a five-question quiz) gives you your color season and body type, and every idea is built on it. Daily outfits, unlimited try-on and the full closet are part of Style BFF Plus. ' + a('/features/virtual-try-on/', 'How Style BFF try-on works') + '.'],
      ['How to choose', ['Want a garment image on your photo, one at a time? TryDrobe or FitRoom.', 'Mostly planning outfits and packing from your closet? Fits.', 'Shopping a specific listing on Google? Use its "try it on" icon.', 'Want looks from social media on you, built on your colors and body type? Style BFF.', a('/blog/best-virtual-try-on-apps/', 'Best virtual try-on apps') + ' · ' + a('/blog/aiuta-alternatives/', 'Try-on tools for brands') + '.']]
    ],
    tableInSection: table(['App', 'Try-on on your photo', 'Closet and planning', 'Platforms'], [['TryDrobe', 'Yes (one garment or two pieces, screenshots)', 'Closet, planner, wishlist', 'Google Play'], ['Fits', 'Not its main feature', 'Closet, canvas outfits, calendar, packing', 'iOS, Android'], ['FitRoom', 'Yes (upload clothes and a photo)', 'Not listed', 'Web, iOS'], ['Google try it on', 'Yes (supported listings)', 'No', 'Google Shopping'], ['Style BFF', 'Yes (from Pinterest, Instagram and store links)', 'Closet, daily outfits, color and body type profile', 'iOS, Android']]),
    faq: [
      ['Is TryDrobe free?', 'It is free to install; its listing says AI generations use credits and it offers subscriptions and credit packs in the app.'],
      ['What is a good Fits app alternative for trying clothes on my photo?', 'Fits is mainly an outfit planner. For try-on on your own photo, look at TryDrobe, FitRoom or Style BFF.'],
      ['Can a virtual fitting room tell my size?', 'No. These apps show how a piece might look, not how it fits. Check the store\'s size chart and return policy.']
    ],
    sources: [['TryDrobe: AI Virtual Try-On on Google Play', 'https://play.google.com/store/apps/details?id=com.trydrobe.app'], ['Fits: Outfit Planner & Closet', 'https://www.fits-app.com/'], ['FitRoom: Virtual Try On Clothes Online', 'https://fitroom.app/'], ['Virtual Apparel Try On tool comes to India (Google, 3 Dec 2025)', 'https://blog.google/intl/en-in/products/virtual-apparel-try-on-tool-comes-to-india/'], PLAY, APP],
    related: ['/blog/best-virtual-try-on-apps/', '/blog/aiuta-alternatives/', '/blog/try-on-clothes-online-free/', '/blog/is-ai-virtual-try-on-accurate/', '/features/virtual-try-on/']
  },
  {
    slug: 'what-style-is-this-outfit',
    published: '2026-11-30',
    questions: ['Q326', 'Q332'],
    title: 'What Style Is This Outfit? How to Name a Look',
    h1: 'What style is this outfit? How to identify and name a look',
    keyword: 'what style is this outfit',
    answer: 'To name an outfit\'s style, look at four things: the silhouette (fitted, relaxed or oversized), the fabrics, the colors and the details such as prints, hardware or lace. Then match the mix to a style family: classic, minimalist, romantic, edgy, bohemian, sporty or streetwear. Most real outfits combine two, such as "romantic minimalist".',
    sections: [
      ['Four questions that identify almost any look', ['<b>Silhouette:</b> tailored and fitted, soft and flowing, or oversized and boxy?', '<b>Fabrics:</b> crisp cotton and wool, silk and lace, leather and denim, or technical knits?', '<b>Colors:</b> neutrals, pastels, earth tones, black, or bright contrasts?', '<b>Details:</b> clean lines, ruffles and florals, studs and zips, fringe and embroidery, logos and sneakers?']],
      ['Style families at a glance', '__TABLE__'],
      ['Mixed styles have names too', ['<b>Romantic minimalist:</b> a simple silhouette in soft fabric, such as a slip skirt with a plain knit.', '<b>Classic edgy:</b> tailoring with one hard element, such as a blazer with a leather trouser.', '<b>Boho sporty:</b> a flowing skirt with sneakers and a cropped tee.', '<b>Smart streetwear:</b> wide trousers, a clean sneaker and a structured jacket.']],
      ['Use the name to shop and search', 'Once you can name a look, searching becomes easier: add the style name to a piece ("minimalist wool coat", "boho midi skirt") on Pinterest or a store, or look the terms up in ' + a('/glossary/fashion-terms/', 'our fashion glossary A to Z') + '. Saving looks that share a label also shows you your own style. ' + a('/blog/how-to-find-your-style/', 'How to find your style') + '.'],
      ['Find your own style archetype', 'The ' + a('/tools/archetype-quiz/', 'free style archetype quiz') + ' maps your answers to style families like the ones above. Style BFF then builds outfits in that direction from your own closet, in your color palette, and shows them on your photo.']
    ],
    tableInSection: table(['Style', 'Silhouette', 'Typical fabrics and colors', 'Signature details'], [['Classic', 'Tailored, fitted', 'Wool, cotton; navy, camel, white', 'Blazers, trench coats, loafers'], ['Minimalist', 'Clean, simple', 'Neutrals, monochrome', 'Few accessories, no prints'], ['Romantic', 'Soft, flowing', 'Silk, lace, chiffon; pastels', 'Ruffles, florals, bows'], ['Edgy', 'Fitted or sharp', 'Leather, denim; black', 'Studs, zips, boots'], ['Bohemian', 'Loose, layered', 'Linen, crochet; earth tones', 'Fringe, embroidery, prints'], ['Sporty', 'Relaxed, practical', 'Jersey, technical knits', 'Sneakers, track pants, caps'], ['Streetwear', 'Oversized', 'Cotton fleece, denim; bold color', 'Logos, hoodies, statement sneakers']]),
    faq: [
      ['How do I find out what style an outfit is?', 'Look at its silhouette, fabrics, colors and details, then match them to a style family such as classic, minimalist, romantic, edgy, bohemian, sporty or streetwear.'],
      ['Can an outfit be more than one style?', 'Yes. Most outfits mix two families, for example classic tailoring with an edgy leather piece.'],
      ['What is my personal style?', 'Save 20 to 30 outfits you love and see which labels repeat. The free archetype quiz is a quick starting point.']
    ],
    sources: [PLAY, APP],
    related: ['/blog/how-to-find-your-style/', '/tools/archetype-quiz/', '/glossary/fashion-terms/', '/blog/does-this-outfit-match/', '/blog/what-colors-go-with-green-pink-purple/']
  }
];
