import $ from 'jquery';

require('../css/site.css');

require('@fortawesome/fontawesome-free/css/all.min.css');

require('magnific-popup/dist/magnific-popup.css');


import { Collapse, ScrollSpy } from 'bootstrap';

require('jquery.easing');
require('magnific-popup/dist/jquery.magnific-popup.js');


(function($) {
  "use strict"; // Start of use strict

  // Smooth scrolling using jQuery easing
  $('a.js-scroll-trigger[href*="#"]:not([href="#"])').click(function() {
    if (location.pathname.replace(/^\//, '') == this.pathname.replace(/^\//, '') && location.hostname == this.hostname) {
      var target = $(this.hash);
      target = target.length ? target : $('[name=' + this.hash.slice(1) + ']');
      if (target.length) {
        $('html, body').animate({
          scrollTop: (target.offset().top - 72)
        }, 1000, "easeInOutExpo");
        return false;
      }
    }
  });

  // Closes responsive menu when a scroll trigger link is clicked
  // (Bootstrap 5 no longer registers jQuery plugins, so its own API is used)
  $('.js-scroll-trigger').click(function() {
    document.querySelectorAll('.navbar-collapse.show').forEach(function(element) {
      Collapse.getOrCreateInstance(element).hide();
    });
  });

  // Activate scrollspy to add active class to navbar items on scroll
  if (document.querySelector('#mainNav')) {
    new ScrollSpy(document.body, {
      target: '#mainNav',
      rootMargin: '-75px 0px -25%'
    });
  }

  // Collapse Navbar
  var navbarCollapse = function() {
    if ($("#mainNav").offset().top > 100) {
      $("#mainNav").addClass("navbar-scrolled");
    } else {
      $("#mainNav").removeClass("navbar-scrolled");
    }
  };
  // Collapse now if page is not at top
  navbarCollapse();
  // Collapse the navbar when page is scrolled
  $(window).scroll(navbarCollapse);

})(jQuery); // End of use strict
