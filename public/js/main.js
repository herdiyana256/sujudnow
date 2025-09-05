(function ($) {
    "use strict";

    // Function to hide the spinner
    var hideSpinner = function () {
        setTimeout(function () {
            var $spinner = $('#spinner');
            if ($spinner.length > 0) {
                $spinner.removeClass('show').addClass('hide');
            }
        }, 300); // Increased timeout to ensure spinner hides correctly
    };

    hideSpinner();

    // Initiate WOW.js for animations
    if (typeof WOW === 'function') {
        new WOW().init();
    }

    // Debounced scroll handler
    var debounce = function (func, wait) {
        var timeout;
        return function () {
            var context = this, args = arguments;
            clearTimeout(timeout);
            timeout = setTimeout(function () {
                func.apply(context, args);
            }, wait);
        };
    };

    // Fixed Navbar
    $(window).on('scroll', debounce(function () {
        var $navbar = $('.fixed-top');
        if ($(window).width() < 992) {
            if ($(this).scrollTop() > 45) {
                $navbar.addClass('bg-white shadow');
            } else {
                $navbar.removeClass('bg-white shadow');
            }
        } else {
            if ($(this).scrollTop() > 45) {
                $navbar.addClass('bg-white shadow').css('top', -45);
            } else {
                $navbar.removeClass('bg-white shadow').css('top', 0);
            }
        }
    }, 100)); // Debounce with 100ms delay

    // Back to top button
    $(window).on('scroll', debounce(function () {
        if ($(this).scrollTop() > 300) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    }, 100)); // Debounce with 100ms delay

    $('.back-to-top').on('click', function () {
        $('html, body').animate({ scrollTop: 0 }, 1500, 'easeInOutExpo');
        return false;
    });

    // Testimonial carousel
    if ($('.testimonial-carousel').length) {
        $(".testimonial-carousel").owlCarousel({
            autoplay: true,
            smartSpeed: 1500,
            dots: false,
            loop: true,
            margin: 25,
            nav: true,
            navText: [
                '<i class="bi bi-arrow-left"></i>',
                '<i class="bi bi-arrow-right"></i>'
            ],
            responsive: {
                0: {
                    items: 1
                },
                768: {
                    items: 1
                },
                992: {
                    items: 2
                },
                1200: {
                    items: 3
                }
            }
        });
    }

})(jQuery);
