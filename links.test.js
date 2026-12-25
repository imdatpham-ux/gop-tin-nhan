const test = require('node:test');
const assert = require('node:assert');
const { isInternal, isWeb } = require('./links');
const apps = require('./apps');

test('chỉ nhận đúng tên miền của ứng dụng', () => {
  assert.ok(isInternal('https://zalo.me/x', ['zalo.me']));
  assert.ok(isInternal('https://chat.zalo.me/', ['zalo.me']));
  for (const url of ['https://evilzalo.me/', 'https://zalo.me.evil.com/', 'http://zalo.me/', 'https://zalo.me@evil.com/', 'about:blank', '']) {
    assert.ok(!isInternal(url, ['zalo.me']), url);
  }
});

test('chỉ mở liên kết web ra ngoài', () => {
  assert.ok(isWeb('https://example.com'));
  for (const url of ['file:///C:/Windows/', 'javascript:alert(1)', 'ms-settings:', 'hỏng']) assert.ok(!isWeb(url), url);
});

test('danh sách ứng dụng hợp lệ', () => {
  assert.strictEqual(new Set(apps.map((a) => a.id)).size, apps.length);
  for (const a of apps) assert.ok(isInternal(a.url, a.hosts), a.id);
});
