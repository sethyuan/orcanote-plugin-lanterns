import { useEffect, useState } from "react";
import { useSnapshot } from "valtio";
import { pluginName } from "../main";

const INTERVAL_MS = 4000; // 4 seconds

function Lantern({ char, className }: { char: string; className: string }) {
  return (
    <div className="lanterns-lantern-container">
      <div className={`lanterns-lantern ${className}`}>
        <div className="lanterns-knot" />
        <div className="lanterns-rope" />
        <div className="lanterns-body">
          <div className="lanterns-rib lanterns-rib-left" />
          <div className="lanterns-rib lanterns-rib-right" />
          <span className="lanterns-char" key={char}>
            {char}
          </span>
        </div>
        <div className="lanterns-tassel" />
      </div>
    </div>
  );
}

export function LanternOverlay() {
  const { plugins } = useSnapshot(orca.state);
  const plugin = plugins[pluginName];
  const settings = plugin?.settings;

  const chars = settings?.lanternChars || "春节快乐";
  const [showSecondary, setShowSecondary] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowSecondary((prev: boolean) => !prev);
    }, INTERVAL_MS);
    return () => clearInterval(interval);
  }, []);

  const firstChar = showSecondary ? chars[2] || "" : chars[0] || "";
  const secondChar = showSecondary ? chars[3] || "" : chars[1] || "";

  return (
    <div className="lanterns-overlay" aria-hidden="true">
      <div className="lanterns-wrap">
        <Lantern char={firstChar} className="lanterns-first" />
        <Lantern char={secondChar} className="lanterns-second" />
      </div>
    </div>
  );
}
