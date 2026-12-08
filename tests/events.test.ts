import assert from 'node:assert/strict';
import { test } from 'node:test';
import { splitByDate, toEvents } from '../src/utils/events.ts';
import type { EventFrontmatter } from '../src/utils/events.ts';

const frontmatter = (date: string): EventFrontmatter => ({
  title: 'Cocina medieval',
  date,
  location: 'Salamanca',
  image: '/img/cocina.jpg',
  imageAlt: 'Cocina',
  summary: 'Taller de cocina histórica.',
});

test('toEvents takes the slug from the file name and parses the date', () => {
  const [event] = toEvents({ '/eventos/cocina-medieval.md': frontmatter('2035-05-01') });

  assert.equal(event.slug, 'cocina-medieval');
  assert.ok(event.date instanceof Date);
  assert.equal(event.date.toISOString(), '2035-05-01T00:00:00.000Z');
});

test('upcoming is ascending by date and past is descending', () => {
  const { upcoming, past } = splitByDate(
    toEvents({
      '/eventos/a.md': frontmatter('2035-05-01'),
      '/eventos/b.md': frontmatter('2036-06-01'),
      '/eventos/c.md': frontmatter('2020-05-01'),
      '/eventos/d.md': frontmatter('2019-05-01'),
    }),
  );

  assert.deepEqual(
    upcoming.map((e) => e.slug),
    ['a', 'b'],
  );
  assert.deepEqual(
    past.map((e) => e.slug),
    ['c', 'd'],
  );
});

test('every event lands in exactly one list', () => {
  const events = toEvents({
    '/eventos/past-one.md': frontmatter('2020-01-01'),
    '/eventos/future.md': frontmatter('2035-01-01'),
    '/eventos/past-two.md': frontmatter('2020-06-01'),
  });

  const { upcoming, past } = splitByDate(events);
  const slugs = [...upcoming, ...past].map((e) => e.slug);

  assert.equal(slugs.length, 3);
  assert.equal(new Set(slugs).size, 3);
  assert.deepEqual(new Set(slugs), new Set(['past-one', 'future', 'past-two']));
});
