/* Contact card: the icon beside the email address copies the address to the clipboard and shows "Copied"
   for a moment (also announced to screen readers). The address itself is a normal mailto link. */
(function () {
  "use strict";
  var buttons = document.querySelectorAll(".cpanel__copy[data-copy]");
  if (!buttons.length) return;

  // Older browsers, or a page opened where the Clipboard API is blocked: copy through a hidden text field.
  function fallbackCopy(text) {
    var field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.cssText = "position:fixed;top:0;left:0;opacity:0;pointer-events:none";
    document.body.appendChild(field);
    field.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(field);
    return ok;
  }

  Array.prototype.forEach.call(buttons, function (button) {
    var tip = button.parentNode.querySelector(".cpanel__tip");
    var timer;
    function show(message) {
      if (!tip) return;
      clearTimeout(timer);
      tip.textContent = message;
      // next frame, so the bubble fades in from its hidden state
      requestAnimationFrame(function () { tip.classList.add("is-on"); });
      timer = setTimeout(function () {
        tip.classList.remove("is-on");
        timer = setTimeout(function () { tip.textContent = ""; }, 250);
      }, 1600);
    }
    button.addEventListener("click", function () {
      var text = button.getAttribute("data-copy");
      var done = function () { show("Copied"); };
      var failed = function () { show(fallbackCopy(text) ? "Copied" : "Couldn't copy"); };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, failed);
      else failed();
    });
  });
})();
