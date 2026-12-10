import { ArrowUpRight, ArrowRight, Play, LayoutGrid, BarChart3, CalendarDays, Settings, Check, Plus } from "lucide-react";
import BrandLogo from "../ui/BrandLogo";
import "./site-mockup.css";

function ProductPanel() {
  return <div className="site-product-panel">
    <header><BrandLogo className="panel-brand" /><span>Seu dia, em movimento.</span><small>Buscar no seu workspace...</small><i>J</i></header>
    <div className="site-product-layout"><nav><LayoutGrid /><BarChart3 /><CalendarDays /><Settings /></nav><main>
      <div className="panel-overview"><div className="panel-summary"><small><i /> VISÃO GERAL</small><h5>Bom dia, Julia.</h5><p>Do planejamento à entrega,<br /><b>cada detalhe no lugar.</b></p><div><span><Check /> 3 entregas concluídas</span><span>Ver atividade <ArrowUpRight /></span></div></div><div className="panel-approval"><small>PRECISA DE VOCÊ <i>02</i></small><strong>Nova proposta de layout</strong><p>Página inicial · Versão 03</p><div><span>Aprovar <Check /></span><span>Revisar</span></div></div></div>
      <div className="panel-widgets"><div className="panel-metric"><small>Projetos em andamento <ArrowUpRight /></small><b>08<span>+2 nesta semana</span></b><div className="panel-bars">{[30,50,40,75,60,90,80,100].map((height,i)=><i key={i} style={{height: `${height}%`}} />)}</div></div><div className="panel-metric accent"><small>Entregas do mês <Check /></small><b>24<span>Tudo no prazo</span></b><div className="panel-progress"><i /></div></div><div className="panel-schedule"><small>SUA AGENDA <Plus /></small><div><b>09:00</b><span>Alinhamento do projeto</span></div><div><b>11:30</b><span>Revisão de design</span></div><div><b>15:00</b><span>Próxima entrega</span></div></div></div>
    </main></div>
  </div>;
}

export default function SiteMockup({ compact = false }) {
  return <div className={`mk-site ${compact ? "compact" : ""}`}>
    <header><BrandLogo className="site-brand" /><nav>Soluções <span>Projetos</span><span>Sobre</span></nav><span className="site-nav-cta">Vamos conversar <ArrowUpRight /></span></header>
    <div className="site-hero-copy"><span className="site-kicker"><b>GO!</b> Seu próximo passo começa aqui <ArrowRight /></span><h4>Seu negócio em movimento.<br /><em>O digital a seu favor.</em></h4><p>Sites, aplicativos e sistemas que simplificam o seu dia.<br />Design e tecnologia para transformar boas ideias em experiências.</p><div className="site-actions"><span>Vamos criar juntos <ArrowUpRight /></span><span><Play /> Conheça as soluções</span></div><small>Feito sob medida. Pensado para você.</small></div>
    <div className="site-product-stage"><ProductPanel /></div>
  </div>;
}
