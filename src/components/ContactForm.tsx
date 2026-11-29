"use client";
// Formulário de orçamento com validação em tempo real.
// DEMONSTRAÇÃO: não envia dados para lugar nenhum; apenas mostra a mensagem de sucesso.
// Acessibilidade: labels, aria-invalid, aria-describedby e mensagem em região aria-live.
import { useState, type FormEvent } from "react";
import { equipmentOptions, serviceOptions } from "@/data/demo";

type Field = "nome" | "whatsapp" | "bairro" | "servico" | "equipamento" | "mensagem";
type Values = Record<Field, string>;

const empty: Values = { nome: "", whatsapp: "", bairro: "", servico: "", equipamento: "", mensagem: "" };

function maskPhone(v: string) {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : "";
  if (d.length <= 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

function validate(v: Values): Partial<Record<Field, string>> {
  const e: Partial<Record<Field, string>> = {};
  if (v.nome.trim().length < 3) e.nome = "Informe seu nome (mínimo de 3 letras).";
  if (v.whatsapp.replace(/\D/g, "").length < 10) e.whatsapp = "Informe um WhatsApp com DDD.";
  if (v.bairro.trim().length < 2) e.bairro = "Informe o bairro do atendimento.";
  if (!v.servico) e.servico = "Escolha o tipo de serviço.";
  if (!v.equipamento) e.equipamento = "Escolha o tipo de equipamento.";
  if (v.mensagem.trim().length < 10) e.mensagem = "Descreva o que precisa (mínimo de 10 caracteres).";
  return e;
}

export default function ContactForm({ compact = false, idPrefix = "f" }: { compact?: boolean; idPrefix?: string }) {
  const [v, setV] = useState<Values>(empty);
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [sent, setSent] = useState(false);
  const errors = validate(v);

  const set = (k: Field, val: string) => setV((o) => ({ ...o, [k]: k === "whatsapp" ? maskPhone(val) : val }));
  const touch = (k: Field) => setTouched((t) => ({ ...t, [k]: true }));
  const err = (k: Field) => (touched[k] ? errors[k] : undefined);
  const id = (k: Field) => `${idPrefix}-${k}`;
  const a11y = (k: Field) => ({
    id: id(k),
    name: k,
    "aria-invalid": !!err(k),
    "aria-describedby": err(k) ? `${id(k)}-err` : undefined,
    onBlur: () => touch(k),
  });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setTouched({ nome: true, whatsapp: true, bairro: true, servico: true, equipamento: true, mensagem: true });
    if (Object.keys(errors).length) {
      const first = Object.keys(errors)[0] as Field;
      document.getElementById(id(first))?.focus();
      return;
    }
    setSent(true); // demonstração: nenhum dado é enviado
  };

  if (sent) {
    return (
      <div className="form-success glass" role="status" aria-live="polite">
        <p className="form-success__icon" aria-hidden="true">✓</p>
        <h3>Pedido recebido, {v.nome.split(" ")[0]}!</h3>
        <p>Em um atendimento real, um técnico entraria em contato pelo WhatsApp {v.whatsapp} em poucos minutos.</p>
        <p className="demo-note">Site de demonstração: nenhum dado foi enviado ou armazenado.</p>
        <button className="btn btn--ghost" onClick={() => { setV(empty); setTouched({}); setSent(false); }}>Enviar outro pedido</button>
      </div>
    );
  }

  const Msg = ({ k }: { k: Field }) => (err(k) ? <p id={`${id(k)}-err`} className="field__err">{err(k)}</p> : null);

  return (
    <form className={`form glass ${compact ? "form--compact" : ""}`} onSubmit={submit} noValidate aria-label="Solicitar orçamento">
      <div className="form__grid">
        <div className={`field ${err("nome") ? "has-err" : ""} ${touched.nome && !errors.nome ? "is-ok" : ""}`}>
          <label htmlFor={id("nome")}>Nome</label>
          <input {...a11y("nome")} autoComplete="name" value={v.nome} onChange={(e) => set("nome", e.target.value)} placeholder="Seu nome" />
          <Msg k="nome" />
        </div>
        <div className={`field ${err("whatsapp") ? "has-err" : ""} ${touched.whatsapp && !errors.whatsapp ? "is-ok" : ""}`}>
          <label htmlFor={id("whatsapp")}>WhatsApp</label>
          <input {...a11y("whatsapp")} type="tel" inputMode="tel" autoComplete="tel" value={v.whatsapp} onChange={(e) => set("whatsapp", e.target.value)} placeholder="(71) 9 0000-0000" />
          <Msg k="whatsapp" />
        </div>
        <div className={`field ${err("bairro") ? "has-err" : ""} ${touched.bairro && !errors.bairro ? "is-ok" : ""}`}>
          <label htmlFor={id("bairro")}>Bairro</label>
          <input {...a11y("bairro")} autoComplete="address-level3" value={v.bairro} onChange={(e) => set("bairro", e.target.value)} placeholder="Ex.: Pituba" />
          <Msg k="bairro" />
        </div>
        <div className={`field ${err("servico") ? "has-err" : ""} ${touched.servico && !errors.servico ? "is-ok" : ""}`}>
          <label htmlFor={id("servico")}>Tipo de serviço</label>
          <select {...a11y("servico")} value={v.servico} onChange={(e) => { set("servico", e.target.value); touch("servico"); }}>
            <option value="">Selecione</option>
            {serviceOptions.map((o) => <option key={o}>{o}</option>)}
          </select>
          <Msg k="servico" />
        </div>
        <div className={`field ${err("equipamento") ? "has-err" : ""} ${touched.equipamento && !errors.equipamento ? "is-ok" : ""}`}>
          <label htmlFor={id("equipamento")}>Tipo de equipamento</label>
          <select {...a11y("equipamento")} value={v.equipamento} onChange={(e) => { set("equipamento", e.target.value); touch("equipamento"); }}>
            <option value="">Selecione</option>
            {equipmentOptions.map((o) => <option key={o}>{o}</option>)}
          </select>
          <Msg k="equipamento" />
        </div>
        <div className={`field field--full ${err("mensagem") ? "has-err" : ""} ${touched.mensagem && !errors.mensagem ? "is-ok" : ""}`}>
          <label htmlFor={id("mensagem")}>Mensagem</label>
          <textarea {...a11y("mensagem")} rows={compact ? 3 : 5} value={v.mensagem} onChange={(e) => set("mensagem", e.target.value)} placeholder="Ex.: split de 12.000 BTUs pingando na sala" />
          <Msg k="mensagem" />
        </div>
      </div>
      <button type="submit" className="btn btn--primary btn--block">Solicitar orçamento</button>
      <p className="form__note">Demonstração: o formulário não envia dados. Ao usar com um cliente real, conecte a um serviço de e-mail ou CRM.</p>
    </form>
  );
}
