import sharp from 'sharp';
import { resize } from '../src/resize/resize-image';
import { startsWithArray } from '../src/resize/util';

it('keeps small originals at their original size', async () => {
  const output = await resize(`${__dirname}/test-image.png`, '300x300');
  const meta = await sharp(output).metadata();
  expect([meta.width, meta.height, meta.format]).toEqual([100, 100, 'png']);
});
it('fits a large portrait inside the original 300px thumbnail bounds', async () => {
  const original = await sharp({ create: { width: 500, height: 1000, channels: 3, background: 'green' } }).jpeg().toBuffer();
  const output = await resize(original, '300x300');
  const meta = await sharp(output).metadata();
  expect([meta.width, meta.height, meta.format]).toEqual([150, 300, 'jpeg']);
});
it('keeps GIF frames when resizing animated originals', async () => {
  const original = `${__dirname}/test-image.gif`;
  const before = await sharp(original, { animated: true }).metadata();
  const output = await resize(original, '75x75');
  const after = await sharp(output, { animated: true }).metadata();
  expect(after.pages).toBe(before.pages);
  expect(after.format).toBe('gif');
});
it.each([
  ['/plantrack/users/example/attachments', true],
  ['/plantrack/users/example/attachments/thumbnails', true],
  ['/plantrack/archive/2026-12-04', false],
  ['/plantrack/storage/source/123/users/example/attachments', false],
  ['/list-grouper/users/example/attachments', false],
  ['/users/example/attachments', false],
  ['/plantrack/users/example/attachments-other', false],
])('restricts resizing to working Plantrack attachments: %s', (path, expected) => {
  expect(startsWithArray(['/plantrack/users/*/attachments'], path as string)).toBe(expected);
});
