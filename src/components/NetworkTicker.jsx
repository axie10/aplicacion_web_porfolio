import { useEffect, useState } from "react";

const ENDPOINT =
  "https://api.coingecko.com/api/v3/simple/price?ids=ethereum&vs_currencies=usd&include_24hr_change=true";
const POLL_MS = 45000;

export default function NetworkTicker() {
  const [state, setState] = useState({ status: "loading", price: null, change: null });

  useEffect(() => {
    let cancelled = false;

    const fetchPrice = async () => {
      try {
        const res = await fetch(ENDPOINT);
        if (!res.ok) throw new Error("bad response");
        const data = await res.json();
        const price = data?.ethereum?.usd;
        const change = data?.ethereum?.usd_24h_change;
        if (!cancelled && typeof price === "number") {
          setState({ status: "live", price, change });
        }
      } catch {
        if (!cancelled) {
          setState((prev) =>
            prev.status === "live" ? prev : { status: "offline", price: null, change: null }
          );
        }
      }
    };

    fetchPrice();
    const interval = setInterval(fetchPrice, POLL_MS);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  if (state.status === "loading") {
    return (
      <div className="network-ticker network-ticker--loading">
        <span className="network-ticker__dot" />
        <span>SYNCING…</span>
      </div>
    );
  }

  if (state.status === "offline") {
    return (
      <div className="network-ticker network-ticker--offline">
        <span className="network-ticker__dot" />
        <span>OFFLINE</span>
      </div>
    );
  }

  const up = state.change >= 0;

  return (
    <div className="network-ticker" title="Live ETH price (CoinGecko)">
      <span className="network-ticker__dot" />
      <span className="network-ticker__label">Ξ ETH</span>
      <span className="network-ticker__price">
        $
        {state.price.toLocaleString("en-US", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}
      </span>
      <span
        className={`network-ticker__change ${
          up ? "network-ticker__change--up" : "network-ticker__change--down"
        }`}
      >
        {up ? "▲" : "▼"} {Math.abs(state.change).toFixed(2)}%
      </span>
    </div>
  );
}
