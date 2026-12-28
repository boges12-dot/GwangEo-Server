/* Boss drop lists are shown in full immediately; no preview or expand button. */
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('details.boss-drop-details').forEach(function (boss) {
    var summary = boss.querySelector(':scope > summary');
    var list = boss.querySelector(':scope > .boss-drop-list');
    if (!summary || !list) return;

    boss.open = true;
    var count = Array.from(list.children).filter(function (item) {
      return item.tagName === 'LI';
    }).length;

    var countLabel = summary.querySelector('.drop-count');
    if (countLabel) {
      countLabel.textContent = count ? '드롭 ' + count + '종' : '드롭 등록 대기';
    }

    // Keep the full drop list open; clicking the boss heading must not collapse it.
    summary.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        event.stopPropagation();
        return;
      }
      event.preventDefault();
      boss.open = true;
    });
  });
});
