import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Phone, Send } from 'lucide-react';
import {
  QUICK_QUOTE_SERVICE_OPTIONS,
  QUOTE_SERVICE_OPTIONS,
  type QuoteSubmission,
} from '../data/krocokar';

interface QuoteFormProps {
  variant?: 'full' | 'compact' | 'quick';
  selectedService?: string;
  onSubmitQuote: (submission: Omit<QuoteSubmission, 'id' | 'createdAt'>) => void;
  recentSubmission?: QuoteSubmission | null;
}

function formatBrazilPhone(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length === 0) return '';
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function QuoteForm({
  variant = 'full',
  selectedService,
  onSubmitQuote,
  recentSubmission,
}: QuoteFormProps) {
  const serviceOptions = variant === 'quick' ? QUICK_QUOTE_SERVICE_OPTIONS : QUOTE_SERVICE_OPTIONS;
  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');
  const [servico, setServico] = useState(serviceOptions[0]);
  const [unidade, setUnidade] = useState('Krocokar Itaim');
  const [mensagem, setMensagem] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!selectedService) return;
    const match = serviceOptions.find(
      (opt) => opt.toLowerCase() === selectedService.toLowerCase() || selectedService.toLowerCase().includes(opt.toLowerCase())
    );
    if (match) {
      setServico(match);
    } else if (serviceOptions.includes(selectedService)) {
      setServico(selectedService);
    }
  }, [selectedService, serviceOptions]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const digits = telefone.replace(/\D/g, '');
    if (nome.trim().length < 2) {
      setError('Por favor, informe seu nome completo.');
      return;
    }
    if (digits.length < 10) {
      setError('Informe um telefone ou WhatsApp válido com DDD.');
      return;
    }

    setError(null);
    onSubmitQuote({
      nome: nome.trim(),
      telefone: telefone.trim(),
      servico,
      unidade: variant === 'quick' ? unidade : undefined,
      mensagem: mensagem.trim() || undefined,
    });
    setSubmitted(true);
    setNome('');
    setTelefone('');
    setMensagem('');
  };

  if (variant === 'quick') {
    return (
      <form onSubmit={handleSubmit} className="bg-surface-card border border-outline rounded-md p-6 flex flex-col gap-4" noValidate>
        <div className="border-b border-outline pb-3">
          <span className="font-label text-label-sm text-primary uppercase">Avaliação Rápida</span>
          <h2 className="font-headline text-headline-sm text-on-surface mt-0.5">Solicite seu orçamento agora</h2>
        </div>

        <label className="flex flex-col gap-1.5">
          <span className="font-label text-label-md text-on-surface uppercase">Nome</span>
          <input
            type="text"
            value={nome}
            onChange={(e) => {
              setNome(e.target.value);
              if (submitted) setSubmitted(false);
            }}
            required
            placeholder="Seu nome"
            className="w-full bg-surface border border-outline rounded px-4 py-2.5 text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="font-label text-label-md text-on-surface uppercase">WhatsApp / Telefone</span>
          <input
            type="tel"
            value={telefone}
            onChange={(e) => {
              setTelefone(formatBrazilPhone(e.target.value));
              if (submitted) setSubmitted(false);
            }}
            required
            inputMode="tel"
            placeholder="(11) 99999-9999"
            className="w-full bg-surface border border-outline rounded px-4 py-2.5 text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
          />
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-on-surface uppercase">Unidade</span>
            <select
              value={unidade}
              onChange={(e) => setUnidade(e.target.value)}
              className="w-full bg-surface border border-outline rounded px-3 py-2.5 text-body-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
            >
              <option value="Krocokar Itaim">Krocokar Itaim</option>
              <option value="Krocokar Santana">Krocokar Santana</option>
            </select>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-on-surface uppercase">Serviço</span>
            <select
              value={servico}
              onChange={(e) => setServico(e.target.value)}
              className="w-full bg-surface border border-outline rounded px-3 py-2.5 text-body-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
            >
              {QUICK_QUOTE_SERVICE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        </div>

        {error && (
          <p role="alert" className="font-body text-body-sm text-red-400">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 min-h-11 bg-primary text-on-primary font-label px-6 py-3 rounded hover:bg-primary-hover transition-colors mt-1 cursor-pointer"
        >
          <span className="text-label-lg uppercase">Solicitar orçamento</span>
          <Send className="w-4 h-4" aria-hidden="true" />
        </button>

        {submitted && (
          <p role="status" aria-live="polite" className="font-body text-body-sm text-primary flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              Solicitação enviada{recentSubmission?.unidade ? ` para ${recentSubmission.unidade}` : ''}! Retornaremos em horário comercial.
            </span>
          </p>
        )}
      </form>
    );
  }

  if (variant === 'compact') {
    return (
      <form onSubmit={handleSubmit} className="bg-surface-card border border-outline rounded-md p-6 flex flex-col gap-4" noValidate>
        <label className="flex flex-col gap-1.5">
          <span className="font-label text-label-md text-on-surface uppercase">Nome</span>
          <input
            type="text"
            value={nome}
            onChange={(e) => {
              setNome(e.target.value);
              if (submitted) setSubmitted(false);
            }}
            required
            placeholder="Seu nome completo"
            className="w-full bg-surface border border-outline rounded px-4 py-3 text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="font-label text-label-md text-on-surface uppercase">Telefone / WhatsApp</span>
          <input
            type="tel"
            value={telefone}
            onChange={(e) => {
              setTelefone(formatBrazilPhone(e.target.value));
              if (submitted) setSubmitted(false);
            }}
            required
            inputMode="tel"
            placeholder="(11) 99999-9999"
            className="w-full bg-surface border border-outline rounded px-4 py-3 text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="font-label text-label-md text-on-surface uppercase">Serviço de interesse</span>
          <select
            value={servico}
            onChange={(e) => setServico(e.target.value)}
            className="w-full bg-surface border border-outline rounded px-4 py-3 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
          >
            {QUOTE_SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="font-label text-label-md text-on-surface uppercase">Mensagem</span>
          <textarea
            rows={3}
            value={mensagem}
            onChange={(e) => setMensagem(e.target.value)}
            placeholder="Modelo/ano do carro e detalhes do projeto..."
            className="w-full bg-surface border border-outline rounded px-4 py-3 text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
          />
        </label>

        {error && (
          <p role="alert" className="font-body text-body-sm text-red-400">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 min-h-11 bg-primary text-on-primary font-label px-6 py-3.5 rounded hover:bg-primary-hover transition-colors cursor-pointer"
        >
          <span className="text-label-lg uppercase">Enviar solicitação</span>
        </button>

        {submitted && (
          <p role="status" aria-live="polite" className="font-body text-body-sm text-primary flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Solicitação recebida. Nossa equipe entrará em contato em breve.</span>
          </p>
        )}
      </form>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-surface-card border border-outline rounded-md p-6 sm:p-8 flex flex-col gap-5" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <label className="flex flex-col gap-2">
          <span className="font-label text-label-md text-on-surface uppercase">Nome</span>
          <input
            type="text"
            name="nome"
            value={nome}
            onChange={(e) => {
              setNome(e.target.value);
              if (submitted) setSubmitted(false);
            }}
            required
            placeholder="Seu nome completo"
            className="w-full bg-surface border border-outline rounded px-4 py-3 text-body-md text-on-surface placeholder:text-on-surface-muted transition-colors duration-state-change focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
          />
        </label>

        <label className="flex flex-col gap-2">
          <span className="font-label text-label-md text-on-surface uppercase">Telefone / WhatsApp</span>
          <div className="relative flex items-center">
            <Phone className="w-4 h-4 absolute left-3 text-on-surface-muted pointer-events-none" aria-hidden="true" />
            <input
              type="tel"
              name="telefone"
              value={telefone}
              onChange={(e) => {
                setTelefone(formatBrazilPhone(e.target.value));
                if (submitted) setSubmitted(false);
              }}
              required
              inputMode="tel"
              placeholder="(11) 99999-9999"
              className="w-full bg-surface border border-outline rounded pl-10 pr-4 py-3 text-body-md text-on-surface placeholder:text-on-surface-muted transition-colors duration-state-change focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
            />
          </div>
        </label>
      </div>

      <label className="flex flex-col gap-2">
        <span className="font-label text-label-md text-on-surface uppercase">Serviço de interesse</span>
        <select
          name="servico"
          value={servico}
          onChange={(e) => setServico(e.target.value)}
          className="w-full bg-surface border border-outline rounded px-4 py-3 text-body-md text-on-surface transition-colors duration-state-change focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
        >
          {QUOTE_SERVICE_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-2">
        <span className="font-label text-label-md text-on-surface uppercase">Mensagem e modelo do veículo</span>
        <textarea
          name="mensagem"
          rows={3}
          value={mensagem}
          onChange={(e) => setMensagem(e.target.value)}
          placeholder="Conte qual é o modelo/ano do seu carro e o que deseja personalizar..."
          className="w-full bg-surface border border-outline rounded px-4 py-3 text-body-md text-on-surface placeholder:text-on-surface-muted transition-colors duration-state-change focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
        />
      </label>

      {error && (
        <p role="alert" className="font-body text-body-sm text-red-400">
          {error}
        </p>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary font-label px-6 py-3.5 rounded transition-all duration-state-change ease-state-change hover:bg-primary-hover hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-card whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span className="text-label-lg uppercase">Enviar solicitação</span>
          <Send className="w-4 h-4" aria-hidden="true" />
        </button>

        {submitted && (
          <p role="status" aria-live="polite" className="font-body text-body-sm text-primary flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Solicitação recebida. Nossa equipe entrará em contato em breve.</span>
          </p>
        )}
      </div>
    </form>
  );
}
