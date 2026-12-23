/* Shared navigation, mobile drawer, scroll header, image fallback, and synced profile photo upload (jQuery) */
$(function () {
  var PHOTO_KEY = 'adithya_portfolio_photo';
  var currentPath = window.location.pathname.split('/').pop();
  if (!currentPath || currentPath === '') {
    currentPath = 'index.html';
  }

  // Highlight active navigation link across header and mobile drawer
  $('.nav-link, .mobile-nav-link').each(function () {
    var href = $(this).attr('href');
    if (href === currentPath) {
      $(this).addClass('is-active').attr('aria-current', 'page');
    } else {
      $(this).removeClass('is-active').removeAttr('aria-current');
    }
  });

  // Dynamic copyright year
  $('#current-year').text(new Date().getFullYear());

  // Mobile menu toggle
  var $toggle = $('.mobile-toggle');
  var $drawer = $('.mobile-drawer');

  $toggle.on('click', function () {
    var isOpen = $toggle.attr('aria-expanded') === 'true';
    $toggle.attr('aria-expanded', String(!isOpen));
    $drawer.stop(true, true).slideToggle(200);
  });

  $(window).on('resize', function () {
    if ($(window).width() > 768 && $drawer.is(':visible')) {
      $drawer.hide();
      $toggle.attr('aria-expanded', 'false');
    }
  });

  // Scroll-aware header shadow and back-to-top button
  var $header = $('.site-header');
  var $backToTop = $('#back-to-top');

  function handleScroll() {
    var top = $(window).scrollTop();
    $header.toggleClass('is-scrolled', top > 12);
    if ($backToTop.length) {
      if (top > 280) {
        $backToTop.fadeIn(160).css('display', 'inline-flex');
      } else {
        $backToTop.fadeOut(160);
      }
    }
  }

  $(window).on('scroll', handleScroll);
  handleScroll();

  $backToTop.on('click', function () {
    $('html, body').animate({ scrollTop: 0 }, 320);
  });

  // Zero-broken-image fallback
  $('img').not('.profile-photo-img').each(function () {
    var img = this;
    $(img).on('error', function () {
      $(img).closest('.media-frame, .hero-media, .project-thumb, .campus-banner, .about-media').addClass('is-broken');
    });
    if (img.complete && img.naturalWidth === 0) {
      $(img).trigger('error');
    }
  });

  // Profile photo upload, resize, save, and sync across all pages via localStorage
  var DEFAULT_PHOTO = '/src/assets/images/adithya_default_portrait_1798001855456.jpg';

  function applyPhoto(dataUrl) {
    var hasCustom = Boolean(dataUrl);
    var src = hasCustom ? dataUrl : DEFAULT_PHOTO;

    $('.profile-photo-img').each(function () {
      $(this).attr('src', src).addClass('is-visible');
    });

    $('.profile-photo-placeholder').addClass('is-hidden');
    $('.resume-photo-frame').removeClass('is-empty');
    $('[data-remove-photo]').toggle(hasCustom);
    $('[data-upload-photo]').each(function () {
      var filledLabel = $(this).attr('data-label-filled') || 'Change photo';
      $(this).text(filledLabel);
    });
  }

  function showPhotoStatus(message) {
    var $status = $('.photo-status');
    $status.text(message);
    if (message) {
      setTimeout(function () {
        if ($status.text() === message) {
          $status.text('');
        }
      }, 3200);
    }
  }

  try {
    applyPhoto(localStorage.getItem(PHOTO_KEY));
  } catch (err) {
    applyPhoto(null);
  }

  // Ensure a shared hidden file input exists if any upload button is on the page
  if ($('[data-upload-photo]').length && !$('#global-photo-input').length) {
    $('body').append(
      '<input type="file" id="global-photo-input" class="profile-photo-input" accept="image/*" aria-label="Choose your profile photo" />'
    );
  }

  $(document).on('click', '[data-upload-photo]', function () {
    $('#global-photo-input').trigger('click');
  });

  $(document).on('click', '[data-remove-photo]', function () {
    try {
      localStorage.removeItem(PHOTO_KEY);
    } catch (err) {
      // Ignore storage errors
    }
    applyPhoto(null);
    $('#global-photo-input').val('');
    showPhotoStatus('Photo removed.');
  });

  $(document).on('change', '#global-photo-input', function () {
    var file = this.files && this.files[0];
    if (!file) {
      return;
    }
    if (!file.type || file.type.indexOf('image/') !== 0) {
      showPhotoStatus('Please select a valid image file (JPG, PNG, or WebP).');
      return;
    }

    var reader = new FileReader();
    reader.onload = function (evt) {
      var rawUrl = evt.target.result;
      var tempImg = new Image();
      tempImg.onload = function () {
        var maxSide = 720;
        var width = tempImg.width;
        var height = tempImg.height;
        if (width > maxSide || height > maxSide) {
          if (width >= height) {
            height = Math.round((height * maxSide) / width);
            width = maxSide;
          } else {
            width = Math.round((width * maxSide) / height);
            height = maxSide;
          }
        }
        var canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        var ctx = canvas.getContext('2d');
        ctx.drawImage(tempImg, 0, 0, width, height);
        var compressed = canvas.toDataURL('image/jpeg', 0.86);

        try {
          localStorage.setItem(PHOTO_KEY, compressed);
          applyPhoto(compressed);
          showPhotoStatus('Photo saved and synced across all pages.');
        } catch (err) {
          applyPhoto(compressed);
          showPhotoStatus('Photo updated for this view (browser storage full).');
        }
      };
      tempImg.onerror = function () {
        showPhotoStatus('Could not load that image. Please try another file.');
      };
      tempImg.src = rawUrl;
    };
    reader.readAsDataURL(file);
  });
});
