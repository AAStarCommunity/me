// Google Translate renders "Huifeng" as 焦惠峰 / 焦慧峰 / 慧峰.
// The name is 焦会峰. Rewrite those forms after translation, including
// later mutations from the translate widget.
(function () {
  var pairs = [
    ["焦慧峰", "焦会峰"],
    ["焦惠峰", "焦会峰"],
    ["慧峰", "焦会峰"],
    ["惠峰", "焦会峰"],
  ];

  function fixString(value) {
    if (!value || value.indexOf("峰") === -1) return value;
    var out = value;
    for (var i = 0; i < pairs.length; i++) {
      if (out.indexOf(pairs[i][0]) !== -1) {
        out = out.split(pairs[i][0]).join(pairs[i][1]);
      }
    }
    return out;
  }

  function skip(node) {
    var el = node.nodeType === 1 ? node : node.parentElement;
    return !!(el && el.closest("script, style, .skiptranslate, #google_translate_element, .lang-switcher"));
  }

  function walk(root) {
    if (!root || skip(root)) return;
    if (root.nodeType === 3) {
      var next = fixString(root.nodeValue);
      if (next !== root.nodeValue) root.nodeValue = next;
      return;
    }
    var kids = root.childNodes;
    for (var i = 0; i < kids.length; i++) walk(kids[i]);
    if (root.nodeType === 1 && root.hasAttribute("alt")) {
      var alt = fixString(root.getAttribute("alt"));
      if (alt !== root.getAttribute("alt")) root.setAttribute("alt", alt);
    }
  }

  function fixAll() {
    if (document.body) walk(document.body);
    var title = fixString(document.title);
    if (title !== document.title) document.title = title;
  }

  var pending = false;
  var started = false;

  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(function () {
      pending = false;
      fixAll();
    });
  }

  function start() {
    if (started) return;
    started = true;
    fixAll();
    new MutationObserver(schedule).observe(document.documentElement, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["alt"],
    });
  }

  if (document.body) start();
  else document.addEventListener("DOMContentLoaded", start);
})();
