document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".solucion").forEach(function (wrap) {
    var btn = wrap.querySelector(".solucion-btn");
    var form = wrap.querySelector(".solucion-form");
    var input = wrap.querySelector(".solucion-input");
    var check = wrap.querySelector(".solucion-check");
    var error = wrap.querySelector(".solucion-error");
    var contenido = wrap.querySelector(".solucion-contenido");
    var codigo = (wrap.dataset.codigo || "").trim().toLowerCase();

    btn.addEventListener("click", function () {
      btn.hidden = true;
      form.hidden = false;
      input.focus();
    });

    function comprobar() {
      if (input.value.trim().toLowerCase() === codigo) {
        contenido.hidden = false;
        form.hidden = true;
        error.hidden = true;
      } else {
        error.hidden = false;
      }
    }

    check.addEventListener("click", comprobar);
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") comprobar();
    });
  });
});
