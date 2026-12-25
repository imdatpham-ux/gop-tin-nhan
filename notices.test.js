const test = require('node:test');
const assert = require('node:assert');
const { addNotice, clearNotices } = require('./notices');

test('gộp theo ứng dụng, mới nhất đứng đầu', () => {
  let list = addNotice([], 'zalo', 'Lan', 'chào');
  list = addNotice(list, 'lark', 'Họp', '');
  list = addNotice(list, 'zalo', 'Lan', 'alo');
  assert.deepStrictEqual(list, [
    { id: 'zalo', count: 2, text: 'Lan: alo' },
    { id: 'lark', count: 1, text: 'Họp' },
  ]);
  assert.deepStrictEqual(clearNotices(list, 'zalo').map((n) => n.id), ['lark']);
});

test('chịu được dữ liệu lạ từ trang web', () => {
  assert.strictEqual(addNotice([], 'zalo', { a: 1 }, null)[0].text, '');
  assert.strictEqual(addNotice([], 'zalo', 'x'.repeat(5000), '')[0].text.length, 200);
});
