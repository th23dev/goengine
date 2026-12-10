import { LayoutDashboard, MapPin, Layers, BarChart3, TrendingUp, FileText, Settings, Users, Monitor, Search, Bell, CalendarDays, Wifi, RefreshCw, Activity, ArrowUpRight } from "lucide-react";
import BrandLogo from "../ui/BrandLogo";
import "./desktop-mockup.css";

const heatColors = ["#362c2b", "#67372e", "#973e2e", "#ce4930", "#e96443", "#ed9472", "#f2c5a8"];
function Heatmap() {
  const cells = [];
  for (let row = 0; row < 18; row++) {
    for (let col = 0; col < 19; col++) {
      const x = 22 + col * 15 + (row % 2) * 7.5;
      const y = 24 + row * 13;
      const distance = ((x - 165) / 137) ** 2 + ((y - 139) / 115) ** 2;
      if (distance > 1.05 + Math.sin(row * 2 + col) * .12) continue;
      const active = distance < .72 && (row * 7 + col * 3) % 11 > 1;
      const color = active ? heatColors[2 + ((row * 13 + col * 7) % 5)] : heatColors[(row + col) % 5 === 0 ? 1 : 0];
      cells.push(<path key={`${row}-${col}`} d={`M${x - 7},${y}l3.5,-6h7l3.5,6 -3.5,6h-7Z`} fill={color} stroke="#1c1c20" strokeWidth=".8" />);
    }
  }
  return <svg className="dash-heatmap" viewBox="0 0 330 280" fill="none"><path d="M0 70H330M0 140H330M0 210H330M82 0V280M165 0V280M247 0V280" stroke="#ffffff07" />{cells}<path d="M174 0V280M0 168H330" stroke="#ffffff35" strokeDasharray="3 4" /><path d="M167 168l3.5-6h7l3.5 6-3.5 6h-7Z" fill="#f8d8c0" stroke="white" strokeWidth="1.5" /><circle cx="174" cy="168" r="15" stroke="#fff8" strokeDasharray="2 3" /></svg>;
}

function TrendChart() {
  return <svg className="dash-line-chart" viewBox="0 0 200 92" fill="none"><path d="M0 24H200M0 58H200M0 88H200" stroke="#ffffff0a" /><path d="M3 81C20 80 21 12 42 19S58 83 78 62 95 50 108 55 127 0 143 13 149 84 168 83 181 37 198 28" stroke="#e96949" strokeWidth="2" /><path d="M102 53V90" stroke="#d9362244" strokeWidth="6" /><circle cx="102" cy="53" r="3" fill="#171719" stroke="#ffd2b8" strokeWidth="1.5" /></svg>;
}

export default function DesktopMockup() {
  return <div className="mk-dashboard">
    <aside className="dash-sidebar"><BrandLogo light className="dash-brand" /><small>VISÃO GERAL</small>{[[LayoutDashboard,"Dashboard"],[MapPin,"Mapa ao vivo"],[Layers,"Operações"],[BarChart3,"Relatórios"]].map(([Icon,label],i)=><div className={i===0?"active":""} key={label}><Icon />{label}</div>)}<small>INDICADORES</small><div><TrendingUp />Tendências</div><div><FileText />Documentos</div><small>WORKSPACE</small><div><Settings />Configurações</div><div><Users />Minha equipe <b>12</b></div><div><Monitor />Dispositivos</div><footer><i>J</i><span>Julia Martins<small>Equipe GoEngine</small></span></footer></aside>
    <main className="dash-main"><header><h4>Dashboard</h4><span className="dash-date"><CalendarDays /> Hoje <span>⌄</span></span><span className="dash-search"><Search /> Buscar</span><Bell /></header>
      <div className="dash-grid"><section className="dash-map"><header><h5>Mapa de atividade</h5><span><i /> Ao vivo</span></header><div className="dash-map-meta"><span><MapPin /> Operações conectadas</span><span>15:32</span></div><Heatmap /><div className="dash-location"><small>REGIÃO CENTRAL</small><strong><i /> 128 operações</strong></div><div className="dash-map-legend"><span>Intensidade</span>{heatColors.slice(1).map((color,i)=><div key={color}><i style={{background:color}} /><span>{["Muito baixa","Baixa","Moderada","Alta","Muito alta","Pico"][i]}</span></div>)}</div><div className="dash-map-coordinates">23.5505° S / 46.6333° W</div></section>
      <div className="dash-insights"><section className="dash-activity"><h5>Volume de atividade</h5><p>Movimento em toda a sua operação.</p><div className="dash-value">32<span>%</span><small>+3,2% <TrendingUp /></small></div><TrendChart /><div className="dash-hours"><span>00h</span><span>04h</span><span>08h</span><span>12h</span><span>16h</span><span>20h</span></div></section><section className="dash-health"><h5>Status do sistema <ArrowUpRight /></h5><div><Wifi /><span>Conexão</span><b><i /> Online</b></div><div><RefreshCw /><span>Última atualização</span><b>15:32</b></div><div><Monitor /><span>Dispositivos ativos</span><b>42 / 42</b></div></section><section className="dash-forecast"><h5>Capacidade operacional <Activity /></h5><strong>56<span>%</span><small>Disponível para crescer</small></strong><div>{Array.from({length:26},(_,i)=><i key={i} className={i<15?"filled":""} />)}</div><footer><span>0%</span><span>100%</span></footer></section></div></div>
    </main>
  </div>;
}

export function DesktopDetail() {
  return <div className="dash-detail"><header><Activity /><span>OPERAÇÃO EM TEMPO REAL</span><i /></header><div><strong>128</strong><span>operações<br />conectadas</span><b>+18% <ArrowUpRight /></b></div><div className="dash-detail-bars">{[25,40,35,60,46,65,55,75,62,90,79,100].map((height,i)=><i key={i} style={{height:`${height}%`}} />)}</div><footer><span>08:00</span><span>12:00</span><span>16:00</span></footer></div>;
}
