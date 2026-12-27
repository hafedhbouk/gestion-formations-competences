export function calc(p: { d: string; ok: boolean; j?: boolean }[]): string {
  let a = 0;
  let b = 0;
  for (let i = 0; i < p.length; i++) {
    if (p[i]!.ok == true) {
      a = a + 1;
      b = b + 1;
    } else {
      if (p[i]!.j == true) {
      } else {
        b = b + 1;
      }
    }
  }
  if (b == 0) return '-';
  return Math.round((a / b) * 100) + ' %';
}
