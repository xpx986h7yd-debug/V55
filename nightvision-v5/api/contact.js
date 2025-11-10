import { Resend } from 'resend';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method Not Allowed' });

  try {
    const { fullName, role, capacity, phone, email } = req.body || {};
    if (!fullName || !capacity || !phone) {
      return res.status(400).json({ error: 'Champs requis manquants.' });
    }

    const resend = new Resend(process.env.RESEND_API_KEY);
    const toRecipients = [
      process.env.MAIL_TO_1,
      process.env.MAIL_TO_2,
      process.env.MAIL_TO_3,
    ].filter(Boolean);

    if (toRecipients.length === 0) {
      return res.status(500).json({ error: 'Destinataires non configurés (MAIL_TO_1..3).' });
    }

    const html = `
      <h2>Nouveau contact Night Vision</h2>
      <p><strong>Nom Prénom :</strong> ${fullName}</p>
      <p><strong>Fonction :</strong> ${role || '-'}</p>
      <p><strong>Capacité :</strong> ${capacity}</p>
      <p><strong>Téléphone :</strong> ${phone}</p>
      <p><strong>Email :</strong> ${email || '-'}</p>
    `;

    await resend.emails.send({
      from: process.env.MAIL_FROM || 'no-reply@your-domain.com',
      to: toRecipients,
      subject: 'Nouveau contact (fiche contact)',
      html,
    });

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
}
