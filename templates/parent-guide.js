<script>
(function () {
  var root = document.getElementById("pgChecks");
  var key = (root && root.getAttribute("data-store")) || "tt-parent-guide";
  var saved = {};
  try { saved = JSON.parse(localStorage.getItem(key) || "{}") || {}; } catch (e) { saved = {}; }
  function boxes() { return root ? root.querySelectorAll("input[type=checkbox][id]") : []; }
  function write() {
    var next = {};
    boxes().forEach(function (box) { if (box.checked) next[box.id] = 1; });
    try { localStorage.setItem(key, JSON.stringify(next)); } catch (e) {}
  }
  boxes().forEach(function (box) {
    if (saved[box.id]) box.checked = true;
    box.addEventListener("change", write);
  });
  var clear = document.getElementById("pgClear");
  if (clear) clear.addEventListener("click", function () {
    boxes().forEach(function (box) { box.checked = false; });
    try { localStorage.removeItem(key); } catch (e) {}
  });

  var form = document.getElementById("parentMagnet");
  if (!form) return;
  var msg = document.getElementById("parentMagnetMsg");
  function say(text, ok) {
    if (!msg) return;
    msg.hidden = false;
    msg.className = ok ? "is-ok" : "is-err";
    msg.textContent = text;
  }
  form.addEventListener("submit", function (e) {
    if (!window.fetch || !window.URLSearchParams || !window.FormData) return;
    e.preventDefault();
    var name = (form.name.value || "").trim();
    var email = (form.email.value || "").trim();
    var level = (form.level.value || "").trim();
    var missing = [];
    if (!name) missing.push("name");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) missing.push("email");
    if (!level) missing.push("level");
    ["name", "email", "level"].forEach(function (k) {
      if (form[k]) form[k].style.borderColor = missing.indexOf(k) >= 0 ? "#d33" : "";
    });
    if (missing.length) {
      say("Please add your name, a valid email, and your child's level.", false);
      return;
    }
    var btn = form.querySelector("button[type=submit]");
    if (btn) btn.disabled = true;
    fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(new FormData(form)).toString()
    }).then(function (res) {
      if (!res.ok) throw new Error("save");
      say("Saved. Print or save this page as a PDF to keep the checklist. We'll email it too. You have not booked a tutor.", true);
      if (btn) btn.textContent = "Sent";
    }).catch(function () {
      if (btn) btn.disabled = false;
      say("We could not save that just now. You can still print this page, or WhatsApp +65 9388 8700.", false);
    });
  });
})();
</script>
