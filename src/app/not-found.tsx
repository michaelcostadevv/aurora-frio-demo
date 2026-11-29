// 404 — página não encontrada.
import ErrorScreen from "@/components/ErrorScreen";

export const metadata = { title: "Página não encontrada | Aurora Frio", robots: { index: false } };

export default function NotFound() {
  return <ErrorScreen code="404" title="Essa página esfriou demais" text="O endereço que você procurou não existe ou mudou de lugar. Que tal voltar ao início ou ver nossos serviços?" />;
}
