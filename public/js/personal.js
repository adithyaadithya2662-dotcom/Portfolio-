/* Personal Details page: jQuery form validation and copy helpers */
$(function () {
  // Copy-to-clipboard button feedback
  $('.copy-btn').on('click', function () {
    var $btn = $(this);
    var text = $btn.attr('data-copy');
    var original = $btn.text();

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        $btn.text('Copied');
        setTimeout(function () {
          $btn.text(original);
        }, 1600);
      });
    } else {
      var $temp = $('<textarea>').val(text).appendTo('body').select();
      document.execCommand('copy');
      $temp.remove();
      $btn.text('Copied');
      setTimeout(function () {
        $btn.text(original);
      }, 1600);
    }
  });

  // Client-side contact form validation using jQuery
  function setFieldError($input, $error, message) {
    if (message) {
      $input.addClass('is-invalid').attr('aria-invalid', 'true');
      $error.text(message).slideDown(140);
      return false;
    }
    $input.removeClass('is-invalid').attr('aria-invalid', 'false');
    $error.text('').hide();
    return true;
  }

  $('#contact-form').on('submit', function (e) {
    e.preventDefault();

    var $name = $('#sender-name');
    var $email = $('#sender-email');
    var $subject = $('#sender-subject');
    var $message = $('#sender-message');

    var nameVal = $.trim($name.val());
    var emailVal = $.trim($email.val());
    var subjectVal = $.trim($subject.val());
    var messageVal = $.trim($message.val());
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    var okName = setFieldError(
      $name,
      $('#error-name'),
      nameVal.length < 2 ? 'Please enter your full name (at least 2 characters).' : ''
    );
    var okEmail = setFieldError(
      $email,
      $('#error-email'),
      !emailPattern.test(emailVal) ? 'Please enter a valid email address.' : ''
    );
    var okSubject = setFieldError(
      $subject,
      $('#error-subject'),
      subjectVal.length < 3 ? 'Please enter a brief subject line.' : ''
    );
    var okMessage = setFieldError(
      $message,
      $('#error-message'),
      messageVal.length < 10 ? 'Please write at least 10 characters in your message.' : ''
    );

    if (okName && okEmail && okSubject && okMessage) {
      $('#form-status')
        .removeClass('is-error')
        .addClass('is-success')
        .text('Thank you, ' + nameVal + '. Your message has been validated and prepared for Adithya.')
        .fadeIn(180);
      this.reset();
    } else {
      $('#form-status').hide();
    }
  });

  // Clear error state as the user types
  $('#contact-form .form-input, #contact-form .form-textarea').on('input', function () {
    $(this).removeClass('is-invalid').attr('aria-invalid', 'false');
    $(this).closest('.form-field').find('.field-error').hide();
  });
});
