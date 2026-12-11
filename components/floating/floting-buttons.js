document.addEventListener("DOMContentLoaded", function () {
  const html = `
  <div class="floating-buttons">
    <a class="float-btn telegram" href="https://t.me/username" target="_blank" rel="noopener" aria-label="Chat on Telegram">
      <span>Telegram</span>
      <svg viewBox="0 0 24 24">
        <line x1="22" y1="2" x2="11" y2="13"/>
        <polygon points="22 2 15 22 11 13 2 9 22 2"/>
      </svg>
    </a>
    <a class="float-btn whatsapp" href="https://wa.me/919601716199" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
      <span>WhatsApp</span>
      <svg viewBox="0 0 24 24">
        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.4A10 10 0 1 0 12 2z"/>
        <g transform="translate(6.5 6.5) scale(0.45)">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>
        </g>
      </svg>
    </a>
  </div>`;
  document.body.insertAdjacentHTML("beforeend", html);
});