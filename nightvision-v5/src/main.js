import './main.css'

const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const fullName = form.fullName?.value?.trim();
    const role = form.role?.value?.trim();
    const capacity = form.capacity?.value?.trim();
    const phone = form.phone?.value?.trim();
    const email = form.email?.value?.trim();

    if (!fullName || !capacity || !phone) {
      alert('Merci de compléter au minimum : Nom Prénom, Capacité et Téléphone.');
      return;
    }

    const payload = { fullName, role, capacity, phone, email };

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        // local dev (without serverless) fallback message
        const text = await res.text();
        console.warn('API error:', text);
        alert('Envoi côté serveur indisponible en local. Le formulaire fonctionne une fois déployé (Vercel).');
        return;
      }

      const data = await res.json();
      if (!data.ok) throw new Error('Erreur serveur');
      alert('Message envoyé. Merci !');
      form.reset();
    } catch (err) {
      console.error(err);
      alert('Une erreur est survenue. Réessaie plus tard.');
    }
  });
}
