import type { ComponentProps } from 'react';

type Props = Omit<ComponentProps<'button'>, 'className'> & {
  variante?: 'principal' | 'secondaire';
};

export function Bouton({
  variante = 'principal',
  type = 'button',
  ...attributs
}: Props) {
  const classes =
    variante === 'secondaire' ? 'bouton bouton-secondaire' : 'bouton';

  return <button {...attributs} type={type} className={classes} />;
}
