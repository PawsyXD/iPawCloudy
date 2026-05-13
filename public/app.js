const form = document.getElementById('serverForm');
const statusEl = document.getElementById('status');
const submitBtn = document.getElementById('submitBtn');
const modsUseSelect = document.getElementById('modsPluginsUse');
const modsDetailWrap = document.getElementById('modsPluginsDetailWrap');

function toggleModsDetail() {
  const shouldShow = modsUseSelect.value === 'Sí';
  modsDetailWrap.classList.toggle('hidden', !shouldShow);
}

modsUseSelect.addEventListener('change', toggleModsDetail);
toggleModsDetail();

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  statusEl.textContent = '';

  const formData = new FormData(form);
  const payload = Object.fromEntries(formData.entries());

  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending...';

  try {
    const response = await fetch('/api/request', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'Error enviando solicitud.');
    }

    statusEl.style.color = '#2dd4bf';
    statusEl.textContent = result.message;
    form.reset();
    toggleModsDetail();
  } catch (error) {
    statusEl.style.color = '#fb7185';
    statusEl.textContent = error.message;
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Create My Server';
  }
});
