window.addEventListener("scroll", function () {
  const nav = document.getElementById("nabMenu");

  if (window.scrollY > 50) {
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }
});


const swiper = new Swiper('.swiper', {
  // Optional parameters
  direction: 'horizontal',
  loop: true,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  slidesPerView: 5,
  spaceBetween: 30,
  clickable: true,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  // And if we need scrollbar
  scrollbar: {
    el: '.swiper-scrollbar',
  },

  breakpoints: {
    320: {   // small devices
      slidesPerView: 1,
    },
    576: {   // tablet
      slidesPerView: 2,
    },
    768: {  // desktop
      slidesPerView: 3,
    },
    1200: {  // desktop
      slidesPerView: 5,
    }
  }
});

window.addEventListener("load", function () {
    const bars = document.querySelectorAll(".progressBar");

    bars.forEach(bar => {
        let value = 0;
        const target = bar.dataset.target;

        const interval = setInterval(() => {
            value++;
            bar.style.width = value + "%";

            if (value >= target) {
                clearInterval(interval);
            }
        }, 15);
    });
});