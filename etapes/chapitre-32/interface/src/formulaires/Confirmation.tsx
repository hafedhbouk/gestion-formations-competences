import type { ReactNode } from 'react';

type Props = {
  children: ReactNode;
};

const prendreFocus = (element: HTMLElement | null) => element?.focus();

export function Confirmation({ children }: Props) {
  return (
    <p
      ref={prendreFocus}
      tabIndex={-1}
      className="carte font-semibold text-succes"
    >
      {children}
    </p>
  );
}
