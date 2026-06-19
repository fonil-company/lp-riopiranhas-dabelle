import { useId, useState, type FormEvent } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";

interface LeadFormProps {
  variant?: "hero" | "section";
  title?: string;
}

function maskCNPJ(v: string) {
  return v
    .replace(/\D/g, "")
    .slice(0, 14)
    .replace(/^(\d{2})(\d)/, "$1.$2")
    .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d)/, ".$1/$2")
    .replace(/(\d{4})(\d)/, "$1-$2");
}

function maskPhone(v: string) {
  return v
    .replace(/\D/g, "")
    .slice(0, 11)
    .replace(/^(\d{2})(\d)/, "($1) $2")
    .replace(/(\d{5})(\d)/, "$1-$2");
}

export function LeadForm({ variant = "hero", title = "Quero comprar para meu estoque" }: LeadFormProps) {
  const formId = useId();
  const [form, setForm] = useState({ nome: "", telefone: "", cnpj: "", estado: "", cidade: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const update = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const validate = () => {
    const e: Record<string, string> = {};
    if (form.nome.trim().length < 3) e.nome = "Informe seu nome completo";
    if (form.telefone.replace(/\D/g, "").length < 10) e.telefone = "Telefone inválido";
    if (form.cnpj.replace(/\D/g, "").length !== 14) e.cnpj = "CNPJ inválido";
    if (!form.estado) e.estado = "Selecione o estado";
    if (form.cidade.trim().length < 2) e.cidade = "Informe sua cidade";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setStatus("loading");
    setTimeout(() => setStatus("success"), 900);
  };

  if (status === "success") {
    return (
      <div className="animate-float-up rounded-2xl border border-neutral-200 bg-white p-8 text-center shadow-xl shadow-deep-brown/10">
        <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-deep-brown">
          <CheckCircle2 className="h-8 w-8 text-white" />
        </div>
        <h3 className="mb-2 text-2xl font-black text-deep-brown">Cadastro recebido</h3>
        <p className="text-neutral-600">
          Em breve, a equipe Rio Piranhas entrará em contato.
        </p>
      </div>
    );
  }

  const inputClass =
    "w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-deep-brown placeholder:text-neutral-400 transition focus:border-deep-brown focus:outline-none focus:ring-2 focus:ring-deep-brown/10";
  const labelClass = "mb-1.5 block text-xs font-black uppercase tracking-[0.14em] text-neutral-600";

  return (
    <form
      onSubmit={onSubmit}
      className={`rounded-2xl border border-neutral-200 bg-white p-6 shadow-2xl shadow-deep-brown/10 sm:p-8 ${
        variant === "hero" ? "lg:max-w-md" : ""
      }`}
    >
      <div className="mb-5">
        <div className="mb-2 inline-block text-xs font-black uppercase tracking-[0.2em] text-amber-800">
          Formulario exclusivo
        </div>
        <h3 className="text-2xl font-black leading-tight tracking-normal text-deep-brown sm:text-3xl">
          {title}
        </h3>
      </div>

      <div className="space-y-3">
        <div>
          <label htmlFor={`${formId}-nome`} className={labelClass}>Nome completo</label>
          <input
            id={`${formId}-nome`}
            type="text"
            placeholder="Nome completo"
            value={form.nome}
            onChange={(e) => update("nome", e.target.value)}
            className={inputClass}
          />
          {errors.nome && <p className="mt-1 text-xs font-semibold text-red-600">{errors.nome}</p>}
        </div>
        <div>
          <label htmlFor={`${formId}-telefone`} className={labelClass}>Telefone / WhatsApp</label>
          <input
            id={`${formId}-telefone`}
            type="tel"
            placeholder="Telefone / WhatsApp"
            value={form.telefone}
            onChange={(e) => update("telefone", maskPhone(e.target.value))}
            className={inputClass}
          />
          {errors.telefone && <p className="mt-1 text-xs font-semibold text-red-600">{errors.telefone}</p>}
        </div>
        <div>
          <label htmlFor={`${formId}-cnpj`} className={labelClass}>CNPJ</label>
          <input
            id={`${formId}-cnpj`}
            type="text"
            placeholder="CNPJ (00.000.000/0000-00)"
            value={form.cnpj}
            onChange={(e) => update("cnpj", maskCNPJ(e.target.value))}
            className={inputClass}
          />
          {errors.cnpj && <p className="mt-1 text-xs font-semibold text-red-600">{errors.cnpj}</p>}
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor={`${formId}-estado`} className={labelClass}>Estado</label>
            <select
              id={`${formId}-estado`}
              value={form.estado}
              onChange={(e) => update("estado", e.target.value)}
              className={inputClass}
            >
              <option value="">Estado</option>
              <option value="PI">Piauí</option>
              <option value="MA">Maranhão</option>
            </select>
            {errors.estado && <p className="mt-1 text-xs font-semibold text-red-600">{errors.estado}</p>}
          </div>
          <div>
            <label htmlFor={`${formId}-cidade`} className={labelClass}>Cidade</label>
            <input
              id={`${formId}-cidade`}
              type="text"
              placeholder="Cidade"
              value={form.cidade}
              onChange={(e) => update("cidade", e.target.value)}
              className={inputClass}
            />
            {errors.cidade && <p className="mt-1 text-xs font-semibold text-red-600">{errors.cidade}</p>}
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="mt-5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-deep-brown py-4 text-sm font-black uppercase tracking-[0.12em] text-white shadow-lg shadow-deep-brown/10 transition-all hover:-translate-y-0.5 hover:bg-deep-brown-soft active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-brown focus-visible:ring-offset-2"
      >
        {status === "loading" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Enviando...
          </>
        ) : variant === "hero" ? (
          "Solicitar atendimento comercial"
        ) : (
          "Enviar e falar com a Rio Piranhas"
        )}
      </button>

      <p className="mt-3 text-center text-xs text-neutral-500">
        Atendimento exclusivo para lojistas, salões, perfumarias e revendedores.
      </p>
    </form>
  );
}
