(() => {
  const file = new URL('data/leetcode.json', document.baseURI);
  const profileUrl = 'https://leetcode.com/u/NdOY6P9yIc/';
  const solved = document.querySelector('#leetcode-solved');
  const streak = document.querySelector('#leetcode-streak');
  const activeDays = document.querySelector('#leetcode-active-days');
  const updated = document.querySelector('#leetcode-updated');
  const calendar = document.querySelector('#leetcode-calendar');
  const status = document.querySelector('#leetcode-status');
  if (!solved || !streak || !activeDays || !updated || !calendar || !status) return;

  const dateKey = date => date.toISOString().slice(0, 10);
  const formatDate = date => date.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });

  const renderCalendar = activity => {
    const counts = new Map(Object.entries(activity).map(([timestamp, count]) => [
      dateKey(new Date(Number(timestamp) * 1000)),
      count,
    ]));
    const end = new Date();
    end.setUTCHours(0, 0, 0, 0);
    const start = new Date(end);
    start.setUTCDate(start.getUTCDate() - 364);
    start.setUTCDate(start.getUTCDate() - start.getUTCDay());

    const fragment = document.createDocumentFragment();
    for (const date = new Date(start); date <= end; date.setUTCDate(date.getUTCDate() + 1)) {
      const count = counts.get(dateKey(date)) || 0;
      const cell = document.createElement('span');
      const level = count === 0 ? 0 : count < 3 ? 1 : count < 6 ? 2 : count < 10 ? 3 : 4;
      cell.className = 'leetcode-day';
      cell.dataset.level = String(level);
      cell.title = `${formatDate(date)}: ${count} submission${count === 1 ? '' : 's'}`;
      cell.setAttribute('aria-label', cell.title);
      fragment.append(cell);
    }
    calendar.replaceChildren(fragment);
  };

  fetch(file)
    .then(response => {
      if (!response.ok) throw new Error(`Activity snapshot returned HTTP ${response.status}`);
      return response.json();
    })
    .then(data => {
      if (!data || data.username !== 'NdOY6P9yIc' || !data.submissionCalendar || typeof data.submissionCalendar !== 'object') {
        throw new Error('Activity snapshot has an unexpected format');
      }
      solved.textContent = Number(data.totalSolved).toLocaleString();
      streak.textContent = `${Number(data.streak).toLocaleString()} day${data.streak === 1 ? '' : 's'}`;
      activeDays.textContent = Number(data.totalActiveDays).toLocaleString();
      renderCalendar(data.submissionCalendar);
      updated.textContent = `Updated ${formatDate(new Date(data.updatedAt))}`;
      status.textContent = 'Activity refreshes daily from the public LeetCode profile.';
    })
    .catch(error => {
      console.error('Unable to load LeetCode activity:', error);
      updated.textContent = 'Latest activity is temporarily unavailable.';
      status.textContent = 'See the live profile for current stats and submissions.';
      const link = document.createElement('a');
      link.href = profileUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = 'Open LeetCode profile';
      status.append(' ', link);
    });
})();
