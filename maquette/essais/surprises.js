const teinte = 'red';
document.querySelector('#complet').className = `bg-${teinte}-200`;

const FONDS = { ouvert: 'bg-green-200', complet: 'bg-amber-200' };
document.querySelector('#ouvert').className = FONDS.ouvert;
