const { Telegraf } = require('telegraf');
const bot = new Telegraf('8191995619:AAF651sHmYhio8YXIvErTQlyv1cakFx56mo'); // <<-- Փոխարինեք ձեր տոկենով

// --- Մենյուներ ---
const mainMenu = {
  reply_markup: {
    inline_keyboard: [
      [{ text: '💳 ԳՆԵԼ ԴՈՆԱՏ', callback_data: 'buy_donate' }],
      [{ text: '👥 ՀԵՏԵՎՈՐԴՆԵՐԻ ԱՎԵԼԱՑՈՒՄ', callback_data: 'followers' }],
      [{ text: '💬 ԿԱՐԾԻՔՆԵՐ', callback_data: 'reviews' }],
      [{ text: '❓ ՕԳՆՈՒԹՅՈՒՆ', callback_data: 'help' }],
    ]
  }
};

const backButton = (target) => ({
  reply_markup: {
    inline_keyboard: [[{ text: '🔙 Վերադառնալ գլխավոր մենյու', callback_data: 'start' }]]
  }
});

// --- START ---
bot.start((ctx) => {
  ctx.reply('Ողջույն! 🌟 Խնդրում ենք սկսել ստուգումը՝ համոզվելու համար, որ դուք ռոբոտ չեք։\n\n🍎 Ընտրեք <b>խնձորը</b> ստորև եղած մրգերի շարքում։', {
    parse_mode: 'HTML',
    reply_markup: {
      inline_keyboard: [
        [{ text: '🍎 Խնձոր', callback_data: 'captcha_correct' }],
        [{ text: '🍇 Խաղող', callback_data: 'captcha_wrong' }],
        [{ text: '🍊 Նարինջ', callback_data: 'captcha_wrong' }],
        [{ text: '🍉 Ձմերուկ', callback_data: 'captcha_wrong' }],
        [{ text: '🍓 Ելակ', callback_data: 'captcha_wrong' }],
        [{ text: '🍌 Բանան', callback_data: 'captcha_wrong' }],
        [{ text: '🍋 Լիմոն', callback_data: 'captcha_wrong' }],
        [{ text: '🍑 Դեղձ', callback_data: 'captcha_wrong' }],
        [{ text: '🍈 Լայմ', callback_data: 'captcha_wrong' }],
      ]
    }
  });
});

bot.action('captcha_correct', (ctx) => {
  ctx.answerCbQuery();
  ctx.editMessageText('🎉 Շնորհավորում ենք! Դուք հաջողությամբ անցաք ստուգումը։\n\nԸնտրեք ցանկալի գործողությունը ստորև։', mainMenu);
});

bot.action('captcha_wrong', (ctx) => {
  ctx.answerCbQuery('Սխալ միրգ է ընտրված։ Խնդրում ենք փորձել նորից։', { show_alert: true });
});

bot.action('start', (ctx) => {
  ctx.editMessageText('Ողջույն! 🌟 Խնդրում ենք սկսել ստուգումը՝ համոզվելու համար, որ դուք ռոբոտ չեք։\n\n🍎 Ընտրեք <b>խնձորը</b> ստորև եղած մրգերի շարքում։', {
    parse_mode: 'HTML',
    reply_markup: {
      inline_keyboard: [
        [{ text: '🍎 Խնձոր', callback_data: 'captcha_correct' }],
        [{ text: '🍇 Խաղող', callback_data: 'captcha_wrong' }],
        [{ text: '🍊 Նարինջ', callback_data: 'captcha_wrong' }],
        [{ text: '🍉 Ձմերուկ', callback_data: 'captcha_wrong' }],
        [{ text: '🍓 Ելակ', callback_data: 'captcha_wrong' }],
        [{ text: '🍌 Բանան', callback_data: 'captcha_wrong' }],
        [{ text: '🍋 Լիմոն', callback_data: 'captcha_wrong' }],
        [{ text: '🍑 Դեղձ', callback_data: 'captcha_wrong' }],
        [{ text: '🍈 Լայմ', callback_data: 'captcha_wrong' }],
      ]
    }
  });
});

// --- ԳՆԵԼ ԴՈՆԱՏ ---
bot.action('buy_donate', (ctx) => {
  ctx.editMessageText('🎮 Ընտրեք խաղը, որտեղ ցանկանում եք գնել դոնատներ։', {
    reply_markup: {
      inline_keyboard: [
        [{ text: '🔥 Free Fire', callback_data: 'game_ff' }],
        [{ text: '🎯 Standoff', callback_data: 'game_standoff' }],
        [{ text: '⚫ Black Russia', callback_data: 'game_blackrussia' }],
        [{ text: '🚗 Grand Mobile', callback_data: 'game_grandmobile' }],
      ],
      inline_keyboard: [[{ text: '🔙 Վերադառնալ գլխավոր մենյու', callback_data: 'start' }]]
    }
  });
});

