document.addEventListener('DOMContentLoaded', () => {
  const btnNo = document.getElementById('btnNo');
  if (!btnNo) return;

  // Runaway No button - teleports to random position when cursor gets close or on click attempt
  const getRandomPosition = () => {
    const padding = 80;
    const halfW = Math.max(btnNo.offsetWidth || 100, 50) / 2;
    const halfH = Math.max(btnNo.offsetHeight || 50, 25) / 2;
    const minX = padding + halfW;
    const maxX = window.innerWidth - padding - halfW;
    const minY = padding + halfH;
    const maxY = window.innerHeight - padding - halfH;
    return {
      left: minX + Math.random() * Math.max(0, maxX - minX),
      top: minY + Math.random() * Math.max(0, maxY - minY)
    };
  };

  const teleportButton = () => {
    const pos = getRandomPosition();
    btnNo.style.left = pos.left + 'px';
    btnNo.style.top = pos.top + 'px';
  };

  const escapeButton = (e) => {
    const rect = btnNo.getBoundingClientRect();
    const btnCenterX = rect.left + rect.width / 2;
    const btnCenterY = rect.top + rect.height / 2;
    const mouseX = e.clientX;
    const mouseY = e.clientY;
    const distance = Math.hypot(mouseX - btnCenterX, mouseY - btnCenterY);

    // Teleport when cursor gets within 180px - much harder to catch
    if (distance < 180) {
      teleportButton();
    }
  };

  // Switch No button to fixed positioning so it can roam the entire screen
  btnNo.style.position = 'fixed';
  btnNo.style.transform = 'translate(-50%, -50%)';
  btnNo.style.transition = 'none';
  btnNo.style.zIndex = '1000';

  // Start at random position - already on the run!
  teleportButton();

  document.addEventListener('mousemove', escapeButton);

  // Teleport on click/mousedown attempt - instant escape when they try to click
  btnNo.addEventListener('mousedown', (e) => {
    e.preventDefault();
    teleportButton();
  });

  btnNo.addEventListener('click', (e) => {
    e.preventDefault();
    teleportButton();
  });

  // Touch for mobile - escape on touch
  btnNo.addEventListener('touchstart', (e) => {
    e.preventDefault();
    teleportButton();
  });
});
