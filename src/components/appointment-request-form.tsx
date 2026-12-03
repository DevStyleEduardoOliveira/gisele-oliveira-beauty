"use client";

import { FormEvent, useState } from "react";

const services = [
  "Maquiagem para noivas",
  "Maquiagem para debutantes",
  "Maquiagem para formaturas",
  "Maquiagem para eventos especiais",
];

const times = [
  "08:00", "09:00", "10:00", "11:00",
  "12:00", "13:00", "14:00", "15:00",
  "16:00", "17:00", "18:00",
];

export default function AppointmentRequestForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(services[0]);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("10:00");
  const [message, setMessage] = useState("");

  function getLocalDate() {
    const now = new Date();
    const offset = now.getTimezoneOffset();
    return new Date(now.getTime() - offset * 60000)
      .toISOString()
      .split("T")[0];
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const text = [
      "Olá, Gisele! Gostaria de solicitar disponibilidade para um atendimento.",
      "",
      `Nome: ${name}`,
      `WhatsApp: ${phone}`,
      `Serviço: ${service}`,
      `Data de preferência: ${date.split("-").reverse().join("/")}`,
      `Horário de preferência: ${time}`,
      "",
      `Mensagem: ${message.trim() || "Não informada."}`,
      "",
      "Entendo que esta é uma solicitação e que o horário depende da confirmação da profissional.",
    ].join("\n");

    const url = `https://wa.me/5551982247250?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form className="appointment-form" onSubmit={handleSubmit}>
      <div className="appointment-form__intro">
        <span className="eyebrow">VAMOS PLANEJAR SEU MOMENTO</span>
        <h3>Solicite seu <em>atendimento.</em></h3>
        <p>
          Conte o que você procura e informe sua preferência de data e horário.
          A Gisele entrará em contato para confirmar a disponibilidade.
        </p>
      </div>

      <div className="appointment-form__grid">
        <label>
          Seu nome
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Como podemos chamar você?"
            autoComplete="name"
            required
          />
        </label>

        <label>
          Seu WhatsApp
          <input
            type="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            placeholder="(00) 00000-0000"
            autoComplete="tel"
            required
          />
        </label>

        <label className="appointment-form__wide">
          Serviço desejado
          <select
            value={service}
            onChange={(event) => setService(event.target.value)}
            required
          >
            {services.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </label>

        <label>
          Data de preferência
          <input
            type="date"
            value={date}
            min={getLocalDate()}
            onChange={(event) => setDate(event.target.value)}
            required
          />
        </label>

        <label>
          Horário de preferência
          <select
            value={time}
            onChange={(event) => setTime(event.target.value)}
            required
          >
            {times.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </label>

        <label className="appointment-form__wide">
          Mensagem <span>(opcional)</span>
          <textarea
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Conte um pouco sobre a ocasião ou sobre o atendimento que deseja..."
            rows={4}
          />
        </label>
      </div>

      <button className="appointment-submit" type="submit">
        Enviar solicitação pelo WhatsApp <span>↗</span>
      </button>

      <p className="appointment-disclaimer">
        O envio não confirma a reserva. O horário será confirmado diretamente
        pela profissional após a consulta de disponibilidade.
      </p>
    </form>
  );
}