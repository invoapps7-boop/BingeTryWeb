// Guides added in cycle 2026-11-28 (seo-ops backlog B46, B47).
// Third-party facts come only from the pages linked in each guide's sources, opened 2026-11-28:
// aiuta.com, Retail Technology Innovation Hub (ASOS x AIUTA, 17 Feb 2026), fashn.ai, fitroom.app and the
// Google India blog post on virtual apparel try-on. Style BFF facts from its Google Play listing, same day.
// The color-pairing guide is editorial styling advice and cites no third-party facts.
const a = (href, label) => '<a href="' + href + '">' + label + '</a>';
const table = (head, rows) => '<div class="table-wrap"><table><thead><tr>' + head.map(h => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' + rows.map(r => '<tr>' + r.map(c => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
const PLAY = ['Style BFF on Google Play', 'https://play.google.com/store/apps/details?id=com.bingetry.vitualtryon'];
const APP = ['Style BFF on the App Store', 'https://apps.apple.com/us/app/id6767003047'];

export const guides2026_11_28 = [
  {
    slug: 'aiuta-alternatives',
    published: '2026-11-28',
    questions: ['Q056'],
    title: 'AIUTA Alternatives for Virtual Try-On (2026)',
    h1: 'AIUTA alternatives for fashion virtual try-on',
    keyword: 'aiuta alternatives',
    answer: 'AIUTA sells virtual try-on and AI product imagery to fashion brands, so the right alternative depends on who you are. Brands comparing vendors often look at FASHN (AI product visuals, try-on and an API) or FitRoom (try-on with an API). Shoppers who just want to see clothes on themselves can use Google\'s "try it on" feature on product listings, or an app such as Style BFF that tries looks from any link on your own photo.',
    html: '<p class="editorial-meta"><b>Disclosure:</b> Style BFF publishes this guide and makes one of the apps listed. Other products are described only from their own websites and the coverage linked below, checked on November 28, 2026. We have not tested the business products. Features and prices change, so check each site before you decide.</p>',
    sections: [
      ['What AIUTA is', 'AIUTA describes itself as AI content and virtual try-on for fashion, with expert human review and hands-on delivery. It sells two things to brands and retailers: <b>Virtual Try-On</b>, which lets shoppers see a collection on their own photo where they shop (single pieces or complete outfits, integrated by SDK and API), and <b>AIUTA Studio</b>, a managed service that turns product photos into model imagery, flat lays and campaign assets with human review. In February 2026 ASOS launched a hybrid try-on with AIUTA on around 10,000 products in its iOS app, for selected UK and US customers, letting shoppers upload their own image or pick an AI model that represents them. AIUTA is not an app you download as a shopper.'],
      ['AIUTA alternatives compared', '__TABLE__'],
      ['If you are a fashion brand or retailer', ['<b>FASHN</b> presents itself as an AI agent for fashion e-commerce: product photos, virtual try-on, AI models and fashion videos, with an API for developers.', '<b>FitRoom</b> offers AI try-on where you upload a garment and a photo of a person, has an API, and says store owners can see their products on different models.', 'Questions to ask any vendor: does try-on run on the shopper\'s own photo or only on models, how long does a render take, how are product details checked before images go live, and what does integration involve (SDK, API, or a managed service like AIUTA Studio)?']],
      ['If you are a shopper who wants to try clothes on yourself', ['<b>Google "try it on":</b> on supported apparel listings in Google Shopping you upload a photo of yourself and see tops, bottoms, dresses, jackets and shoes on you. It works on what Google lists, store by store.', '<b>Style BFF:</b> share a Pinterest, Instagram or store link and see the look on your own photo, on iPhone and Android. A free Style Profile (one selfie and a five-question quiz) gives you your color season and body type, and outfit ideas are built on it. Unlimited try-on is part of Style BFF Plus. ' + a('/features/virtual-try-on/', 'How Style BFF try-on works') + '.', '<b>FitRoom</b> also has a consumer app and web tool where you upload clothes and your own photo.']],
      ['How to choose', ['Selling clothes and want try-on on your own site or app? Compare AIUTA, FASHN and FitRoom on photo realism, speed, integration effort and review of product details.', 'Need catalog imagery more than try-on? Look at managed studios (AIUTA Studio) or self-serve generators (FASHN).', 'Shopping for yourself? Use Google\'s try-on for items listed there, and an app if you want to try looks from social media or plan outfits from your own closet.', a('/blog/best-virtual-try-on-apps/', 'Best virtual try-on apps for shoppers') + ' · ' + a('/blog/is-ai-virtual-try-on-accurate/', 'How accurate is AI try-on?') + '.']]
    ],
    tableInSection: table(['Product', 'Made for', 'Try-on on a real person\'s photo', 'Other features named on its site'], [['AIUTA', 'Fashion brands and retailers', 'Yes (shopper\'s own photo, via SDK and API)', 'AIUTA Studio: model imagery, flat lays, campaign assets with human review'], ['FASHN', 'E-commerce brands', 'Virtual try-on listed', 'Product photos, AI models, fashion videos, API'], ['FitRoom', 'Store owners and shoppers', 'Yes (upload a photo)', 'API, iOS app'], ['Google try it on', 'Shoppers', 'Yes (upload a photo)', 'Works on supported Google Shopping apparel listings'], ['Style BFF', 'Shoppers', 'Yes (your own photo)', 'Try looks from Pinterest, Instagram and store links; free color and body type profile; outfits from your closet']]),
    faq: [
      ['What does AIUTA do?', 'AIUTA provides virtual try-on and AI product imagery to fashion brands and retailers, integrated by SDK and API, plus a managed content service called AIUTA Studio.'],
      ['Can I use AIUTA as a shopper?', 'Only through a retailer that has integrated it, such as the ASOS iOS app for selected UK and US customers. There is no AIUTA shopping app to download.'],
      ['What is a free way to try on clothes on my own photo?', 'Google\'s "try it on" icon on supported apparel listings is free. Style BFF\'s Style Profile is free; unlimited try-on is part of Style BFF Plus.']
    ],
    sources: [['AIUTA: Fashion AI for Virtual Try-On and Product Imagery', 'https://www.aiuta.com/'], ['New Asos virtual try-on experience launches in partnership with AIUTA (Retail Technology Innovation Hub, 17 Feb 2026)', 'https://retailtechinnovationhub.com/home/2026/2/17/new-asos-virtual-try-on-experience-launches-in-partnership-with-ai-fashion-platform-aiuta'], ['FASHN: The Fashion AI Agent for E-commerce Brands', 'https://fashn.ai/'], ['FitRoom: Virtual Try On Clothes Online', 'https://fitroom.app/'], ['Virtual Apparel Try On tool comes to India (Google, 3 Dec 2025)', 'https://blog.google/intl/en-in/products/virtual-apparel-try-on-tool-comes-to-india/'], PLAY, APP],
    related: ['/blog/best-virtual-try-on-apps/', '/blog/try-on-clothes-online-free/', '/blog/is-ai-virtual-try-on-accurate/', '/features/virtual-try-on/', '/compare/']
  },
  {
    slug: 'what-colors-go-with-green-pink-purple',
    published: '2026-11-28',
    questions: ['Q313', 'Q314', 'Q315'],
    title: 'What Colors Go With Green, Pink and Purple',
    h1: 'What colors go with green, pink and purple clothes',
    keyword: 'what colors go with green',
    answer: 'Green, pink and purple all pair easily with neutrals: white, cream, camel, grey, navy and denim. For more color, green goes with pink, navy, mustard and burgundy; pink goes with red, olive, navy and grey; purple goes with mustard, olive, teal and pale grey. Match how bright the colors are, and keep the strongest shade near your face only if it suits your coloring.',
    sections: [
      ['Three rules that work for any color', ['<b>Start with a neutral.</b> Pair the color with white, cream, camel, grey, navy, black or denim and it almost always works.', '<b>Match the intensity.</b> Soft with soft (sage with blush), bright with bright (emerald with fuchsia). Mixing one muted and one neon shade is harder.', '<b>One star, one supporting color.</b> Let one color take most of the outfit and use the second in a smaller piece, such as a bag, scarf or shoes.', '<b>Near your face, choose what suits you.</b> The shade beside your face matters most. ' + a('/blog/what-colors-look-good-on-me/', 'Find the colors that suit you') + '.']],
      ['Quick pairing table', '__TABLE__'],
      ['What goes with green', ['<b>Olive and khaki:</b> cream, camel, white, rust, burgundy, denim. Very easy for autumn.', '<b>Sage and mint:</b> white, blush pink, lilac, light grey, beige.', '<b>Emerald and bottle green:</b> navy, black, fuchsia, gold accessories, burgundy for evenings.', '<b>Bright kelly green:</b> white, navy, pink; keep the rest simple.', 'Green and pink is a classic pairing: sage with blush for something soft, emerald with hot pink for something bold.']],
      ['What goes with pink', ['<b>Blush and pale pink:</b> grey, camel, cream, olive, denim, burgundy.', '<b>Hot pink and fuchsia:</b> red (for a confident color-block), orange, navy, emerald, white.', '<b>Dusty rose:</b> charcoal, brown, sage, mauve.', 'Pink with grey is the safest office pairing; pink with red works best when both are equally bright.']],
      ['What goes with purple', ['<b>Lilac and lavender:</b> white, light grey, sage, denim, butter yellow.', '<b>Deep plum and aubergine:</b> camel, mustard, olive, black, gold accessories.', '<b>Bright violet:</b> teal, cobalt, white or black.', 'Purple and yellow sit opposite each other on the color wheel, so a small mustard or butter yellow accent makes purple look richer.']],
      ['Outfit ideas', ['<b>Office:</b> olive trousers, cream knit, camel coat.', '<b>Weekend:</b> lilac sweatshirt, light-wash jeans, white sneakers.', '<b>Evening:</b> emerald dress, burgundy or gold accessories.', '<b>Color-block:</b> hot pink top, red trousers, neutral shoes.', '<b>Soft spring:</b> sage skirt, blush top, white sandals.']],
      ['See the combination on you first', 'Style BFF builds outfits from your own closet in your color palette and shows them on your photo, so you can check a new pairing before you wear it. Your free Style Profile gives you your color season from one selfie. ' + a('/features/color-analysis/', 'Color analysis in Style BFF') + ' · ' + a('/blog/does-this-outfit-match/', 'Does this outfit match?') + '.']
    ],
    tableInSection: table(['Color', 'Easy neutrals', 'Colors that pair well', 'Use with care'], [['Green', 'Cream, camel, white, navy, denim', 'Pink, burgundy, mustard, rust, navy', 'Two different bright greens together'], ['Pink', 'Grey, camel, cream, white, denim', 'Red, olive, navy, emerald, burgundy', 'Pale pink with neon colors'], ['Purple', 'Grey, white, black, camel, denim', 'Mustard, olive, teal, sage, cobalt', 'Bright purple with bright red']]),
    faq: [
      ['Do green and pink go together?', 'Yes. Pair shades of similar intensity: sage with blush for a soft look, emerald with fuchsia for a bold one.'],
      ['What color shoes go with a green dress?', 'Nude, tan, white or black are the easiest. For something bolder, try burgundy or gold.'],
      ['What goes with a purple top?', 'Light or dark denim, grey, white or black trousers, with a small mustard or gold accent.'],
      ['Can I wear purple and pink together?', 'Yes, they are close on the color wheel. Keep one dominant, for example a lilac knit with a dusty pink skirt.']
    ],
    sources: [PLAY, APP],
    related: ['/blog/what-colors-look-good-on-me/', '/blog/does-this-outfit-match/', '/features/color-analysis/', '/blog/seasonal-color-analysis-explained/', '/blog/what-to-wear-with-wide-leg-jeans/']
  }
];
