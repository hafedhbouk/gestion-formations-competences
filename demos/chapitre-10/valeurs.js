console.log(typeof 14, typeof '14', typeof true, typeof undefined);
console.log(typeof null, typeof [], typeof {});

console.log('12' + 1, '12' - 1);
console.log(0 == '', 0 === '');
console.log(0.1 + 0.2, 0.1 + 0.2 === 0.3);
console.log(Number('12'), Number('douze'), Number(''));

const inscrits = 0;
console.log(inscrits || 'inconnu', inscrits ?? 'inconnu');

const session = { id: 's3' };
console.log(session.formateur?.nom);
console.log(session.formateur?.nom ?? 'à désigner');
