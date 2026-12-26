import { run } from './browser.mjs';

// Every screen in both languages and themes. Look at the screenshots too: this only catches the obvious.
const ROUTES = {
  home: ['/', 'Matches near you', 'مباريات قريبة منك'],
  pitches: ['/pitches', 'Green Arena', 'جرين أرينا'],
  create: ['/create', 'Create a match', 'أنشئ مباراة'],
  mine: ['/my-matches', 'My matches', 'مبارياتي'],
  match: ['/matches/m1', 'Thursday Night 5s', 'خماسي ليلة الخميس'],
  profile: ['/profile', 'Skill level', 'المستوى'],
  how: ['/how-it-works', 'Find a match', 'ابحث عن مباراة'],
  about: ['/about', 'This is a demo.', 'هذه نسخة تجريبية.'],
};
const BACKGROUND = { light: 'rgb(245, 244, 240)', dark: 'rgb(11, 18, 30)' };

await run('screens', async ({ go, has, until, text, js, store, shot, check }) => {
  await go('/');
  for (const language of ['en', 'ar']) {
    for (const mode of ['light', 'dark']) {
      await store('letskorra.language', { language });
      await store('letskorra.theme', { mode });
      for (const [name, [url, en, ar]] of Object.entries(ROUTES)) {
        await go(url);
        const problems = [];
        if (!(await until(name, () => has(language === 'ar' ? ar : en), 3000).catch(() => false))) problems.push('expected text missing');
        if ((await js('document.documentElement.dir')) !== (language === 'ar' ? 'rtl' : 'ltr')) problems.push('wrong direction');
        if (!(await js(`[...document.querySelectorAll('div')].some((e) => getComputedStyle(e).backgroundColor === '${BACKGROUND[mode]}')`))) problems.push('wrong theme');
        const wide = await js('document.documentElement.scrollWidth');
        if (wide > 390) problems.push(`page is ${wide}px wide`);
        const stray = language === 'ar' ? (await text()).replaceAll('LetsKorra', '').match(/[A-Za-z]{2,}/g) : (await text()).match(/[\u0600-\u06ff]+/g);
        // The switch is the system's own on phones, so its web size is not checked.
        const small = await js(`__controls().filter((e) => e.getAttribute('role') !== 'switch' && e.getBoundingClientRect().height < 44).map((e) => (e.getAttribute('aria-label') ?? e.innerText) + ' ' + Math.round(e.getBoundingClientRect().height))`);
        if (small.length) problems.push(`small touch targets: ${small.join(', ')}`);
        const cut = await js(`__controls().filter((e) => e.getAttribute('role') === 'tab' && (e.getBoundingClientRect().left < 0 || e.getBoundingClientRect().right > innerWidth)).map((e) => e.innerText)`);
        if (cut.length) problems.push(`tabs cut off: ${cut.join(', ')}`);
        if (stray) problems.push(`other language: ${stray.join(', ')}`);
        check(`${name} ${language} ${mode}`, problems.length === 0, problems);
        await shot(`${language}-${mode}-${name}`);
      }
    }
  }
});
