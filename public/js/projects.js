/* Projects page: jQuery filtering, search, and detail modal */
$(function () {
  var PROJECTS = [
    {
      id: 'academic-portal',
      title: 'RIT Student Academic Portal',
      category: 'Web Development',
      year: '2026',
      stack: 'HTML5 · CSS3 · JavaScript · jQuery',
      image: '/src/assets/images/project_campus_portal_1798001170866.jpg',
      summary: 'A multi-page course dashboard for tracking semester subjects, attendance targets, assignment deadlines, and internal assessment scores.',
      details: [
        'Built separate linked HTML pages for dashboard, timetable, notes, and internal marks rather than a single scrolling page.',
        'Implemented jQuery-powered live filtering for subjects and automatic attendance percentage alerts.',
        'Designed responsive card and table layouts that work smoothly on desktop monitors and mobile screens.'
      ]
    },
    {
      id: 'algo-visualizer',
      title: 'Sorting & Graph Algorithm Visualizer',
      category: 'Core CS',
      year: '2026',
      stack: 'JavaScript · jQuery · HTML5 · CSS3',
      image: '/src/assets/images/project_algorithm_viz_1798001171544.jpg',
      summary: 'Interactive browser tool demonstrating Bubble, Insertion, Merge, and Quick Sort step-by-step alongside basic BFS/DFS traversals.',
      details: [
        'Displays real-time comparison and swap counts using tabular numerals for clear complexity observation.',
        'Includes speed controls, array size slider, pause/resume toggle, and instant reset handled via jQuery.',
        'Helps 3rd–5th semester CSE peers visually inspect recursion trees and partition steps.'
      ]
    },
    {
      id: 'library-dbms',
      title: 'College Library DBMS Interface',
      category: 'Databases',
      year: '2025',
      stack: 'SQL · MySQL · HTML5 · CSS3',
      image: '/src/assets/images/project_library_dbms_1798001171805.jpg',
      summary: 'Relational database schema and web lookup console for book cataloging, student borrowing records, due dates, and fine calculation.',
      details: [
        'Normalized database design up to 3NF covering Books, Authors, Members, Issues, and Returns tables.',
        'Created SQL views and join queries for overdue notices, department-wise borrowing totals, and available copies.',
        'Built clean front-end search and issue/return validation workflows as part of DBMS coursework.'
      ]
    },
    {
      id: 'hassan-guide',
      title: 'Hassan District Heritage Guide',
      category: 'Web Development',
      year: '2025',
      stack: 'HTML5 · CSS3 · jQuery',
      image: null,
      accentLabel: 'Web Mini-Project',
      accentWord: 'Hassan Guide',
      summary: 'An informational multi-page site highlighting Belur, Halebidu, Shravanabelagola, and local travel routes around Hassan, Karnataka.',
      details: [
        'Organized into separate dedicated pages for history, architecture highlights, maps/directions, and gallery.',
        'Added jQuery lightbox preview and category tabs separating temples, viewpoints, and local food spots.',
        'Focused on accessible typography, fast image loading, and readable mobile navigation.'
      ]
    },
    {
      id: 'student-cli',
      title: 'Student Record Manager (C)',
      category: 'Core CS',
      year: '2024',
      stack: 'C · File Handling · Data Structures',
      image: null,
      accentLabel: 'Systems Project',
      accentWord: 'Record CLI',
      summary: 'Menu-driven terminal program written in C to add, search, sort, update, and persist student academic records using binary files.',
      details: [
        'Used structs, dynamic memory allocation, and file streams for persistent storage without an external database.',
        'Implemented binary search by USN and merge sort by SGPA for quick report generation.',
        'Validated edge cases including duplicate entries, missing files, and malformed numeric inputs.'
      ]
    },
    {
      id: 'expense-sql',
      title: 'Hostel Expense Tracker',
      category: 'Databases',
      year: '2025',
      stack: 'Python · SQL · HTML · CSS',
      image: null,
      accentLabel: 'Utility Tool',
      accentWord: 'Expense Log',
      summary: 'Lightweight monthly budget and shared expense tracker designed for hostel roommates to log mess bills and split utilities fairly.',
      details: [
        'Stores categorized transactions with timestamps and computes per-person settlement balances automatically.',
        'Exports monthly summaries into clean printable reports for easy group verification.',
        'Built as an applied Python and SQL exercise during 4th semester.'
      ]
    }
  ];

  var activeFilter = 'All';
  var searchQuery = '';

  function renderProjects() {
    var q = $.trim(searchQuery).toLowerCase();
    var filtered = PROJECTS.filter(function (p) {
      var matchCat = activeFilter === 'All' || p.category === activeFilter;
      var matchText = !q ||
        p.title.toLowerCase().indexOf(q) !== -1 ||
        p.summary.toLowerCase().indexOf(q) !== -1 ||
        p.stack.toLowerCase().indexOf(q) !== -1;
      return matchCat && matchText;
    });

    var $grid = $('#projects-grid');
    $grid.empty();
    $('#projects-count').text(filtered.length + (filtered.length === 1 ? ' project' : ' projects'));

    if (filtered.length === 0) {
      $grid.append('<div class="empty-state" style="grid-column: 1 / -1;">No projects match your current filter.</div>');
      return;
    }

    $.each(filtered, function (_, project) {
      var $card = $('<article>', { class: 'project-card' });

      var $thumb = $('<div>', { class: 'project-thumb' });
      if (project.image) {
        $thumb.append($('<img>', {
          src: project.image,
          alt: project.title,
          loading: 'lazy',
          referrerpolicy: 'no-referrer'
        }));
        $thumb.append($('<div>', { class: 'media-fallback-label', text: project.title }));
      } else {
        var $visual = $('<div>', { class: 'project-visual-card' });
        $visual.append($('<span>', { class: 'project-visual-label', text: project.accentLabel + ' · ' + project.year }));
        $visual.append($('<span>', { class: 'project-visual-word', text: project.accentWord }));
        $thumb.append($visual);
      }
      $card.append($thumb);

      var $body = $('<div>', { class: 'project-body' });
      $body.append($('<div>', { class: 'meta-line' }).text(project.category + ' · ' + project.year));
      $body.append($('<h3>', { class: 'project-title', text: project.title }));
      $body.append($('<p>', { class: 'project-desc', text: project.summary }));

      var $footer = $('<div>', { class: 'project-footer' });
      $footer.append($('<span>', { class: 'meta-line', text: project.stack.split(' · ').slice(0, 2).join(' · ') }));
      var $btn = $('<button>', {
        type: 'button',
        class: 'btn btn-outline btn-sm view-project-btn',
        'data-id': project.id,
        text: 'View details'
      });
      $footer.append($btn);

      $body.append($footer);
      $card.append($body);
      $grid.append($card);
    });
  }

  function openModal(projectId) {
    var project = null;
    $.each(PROJECTS, function (_, item) {
      if (item.id === projectId) {
        project = item;
      }
    });
    if (!project) {
      return;
    }

    $('#modal-title').text(project.title);
    $('#modal-meta').text(project.category + ' · ' + project.year + ' · ' + project.stack);
    $('#modal-summary').text(project.summary);

    var $list = $('#modal-highlights');
    $list.empty();
    $.each(project.details, function (_, point) {
      $list.append($('<li>', { text: point }));
    });

    $('#project-modal').fadeIn(160).css('display', 'flex').attr('aria-hidden', 'false');
    $('#modal-close').trigger('focus');
  }

  function closeModal() {
    $('#project-modal').fadeOut(140).attr('aria-hidden', 'true');
  }

  $('.filter-btn[data-project-filter]').on('click', function () {
    $('.filter-btn[data-project-filter]').removeClass('is-active').attr('aria-pressed', 'false');
    $(this).addClass('is-active').attr('aria-pressed', 'true');
    activeFilter = $(this).attr('data-project-filter');
    renderProjects();
  });

  $('#project-search').on('input', function () {
    searchQuery = $(this).val();
    renderProjects();
  });

  $(document).on('click', '.view-project-btn', function () {
    openModal($(this).attr('data-id'));
  });

  $('#modal-close').on('click', closeModal);

  $('#project-modal').on('click', function (e) {
    if (e.target === this) {
      closeModal();
    }
  });

  $(document).on('keydown', function (e) {
    if (e.key === 'Escape' && $('#project-modal').is(':visible')) {
      closeModal();
    }
  });

  renderProjects();
});
