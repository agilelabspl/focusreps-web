// Press kit: copy-to-clipboard buttons and the email button.
(function () {
  document.addEventListener('click', function (e) {
    var copy = e.target.closest('[data-copy]');
    if (copy) {
      var text = Array.prototype.map.call(
        document.querySelectorAll(copy.getAttribute('data-copy')),
        function (n) { return n.textContent.trim(); }
      ).join('\n\n');
      var label = copy.getAttribute('data-label') || copy.textContent;
      copy.setAttribute('data-label', label);
      var done = function (msg) {
        copy.textContent = msg;
        setTimeout(function () { copy.textContent = label; }, 2000);
      };
      if (!navigator.clipboard) { done('Select the text to copy'); return; }
      navigator.clipboard.writeText(text).then(
        function () { done('Copied'); },
        function () { done('Select the text to copy'); }
      );
      return;
    }
    var mail = e.target.closest('[data-mail-user]');
    if (mail) {
      // The address is assembled on click so it never appears in the HTML.
      window.location.href = 'mailto:' + mail.getAttribute('data-mail-user') + '@' +
        mail.getAttribute('data-mail-host') + '?subject=' + encodeURIComponent('FocusReps press');
    }
  });
})();