// --- FREE FIRE ---
bot.action('game_ff', (ctx) => {
  ctx.editMessageText('💎 Free Fire համար ընտրեք ձեր ցանկալի տարբերակը։', {
    reply_markup: {
      inline_keyboard: [
        [{ text: '💎 Ալմազներ', callback_data: 'ff_diamonds' }],
        [{ text: '🎟️ Վաուչերներ', callback_data: 'ff_vouchers' }],
      ],
      inline_keyboard: [[{ text: '🔙 Վերադառնալ խաղերի ցանկ', callback_data: 'buy_donate' }]]
    }
  });
});

// Ալմազներ
bot.action('ff_diamonds', (ctx) => {
  ctx.editMessageText('💎 Ընտրեք ալմազների քանակը։', {
    reply_markup: {
      inline_keyboard: [
        [{ text: '110 💎 - 450 դրամ', callback_data: 'buy_ff_110' }],
        [{ text: '341 💎 - 1300 դրամ', callback_data: 'buy_ff_341' }],
        [{ text: '572 💎 - 2250 դրամ', callback_data: 'buy_ff_572' }],
        [{ text: '1166 💎 - 4100 դրամ', callback_data: 'buy_ff_1166' }],
        [{ text: '2398 💎 - 8300 դրամ', callback_data: 'buy_ff_2398' }],
        [{ text: '6160 💎 - 21000 դրամ', callback_data: 'buy_ff_6160' }],
      ],
      inline_keyboard: [[{ text: '🔙 Վերադառնալ Free Fire', callback_data: 'game_ff' }]]
    }
  });
});

// Վաուչերներ
bot.action('ff_vouchers', (ctx) => {
  ctx.editMessageText('🎟️ Ընտրեք վաուչերի տեսակը։', {
    reply_markup: {
      inline_keyboard: [
        [{ text: 'Շաբաթական (450💎) - 850 դրամ', callback_data: 'buy_ff_weekly' }],
        [{ text: 'Ամսական (2600💎) - 3500 դրամ', callback_data: 'buy_ff_monthly' }],
      ],
      inline_keyboard: [[{ text: '🔙 Վերադառնալ Free Fire', callback_data: 'game_ff' }]]
    }
  });
});

// Ալմազների գնումներ
const ffItems = {
  'buy_ff_110': { type: 'diamonds', amount: '110', price: '450' },
  'buy_ff_341': { type: 'diamonds', amount: '341', price: '1300' },
  'buy_ff_572': { type: 'diamonds', amount: '572', price: '2250' },
  'buy_ff_1166': { type: 'diamonds', amount: '1166', price: '4100' },
  'buy_ff_2398': { type: 'diamonds', amount: '2398', price: '8300' },
  'buy_ff_6160': { type: 'diamonds', amount: '6160', price: '21000' },
  'buy_ff_weekly': { type: 'voucher', amount: 'Շաբաթական վաուչեր (450💎)', price: '850' },
  'buy_ff_monthly': { type: 'voucher', amount: 'Ամսական վաուչեր (2600💎)', price: '3500' },
};

Object.keys(ffItems).forEach(key => {
  bot.action(key, (ctx) => {
    const item = ffItems[key];
    ctx.editMessageText(
      `Ձեր դոնատի արժեքը <b>${item.price} դրամ</b> է։\nԽնդրում ենք մուտքագրեք ձեր <b>ID-ն</b>։`,
      { parse_mode: 'HTML' }
    );
    ctx.session = { state: 'awaiting_ff_id', item };
  });
});

// --- STANDOFF ---
bot.action('game_standoff', (ctx) => {
  ctx.editMessageText('☢️ Standoff համար ընտրեք գոլդի քանակը։', {
    reply_markup: {
      inline_keyboard: [
        [{ text: '100 GOLD ☢️ - 750 դրամ', callback_data: 'buy_sf_100' }],
        [{ text: '200 GOLD ☢️ - 1400 դրամ', callback_data: 'buy_sf_200' }],
        [{ text: '300 GOLD ☢️ - 2100 դրամ', callback_data: 'buy_sf_300' }],
        [{ text: '500 GOLD ☢️ - 2900 դրամ', callback_data: 'buy_sf_500' }],
        [{ text: '1000 GOLD ☢️ - 5200 դրամ', callback_data: 'buy_sf_1000' }],
        [{ text: '3000 GOLD ☢️ - 12000 դրամ', callback_data: 'buy_sf_3000' }],
      ],
      inline_keyboard: [[{ text: '🔙 Վերադառնալ խաղերի ցանկ', callback_data: 'buy_donate' }]]
    }
  });
});

