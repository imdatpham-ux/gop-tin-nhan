const MAX = 200;

// Mỗi ứng dụng giữ một mục: tin mới nhất và số tin chưa xem, mới nhất đứng đầu.
function addNotice(list, id, title, body) {
  const count = (list.find((n) => n.id === id)?.count ?? 0) + 1;
  const text = [title, body].filter((s) => typeof s === 'string' && s).join(': ').slice(0, MAX);
  return [{ id, count, text }, ...clearNotices(list, id)];
}

function clearNotices(list, id) {
  return list.filter((n) => n.id !== id);
}

module.exports = { addNotice, clearNotices };
