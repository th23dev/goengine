import { Search, Heart, Play, Pause, SkipBack, SkipForward, Home, Library, Headphones } from "lucide-react";
import BrandLogo from "../ui/BrandLogo";
import "./music-mockup.css";

export default function MusicMockup() {
  return <div className="music-app"><div className="music-status"><span>9:41</span><i /><span>••• ▰</span></div><header><BrandLogo light /><Search /></header><div className="music-heading"><small>O SEU MOMENTO. O SEU SOM.</small><h4>Dê play<br />no seu dia.</h4></div><div className="music-feature"><span>SELEÇÃO GOENGINE</span><div className="music-cover-record"><i /></div><h5>Frequência<br />criativa.</h5><footer><span>24 faixas · 1h 32min</span><b><Play /></b></footer></div><div className="music-section"><h5>Seu próximo play</h5><span>Ver tudo</span></div><div className="music-playlists"><div className="music-focus"><Headphones /><strong>Modo foco</strong><small>Menos ruído. Mais ideias.</small></div><div className="music-flow"><span>〰</span><strong>Em movimento</strong><small>Encontre seu ritmo.</small></div></div><div className="music-track"><span className="music-track-cover">g.</span><div><strong>Novos caminhos</strong><small>Sessões GoEngine</small></div><Heart /><Pause /></div><nav><span><Home />Início</span><span><Search />Explorar</span><span><Library />Biblioteca</span></nav><div className="music-home" /></div>;
}

export function MusicDetail() {
  return <div className="music-detail"><header><Headphones /><span>TOCANDO AGORA</span><Heart /></header><h5>Novos caminhos</h5><small>Sessões GoEngine · Vol. 01</small><div className="music-timeline"><i /></div><div className="music-times"><span>1:42</span><span>3:56</span></div><footer><SkipBack /><span><Pause /></span><SkipForward /></footer></div>;
}