const sfItems = {
  'buy_sf_100': { amount: '100', price: '750' },
  'buy_sf_200': { amount: '200', price: '1400' },
  'buy_sf_300': { amount: '300', price: '2100' },
  'buy_sf_500': { amount: '500', price: '2900' },
  'buy_sf_1000': { amount: '1000', price: '5200' },
  'buy_sf_3000': { amount: '3000', price: '12000' },
};

Object.keys(sfItems).forEach(key => {
  bot.action(key, (ctx) => {
    const item = sfItems[key];
    ctx.editMessageText(
      `Ձեր դոնատի արժեքը <b>${item.price} դրամ</b> է։\nԽնդրում ենք մուտքագրեք ձեր <b>ID-ն</b>։`,
      { parse_mode: 'HTML' }
    );
    ctx.session = { state: 'awaiting_sf_id', item };
  });
});

// --- BLACK RUSSIA ---
bot.action('game_blackrussia', (ctx) => {
  ctx.editMessageText('◼️ Black Russia համար ընտրեք BC-ի քանակը։', {
    reply_markup: {
      inline_keyboard: [
        [{ text: '100 BC ◼️ - 700 դրամ', callback_data: 'buy_br_100' }],
        [{ text: '300 BC ◼️ - 1700 դրամ', callback_data: 'buy_br_300' }],
        [{ text: '500 BC ◼️ - 2750 դրամ', callback_data: 'buy_br_500' }],
        [{ text: '700 BC ◼️ - 3800 դրամ', callback_data: 'buy_br_700' }],
        [{ text: '1000 BC ◼️ - 5400 դրամ', callback_data: 'buy_br_1000' }],
        [{ text: '1500 BC ◼️ - 8000 դրամ', callback_data: 'buy_br_1500' }],
        [{ text: '2000 BC ◼️ - 10700 դրամ', callback_data: 'buy_br_2000' }],
      ],
      inline_keyboard: [[{ text: '🔙 Վերադառնալ խաղերի ցանկ', callback_data: 'buy_donate' }]]
    }
  });
});

const brItems = {
  'buy_br_100': { amount: '100', price: '700' },
  'buy_br_300': { amount: '300', price: '1700' },
  'buy_br_500': { amount: '500', price: '2750' },
  'buy_br_700': { amount: '700', price: '3800' },
  'buy_br_1000': { amount: '1000', price: '5400' },
  'buy_br_1500': { amount: '1500', price: '8000' },
  'buy_br_2000': { amount: '2000', price: '10700' },
};

Object.keys(brItems).forEach(key => {
  bot.action(key, (ctx) => {
    const item = brItems[key];
    ctx.editMessageText(
      `Ձեր դոնատի արժեքը <b>${item.price} դրամ</b> է։\nԽնդրում ենք մուտքագրեք ձեր <b>սերվերը</b> և <b>նիկնեյմը</b>։`,
      { parse_mode: 'HTML' }
    );
    ctx.session = { state: 'awaiting_br_server_nickname', item };
  });
});

// --- GRAND MOBILE ---
bot.action('game_grandmobile', (ctx) => {
  ctx.editMessageText('🪙 Grand Mobile համար ընտրեք GC-ի քանակը։', {
    reply_markup: {
      inline_keyboard: [
        [{ text: '100 GC 🪙 - 600 դրամ', callback_data: 'buy_gm_100' }],
        [{ text: '300 GC 🪙 - 1700 դրամ', callback_data: 'buy_gm_300' }],
        [{ text: '500 GC 🪙 - 2700 դրամ', callback_data: 'buy_gm_500' }],
        [{ text: '700 GC 🪙 - 3650 դրամ', callback_data: 'buy_gm_700' }],
        [{ text: '1000 GC 🪙 - 5250 դրամ', callback_data: 'buy_gm_1000' }],
        [{ text: '1500 GC 🪙 - 8200 դրամ', callback_data: 'buy_gm_1500' }],
        [{ text: '2000 GC 🪙 - 11100 դրամ', callback_data: 'buy_gm_2000' }],
      ],
      inline_keyboard: [[{ text: '🔙 Վերադառնալ խաղերի ցանկ', callback_data: 'buy_donate' }]]
    }
  });
});

