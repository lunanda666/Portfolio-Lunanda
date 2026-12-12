import { useState } from "react";
import Icon from "./Icon.jsx";
import "./dice.css";

const notes = [
    "Falha crítica! Se compara à minha capacidade de fazer novos amigos.",

    "Que desastre! Se compara à minha coragem de puxar assunto com desconhecidos.",

    "Já vi resultados melhores! Se compara ao meu francês depois do bonjour.",

    "Poderia ser pior! Se compara ao meu francês. Pelo menos consigo pedir comida.",

    "Ainda falta um pouco! Se compara à minha sociabilidade em ambientes desconhecidos.",

    "Estamos evoluindo! Se compara ao meu francês. Já consigo pedir comida e bebida!",

    "Quase lá! Se compara ao meu raciocínio lógico quando acordo.",

    "Um resultado razoável! Se compara à minha habilidade de improvisar discursos.",

    "Nada mal! Se compara ao meu inglês quando esquecem de falar devagar.",

    "Na média! Se compara à minha capacidade de encontrar soluções para problemas.",

    "Um resultado interessante! Se compara ao meu raciocínio lógico diante de um desafio.",

    "Mandou bem! Se compara à minha habilidade de compreender conteúdos em inglês.",

    "Bom resultado! Se compara à minha desenvoltura falando sobre assuntos que amo.",

    "Muito bom! Se compara às minhas habilidades em programação.",

    "Belo resultado! Se compara à minha capacidade de transformar ideias em código.",

    "Excelente! Se compara à minha facilidade em aprender novas melodias.",

    "Que sorte! Se compara à minha criatividade na hora de programar.",

    "Um resultado impressionante! Se compara à minha habilidade com instrumentos musicais.",

    "Um ótimo valor! Se compara às minhas habilidades musicais, uma das minhas maiores paixões.",

    "SUCESSO CRÍTICO! A melhor face deste dado se compara à minha melhor habilidade, a música!"
];

function Astrolabe() {
  return (
    <svg viewBox="-270 -235 540 470" className="astrolabe" aria-hidden="true" fill="none" stroke="currentColor">
      <circle r="189" strokeWidth=".6" opacity=".48" />
      <circle r="182" strokeWidth=".7" strokeDasharray="1 4" opacity=".68" />
      <circle r="162" strokeWidth=".5" opacity=".46" />
      <circle r="211" strokeWidth=".45" strokeDasharray="2 8" opacity=".5" />
      <ellipse rx="253" ry="89" transform="rotate(-27)" strokeWidth=".7" opacity=".77" />
      <ellipse rx="249" ry="72" transform="rotate(-25)" strokeWidth=".5" opacity=".47" />
      <path d="M-232 0H232M0-227V225M-158-158 158 158M-158 158 158-158" strokeDasharray="3 6" strokeWidth=".65" opacity=".47" />
      {Array.from({ length: 72 }, (_, i) => (
        <path key={i} d={i % 3 === 0 ? "M0 -187v12" : "M0 -187v5"}
          transform={`rotate(${i * 5})`} strokeWidth=".8" opacity={i % 3 === 0 ? ".9" : ".45"} />
      ))}
      {[0, 90, 180, 270].map((angle) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <path d="M0-211 6-189 0-170-6-189Z" fill="var(--background)" />
          <path d="M0-211V-170L-6-189Z" fill="currentColor" stroke="none" />
          <circle cy="-219" r="1.4" />
        </g>
      ))}
      {[-45, 45, 135, 225].map((angle) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <circle cy="-189" r="5" fill="var(--background)" /><circle cy="-189" r="1" />
        </g>
      ))}
      <path d="M-223 85q8-4 11 2t-4 9q-7 2-10-4t3-7" strokeWidth=".9" fill="var(--background)" />
      <circle cx="219" cy="-91" r="4" fill="currentColor"/>
    </svg>
  );
}

