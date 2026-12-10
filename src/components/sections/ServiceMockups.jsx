import "./service-mockups.css";
import Desktop, { DesktopDetail } from "./DesktopMockup";
import Landing from "./SiteMockup";
import MusicMockup, { MusicDetail } from "./MusicMockup";

export { default as Landing } from "./SiteMockup";

export { default as Mobile } from "./AppMockup";

export { default as Desktop } from "./DesktopMockup";

export function SceneDetail({ type }) {
  if (type === "landing") return <div className="scene-responsive-page mk-orbit-phone"><div className="responsive-speaker" /><Landing compact /><div className="responsive-home" /></div>;
  if (type === "mobile") return <MusicDetail />;
  return <DesktopDetail />;
}

export default function Preview({ type }) {
  if (type === "mobile") return <div className="service-phone service-device"><MusicMockup /></div>;
  return <div className={`${type === "landing" ? "service-browser" : "service-desktop"} service-device mk-window`}><div className="mk-window-bar"><i /><i /><i /><span>{type === "landing" ? "goengine.studio" : "goengine — novas ideias"}</span></div>{type === "landing" ? <Landing /> : <Desktop />}</div>;
}
