(() => {
  const form = document.querySelector("#inquiry");
  const draft = document.querySelector("#draft");
  const message = document.querySelector("#message");
  const feedback = document.querySelector("#feedback");
  const compose = document.querySelector("#compose");
  const email = document.querySelector("#email").href;
  const equipment = form.elements.namedItem("Equipment");
  const selection = new URLSearchParams(location.hash.slice(1)).get("gear");

  if (selection && !equipment.value) {
    equipment.value = selection.slice(0, equipment.maxLength);
  }

  form.addEventListener("input", (event) => {
    event.target.setCustomValidity("");
    draft.hidden = true;
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const lines = [];
    for (const [label, value] of new FormData(form)) {
      const field = form.elements.namedItem(label);
      if (field.required && !value.trim()) {
        field.setCustomValidity("Please enter a value.");
        field.reportValidity();
        return;
      }
      if (value.trim()) lines.push(label + ": " + value.trim());
    }
    const body = ["Hi James,", "", ...lines].join("\n");
    const subject = "Production inquiry / " + form.elements.namedItem("Project type").value;
    const url = email + "?subject=" + encodeURIComponent(subject)
      + "&body=" + encodeURIComponent(body.replaceAll("\n", "\r\n"));

    message.value = body;
    compose.hidden = url.length > 1800;
    if (compose.hidden) compose.removeAttribute("href");
    else compose.href = url;
    feedback.textContent = compose.hidden ? "For this longer message, copy the draft into a new email." : "";
    draft.hidden = false;
    document.querySelector("#draft-title").focus();
  });

  document.querySelector("#copy").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(message.value);
      feedback.textContent = "Draft copied. Paste it into your email app.";
    } catch {
      message.focus();
      message.select();
      feedback.textContent = "Use your device’s Copy command on the selected text.";
    }
  });

  form.hidden = false;
})();