// Se sair um dos números laterais, ele troca de lugar com o 20.
function Die({ value }) {
  const face = (n) => n === value ? 20 : n;
  return (
    <svg viewBox="-158 -168 316 336" className="die" aria-hidden="true">
      <defs>
        <linearGradient id="front" x1="0" y1="0" x2=".83" y2="1">
          <stop stopColor="#ccaafa"/><stop offset=".38" stopColor="#7145a8"/>
          <stop offset=".72" stopColor="#321c50"/><stop offset="1" stopColor="#241438"/>
        </linearGradient>
        <linearGradient id="left" x1=".05" y1=".1" x2="1" y2=".7">
          <stop stopColor="#ebdcff"/><stop offset=".25" stopColor="#9572d4"/>
          <stop offset=".66" stopColor="#62458b"/><stop offset="1" stopColor="#2b1645"/>
        </linearGradient>
        <linearGradient id="right" x1=".25" y1=".2" x2="1" y2=".72">
          <stop stopColor="#291642"/><stop offset=".7" stopColor="#4e306f"/>
          <stop offset="1" stopColor="#a183d1"/>
        </linearGradient>
        <linearGradient id="edge" x1="0" y1=".1" x2=".55" y2="1">
          <stop stopColor="#f4e8ff"/><stop offset=".41" stopColor="#cb9eff"/>
          <stop offset=".75" stopColor="#8d68c4"/><stop offset="1" stopColor="#e1bcff"/>
        </linearGradient>
        <filter id="mineral">
          <feTurbulence type="fractalNoise" baseFrequency=".036 .05" numOctaves="5" seed="19" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <clipPath id="crystal"><path d="M0-154 134-77V77L0 154-134 77V-77Z" /></clipPath>
      </defs>

      <g stroke="url(#edge)" strokeWidth="1.65" strokeLinejoin="round">
        <path d="M0-154-134-77 0-100Z" fill="#c6abf1"/>
        <path d="M0-154 134-77 0-100Z" fill="url(#left)"/>
        <path d="M-134-77V77L-87 50Z" fill="url(#right)"/>
        <path d="M134-77V77L87 50Z" fill="url(#left)"/>
        <path d="M-134 77 0 154-87 50Z" fill="#442663"/>
        <path d="M134 77 0 154 87 50Z" fill="#35204f"/>
        <path d="M-134-77 0-100-87 50Z" fill="url(#left)"/>
        <path d="M134-77 0-100 87 50Z" fill="url(#right)"/>
        <path d="M0 154-87 50H87Z" fill="url(#front)"/>
        <path d="M0-100 87 50H-87Z" fill="url(#front)"/>
      </g>

      <g clipPath="url(#crystal)">
        <path d="M-134-77-58-46 0-100-75-66-87 50ZM0-100 87 50 66-24 134-77 57-52ZM-87 50 0 154-40 70 87 50Z" fill="#f7d6ff" opacity=".1"/>
        <path d="M-92 52 0-100-25 18 87 50 0 38ZM0-151 134-77 19-104Z" fill="#fdf3ff" opacity=".09"/>
        <path d="M-129-74-4-95-86 43ZM129-74 4-95 86 43ZM-80 54H80L0 148ZM0-91 80 46H-80Z" stroke="#ead7ff" strokeWidth=".8" opacity=".62" fill="none"/>
        <path d="M-134-77 0-154 134-77 87 50-87 50Z" fill="none" stroke="#fff" opacity=".37" strokeWidth="3"/>
        <rect x="-140" y="-160" width="280" height="320" filter="url(#mineral)" style={{ mixBlendMode: "overlay" }} opacity=".30"/>
      </g>
      <g textAnchor="middle" fontFamily="Newsreader, Georgia, serif" fill="#f3e9ff">
        <text y="29" fontSize="69" letterSpacing="-3">{value}</text>
        <text transform="translate(-74 -42) rotate(-59)" fontSize="38" y="13">{face(8)}</text>
        <text transform="translate(74 -42) rotate(59)" fontSize="37" y="13">{face(14)}</text>
        <text transform="translate(0 87) rotate(180)" fontSize="36" y="13">{face(2)}</text>
        <text transform="translate(-117 14) rotate(-90) scale(1 .7)" fontSize="25">{face(16)}</text>
        <text transform="translate(117 14) rotate(90) scale(1 .7)" fontSize="25">{face(4)}</text>
      </g>
    </svg>
  );
}

export default function Dice() {
  const [roll, setRoll] = useState(null);
  function rollDie() {
    const value = Math.floor(Math.random() * 20) + 1;
    setRoll({ value, turn: (roll?.turn ?? 0) + 1 });
  }

  return (
    <div className="dice-zone">
      <button type="button" className="roll" aria-label="Rolar D20 e descobrir uma curiosidade" onClick={rollDie}>
        <span className="sky" aria-hidden="true">
          <Astrolabe />
          {Array.from({ length: 95 }, (_, i) => (
            <i key={i} className={i % 10 === 0 ? "spark" : "dust"} style={{
              left: `${(i * 79.13 + 4) % 100}%`, top: `${(i * i * 0.831 + 11) % 100}%`,
              opacity: 0.26 + (i % 6) / 8,
            }} />
          ))}
          <Die key={roll?.turn ?? 0} value={roll?.value ?? 20} />
        </span>
        <span className="roll-label"><Icon name="dice" size={16} /> Rolar D20</span>
      </button>
      <p role="status" className="roll-result">
    {roll && (
        <>
            <strong>{roll.value}! </strong>
            {notes[roll.value - 1]}
        </>
    )}
</p>
    </div>
  );
}
