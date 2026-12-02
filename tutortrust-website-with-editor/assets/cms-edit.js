/* Shows an "Edit this page" button, only in a browser that is signed in to /admin/ (the website editor). */
(function () {
  try {
    if (!localStorage.getItem("decap-cms-user")) return;
    var m = document.querySelector('meta[name="cms-entry"]');
    var a = document.createElement("a");
    a.href = "/admin/" + (m ? "#/" + m.content : "");
    a.textContent = "\u270E Edit this page";
    a.setAttribute("style", "position:fixed;left:18px;bottom:92px;z-index:9999;background:#f2b705;color:#141b2d;font:700 15px/1 'Plus Jakarta Sans',system-ui,sans-serif;padding:13px 18px;border-radius:999px;box-shadow:0 8px 24px rgba(0,0,0,.25);text-decoration:none");
    document.body.appendChild(a);
  } catch (e) {}
})();
