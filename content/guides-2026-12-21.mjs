// Guides added 2026-12-21 at Mohit's request: capsule wardrobe on a budget, capsule wardrobe under $100,
// color types, and how to use an AI stylist. Each has a Spanish counterpart in content/es-guides.mjs
// (hreflang pairs listed in esPairs there).
// Styling and budgeting guidance is editorial. Example prices are spending targets for planning, not
// quoted retail prices. Style BFF facts (daily outfits on your own photo, free color analysis across all
// 12 seasons and body type from one selfie and a five-question quiz, virtual try-on from Instagram,
// Pinterest and store links, a digital closet built from photos you approve, Complete the Closet, Plus for
// daily outfits, unlimited try-on and the full closet) come only from its Google Play listing, opened 2026-12-21.
const a = (href, label) => '<a href="' + href + '">' + label + '</a>';
const table = (head, rows) => '<div class="table-wrap"><table><thead><tr>' + head.map(h => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' + rows.map(r => '<tr>' + r.map(c => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
const PLAY = ['Style BFF on Google Play', 'https://play.google.com/store/apps/details?id=com.bingetry.vitualtryon'];
const APP = ['Style BFF on the App Store', 'https://apps.apple.com/us/app/id6767003047'];

export const guides2026_12_21 = [
  {
    slug: 'capsule-wardrobe-on-a-budget',
    published: '2026-12-21',
    questions: ['Q585'],
    title: 'How to Build a Capsule Wardrobe on a Budget',
    h1: 'How to build a capsule wardrobe on a budget',
    keyword: 'capsule wardrobe on a budget',
    answer: 'Build a budget capsule wardrobe by shopping your own closet first: pick two or three neutrals that suit you, keep the pieces that already work together, and buy only the few items that connect them. Fill gaps secondhand or on sale, and judge every purchase by cost per wear, not price tag.',
    html: '',
    sections: [
      ['The budget capsule in six steps', ['<b>Pull out what you wear.</b> Take every item you reached for in the last two months and set it apart. That pile is the start of your capsule, and it cost nothing.', '<b>Pick a color story.</b> Choose two or three neutrals (navy, cream, camel, grey or black) plus one or two accent colors that flatter you. Your ' + a('/blog/color-types/', 'color type') + ' tells you which.', '<b>Count by category.</b> Aim for roughly 10 tops, 6 bottoms, 3 dresses or jumpsuits, 4 layers, 2 coats and 5 pairs of shoes. ' + a('/answers/how-many-clothes-do-i-need-for-a-capsule-wardrobe/', 'How many pieces you need') + ' explains the split.', '<b>List the gaps.</b> A gap is a missing piece that would make several things you own wearable, not just something you do not have yet.', '<b>Buy gaps only, in order of outfits unlocked.</b> One pair of neutral trousers that works with eight tops beats three trend tops.', '<b>Wait 48 hours before buying.</b> If you still cannot name three outfits with the item, skip it.']],
      ['Where the money should go', '__TABLE__'],
      ['Cheap ways to fill the gaps', ['<b>Secondhand first:</b> thrift and charity shops, consignment stores and resale apps are strongest for basics, denim, knitwear and coats.', '<b>Swap:</b> clothing swaps with friends or local swap events cost nothing and clear out what you will not wear.', '<b>Off-season sales:</b> coats and boots are cheapest at the end of winter; linen and sandals at the end of summer.', '<b>Alter instead of replace:</b> hemming trousers or taking in a waist is usually cheaper than a new piece and makes an old one fit like it should.', '<b>Rent for one-offs:</b> a wedding or gala outfit does not need to live in your capsule.']],
      ['Use cost per wear to decide', 'Cost per wear is the price divided by the times you will wear it. A $60 pair of trousers worn 80 times costs $0.75 a wear; a $15 top worn twice costs $7.50. On a budget, the cheapest piece is the one you wear most. ' + a('/answers/what-is-cost-per-wear/', 'Cost per wear explained') + '.'],
      ['Budget mistakes to avoid', ['Starting from scratch: replacing a working wardrobe is the most expensive way to build a capsule.', 'Copying a beige capsule from Pinterest when beige washes you out.', 'Buying a full capsule list at once, before you know what you actually reach for.', 'Choosing cheap shoes you cannot walk in: shoes decide whether an outfit gets worn.', 'Counting items you are keeping "for when it fits"; they are not part of the capsule.']],
      ['How Style BFF helps on a budget', 'Style BFF builds your digital closet from photos you approve, then makes outfits from the clothes you already own. Its Complete the Closet feature points to the two or three pieces that would unlock the most new outfits, and shows how each works with your wardrobe before you spend anything. The Style Profile with your color season and body type is free. ' + a('/features/complete-the-closet/', 'Complete the Closet') + '.']
    ],
    tableInSection: table(['Category', 'Share of budget', 'Why'], [
      ['Shoes', '25–30%', 'Comfortable, neutral shoes go with almost everything and get worn the most'],
      ['Bottoms (trousers, jeans, a skirt)', '25%', 'Two or three good bottoms anchor most outfits'],
      ['Outer layer (blazer, jacket, coat)', '20–25%', 'One good layer upgrades everything under it'],
      ['Tops', '15%', 'Tops are cheap to find secondhand and easy to replace'],
      ['Accessories (belt, bag, scarf)', '5–10%', 'Small pieces in an accent color make repeats look new']
    ]),
    faq: [
      ['How much does a capsule wardrobe cost?', 'It can cost nothing if you build it from clothes you already own. Most people only need to buy a few connecting pieces, which can be done for under $100 secondhand or on sale.'],
      ['Can I make a capsule wardrobe from clothes I already have?', 'Yes, and that is the cheapest way. Keep the pieces you wear that share a color story, then buy only the gaps.'],
      ['How many pieces should a budget capsule have?', 'Around 25 to 40 including shoes for one season. Fewer pieces means less to buy, as long as they all work together.'],
      ['Is it cheaper to buy quality or cheap clothes?', 'Judge by cost per wear. A pricier piece you wear 100 times can cost less per wear than a cheap one you wear five times.']
    ],
    sources: [PLAY, APP],
    related: ['/blog/capsule-wardrobe-under-100/', '/blog/how-to-create-a-capsule-wardrobe-that-feels-like-you/', '/blog/how-to-find-wardrobe-gaps-before-shopping/', '/blog/how-to-look-expensive-on-a-budget/', '/answers/what-is-a-capsule-wardrobe/']
  },
  {
    slug: 'capsule-wardrobe-under-100',
    published: '2026-12-21',
    questions: ['Q586'],
    title: 'Capsule Wardrobe Under $100: A Step-by-Step Plan',
    h1: 'How to build a capsule wardrobe for under $100',
    keyword: 'capsule wardrobe under 100',
    answer: 'You can build a capsule wardrobe for under $100 if you start from clothes you own and spend only on gaps. Choose two neutrals that suit you, keep 20 to 30 pieces that work together, then buy four or five connecting items secondhand or on sale, about $15 to $30 each.',
    html: '',
    sections: [
      ['The $100 plan', ['<b>Day 1, free:</b> pull out everything you wear, pick two neutrals and one accent color, and set aside 20 to 30 pieces in those colors.', '<b>Day 2, free:</b> make outfits from that pile. Write down every time an outfit fails for want of one item (no neutral trousers, no layer, no shoes that go).', '<b>Day 3, the list:</b> the items that came up most are your gaps. Rank them by how many outfits each would complete.', '<b>Week 1, spend:</b> buy the top four or five gaps, secondhand or on sale, keeping a running total.', '<b>Week 2, test:</b> wear the capsule for 14 days before buying anything else.']],
      ['Example: what $100 can buy', '__TABLE__'],
      ['Sample capsule (about 25 pieces)', ['<b>Tops (8):</b> 3 plain tees, 2 shirts or blouses, 2 knits, 1 dressier top.', '<b>Bottoms (4):</b> dark jeans, neutral trousers, 1 skirt or second trousers, 1 casual pair.', '<b>Dresses (2):</b> 1 simple day dress, 1 that works dressed up.', '<b>Layers (3):</b> 1 blazer or jacket, 1 cardigan, 1 coat.', '<b>Shoes (4):</b> white or neutral sneakers, 1 flat or loafer, 1 boot, 1 dressier pair.', '<b>Accessories (4):</b> 1 belt, 1 everyday bag, 1 scarf in your accent color, simple jewelry.']],
      ['Where to shop for under $100', ['Thrift, charity and consignment shops: best for denim, knitwear, blazers and coats.', 'Resale apps: search exact sizes and brands that fit you, and save searches so deals come to you.', 'End-of-season sales at stores you already know fit you.', 'Clothing swaps: free, and a good way to pass on what you are removing.']],
      ['Rules that keep you under budget', ['Shop with the list only; no "it was on sale" extras.', 'Check fabric and seams secondhand: pilling, stains and broken zips are not bargains.', 'Prefer neutrals for the pieces you buy; save color for cheap accessories.', 'If an item would only make one outfit, it does not fit the $100 plan.']],
      ['See it before you buy', 'Style BFF can show how a store or Instagram look would look on your own photo before you spend, and its Complete the Closet feature suggests the few pieces that unlock the most outfits from your wardrobe. ' + a('/features/try-on-from-pinterest-instagram/', 'Try on looks from any link') + '.']
    ],
    tableInSection: table(['Gap piece', 'Target price', 'Outfits it can unlock'], [
      ['Neutral trousers or dark jeans', '$20–30', 'Works with almost every top you own'],
      ['Blazer or light jacket', '$20–30', 'Dresses up tees and makes repeats look new'],
      ['Neutral shoes you can walk in', '$25–35', 'Goes with every bottom'],
      ['Plain knit or shirt in your best color', '$10–15', 'Near-face color lifts every outfit'],
      ['Total', 'about $75–110', 'Trim to four pieces if you hit $100']
    ]),
    faq: [
      ['Is $100 enough for a capsule wardrobe?', 'Yes, if most pieces come from your existing closet. $100 covers four or five connecting items bought secondhand or on sale.'],
      ['What should I buy first for a capsule wardrobe?', 'The piece that completes the most outfits, usually neutral trousers, a versatile layer or comfortable neutral shoes.'],
      ['How many pieces are in a $100 capsule?', 'Around 20 to 30 pieces in total, of which only four or five are new purchases.'],
      ['Can I do a capsule wardrobe for under $50?', 'Yes. Shop your closet, swap with friends, and buy two gap pieces secondhand. A capsule is about pieces that work together, not about buying new.']
    ],
    sources: [PLAY, APP],
    related: ['/blog/capsule-wardrobe-on-a-budget/', '/blog/how-to-create-a-capsule-wardrobe-that-feels-like-you/', '/answers/how-many-clothes-do-i-need-for-a-capsule-wardrobe/', '/blog/how-to-stop-buying-clothes-you-never-wear/', '/features/complete-the-closet/']
  },
  {
    slug: 'color-types',
    published: '2026-12-21',
    questions: ['Q587', 'Q588', 'Q589'],
    title: 'Color Types: The 12 Types and How to Find Yours',
    h1: 'Color types: the 12 color types and how to find yours',
    keyword: 'color types',
    answer: 'A color type is your group in personal color analysis: one of four seasons (Spring, Summer, Autumn, Winter) split into 12 types by undertone, depth and clarity. Warm and clear is Spring, cool and soft is Summer, warm and muted is Autumn, cool and high-contrast is Winter. Your type shows which colors make your skin look clear and your eyes bright.',
    html: '',
    sections: [
      ['The 12 color types at a glance', '__TABLE__'],
      ['The three questions behind every color type', ['<b>Undertone (warm or cool):</b> does gold or silver look better near your face? Warm undertones point to Spring or Autumn, cool to Summer or Winter.', '<b>Depth (light or deep):</b> how light or dark your hair, skin and eyes are together.', '<b>Clarity (bright or soft):</b> do vivid colors make you glow, or do they overpower you while dusty colors look calm and even?', 'The dominant answer names your type: Deep Autumn is mostly deep and warm, Soft Summer mostly soft and cool, and so on.']],
      ['How to find your color type at home', ['Use daylight from a window, no makeup, hair pulled back.', 'Hold gold, then silver jewelry or fabric near your face. Notice which makes shadows fade.', 'Compare a bright color with a dusty version of it, such as fuchsia against dusty rose.', 'Compare a pastel with a dark shade of the same color to judge depth.', 'Take the free ' + a('/quiz/', 'color type quiz') + ' for a starting point, then check your ' + a('/blog/color-analysis-chart/', 'color analysis chart') + '.']],
      ['Color type test: what an online test can and cannot do', 'A quiz or selfie test is a quick starting point, but lighting, camera processing, makeup and dyed hair can shift the result by a whole type. In-person draping, where an analyst holds fabric swatches under your face, is the most reliable method. Use any test result, then confirm it by trying two or three of its colors in daylight. ' + a('/answers/is-ai-color-analysis-accurate/', 'How accurate is AI color analysis?')],
      ['Color types and colorimetry: same idea, different names', 'You will see the same system called seasonal color analysis, colorimetry, color seasons or color types. Some systems use four types, the popular modern version uses 12 and a few use 16. The method is the same: undertone, depth and clarity decide your palette. ' + a('/blog/seasonal-color-analysis-explained/', 'Seasonal color analysis explained') + '.'],
      ['What to do with your color type', ['Wear your best colors near your face: tops, scarves, collars and earrings.', 'Use your type\'s neutrals for big pieces like coats, suits and trousers.', 'Repeat one accent color in an outfit so it looks deliberate.', 'Shop with your palette saved on your phone.']],
      ['Find your color type with Style BFF', 'Style BFF runs a seasonal color analysis across all 12 seasons from one selfie and a five-question quiz, free, and builds every outfit idea on your palette. ' + a('/features/color-analysis/', 'Free color analysis') + '.']
    ],
    tableInSection: table(['Color type', 'Undertone', 'Main trait', 'Best colors (examples)'], [
      [a('/quiz/result/bright-spring/', 'Bright Spring'), 'Warm-leaning', 'Clear, high contrast', 'Poppy red, coral, bright teal'],
      [a('/quiz/result/true-spring/', 'True Spring'), 'Warm', 'Golden, fresh', 'Warm orange, golden yellow, turquoise'],
      [a('/quiz/result/light-spring/', 'Light Spring'), 'Warm-leaning', 'Light, delicate', 'Peach, mint, butter yellow'],
      [a('/quiz/result/light-summer/', 'Light Summer'), 'Cool-leaning', 'Light, low contrast', 'Powder blue, lavender, rose pink'],
      [a('/quiz/result/true-summer/', 'True Summer'), 'Cool', 'Blue-based, gently muted', 'Cornflower, raspberry, slate blue'],
      [a('/quiz/result/soft-summer/', 'Soft Summer'), 'Cool-leaning', 'Dusty, blended', 'Dusty rose, sage teal, blue-grey'],
      [a('/quiz/result/soft-autumn/', 'Soft Autumn'), 'Warm-leaning', 'Muted, earthy', 'Soft olive, warm sand, muted teal'],
      [a('/quiz/result/true-autumn/', 'True Autumn'), 'Warm', 'Rich, golden', 'Rust, mustard, olive'],
      [a('/quiz/result/deep-autumn/', 'Deep Autumn'), 'Warm-leaning', 'Dark, warm', 'Oxblood, forest green, copper'],
      [a('/quiz/result/deep-winter/', 'Deep Winter'), 'Cool-leaning', 'Dark, high contrast', 'Deep navy, burgundy, deep teal'],
      [a('/quiz/result/true-winter/', 'True Winter'), 'Cool', 'Icy, clear', 'True blue, fuchsia, emerald'],
      [a('/quiz/result/bright-winter/', 'Bright Winter'), 'Cool-leaning', 'Vivid, jewel tones', 'Hot pink, electric blue, violet']
    ]),
    faq: [
      ['What are the 4 color types?', 'Spring (warm and clear), Summer (cool and soft), Autumn (warm and muted) and Winter (cool and high-contrast). The 12-type system splits each into three.'],
      ['What is the rarest color type?', 'There is no reliable data on how common each type is, and analysts disagree. Focus on what flatters you rather than rarity.'],
      ['Can your color type change?', 'Your natural coloring rarely changes, but dyed hair, a tan or aging can make a neighboring type look better.'],
      ['Is color type the same as skin tone?', 'No. Skin tone is how light or dark your skin is; color type also looks at undertone, hair, eyes and contrast. People with the same skin tone can be different types.']
    ],
    sources: [PLAY, APP],
    related: ['/blog/what-colors-look-good-on-me/', '/blog/seasonal-color-analysis-explained/', '/answers/what-are-the-12-color-seasons/', '/blog/best-free-color-analysis-apps/', '/quiz/']
  },
  {
    slug: 'how-to-use-an-ai-stylist',
    published: '2026-12-21',
    questions: ['Q590'],
    title: 'How to Use an AI Stylist: A Step-by-Step Guide',
    h1: 'How to use an AI stylist, step by step',
    keyword: 'how to use an ai stylist',
    answer: 'To get good advice from an AI stylist, give it accurate inputs: a clear daylight selfie for your color type and body shape, photos of the clothes you own, and your real plans and weather. Then ask for a specific outfit, react to what it suggests, and check try-ons for color and silhouette rather than exact fit.',
    html: '',
    sections: [
      ['Step 1: Set up your style profile', ['Take a selfie by a window in daylight, with no filter or heavy makeup.', 'Answer the style questions honestly: the life you live, not the one on Pinterest.', 'Read your result: a color type (season), body shape and a few style rules. ' + a('/blog/color-types/', 'What color types mean') + '.']],
      ['Step 2: Add the clothes you own', ['Start with the 20 to 30 pieces you wear most, not everything.', 'Use bulk tools where they exist: some apps extract clothes from photos you choose.', 'Remove items that do not fit; an AI stylist will keep suggesting them otherwise.']],
      ['Step 3: Ask for specific outfits', ['Name the occasion: "a 9am client meeting in the rain" beats "an outfit".', 'Add limits: dress code, comfort, what is clean, what you refuse to wear.', 'Ask for a reason: a good stylist explains why a color or shape works for you.']],
      ['Step 4: React and refine', ['Save what you would really wear; skip what you would not. That feedback shapes the next suggestion.', 'Ask for a swap ("same outfit, flat shoes") instead of starting over.', 'Repeat outfits that work. Nobody is tracking.']],
      ['Step 5: Try on before you buy', 'Generative try-on shows a look on your own photo, so you can judge color near your face and the overall silhouette before checkout. It does not predict exact fit, fabric drape or stretch, so check the size chart and return policy. ' + a('/blog/is-ai-virtual-try-on-accurate/', 'How accurate is virtual try-on?')],
      ['Good prompts to try', ['"What should I wear today? 18°C, office until 6, dinner after."', '"Build a weekend capsule from my closet for a 3-day trip."', '"Which of my tops go with these wide-leg trousers?"', '"Would this dress from this link suit my color type?"', '"What one piece would unlock the most outfits from my wardrobe?"']],
      ['Using Style BFF as your AI stylist', 'Style BFF starts with a free Style Profile from one selfie and a five-question quiz: your color season across all 12 seasons and your body type. It builds a digital closet from photos you approve, suggests a daily outfit for your weather, plans and palette, and shows it on your own photo. Share an Instagram, Pinterest or store link to try a look on yourself. Daily outfits, unlimited try-on and the full closet are part of Style BFF Plus. ' + a('/how-it-works/', 'How Style BFF works') + '.']
    ],
    faq: [
      ['Is an AI stylist worth it?', 'It is worth it if you want quick daily outfit decisions and color guidance built on the clothes you own. For tailoring or a big event, a human stylist still adds value.'],
      ['Can I use ChatGPT as a stylist?', 'You can, but you have to re-explain your wardrobe, colors and shape each time. A dedicated AI stylist keeps them. ' + a('/compare/chatgpt-as-a-stylist/', 'ChatGPT vs a stylist app') + '.'],
      ['Is there a free AI stylist?', 'Many apps have a free tier. Style BFF\'s Style Profile with your color season and body type is free.'],
      ['What photo should I use for an AI stylist?', 'A clear, front-facing photo in daylight, with your full outfit area visible and no filters.']
    ],
    sources: [PLAY, APP],
    related: ['/answers/what-is-an-ai-personal-stylist/', '/blog/best-ai-personal-stylist-app/', '/blog/ai-outfit-planner-app/', '/answers/is-an-ai-stylist-better-than-a-human-stylist/', '/features/daily-outfits-on-you/']
  }
];
