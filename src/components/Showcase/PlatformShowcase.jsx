import BrandLogo from "../ui/BrandLogo";
import { Landing, Mobile, Desktop } from "../sections/ServiceMockups";
import "./platform-showcase.css";

// Illustrative interfaces, not customer projects or live product controls.
export default function PlatformShowcase() {
  return (
    <figure className="platform-showcase" aria-label="Exemplos de landing page, dashboard de opera??es e aplicativo de bem-estar">
      <div className="platform-stage" aria-hidden="true">
        <div className="platform-shadow" />
        <div className="device-monitor">
          <div className="monitor-frame">
            <i className="monitor-camera" />
            <div className="monitor-screen"><div className="hero-desktop-canvas"><Desktop /></div></div>
          </div>
          <div className="monitor-chin"><BrandLogo /></div>
          <div className="monitor-neck" /><div className="monitor-foot" />
        </div>
        <div className="device-browser">
          <div className="hero-browser-chrome"><i /><i /><i /><span>goengine.studio</span><b>+</b></div>
          <div className="hero-landing-canvas"><Landing /></div>
        </div>
        <div className="device-mobile"><div className="hero-mobile-canvas"><Mobile variant="overview" /></div></div>
      </div>
    </figure>
  );
}
