/* 보스 행을 누르면 드랍 목록을 접고 펼치며, 펼친 상태에서는 처음 5개만 미리 표시합니다. */
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('details.boss-drop-details').forEach(function (boss) {
    var summary = boss.querySelector(':scope > summary');
    var list = boss.querySelector(':scope > .boss-drop-list');
    if (!summary || !list) return;

    // 기본 상태: 보스 이름/이미지만 보이고 드랍 목록은 접혀 있습니다.
    boss.open = false;

    var items = Array.from(list.children).filter(function (item) {
      return item.tagName === 'LI';
    });
    var count = items.length;
    var countLabel = summary.querySelector('.drop-count');

    if (countLabel) {
      countLabel.textContent = count ? '드롭 ' + count + '종 · 눌러서 보기' : '드롭 등록 대기';
    }

    // 보스 이름 안의 링크는 링크 동작을 유지하고, 보스 펼침 동작과 분리합니다.
    summary.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        event.stopPropagation();
      }
    });

    if (count <= 5) return;

    boss.classList.add('has-drop-preview');
    boss.classList.remove('drops-expanded');

    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'boss-drop-more';
    button.textContent = '더보기 +' ;
    button.setAttribute('aria-expanded', 'false');
    button.addEventListener('click', function (event) {
      event.preventDefault();
      event.stopPropagation();
      var expanded = boss.classList.toggle('drops-expanded');
      button.textContent = expanded ? '접기 −' : '더보기 +';
      button.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    });
    list.insertAdjacentElement('afterend', button);

    boss.addEventListener('toggle', function () {
      if (!boss.open) {
        boss.classList.remove('drops-expanded');
        button.textContent = '더보기 +';
        button.setAttribute('aria-expanded', 'false');
      }
    });
  });
});
