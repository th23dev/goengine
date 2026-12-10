import { Bell, Menu, Home, Flame, PieChart, ChevronLeft, Search, CalendarDays, Plus, ArrowUpRight, Weight, Utensils, Droplets, Fish, Apple, Coffee, Check } from "lucide-react";
import BrandLogo from "../ui/BrandLogo";
import "./app-mockup.css";

function Overview() {
  return <><div className="well-greeting"><small>UM NOVO DIA, NO SEU RITMO.</small><h4>Bom dia, Julia.</h4></div>
    <div className="well-progress"><span><PieChart /> Seu progresso</span><div><strong>80<span>%</span></strong><aside><Flame /><b>1.350</b><small>kcal consumidas</small></aside></div><footer><span>Meta de hoje</span><b>Quase lá!</b></footer><div className="well-progress-track"><i /></div></div>
    <div className="well-overview-grid"><div className="well-weight"><span><Weight /> Peso atual</span><strong>70,5<small> kg</small></strong><p>↘ 3 kg neste mês</p><svg viewBox="0 0 100 26" fill="none"><path d="M0 5 15 9 28 7 40 14 55 12 70 20 85 17 100 24" stroke="currentColor" strokeWidth="2" /></svg></div><div className="well-burn"><span><Flame /> Em movimento</span><svg viewBox="0 0 100 32" fill="none"><path d="M0 24Q8 6 17 20T35 15 50 20 65 10 80 16 100 3" stroke="currentColor" strokeWidth="2" /></svg><strong>420<small> kcal</small></strong><p>+12% nesta semana</p></div></div>
    <div className="well-breakfast"><header><span><Coffee /> Café da manhã<small>260 kcal</small></span><Plus /></header><div className="well-nutrients">{[["Proteínas","18 g"],["Carbos","32 g"],["Gorduras","8 g"]].map(([label,value])=><span key={label}>{label}<b>{value}</b></span>)}</div><footer><span>Hoje ⌄</span><span>Ver refeição <ArrowUpRight /></span></footer></div>
    <div className="well-water"><Droplets /><span>Hidratação<strong>1,5 / 2 litros</strong></span><div>{[0,1,2,3,4,5,6,7].map(i=><i key={i} className={i<6?"filled":""} />)}</div></div>
  </>;
}
function Nutrition() {
  return <><div className="well-diary-heading"><div><small>SEU DIÁRIO</small><h4>Nutrição</h4></div><CalendarDays /></div><div className="well-week">{["S","T","Q","Q","S","S","D"].map((day,i)=><div key={i}><span>{day}</span><b className={i===2?"selected":""}>{14+i}</b></div>)}</div>
    <div className="well-budget"><small>Ainda no seu plano</small><strong>1.148<span> kcal</span></strong><div className="well-budget-bar"><i /><i /><i /><i /></div><footer><span><i /> Consumidas</span><span>Meta: 2.000 kcal</span></footer></div>
    <div className="well-food-grid">{[[Apple,"Frutas",126,"28 g","fruit"],[Fish,"Peixes",248,"32 g","fish"],[Utensils,"Almoço",486,"45 g","lunch"],[Coffee,"Lanches",140,"18 g","snack"]].map(([Icon,name,kcal,grams,color])=><div className={`well-food ${color}`} key={name}><header><Icon /><span>⋮</span></header><h5>{name}</h5><span>Energia<strong>{kcal}<small> kcal</small></strong></span><footer><span>{color==="fish"?"Proteínas":"Carboidratos"}<b>{grams}</b></span><Plus /></footer></div>)}</div>
    <div className="well-diary-note"><Check /><span>Tudo registrado.<b>Um cuidado de cada vez.</b></span><ArrowUpRight /></div>
  </>;
}
export default function AppMockup({ variant = "nutrition" }) {
  const overview=variant==="overview";
  return <div className={`mk-task-app well-app ${overview?"overview":"nutrition"}`}><div className="app-status"><span>9:41</span><i /><span>••• ▰</span></div><header><span className="well-tool">{overview?<Menu />:<ChevronLeft />}</span><BrandLogo className="app-brand" /><span className="well-tool">{overview?<Bell />:<Search />}</span></header>{overview?<Overview />:<Nutrition />}<nav><span className={overview?"active":""}><Home /></span><span className={!overview?"active":""}><Flame /></span><span><PieChart /></span></nav><div className="app-home" /></div>;
}
export function AppTaskDetail() {
  return <div className="well-meal-detail"><header><Utensils /><span>PLANO DO DIA</span><span>12:30</span></header><div className="well-plate"><i /><i /><i /><i /></div><h5>Equilíbrio no prato.</h5><div className="well-meal-values"><span>Energia<b>486 kcal</b></span><span>Proteínas<b>32 g</b></span><span>Fibras<b>8 g</b></span></div><footer><Check /> Refeição registrada <ArrowUpRight /></footer></div>;
}
