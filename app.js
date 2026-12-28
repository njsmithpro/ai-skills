// Sends the email to Kit, then opens the Higgsfield step, then the downloads.
document.querySelectorAll('form.join').forEach(function (f) {
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var b = f.querySelector('button'), m = f.parentNode.querySelector('.msg'), t = b.textContent;
    b.disabled = true; b.textContent = 'Sending'; m.textContent = '';
    fetch(f.action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(f) })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (d.status === 'success') { location.href = 'start/'; return; }
        if (d.status === 'quarantined' && d.url) {
          f.style.display = 'none';
          m.innerHTML = '';
          var a = document.createElement('a');
          a.className = 'btn'; a.href = d.url; a.target = '_blank'; a.rel = 'noopener';
          a.textContent = "Tick the box to show you're human";
          a.addEventListener('click', function () { setTimeout(function () { location.href = 'start/'; }, 800); });
          m.appendChild(document.createTextNode('One last step, then your skills open here.'));
          m.appendChild(a); return;
        }
        throw 0;
      })
      .catch(function () { b.disabled = false; b.textContent = t; m.textContent = "That didn't go through. Check your email address and try again."; });
  });
});
