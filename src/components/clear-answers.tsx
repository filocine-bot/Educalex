import { CheckCircle2 } from "lucide-react";
import { priceOf } from "@/components/commercial-pay";
import type { SimulationProfile } from "@/lib/simulation-types";

/** Respuestas a lo que más se pregunta, dentro del perfil, para que nadie tenga que escribir para entender. */
export function ClearAnswers({ profile, cargo }: { profile: SimulationProfile; cargo?: "director-rural" | undefined }) {
  const docente = profile === "ingreso-docente" || profile === "ascenso-reubicacion";
  const qs: [string, string][] = [
    ["¿Qué puedo hacer gratis?", "La prueba de 10 preguntas con explicación y norma, ver todas las competencias y responder los ejemplos. No necesitas cuenta ni tarjeta."],
    ["¿Qué recibo al pagar?", docente ? "Todas las pruebas de las 15 áreas, la práctica general y el simulacro con tiempo. Un solo pago abre Ingreso docente y Ascenso y reubicación." : profile === "rector" ? `Todas las competencias${cargo ? " de director rural" : " de rector"} y el simulacro con tiempo. La misma compra abre Rector y Director rural.` : "Todas las competencias del cargo de coordinador y el simulacro con tiempo."],
    ["¿Cuánto cuesta?", `${priceOf(profile)} COP. Es un solo pago: no hay mensualidades y tu acceso no vence.`],
    ["¿Cómo pago?", "Toca «Pagar», escribe tu correo y se abre Wompi: Nequi, PSE o tarjeta."],
    ["¿Cuándo se activa y cómo entro?", "Apenas Wompi aprueba el pago, tus carpetas se activan de inmediato y te llega un correo con el enlace de acceso. Para volver otro día, toca «Ya tengo cuenta» y escribe el mismo correo. No usas contraseña."],
    ["¿Cuántas veces puedo practicar?", "Cada bloque, hasta 3 veces. El repaso de errores y el simulacro con tiempo no tienen límite."],
    ["¿Son las preguntas del examen?", "No. Son preguntas originales de EDUCALEX, con la misma estructura: caso, pregunta y cuatro opciones. Nadie puede tener las preguntas reales."],
    ["¿EDUCALEX ofrece empleo o inscripciones?", "No. EDUCALEX es formación. Las inscripciones y las fechas oficiales se consultan en SIMO y en la CNSC."],
  ];
  return <section className="clear-a" aria-labelledby="clear-a-title"><h2 id="clear-a-title">Todo claro antes de empezar</h2>
    <div>{qs.map(([q, a]) => <details key={q}><summary><CheckCircle2 aria-hidden="true" /> {q}</summary><p>{a}</p></details>)}</div></section>;
}
