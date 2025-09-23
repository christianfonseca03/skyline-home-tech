"use client";

import { useState } from 'react';

interface PhoneFormProps {
  currentPhone: string | null;
  userId: string | null;
  onSuccess: () => void;
}

export default function PhoneForm({ currentPhone, userId, onSuccess }: PhoneFormProps) {
  const [cellphone, setCellphone] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (!cellphone) {
      setError("O número de telefone é obrigatório");
      return;
    }

    setIsSubmitting(true);
    setError("");
    
    try {
      const response = await fetch(`/api/updatePhoneNumber/${userId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ cellphone }),
      });

      if (response.ok) {
        onSuccess();
        setCellphone("");
      } else {
        const errorData = await response.json();
        setError(errorData.error || "Erro ao atualizar telefone");
      }
    } catch (error) {
      setError("Erro ao atualizar telefone");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto bg-bgBlue-400 rounded-lg p-6 shadow-lg mt-6">
      <h2 className="text-xl font-semibold mb-4 text-center">Telefone de Contato</h2>
      
      {error && (
        <div className="bg-red-500 bg-opacity-20 border border-red-500 text-red-100 px-4 py-2 rounded mb-4">
          {error}
        </div>
      )}
      
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="space-y-2">
          <label htmlFor="phone" className="block text-sm font-medium">Número de Telefone</label>
          <div className="flex space-x-2">
            <input
              id="phone"
              type="tel"
              placeholder={currentPhone || "Seu telefone"}
              className="input input-bordered flex-1 bg-bgBlue-300"
              value={cellphone}
              onChange={(e) => setCellphone(e.target.value)}
              required
            />
            <button
              type="submit"
              className={`btn btn-accent ${isSubmitting ? 'loading' : ''}`}
              disabled={isSubmitting}
            >
              {isSubmitting ? '...' : 'Atualizar'}
            </button>
          </div>
        </div>
        
        {currentPhone && (
          <div className="mt-2">
            <label className="block text-sm font-medium mb-1">Telefone Atual</label>
            <div className="p-3 bg-bgBlue-300 rounded text-sm opacity-70">
              {currentPhone}
            </div>
          </div>
        )}
      </form>
    </div>
  );
}