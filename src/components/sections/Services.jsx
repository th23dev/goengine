import SceneBackdrop from "./SceneBackdrop";
import "./service-scenes.css";
import Preview, { SceneDetail } from "./ServiceMockups";
import { useEffect, useRef } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  Globe2,
  Smartphone,
  Monitor,
  Check,
} from "lucide-react";

const offerings = [
  {
    id: "landing",
    icon: Globe2,
    label: "Landing pages",
    title: "Páginas para divulgar.\nE receber contatos.",
    text: "Criamos uma página para apresentar seu produto ou serviço, explicar os benefícios e facilitar o contato pelo WhatsApp ou formulário. O layout se adapta ao celular e ao computador.",
    tags: ["Campanhas", "Captação de leads", "Design responsivo"],
  },
  {
    id: "mobile",
    icon: Smartphone,
    label: "Aplicativos mobile",
    title: "Aplicativos para\nseus clientes.",
    text: "Desenvolvemos aplicativos para celular com as funções que seu negócio precisa, como agendamento de serviços, consulta de informações e acompanhamento de pedidos.",
    tags: ["Experiência touch", "Área do cliente", "Notificações"],
  },
  {
    id: "desktop",
    icon: Monitor,
    label: "Aplicativos de computador",
    title: "Sistemas para\norganizar sua empresa.",
    text: "Criamos sistemas para cadastrar clientes, controlar pedidos, acompanhar tarefas e consultar relatórios. As funcionalidades são definidas de acordo com os processos da sua empresa.",
    tags: ["Gestão", "Automações", "Integrações"],
  },
];

function Scene({ offering, index, pinned = false }) {
  return (
    <div className={`service-scene scene-${offering.id}`} data-active={pinned ? String(index === 0) : undefined} aria-hidden="true">
      <div className="scene-preview">
        <SceneBackdrop type={offering.id} />
        <Preview type={offering.id} />
        <SceneDetail type={offering.id} />
      </div>
    </div>
  );
}

