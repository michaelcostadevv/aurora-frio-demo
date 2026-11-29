"use client";
// Erro 500 em tempo de execução (error boundary do Next).
import ErrorScreen from "@/components/ErrorScreen";

export default function Error() {
  return <ErrorScreen code="500" title="Tivemos um problema técnico" text="Algo deu errado do nosso lado. Tente novamente em instantes ou fale com a gente pelo WhatsApp." />;
}
