"use client";

import { useState, useEffect, useRef } from "react";
import Form from "../components/Form";
import Header from "../components/Header";
import LoadingSpinner from "../components/LoadingSpinner";

export default function ConsultationPage() {
  const [isFormReady, setIsFormReady] = useState(false);
  const formContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Função para verificar se o widget do Elfsight está visível
    const checkWidgetVisibility = () => {
      if (formContainerRef.current) {
        const widget = formContainerRef.current.querySelector(
          "[data-elfsight-app-lazy]"
        );
        const iframe = formContainerRef.current.querySelector("iframe");
        const formElements = formContainerRef.current.querySelectorAll(
          "input, select, textarea, button"
        );

        // Verifica se há elementos visíveis do formulário
        if (widget && (iframe || formElements.length > 0)) {
          const widgetRect = widget.getBoundingClientRect();
          if (widgetRect.height > 0 && widgetRect.width > 0) {
            setIsFormReady(true);
            return;
          }
        }
      }

      // Se ainda não estiver pronto, tenta novamente
      setTimeout(checkWidgetVisibility, 200);
    };

    // Inicia a verificação após um pequeno delay
    const timer = setTimeout(checkWidgetVisibility, 500);

    // Timeout de segurança para garantir que não fique preso
    const safetyTimer = setTimeout(() => {
      setIsFormReady(true);
    }, 5000); // 5 segundos máximo

    return () => {
      clearTimeout(timer);
      clearTimeout(safetyTimer);
    };
  }, []);

  return (
    <div className="w-full min-h-screen h-full flex flex-col bg-homePageGray-100">
      <Header />
      <div className="flex-1 flex items-center justify-center pt-20">
        <div ref={formContainerRef} className="relative">
          {!isFormReady && (
            <div className="absolute inset-0 flex items-center justify-center bg-homePageGray-100 animate-fade-in">
              <LoadingSpinner
                message="Loading consultation form..."
                subMessage="Preparing the form for you"
                size="lg"
              />
            </div>
          )}
          <div className={isFormReady ? "animate-fade-in" : "opacity-0"}>
            <Form />
          </div>
        </div>
      </div>
    </div>
  );
}
