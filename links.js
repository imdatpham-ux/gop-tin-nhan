function parse(url) {
  try { return new URL(url); } catch { return null; }
}

function isInternal(url, hosts) {
  const u = parse(url);
  return u?.protocol === 'https:' && hosts.some((h) => u.hostname === h || u.hostname.endsWith('.' + h));
}

// Chỉ giao liên kết web cho hệ điều hành, tránh trang web gọi file: hay giao thức lạ.
function isWeb(url) {
  return ['http:', 'https:'].includes(parse(url)?.protocol);
}

module.exports = { isInternal, isWeb };
