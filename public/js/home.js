/* Home page: animate featured top skills bars with jQuery on load */
$(function () {
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  $('.preview-skill-item').each(function (idx) {
    var $item = $(this);
    var $fill = $item.find('.skill-fill');
    var $pct = $item.find('.preview-skill-pct');
    var target = parseInt($fill.attr('data-percent'), 10) || 0;

    if (reducedMotion) {
      $fill.css('width', target + '%');
      $pct.text(target + '%');
      return;
    }

    $fill.css('width', '0%');
    $pct.text('0%');

    setTimeout(function () {
      $fill.animate(
        { width: target + '%' },
        {
          duration: 720,
          easing: 'swing',
          step: function (now) {
            $pct.text(Math.round(now) + '%');
          },
          complete: function () {
            $pct.text(target + '%');
          }
        }
      );
    }, 120 + idx * 75);
  });
});
