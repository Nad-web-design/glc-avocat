// Indique que JavaScript est actif (active l'animation de l'accordéon)
document.documentElement.classList.add('js');

(function () {
  var triggers = document.querySelectorAll('.acc-trigger');

  function setOpen(trigger, open) {
    var panel = document.getElementById(trigger.getAttribute('aria-controls'));
    trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (panel) panel.classList.toggle('is-open', open);
  }

  triggers.forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      var willOpen = trigger.getAttribute('aria-expanded') !== 'true';
      // Un seul panneau ouvert à la fois
      triggers.forEach(function (other) {
        if (other !== trigger) setOpen(other, false);
      });
      setOpen(trigger, willOpen);
    });
  });

  // Échap ferme tous les panneaux
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      triggers.forEach(function (t) { setOpen(t, false); });
    }
  });
})();
