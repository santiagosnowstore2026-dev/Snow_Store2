// Cambiar estilo del banner en index
function cambiarTema() {
  const banner = document.querySelector(".banner");
  if (banner) {
    banner.style.background =
      "linear-gradient(rgba(212,175,55,0.4), rgba(0,0,0,0.7))";
    banner.style.transition = "1s";
  }
}

// Confirmación al hacer clic en productos del catálogo
const productos = document.querySelectorAll(".producto");

productos.forEach(producto => {
  producto.addEventListener("click", () => {
    const nombreZapato = producto.querySelector("h3").textContent;
    const confirmar = confirm(`¿Estás segur@ de que quieres este producto?\n${nombreZapato}`);

    if (confirmar) {
      const numero = "529615819811"; // tu número con código de país
      const mensaje = `Sí estoy interesad@ en el calzado ${nombreZapato}`;
      const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
      window.location.href = url;
    }
  });
});
