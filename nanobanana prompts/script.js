function copyText(button) {
  // Find the text content relative to the button
  // Structure is now: .card-content > p.prompt + button
  const text = button.previousElementSibling.innerText;

  const temp = document.createElement("textarea");
  temp.value = text;
  document.body.appendChild(temp);
  temp.select();
  document.execCommand("copy");
  document.body.removeChild(temp);

  const toast = document.getElementById("toast");

  // Reset animation if already showing
  toast.classList.remove("show");

  // Trigger reflow to restart animation if needed (optional but good for rapid clicks)
  void toast.offsetWidth;

  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}