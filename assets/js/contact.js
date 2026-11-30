(function () {
  const form = document.querySelector("#contact-form");
  if (!form) return;
  const status = document.querySelector("#form-status");
  const mailto = document.querySelector("#email-app-link");
  const data = window.PORTFOLIO_DATA;
  const endpoint = form.dataset.endpoint || "";

  mailto.href = `mailto:${data.personal.email}`;
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      status.textContent = "Please complete all required fields with a valid email address.";
      status.className = "form-status error";
      form.reportValidity();
      return;
    }
    if (!endpoint) {
      const formData = new FormData(form);
      const subject = encodeURIComponent(formData.get("subject"));
      const body = encodeURIComponent(
        `Hello Jonathan,\n\n${formData.get("message")}\n\nFrom: ${formData.get("name")}\nEmail: ${formData.get("email")}`
      );
      status.textContent = "Opening your email app with this message...";
      status.className = "form-status success";
      window.location.href = `mailto:${data.personal.email}?subject=${subject}&body=${body}`;
      return;
    }
    const submit = form.querySelector("[type='submit']");
    submit.disabled = true;
    submit.innerHTML = '<span class="spinner"></span> Sending...';
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: new FormData(form),
        headers: {Accept: "application/json"}
      });
      if (!response.ok) throw new Error("Submission failed");
      form.reset();
      status.textContent = "Your message was sent successfully.";
      status.className = "form-status success";
    } catch (error) {
      status.textContent = "Your message could not be sent. Please try the email application option.";
      status.className = "form-status error";
    } finally {
      submit.disabled = false;
      submit.innerHTML = '<i data-lucide="send"></i><span>Send Message</span>';
      if (window.lucide) lucide.createIcons();
    }
  });
})();
