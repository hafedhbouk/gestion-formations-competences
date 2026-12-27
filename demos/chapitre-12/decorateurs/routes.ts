type Action = (this: unknown) => string;

const routes = new Map<string, Action>();

function Get(chemin: string) {
  return (methode: Action, _contexte: ClassMethodDecoratorContext) => {
    routes.set(chemin, methode);
  };
}

class ControleurFormations {
  @Get('/formations')
  lister(): string {
    return 'liste des formations';
  }
}

const controleur = new ControleurFormations();
for (const [chemin, action] of routes) {
  console.log(`${chemin} : ${action.call(controleur)}`);
}
