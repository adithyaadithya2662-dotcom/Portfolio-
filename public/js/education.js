/* Education page: jQuery coursework accordion */
$(function () {
  $('.accordion-trigger').on('click', function () {
    var $trigger = $(this);
    var $item = $trigger.closest('.accordion-item');
    var $panel = $item.find('.accordion-panel');
    var $indicator = $trigger.find('.accordion-indicator');
    var isOpen = $trigger.attr('aria-expanded') === 'true';

    // Close sibling panels for clean reading
    $('.accordion-item').not($item).each(function () {
      $(this).find('.accordion-trigger').attr('aria-expanded', 'false');
      $(this).find('.accordion-indicator').text('+');
      $(this).find('.accordion-panel').stop(true, true).slideUp(180);
    });

    if (isOpen) {
      $trigger.attr('aria-expanded', 'false');
      $indicator.text('+');
      $panel.stop(true, true).slideUp(180);
    } else {
      $trigger.attr('aria-expanded', 'true');
      $indicator.text('−');
      $panel.stop(true, true).slideDown(220);
    }
  });

  // Open current 5th semester coursework panel by default
  var $first = $('.accordion-item').first();
  if ($first.length) {
    $first.find('.accordion-trigger').attr('aria-expanded', 'true');
    $first.find('.accordion-indicator').text('−');
    $first.find('.accordion-panel').show();
  }
});
