import { Component, type ReactNode } from 'react';

type Props = { children: ReactNode };
type Etat = { enErreur: boolean };

// React ne propose pas de hook pour cet usage : une classe est nécessaire.
export class FiletErreur extends Component<Props, Etat> {
  override state: Etat = { enErreur: false };

  static getDerivedStateFromError(): Etat {
    return { enErreur: true };
  }

  override render() {
    if (!this.state.enErreur) return this.props.children;
    return (
      <p role="alert" className="carte">
        Cette page a rencontré un problème. Rechargez-la ou revenez au
        catalogue.
      </p>
    );
  }
}
