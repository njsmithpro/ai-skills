// Sends the email to Kit. The link to the skills comes in Kit's confirmation email.
function checkEmail(f, m) {
  f.style.display = 'none'; m.innerHTML = '';
  var b = document.createElement('strong'); b.className = 'chk'; b.textContent = 'Check your email';
  m.appendChild(b);
  m.appendChild(document.createTextNode("Click the button in it and your skills will open. Can't see it? Look in spam or promotions."));
}
document.querySelectorAll('form.join').forEach(function (f) {
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var b = f.querySelector('button'), m = f.parentNode.querySelector('.msg'), t = b.textContent;
    b.disabled = true; b.textContent = 'Sending'; m.textContent = '';
    fetch(f.action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(f) })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (d.status === 'success') { checkEmail(f, m); return; }
        if (d.status === 'quarantined' && d.url) {
          f.style.display = 'none';
          m.innerHTML = '';
          var a = document.createElement('a');
          a.className = 'btn'; a.href = d.url; a.target = '_blank'; a.rel = 'noopener';
          a.textContent = "Tick the box to show you're human";
          a.addEventListener('click', function () { setTimeout(function () { checkEmail(f, m); }, 800); });
          m.appendChild(document.createTextNode('One quick check, then look in your email for the link.'));
          m.appendChild(a); return;
        }
        throw 0;
      })
      .catch(function () { b.disabled = false; b.textContent = t; m.textContent = "That didn't go through. Check your email address and try again."; });
  });
});