const gmItems = {
  'buy_gm_100': { amount: '100', price: '600' },
  'buy_gm_300': { amount: '300', price: '1700' },
  'buy_gm_500': { amount: '500', price: '2700' },
  'buy_gm_700': { amount: '700', price: '3650' },
  'buy_gm_1000': { amount: '1000', price: '5250' },
  'buy_gm_1500': { amount: '1500', price: '8200' },
  'buy_gm_2000': { amount: '2000', price: '11100' },
};

Object.keys(gmItems).forEach(key => {
  bot.action(key, (ctx) => {
    ctx.editMessageText(
      `Ձեր դոնատի արժեքը <b>${gmItems[key].price} դրամ</b> է։\nԽնդրում ենք գրել <a href="https://t.me/darkjharxechofficial">@darkjharxechofficial</a> կամ <a href="https://t.me/efito_exe">@efito_exe</a> անձնական նամակով ձեր տվյալները։`,
      { parse_mode: 'HTML' }
    );
  });
});

// --- ՄՈՒՏՔԱԳՐՄԱՆ ՄՇԱԿՈՒՄ ---
bot.on('text', (ctx) => {
  const session = ctx.session || {};

  if (session.state === 'awaiting_ff_id') {
    const userId = ctx.message.text.trim();
    const item = session.item;
    ctx.reply(
      `Շնորհակալություն! 🎉 Դուք ցանկանում եք գնել <b>${item.amount}</b> արժողությամբ դոնատ՝ <b>${item.price} դրամով</b>։\nՁեր ID-ն՝ <b>${userId}</b>։\n\nԽնդրում ենք գրել հետևյալ էջերին՝\n👉 @darkjharxechofficial\n👉 @efito_exe\nԱնձնական նամակով ձեր տվյալները։ Մենք կկապվենք ձեզ հետ հնարավորինս շուտ։ 🙏`,
      { parse_mode: 'HTML' }
    );
    ctx.session = null;
  }

  else if (session.state === 'awaiting_sf_id') {
    const userId = ctx.message.text.trim();
    const item = session.item;
    ctx.reply(
      `Շնորհակալություն! 🎉 Դուք ցանկանում եք գնել <b>${item.amount} GOLD</b>՝ <b>${item.price} դրամով</b>։\nՁեր ID-ն՝ <b>${userId}</b>։\n\nԽնդրում ենք գրել հետևյալ էջերին՝\n👉 @darkjharxechofficial\n👉 @efito_exe\nԱնձնական նամակով ձեր տվյալները։ Մենք կկապվենք ձեզ հետ հնարավորինս շուտ։ 🙏`,
      { parse_mode: 'HTML' }
    );
    ctx.session = null;
  }

  else if (session.state === 'awaiting_br_server_nickname') {
    const text = ctx.message.text.trim();
    const item = session.item;
    ctx.reply(
      `Շնորհակալություն! 🎉 Դուք ցանկանում եք գնել <b>${item.amount} BC</b>՝ <b>${item.price} դրամով</b>։\nՁեր տվյալները՝ <b>${text}</b>։\n\nԽնդրում ենք գրել հետևյալ էջերին՝\n👉 @darkjharxechofficial\n👉 @efito_exe\nԱնձնական նամակով ձեր տվյալները։ Մենք կկապվենք ձեզ հետ հնարավորինս շուտ։ 🙏`,
      { parse_mode: 'HTML' }
    );
    ctx.session = null;
  }

  else {
    ctx.reply('Խնդրում ենք օգտագործել կոճակները։ Սկսելու համար սեղմեք /start');
  }
});

// --- ՄՆԱՑԱԾ ՄԵՆՅՈՒՆԵՐ ---
bot.action('followers', (ctx) => {
  ctx.editMessageText('👥 Հետևորդների ավելացման ծառայություններ հասանելի են շուտով։ Խնդրում ենք ստուգել մեր կայքը ապագայում։', backButton());
});

bot.action('reviews', (ctx) => {
  ctx.editMessageText('💬 Մեր մասին կարծիքներ կարող եք տեսնել <a href="https://t.me/efitoshopotzivi">@efitoshopotzivi</a> էջում։', {
    ...backButton(),
    parse_mode: 'HTML'
  });
});

bot.action('help', (ctx) => {
  ctx.editMessageText('❓ Եթե առաջացել է որևէ խնդիր, շտապ գրեք <a href="https://t.me/efito_exe">@efito_exe</a> կամ <a href="https://t.me/darkjharxechofficial">@darkjharxechofficial</a> էջերին։ Մենք աշխատում ենք 24/7 և կարագատենք ձեզ հետ կապ հաստատել։ 🙏', {
    ...backButton(),
    parse_mode: 'HTML'
  });
});

// Սկսել բոտը
bot.launch();

console.log('✅ Դոնատ բոտը աշխատում է...');
