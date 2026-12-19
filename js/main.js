(function ($) {
    "use strict";

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner();

    // Reveal WOW elements on entry and reset them on exit so they replay
    // when scrolling in either direction.
    var wowBoxes = document.querySelectorAll('.wow');
    var lastScrollTop = window.pageYOffset || document.documentElement.scrollTop;
    var scrollDirection = 'down';
    var revealClasses = [
        'scroll-reveal-from-top',
        'scroll-reveal-from-bottom',
        'scroll-reveal-from-left',
        'scroll-reveal-from-right'
    ];

    window.addEventListener('scroll', function () {
        var currentScrollTop = window.pageYOffset || document.documentElement.scrollTop;
        if (currentScrollTop !== lastScrollTop) {
            scrollDirection = currentScrollTop < lastScrollTop ? 'up' : 'down';
            lastScrollTop = currentScrollTop;
        }
    }, { passive: true });

    if ('IntersectionObserver' in window) {
        var revealObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                var box = entry.target;
                if (entry.isIntersecting) {
                    box.style.visibility = 'visible';
                    box.classList.remove('animated');
                    revealClasses.forEach(function (className) {
                        box.classList.remove(className);
                    });

                    var boxIndex = Array.prototype.indexOf.call(wowBoxes, box);
                    var animationClass;
                    if (scrollDirection === 'up') {
                        animationClass = boxIndex % 2 === 0
                            ? 'scroll-reveal-from-top'
                            : 'scroll-reveal-from-right';
                    } else {
                        animationClass = boxIndex % 2 === 0
                            ? 'scroll-reveal-from-bottom'
                            : 'scroll-reveal-from-left';
                    }
                    box.classList.add(animationClass);
                    void box.offsetWidth;
                    box.classList.add('animated');
                } else {
                    box.classList.remove('animated');
                    revealClasses.forEach(function (className) {
                        box.classList.remove(className);
                    });
                    box.style.visibility = 'hidden';
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

        wowBoxes.forEach(function (box) {
            box.style.visibility = 'hidden';
            var delay = box.getAttribute('data-wow-delay');
            var duration = box.getAttribute('data-wow-duration');
            var iteration = box.getAttribute('data-wow-iteration');
            if (delay) box.style.animationDelay = delay;
            if (duration) box.style.animationDuration = duration;
            if (iteration) box.style.animationIterationCount = iteration;
            revealObserver.observe(box);
        });
    } else {
        wowBoxes.forEach(function (box) {
            box.style.visibility = 'visible';
            box.classList.add('animated');
        });
    }

    // Sticky Navbar
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.sticky-top').addClass('shadow-sm').css('top', '0px');
        } else {
            $('.sticky-top').removeClass('shadow-sm').css('top', '-100px');
        }
    });

    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({ scrollTop: 0 }, 1500, 'easeInOutExpo');
        return false;
    });

    // Countdown (only run if element & plugin exist)
    var siteCountDown = function () {
        var $countdown = $('#match-countdown');
        if ($countdown.length > 0 && typeof $countdown.countdown === "function") {
            $countdown.countdown('2045/01/01', function (event) {
                $(this).html(event.strftime(''
                    + '<div><span>%w</span> weeks </div>'
                    + '<div><span>%d</span> days </div>'
                    + '<div><span>%H</span> hr </div>'
                    + '<div><span>%M</span> min </div>'
                    + '<div><span>%S</span> sec</div>'));
            });
        }
    };
    siteCountDown();

})(jQuery);