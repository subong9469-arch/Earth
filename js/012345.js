
 $(function () {
  $(window).on('scroll', function () {
    if ($(window).scrollTop() > 0) {
      $('.aaaaa').addClass('scroll');
    } else {
      $('.aaaaa').removeClass('scroll');
    }
  });

  setTimeout(() => {
    document.querySelector('.taza h1').style.borderRight = 'none';
  }, 5000); 
  // 1s delay + 3s typing + (0.8s * 3 blinks) = 5.8초 후 선 제거

 })
