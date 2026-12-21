/* Boss entries stay visible; long drop lists show a short preview with an explicit expand button. */
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('details.boss-drop-details').forEach(function (boss) {
    var summary = boss.querySelector(':scope > summary');
    var list = boss.querySelector(':scope > .boss-drop-list');
    if (!summary || !list) return;

    boss.open = true;
    var items = Array.from(list.children).filter(function (item) {
      return item.tagName === 'LI';
    });
    var count = items.length;
    var countLabel = summary.querySelector('.drop-count');
    if (countLabel) {
      countLabel.textContent = count ? '드롭 ' + count + '종' : '드롭 등록 대기';
    }

    // Clicking the boss row must not collapse the always-visible boss information.
    summary.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        event.stopPropagation();
        return;
      }
      event.preventDefault();
    });

    if (count <= 5) return;

    boss.classList.add('has-drop-preview');
    boss.classList.remove('drops-expanded');

    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'boss-drop-more';
    button.textContent = '자세히 보기 (' + count + '종 전체)';
    button.setAttribute('aria-expanded', 'false');
    button.addEventListener('click', function () {
      var expanded = boss.classList.toggle('drops-expanded');
      button.textContent = expanded ? '접기' : '자세히 보기 (' + count + '종 전체)';
      button.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    });
    list.insertAdjacentElement('afterend', button);
  });
});
