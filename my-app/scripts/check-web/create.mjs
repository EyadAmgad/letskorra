import { run } from './browser.mjs';

// The app is for men only: no audience labels anywhere.
const AUDIENCE = /\b(Men|Women|Women's|Mixed)\b|رجال|سيدات|مختلط/;
const PRICE = '0 for free';
const TITLE = 'e.g. Thursday Night 5s';

await run('create', async ({ go, click, type, value, has, text, path, shot, check, store, cards }) => {
  await go('/create');
  await shot('1-where');
  await click('Next');
  check('Next without a pitch shows the pitch error and stays', (await has('Choose a pitch.')) && !(await has('Start time')));
  await click('Green Arena');
  await click('Next');
  check('Step 2 shows day, time and format', await has('Day', 'Start time', 'Format'));
  if (new Date().getHours() >= 8) {
    await click('Today'); await click('8 AM'); await click('Next');
    check('A past time is reported on step 2', await has('Pick a time in the future.'));
  }
  await shot('2-when');
  await click('Tomorrow'); await click('9 PM'); await click('Next');
  check('Step 3 has a preview and no early errors', (await has('Preview')) && !(await has('Enter a price')));
  check('Empty price is not previewed as Free', (await has('—')) && !(await text()).split('\n').includes('Free'));
  check('Create has no audience choice', !AUDIENCE.test(await text()));
  await click('Create match');
  check('Missing price is reported on step 3', await has('Enter a price'));

  for (const [typed, want] of [['٠١٢٣٤٥٦٧٨٩', '0123456789'], ['۰۱۲۳۴۵۶۷۸۹', '0123456789'], ['0123456789', '0123456789'], ['٢٧٫٥', '27.5']]) {
    await type(PRICE, typed);
    check(`Price ${typed} becomes ${want}`, (await value(PRICE)) === want, await value(PRICE));
  }
  await type(PRICE, '٥٠');
  check('An Arabic price clears the error and shows in the preview', !(await has('Enter a price')) && (await has('50 EGP')));

  await type(TITLE, 'Walkthrough match');
  await click('Add a player');
  await shot('3-who');
  await click('Back'); await click('Back'); await click('Next'); await click('Next');
  check('Going back keeps title, price and player count', (await value(PRICE)) === '50' && (await value(TITLE)) === 'Walkthrough match' && (await has('Spots left: 10')));
  await click('1. Where'); await click('Green Arena'); await click('Next'); await click('Next');
  check('Re-picking the same pitch keeps the player count', await has('Spots left: 10'));

  await click('Create match');
  check('Create opens the new match', (await path()).startsWith('/matches/') && (await has('Walkthrough match', '50 EGP')), await path());
  check('The organizer can share but not join or leave', (await has('You are organizing this match.', 'Share')) && !(await has('Leave match')) && !(await has('Join match')));
  await shot('4-created');
  await go('/my-matches');
  const mine = await cards();
  check('My Matches shows it with the Organizer tag after a reload', mine.length === 1 && mine[0].includes('Walkthrough match') && mine[0].some((l) => l.endsWith('Organizer')), mine);

  await store('letskorra.language', { language: 'ar' });
  await go('/create');
  await click('التالي');
  check('Arabic pitch error', await has('اختر ملعبًا.'));
  await click('جرين أرينا'); await click('التالي'); await click('التالي');
  await type('0 للمجانية', '٧٥');
  check('Arabic screen accepts an Arabic price', (await value('0 للمجانية')) === '75' && !AUDIENCE.test(await text()));
  await click('إنشاء المباراة');
  check('The Arabic match is created', (await path()).startsWith('/matches/') && (await has('75 ج.م', 'أنت منظم هذه المباراة.')));
  await shot('5-ar-created');
});
