/* Floating buttons: "Say hello" shows between the hero and the contact section. The homepage's project button
   shows from the end of the About section (its bottom edge past mid-screen) to the contact section. */
(() => {
  "use strict";
  var hello = document.querySelector(`.float-cta:not(.float-cta--project)`),
    project = document.querySelector(`.float-cta--project`),
    hero = document.getElementById(`top`),
    about = document.getElementById(`about`),
    contact = document.getElementById(`connect`),
    pastHero = !hero,
    pastAbout = !1,
    atContact = !1,
    update = () => {
      hello.dataset.visible = String(pastHero && !atContact);
      project && (project.dataset.visible = String(pastAbout && !atContact));
    };
  (hero &&
    new IntersectionObserver(([entry]) => {
      ((pastHero = !entry.isIntersecting), update());
    }).observe(hero),
    contact &&
      new IntersectionObserver(
        ([entry]) => {
          ((atContact = entry.isIntersecting), update());
        },
        { rootMargin: `0px 0px -10% 0px` },
      ).observe(contact),
    update());
  /* Read on scroll rather than observed, so that a jump straight past About (a #writing link) still counts. */
  if (project && about) {
    var queued = !1,
      check = () => {
        ((queued = !1), (pastAbout = about.getBoundingClientRect().bottom <= window.innerHeight * 0.5), update());
      },
      queue = () => {
        queued || ((queued = !0), requestAnimationFrame(check));
      };
    (window.addEventListener(`scroll`, queue, { passive: !0 }), window.addEventListener(`resize`, queue), check());
  }
})();
