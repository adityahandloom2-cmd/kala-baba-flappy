const downloadBtn = document.getElementById("downloadBtn");
const shareBtn = document.getElementById("shareBtn");
const apkModal = document.getElementById("apkModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const toast = document.getElementById("toast");

function showToast(message) {
  toast.textContent = message;
  toast.classList.remove("hidden");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.add("hidden");
  }, 2800);
}

downloadBtn.addEventListener("click", () => {
  showToast("Downloading KalaBabaFlappy.apk (30.2 MB)...");
});

shareBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(window.location.href);
    showToast("Website link copied!");
  } catch {
    showToast("Link copy failed — copy URL from address bar.");
  }
});

closeModalBtn.addEventListener("click", () => {
  apkModal.classList.add("hidden");
});

apkModal.addEventListener("click", (event) => {
  if (event.target === apkModal) {
    apkModal.classList.add("hidden");
  }
});
