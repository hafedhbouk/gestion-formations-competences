// Mauvais exemple : cette valeur sera lisible par tout le monde.
const cle: string = import.meta.env['VITE_CLE'] ?? '';

await fetch('/service', { headers: { Authorization: cle } });