export default function Services({ onStartProject }) {
  const root = useRef(null);
  useEffect(() => {
    const panels = [...root.current.querySelectorAll('.service-story')];
    const scenes = [...root.current.querySelectorAll('.service-pinned .service-scene')];
    const links = [...root.current.querySelectorAll('.service-chapters a')];
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const update = () => {
      frame = 0;
      let active = 0;
      panels.forEach((panel, index) => {
        const rect = panel.getBoundingClientRect();
        if (rect.top <= innerHeight * 0.5) active = index;
        const progress = Math.max(0, Math.min(1, (innerHeight - rect.top) / (innerHeight * 0.7)));
        panel.style.setProperty('--scene-progress', preference.matches ? 1 : progress);
      });
      scenes.forEach((scene, index) => {
        scene.dataset.active = String(index === active);
        scene.style.setProperty('--scene-progress', 1);
      });
      links.forEach((link, index) => {
        if (index === active) link.setAttribute('aria-current', 'step');
        else link.removeAttribute('aria-current');
      });
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    preference.addEventListener('change', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      preference.removeEventListener('change', schedule);
    };
  }, []);
  return (
    <section className="service-experience [width:min(1200px,_calc(100%_-_96px))] [margin:auto] [padding:50px_0_90px] [@media(max-width:_1000px)]:[width:calc(100%_-_56px)] [@media(max-width:_760px)]:[width:calc(100%_-_40px)] [@media(max-width:_760px)]:[padding:35px_0_60px] [@media(prefers-reduced-motion:_reduce)]:[&_*]:[transition:none]! [@media(prefers-reduced-motion:_reduce)]:[&_*::before]:[transition:none]! [@media(prefers-reduced-motion:_reduce)]:[&_*::after]:[transition:none]!" id="solucoes" ref={root} aria-labelledby="services-title">
      <div className="service-heading mb-14 flex items-end justify-between gap-10 max-md:flex-col max-md:items-start">
        <div>
          <span className="service-eyebrow mb-5 block text-[13px] font-semibold tracking-[1.7px] text-accent max-[650px]:mb-4">01 / SOLUÇÕES SOB MEDIDA</span>
          <h2 id="services-title" className="text-[clamp(36px,5vw,64px)] leading-[1.05] tracking-[-0.055em]">Sites e aplicativos.<br /><span className="text-accent">Para o que você precisa.</span></h2>
        </div>
        <p className="max-w-[320px] text-lg leading-relaxed text-muted">Da divulgação da sua empresa à organização do trabalho. Escolha uma solução e conheça o que podemos desenvolver.</p>
      </div>
      <nav className="service-chapters mb-4 grid grid-cols-3 gap-6 max-[760px]:grid-cols-1" aria-label="Tipos de serviço">
        {offerings.map(({ id, label, icon: Icon }, i) => (
          <a key={id} href={`#servico-${id}`} aria-current={i === 0 ? 'step' : undefined} className="group flex min-h-[205px] flex-col rounded-[22px] border-2 border-ink bg-[#f4e7d5] p-6 shadow-[5px_5px_0_#171719] transition-[translate,rotate,box-shadow,background-color] duration-300 hover:-translate-y-1 hover:-rotate-1 hover:bg-[#ffe1d4] hover:shadow-[8px_8px_0_#171719] aria-current:bg-[#ffe1d4] focus-visible:outline-offset-8 motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:rotate-0 max-[760px]:min-h-0">
            <span className="mb-7 flex w-full items-start justify-between"><span className="font-display text-5xl font-extrabold leading-none tracking-[-0.06em] text-accent">0{i + 1}</span><Icon size={26} strokeWidth={1.5} className="transition-transform duration-300 group-hover:rotate-12 motion-reduce:transition-none" /></span>
            <span className="mt-auto flex w-full items-center justify-between gap-4 border-t border-ink/20 pt-4"><span className="text-lg font-bold tracking-[-0.03em]">{label}</span><ArrowDown size={20} className="shrink-0 text-accent transition-transform duration-300 group-hover:translate-y-1 motion-reduce:transition-none" /></span>
          </a>
        ))}
      </nav>
      <div className="service-track [display:grid] [grid-template-columns:minmax(0,_.85fr)_minmax(0,_1.15fr)] [gap:6%] [position:relative] [align-items:start] [@media(max-width:_1000px)]:[gap:4%] [@media(max-width:_760px)]:[display:block]">
        <div className="service-narrative [&_.service-scene]:[display:none] [@media(max-width:_760px)]:[&_.service-scene]:[display:block] [@media(max-width:_760px)]:[&_.service-scene]:[width:100%] [@media(max-width:_760px)]:[&_.service-scene]:[height:auto] [@media(max-width:_760px)]:[&_.service-scene]:[aspect-ratio:1_/_1.12]">
          {offerings.map((offering, i) => (
            <article className="service-story [min-height:max(690px,_90svh)] [display:flex] [align-items:center] [padding:70px_0] [scroll-margin-top:110px] [border-bottom:1px_solid_#e3ded6] [--scene-progress:1] [&:last-child]:[border-bottom:0] [&_h3]:[font-family:'Manrope',_sans-serif] [&_h3]:[font-size:clamp(40px,_4vw,_58px)] [&_h3]:[letter-spacing:-.055em] [&_h3]:[line-height:1.08] [&_h3]:[font-weight:800] [&_h3]:[margin:28px_0] [&_h3]:[text-wrap:balance] [&_h3_>_span]:[display:block] [&_h3_em]:[font-family:inherit] [&_h3_em]:[font-style:normal] [&_h3_em]:[font-weight:inherit] [&_h3_em]:[color:var(--accent)] [&_ul]:[display:flex] [&_ul]:[flex-wrap:wrap] [&_ul]:[gap:10px] [&_ul]:[list-style:none] [&_ul]:[padding:0] [&_ul]:[margin:28px_0_32px] [&_li]:[display:flex] [&_li]:[align-items:center] [&_li]:[gap:7px] [&_li]:[font-size:15px] [&_li]:[padding:9px_12px] [&_li]:[border:1px_solid_#e2ddd4] [&_li]:[background:#f0eee8] [&_li]:[border-radius:8px] [&_li]:[color:#56544f] [&_li_svg]:[color:var(--accent)] [&_li_svg]:[flex-shrink:0] [@media(max-width:_1000px)]:[&_h3]:[font-size:clamp(36px,_4vw,_46px)] [@media(max-width:_760px)]:[display:grid] [@media(max-width:_760px)]:[gap:35px] [@media(max-width:_760px)]:[min-height:0] [@media(max-width:_760px)]:[padding:48px_0] [@media(max-width:_760px)]:[&_h3]:[font-size:clamp(38px,_9vw,_56px)]" id={`servico-${offering.id}`} key={offering.id}>
              <div className="service-story-copy w-full [&>p]:max-w-[460px] [&>p]:text-[18px] [&>p]:leading-[1.8] [&>p]:text-muted [&_h3]:text-[clamp(32px,3.6vw,52px)]! [&_h3]:my-7! [&_ul]:gap-2! [&_li]:rounded-full! [&_li]:border-ink/20! [&_li]:bg-transparent! [&_li]:text-sm!">
                <div className="service-story-label inline-flex items-center gap-3 text-sm font-semibold text-accent [&>span]:tabular-nums [&>span]:text-xs [&>span]:text-muted"><span>0{i + 1}</span>{offering.label}</div>
                <h3>{offering.title.split('\n').map((line, index) => <span key={line}>{index ? <em>{line}</em> : line}</span>)}</h3>
                <p>{offering.text}</p>
                <ul>{offering.tags.map(tag => <li key={tag}><Check size={16} />{tag}</li>)}</ul>
                <button className="service-start group inline-flex items-center gap-5 rounded-full border-2 border-ink bg-ink px-5 py-3 text-sm font-bold text-paper shadow-[3px_3px_0_#d93622] transition-[background-color,box-shadow] duration-300 hover:bg-accent hover:shadow-[5px_5px_0_#171719] motion-reduce:transition-none [&>span]:grid [&>span]:h-8 [&>span]:w-8 [&>span]:place-items-center [&>span]:rounded-full [&>span]:bg-paper [&>span]:text-ink [&_svg]:transition-transform [&_svg]:duration-300 hover:[&_svg]:rotate-45 motion-reduce:[&_svg]:transition-none" onClick={onStartProject}>Vamos criar juntos <span><ArrowUpRight size={20} /></span></button>
              </div>
              <Scene offering={offering} index={i} />
            </article>
          ))}
        </div>
        <div className="service-pinned [--card-height:min(570px,_calc(100svh_-_140px))] [position:sticky] [top:calc(112px_+_(100svh_-_112px_-_var(--card-height))_/_2)] [height:var(--card-height)] [margin-top:max(60px,_calc(45svh_-_285px))] [&_.service-scene]:[position:absolute] [&_.service-scene]:[inset:0] [&_.service-scene]:[height:100%] [&_.service-scene]:[opacity:0] [&_.service-scene]:[visibility:hidden] [&_.service-scene]:[transform:translateY(18px)_scale(.98)] [&_.service-scene]:[transition:opacity_.5s,_transform_.65s_cubic-bezier(.22,_1,_.36,_1),_visibility_.5s] [&_.service-scene]:[pointer-events:none] [&_.service-scene[data-active=true]]:[opacity:1] [&_.service-scene[data-active=true]]:[visibility:visible] [&_.service-scene[data-active=true]]:[transform:none] [&_.scene-preview]:[transition:transform_.8s_cubic-bezier(.22,_1,_.36,_1)] [&_.scene-preview]:[transform:translateY(35px)_rotate(-2deg)_scale(.95)] [&_[data-active=true]_.scene-preview]:[transform:none] [@media(max-width:_760px)]:[display:none] [@media(prefers-reduced-motion:_reduce)]:[&_.service-scene]:[transform:none] [@media(prefers-reduced-motion:_reduce)]:[&_.scene-preview]:[transform:none]" aria-hidden="true">
          {offerings.map((offering, i) => <Scene key={offering.id} offering={offering} index={i} pinned />)}
        </div>
      </div>
    </section>
  );
}
