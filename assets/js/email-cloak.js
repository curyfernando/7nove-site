(function () {
    function decode(codes) {
        return codes
            .split(',')
            .map(function (c) { return String.fromCharCode(parseInt(c, 10)); })
            .join('');
    }

    document.addEventListener('DOMContentLoaded', function () {
        var links = document.querySelectorAll('.email-cloak[data-email-codes]');
        links.forEach(function (link) {
            var codes = link.getAttribute('data-email-codes');
            if (!codes || codes.indexOf('_') !== -1) {
                return;
            }
            var email = decode(codes);
            link.setAttribute('href', 'mailto:' + email);
            var textEl = link.querySelector('.email-cloak-text');
            if (textEl) {
                textEl.textContent = email;
            }
        });
    });
})();
