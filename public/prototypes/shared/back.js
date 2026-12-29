// Adds a link back to the case study. Skipped inside the phone frame, where the page around it has one.
if (window.self === window.top) {
  const link = document.createElement('a');
  link.className = 'back-link';
  link.href = document.currentScript.dataset.back;
  link.textContent = '\u2190 Back to case study';
  document.body.append(link);
}
