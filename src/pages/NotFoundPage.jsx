import { Link } from "react-router-dom";
import { Card } from "../components/Card";

function NotFoundPage() {
  return (
    <div className="flex-1 flex items-center justify-center px-4">
      <Card className="max-w-narrow text-center flex flex-col items-center gap-3">
        <span className="font-display font-bold text-2xl text-primary">
          404
        </span>
        <h1 className="text-lg font-semibold">Página não encontrada</h1>
        <p className="text-on-surface-muted mb-2">
          A página que você procura não existe ou foi movida.
        </p>
        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 font-display font-medium rounded-full 
          transition px-5 py-2.5 text-base bg-primary text-on-surface shadow-md hover:bg-primary
          pressed"
        >
          Voltar para o início
        </Link>
      </Card>
    </div>
  );
}

export { NotFoundPage };
