/* Skills page: Ordered computer science skills with jQuery animated progress bars */
$(function () {
  var SKILLS = [
    { name: 'HTML5 & Semantic Markup', category: 'Web Development', level: 'Strong', percent: 94, note: 'Accessible forms, document structure, SEO tags' },
    { name: 'CSS3 & Responsive Layouts', category: 'Web Development', level: 'Strong', percent: 90, note: 'Flexbox, Grid, media queries, print styles' },
    { name: 'C Programming', category: 'Programming', level: 'Strong', percent: 88, note: 'Pointers, memory management, file handling' },
    { name: 'JavaScript (ES6+)', category: 'Web Development', level: 'Strong', percent: 86, note: 'DOM manipulation, events, asynchronous patterns' },
    { name: 'SQL & Relational Databases', category: 'Data & Systems', level: 'Strong', percent: 84, note: 'Joins, normalization, schema design, MySQL' },
    { name: 'jQuery', category: 'Web Development', level: 'Strong', percent: 83, note: 'Selectors, animations, filtering, form validation' },
    { name: 'Data Structures & Algorithms', category: 'Core CS', level: 'Strong', percent: 82, note: 'Trees, graphs, sorting, complexity analysis' },
    { name: 'Java (OOP)', category: 'Programming', level: 'Intermediate', percent: 79, note: 'Classes, inheritance, collections, exceptions' },
    { name: 'Python', category: 'Programming', level: 'Intermediate', percent: 78, note: 'Scripting, problem solving, data processing' },
    { name: 'Operating Systems', category: 'Core CS', level: 'Intermediate', percent: 76, note: 'Scheduling, deadlocks, memory, Linux basics' },
    { name: 'Git & GitHub', category: 'Tools', level: 'Intermediate', percent: 75, note: 'Branching, pull requests, version history' },
    { name: 'Database Management Systems', category: 'Data & Systems', level: 'Intermediate', percent: 74, note: 'ER diagrams, transactions, indexing, ACID' },
    { name: 'Computer Networks', category: 'Core CS', level: 'Intermediate', percent: 72, note: 'OSI/TCP-IP layers, HTTP, routing, sockets' },
    { name: 'Object-Oriented Analysis & Design', category: 'Core CS', level: 'Intermediate', percent: 70, note: 'UML modeling, software architecture basics' },
    { name: 'Linux Command Line & Shell', category: 'Tools', level: 'Foundational', percent: 66, note: 'Bash commands, permissions, process control' },
    { name: 'C++ (STL Basics)', category: 'Programming', level: 'Foundational', percent: 62, note: 'Vectors, maps, standard algorithms' }
  ];

  var activeCategory = 'All';
  var sortMode = 'desc';
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function getFilteredAndSorted() {
    var list = SKILLS.filter(function (skill) {
      return activeCategory === 'All' || skill.category === activeCategory;
    });

    list.sort(function (a, b) {
      if (sortMode === 'desc') {
        return b.percent - a.percent || a.name.localeCompare(b.name);
      }
      if (sortMode === 'asc') {
        return a.percent - b.percent || a.name.localeCompare(b.name);
      }
      return a.name.localeCompare(b.name);
    });

    return list;
  }

  function updateMetrics(list) {
    var count = list.length;
    var sum = 0;
    var highest = 0;
    var categories = {};

    $.each(list, function (_, item) {
      sum += item.percent;
      if (item.percent > highest) {
        highest = item.percent;
      }
      categories[item.category] = true;
    });

    var avg = count ? Math.round(sum / count) : 0;

    $('#metric-total').text(count);
    $('#metric-average').text(avg + '%');
    $('#metric-highest').text(highest + '%');
    $('#metric-categories').text(Object.keys(categories).length);
  }

  function barTierClass(percent) {
    if (percent >= 80) {
      return '';
    }
    if (percent >= 70) {
      return 'is-intermediate';
    }
    return 'is-foundational';
  }

  function animateSkillBars() {
    $('.skill-row').each(function (idx) {
      var $row = $(this);
      var $fill = $row.find('.skill-fill');
      var $pct = $row.find('.skill-percent');
      var target = parseInt($fill.attr('data-percent'), 10) || 0;

      if (reducedMotion) {
        $fill.css('width', target + '%');
        $pct.text(target + '%');
        return;
      }

      $fill.stop(true).css('width', '0%');
      $pct.text('0%');

      var delay = Math.min(idx * 45, 500);
      setTimeout(function () {
        $fill.animate(
          { width: target + '%' },
          {
            duration: 680,
            easing: 'swing',
            step: function (now) {
              $pct.text(Math.round(now) + '%');
            },
            complete: function () {
              $pct.text(target + '%');
            }
          }
        );
      }, delay);
    });
  }

  function renderSkills() {
    var list = getFilteredAndSorted();
    var $container = $('#skills-list');
    $container.empty();
    updateMetrics(list);

    if (list.length === 0) {
      $container.append('<div class="empty-state">No skills found in this category.</div>');
      return;
    }

    $.each(list, function (index, skill) {
      var rankNum = String(index + 1).padStart(2, '0');
      var tierClass = barTierClass(skill.percent);

      var $row = $('<div>', { class: 'skill-row', role: 'listitem' });

      $row.append($('<div>', { class: 'skill-rank', text: rankNum }));

      var $info = $('<div>');
      $info.append($('<h3>', { class: 'skill-name', text: skill.name }));
      $info.append(
        $('<p>', { class: 'skill-meta' })
          .text(skill.category + ' · ' + skill.level + ' · ' + skill.note)
      );
      $row.append($info);

      var $trackWrap = $('<div>', { class: 'skill-track-wrap' });
      var $track = $('<div>', {
        class: 'skill-track',
        role: 'progressbar',
        'aria-label': skill.name + ' proficiency',
        'aria-valuemin': '0',
        'aria-valuemax': '100',
        'aria-valuenow': String(skill.percent)
      });
      var $fill = $('<div>', {
        class: 'skill-fill ' + tierClass,
        'data-percent': String(skill.percent)
      });
      $track.append($fill);
      $trackWrap.append($track);
      $row.append($trackWrap);

      $row.append($('<div>', { class: 'skill-percent', text: '0%' }));

      $container.append($row);
    });

    animateSkillBars();
  }

  // Interactive category filter buttons
  $('.filter-btn[data-category]').on('click', function () {
    $('.filter-btn[data-category]').removeClass('is-active').attr('aria-pressed', 'false');
    $(this).addClass('is-active').attr('aria-pressed', 'true');
    activeCategory = $(this).attr('data-category');
    renderSkills();
  });

  // Sort dropdown
  $('#skills-sort').on('change', function () {
    sortMode = $(this).val();
    renderSkills();
  });

  // Replay animation button
  $('#replay-animation').on('click', function () {
    animateSkillBars();
  });

  // Initial render & animation on page load
  renderSkills();
});
