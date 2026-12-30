// berimOt website interactions. No simulated connection, synchronization, or colour cycling.

(() => {
  const menuToggle = document.getElementById('menuToggle');
  const headerActions = document.getElementById('headerActions');
  const yearEl = document.getElementById('year');

  function setMenu(open) {
    if (!menuToggle || !headerActions) return;
    headerActions.classList.toggle('open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
  }

  if (menuToggle && headerActions) {
    menuToggle.addEventListener('click', () => {
      setMenu(!headerActions.classList.contains('open'));
    });
    headerActions.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenu(false));
    });
  }

  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Official download URLs can be added here when available.
  const DOWNLOAD_URLS = { windows: '#downloads', macos: '#downloads' };
  document.querySelectorAll('[data-download]').forEach((link) => {
    link.href = DOWNLOAD_URLS[link.dataset.download] || '#downloads';
  });
})();


// Customer Support form: prepare an email in the visitor's own email application.
document.addEventListener("DOMContentLoaded", () => {
  const supportForm = document.getElementById("supportForm");
  if (!supportForm) return;

  supportForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!supportForm.reportValidity()) return;

    const formData = new FormData(supportForm);
    const name = String(formData.get("name") || "").trim();
    const replyEmail = String(formData.get("replyEmail") || "").trim();
    const topic = String(formData.get("topic") || "General support").trim();
    const message = String(formData.get("message") || "").trim();

    const subject = `[Berimot Support] ${topic}`;
    const body = [
      `Name: ${name}`,
      `Reply email: ${replyEmail}`,
      `Topic: ${topic}`,
      "",
      "Message:",
      message
    ].join("\\n");

    const mailto = "mailto:snoopyjhnte@gmail.com"
      + "?subject=" + encodeURIComponent(subject)
      + "&body=" + encodeURIComponent(body);

    window.location.href = mailto;
  });
});
