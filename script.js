const shareButton = document.querySelector("#shareButton");
const toast = document.querySelector("#toast");
const year = document.querySelector("#year");
const reelSection = document.querySelector("#reelSection");
const reelLink = document.querySelector("#reelLink");

year.textContent = new Date().getFullYear();

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timeoutId);
  showToast.timeoutId = window.setTimeout(() => {
    toast.classList.remove("show");
  }, 2400);
}

shareButton.addEventListener("click", async () => {
  const shareData = {
    title: document.title,
    text: "Conoce las redes, investigaciones y contenidos de Silvana Zapata-Bedoya.",
    url: window.location.href,
  };

  try {
    if (navigator.share) {
      await navigator.share(shareData);
      return;
    }

    await navigator.clipboard.writeText(window.location.href);
    showToast("Enlace copiado al portapapeles");
  } catch (error) {
    if (error.name !== "AbortError") {
      showToast("No fue posible compartir el enlace");
    }
  }
});

// La sección del reel permanece oculta hasta que agregues una URL
// en el atributo data-reel-url del elemento #reelSection en index.html.
const reelUrl = reelSection.dataset.reelUrl.trim();

if (reelUrl) {
  reelLink.href = reelUrl;
  reelSection.hidden = false;
}
