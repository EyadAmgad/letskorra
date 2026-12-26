import { run } from './browser.mjs';

const BACKGROUND = { light: 'rgb(245, 244, 240)', dark: 'rgb(11, 18, 30)' };

await run('browse', async (page) => {
  const { go, click, type, value, has, path, js, shot, check, cards, navigations } = page;
  const titles = async () => (await cards()).map((c) => c.join(' | '));
  const count = async () => Number((await page.text()).match(/Matches: (\d+)/)?.[1]);
  const background = () => js(`(() => { let e = document.elementFromPoint(195, 838); while (e && getComputedStyle(e).backgroundColor === 'rgba(0, 0, 0, 0)') e = e.parentElement; return e && getComputedStyle(e).backgroundColor; })()`);

  // Home filters
  await go('/');
  const total = await count();
  check('Home lists every upcoming match', total === 8 && (await cards()).length === 8, await titles());
  for (const [format, want] of [['5-a-side', 4], ['6-a-side', 1], ['7-a-side', 2], ['11-a-side', 1]]) {
    await click(format, 'All');
    const list = await cards();
    check(`${format} shows ${want}`, (await count()) === want && list.length === want && list.every((c) => c.some((l) => l.startsWith(format))), list);
  }
  await click('11-a-side', 'All');
  check('Tapping the format again clears it', (await count()) === total);
  await click('Spots available');
  check('Spots available hides the full match', (await count()) === 7 && !(await cards()).some((c) => c.includes('Full')), await titles());
  await click('5-a-side', 'All');
  check('Both filters work together', (await count()) === 3, await titles());
  await shot('1-filters');
  await click('All'); await click('Spots available');
  check('Clearing both filters restores the list', (await count()) === total);

  // Join, leave and share
  await click('Quick 5s');
  check('Opened from Home, a match has Back and not Home', !(await has('Home')) && (await js(`__controls().some((e) => /back/i.test(e.getAttribute('aria-label') ?? ''))`)), await js(`__controls().slice(0, 4).map((e) => e.getAttribute('aria-label') ?? e.innerText)`));
  check('A card opens its details', (await path()) === '/matches/m3' && (await has('Players (6/10)', 'Open spots: 4', 'Join match')));
  await click('Share');
  const shared = await js('__shared');
  check('Share sends the title, pitch and price', shared.length === 1 && ['Quick 5s', 'Corner Kick Courts', '80 EGP'].every((s) => JSON.stringify(shared[0]).includes(s)), shared);
  await click('Directions');
  check('Directions opens the pitch on the map', (await js('__opened.at(-1)')) === 'https://www.google.com/maps/search/?api=1&query=29.96,31.257', await js('__opened'));
  await click('Join match');
  check('Joining adds you and offers Leave', (await has('Players (7/10)', 'You', 'Leave match')) && !(await has('Join match')));
  await shot('2-joined');
  await go('/matches/m3');
  check('Joining survives a reload', await has('Players (7/10)', 'Leave match'));
  await go('/');
  check('Home shows one spot fewer', (await cards()).some((c) => c.includes('Quick 5s') && c.includes('Spots left: 3')), await titles());

  await click('My Matches');
  let list = await cards();
  check('My Matches has it under Upcoming as Joined', list.length === 1 && list[0].includes('Quick 5s') && list[0].some((l) => l.endsWith('Joined')), list);
  await shot('3-my-matches');
  await click('Past');
  list = await cards();
  check('Past has the played match', list.length === 1 && list[0].includes('Wednesday Kickabout'), list);
  await click('Wednesday Kickabout');
  check('A past match cannot be joined or left', (await has('This match has ended.')) && !(await has('Leave match')) && !(await has('Join match')));

  await go('/matches/m3');
  await click('Leave match');
  check('Leaving asks first', (await has('Leave this match?', 'Players (7/10)')), await page.text());
  await shot('3b-leave-asks');
  await click('Stay');
  check('Stay keeps you in', (await has('Players (7/10)', 'Leave match')) && !(await has('Leave this match?')));
  await click('Leave match'); await click('Yes, leave');
  check('Leaving removes you', (await has('Players (6/10)', 'Join match')) && !(await has('Leave match')));
  await go('/my-matches');
  check('Leaving survives a reload and empties Upcoming', (await cards()).length === 0 && (await has('You have no upcoming matches.')));

  await go('/matches/m5');
  await click('Match is full');
  check('A full match cannot be joined', (await has('Players (10/10)', 'Match is full')) && !(await has('Leave match')));
  await go('/matches/nope');
  check('An unknown match says so', await has('This match no longer exists.'));

  // Screens opened from a link
  for (const url of ['/matches/m1', '/profile', '/how-it-works', '/about']) {
    await go(url);
    await click('Home');
    const home = await page.until('Home', async () => (await path()) === '/' && (await has('Matches near you')), 3000).catch(() => false);
    check(`${url} opened from a link leads Home`, home, await path());
  }

  // Pitches
  await go('/');
  await click('Pitches');
  const calls = () => js(`__controls().filter((e) => e.innerText.trim().endsWith('Call')).length`);
  check('Pitches lists all ten', (await path()) === '/pitches' && (await calls()) === 10, await calls());
  await click('WhatsApp', 'Green Arena');
  check('WhatsApp opens the pitch number', (await js('__opened.at(-1)')) === 'https://wa.me/200000000001', await js('__opened'));
  await click('Directions', 'Green Arena');
  check('Directions opens the pitch on the map', (await js('__opened.at(-1)')) === 'https://www.google.com/maps/search/?api=1&query=30.056,31.33', await js('__opened'));

  // Side menu: profile, theme, language
  await go('/');
  await click('Open menu');
  check('The menu opens with the guest name', await has('Guest player', 'Matches played: 1'));
  await shot('4-menu');
  await click('Profile');
  await type('Your name', 'Karim Test');
  await click('Goalkeeper');
  await go('/profile');
  check('The profile is saved', (await value('Your name')) === 'Karim Test');
  await go('/');
  await click('Open menu');
  check('The menu shows the saved profile', await has('Karim Test', 'Goalkeeper'));
  await click('How it works');
  check('How it works opens', (await path()) === '/how-it-works' && (await has('Fill the roster')));
  await go('/');
  await click('Open menu'); await click('About');
  check('About opens', (await path()) === '/about' && (await has('This is a demo.')));

  await go('/');
  check('Starts in light mode', (await background()) === BACKGROUND.light, await background());
  await click('Open menu'); await click('Dark mode');
  await go('/');
  check('Dark mode is applied and saved', (await background()) === BACKGROUND.dark, await background());
  await click('Open menu'); await click('Dark mode');
  await go('/');
  check('Light mode comes back', (await background()) === BACKGROUND.light, await background());

  await click('Open menu'); await click('العربية');
  check('Arabic applies at once, right to left', (await js('document.documentElement.dir')) === 'rtl' && (await has('مباريات قريبة منك')));
  await shot('5-switched-to-arabic');
  await go('/');
  check('Arabic is saved', (await js('document.documentElement.dir')) === 'rtl' && (await has('مباريات قريبة منك', 'خماسي سريع')));
  await click('فتح القائمة');
  const x = await js(`(() => { const r = __find('English').getBoundingClientRect(); return r.x + r.width / 2; })()`);
  check('The Arabic menu opens from the right', x > 195, x);
  const gap = await js(`(() => { const e = [...document.querySelectorAll('div')].find((d) => d.childElementCount === 0 && d.textContent === 'Karim Test'); return innerWidth - e.getBoundingClientRect().right; })()`);
  check('A Latin name lines up on the right in Arabic', gap >= 0 && gap < 40, gap);
  await shot('6-menu-ar');
  await click('English');
  await go('/');
  check('English comes back', (await js('document.documentElement.dir')) === 'ltr' && (await has('Matches near you')));

  // Last: Chrome then waits on an "open this app?" prompt, and later taps are lost.
  await go('/pitches');
  await click('Call', 'Green Arena');
  check('Call dials the pitch number', navigations.at(-1) === 'tel:+200000000001', navigations.at(-1));
});
