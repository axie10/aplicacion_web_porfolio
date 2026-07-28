import { useEffect, useState } from "react";
import "./BootLoader.css";

const LINES = [
  "> initializing secure connection...",
  "> verifying node signature... OK",
  "> syncing blockchain state...",
  "> loading portfolio: jose-manuel-mosquete-abreu.eth",
  "> access granted",
];

const LINE_INTERVAL = 380;
const HOLD_AFTER = 550;

export default function BootLoader() {
  const [visibleLines, setVisibleLines] = useState(0);
  const [closing, setClosing] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (visibleLines >= LINES.length) {
      const t = setTimeout(() => setClosing(true), HOLD_AFTER);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setVisibleLines((v) => v + 1), LINE_INTERVAL);
    return () => clearTimeout(t);
  }, [visibleLines]);

  useEffect(() => {
    if (!closing) return;
    const t = setTimeout(() => setDone(true), 500);
    return () => clearTimeout(t);
  }, [closing]);

  const skip = () => {
    setVisibleLines(LINES.length);
    setClosing(true);
  };

  if (done) return null;

  return (
    <div
      className={`boot-loader ${closing ? "boot-loader--closing" : ""}`}
      onClick={skip}
      role="presentation"
    >
      <div className="boot-loader__panel">
        {LINES.slice(0, visibleLines).map((line, i) => (
          <p key={line} className="boot-loader__line">
            {line}
            {i === visibleLines - 1 && <span className="boot-loader__cursor" />}
          </p>
        ))}
        <div className="boot-loader__bar">
          <div
            className="boot-loader__bar-fill"
            style={{ width: `${(visibleLines / LINES.length) * 100}%` }}
          />
        </div>
      </div>
      <span className="boot-loader__skip">click to skip</span>
    </div>
  );
}
