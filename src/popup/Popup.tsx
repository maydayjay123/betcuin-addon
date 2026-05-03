import { useState, useEffect, useCallback, useRef } from "react";
import { translate } from "../translator/engine";
import { reverseTranslate } from "../translator/reverse";
import type { Strength, Preset } from "../translator/types";

type Direction = "en→bc" | "bc→en";
type PageMode = false | "forward" | "reverse";

const BETCUIN_CA = "7pkdB6GHX8yxdxiZFeDiNwRY8aD56eAB11QpRd54PLMT";
const SOL_MINT = "So11111111111111111111111111111111111111112";
const JUP_URL = `https://jup.ag/swap?sell=${SOL_MINT}&buy=${BETCUIN_CA}`;

const STRENGTHS: { value: Strength; label: string }[] = [
  { value: "soft", label: "Soft" },
  { value: "medium", label: "Medium" },
  { value: "full", label: "Full Degen" },
];

const PRESETS: { value: Preset; label: string }[] = [
  { value: "standard", label: "Standard" },
  { value: "whitepaper", label: "Whitepaper" },
  { value: "shitpost", label: "Shitpost" },
  { value: "schizo", label: "Schizo" },
];

async function sendToTab(tabId: number, msg: object): Promise<unknown> {
  return new Promise((resolve) => {
    chrome.tabs.sendMessage(tabId, msg, (resp) => {
      if (chrome.runtime.lastError) {
        chrome.scripting.executeScript(
          { target: { tabId }, files: ["content/content-script.js"] },
          () => {
            if (chrome.runtime.lastError) { resolve(null); return; }
            chrome.tabs.sendMessage(tabId, msg, (r) => {
              chrome.runtime.lastError;
              resolve(r ?? null);
            });
          }
        );
        return;
      }
      resolve(resp ?? null);
    });
  });
}

interface PriceData {
  price: string;
  change24h: string;
  positive: boolean;
}

export function Popup() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [strength, setStrength] = useState<Strength>("medium");
  const [preset, setPreset] = useState<Preset>("standard");
  const [direction, setDirection] = useState<Direction>("en→bc");
  const [copied, setCopied] = useState(false);
  const [caCopied, setCaCopied] = useState(false);
  const [pageMode, setPageMode] = useState<PageMode>(false);
  const [pageLoading, setPageLoading] = useState(false);
  const [dark, setDark] = useState(false);
  const [price, setPrice] = useState<PriceData | null>(null);
  const [priceLoading, setPriceLoading] = useState(true);
  const priceInterval = useRef<ReturnType<typeof setInterval> | null>(null);

  // Apply dark mode class to body
  useEffect(() => {
    document.body.classList.toggle("dark", dark);
    chrome.storage.local.set({ dark });
  }, [dark]);

  // Auto-translate on input change
  useEffect(() => {
    if (!input.trim()) { setOutput(""); return; }
    if (direction === "en→bc") {
      setOutput(translate(input, { strength, preset, preserveCapitalization: true }));
    } else {
      setOutput(reverseTranslate(input));
    }
  }, [input, strength, preset, direction]);

  // Load saved settings + page state + price on mount
  useEffect(() => {
    chrome.storage.local.get(["strength", "preset", "direction", "dark"], (data) => {
      if (data.strength) setStrength(data.strength as Strength);
      if (data.preset) setPreset(data.preset as Preset);
      if (data.direction) setDirection(data.direction as Direction);
      if (data.dark !== undefined) setDark(!!data.dark);
    });

    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (!tabs[0]?.id) return;
      chrome.tabs.sendMessage(tabs[0].id, { type: "GET_STATE" }, (resp) => {
        chrome.runtime.lastError;
        if (resp?.active) setPageMode(resp.active);
      });
    });

    chrome.storage.local.get(["selectedText"], (data) => {
      if (data.selectedText) {
        setInput(data.selectedText);
        chrome.storage.local.remove("selectedText");
      }
    });

    fetchPrice();
    priceInterval.current = setInterval(fetchPrice, 30000);
    return () => { if (priceInterval.current) clearInterval(priceInterval.current); };
  }, []);

  const fetchPrice = async () => {
    try {
      const res = await fetch(
        `https://api.dexscreener.com/latest/dex/tokens/${BETCUIN_CA}`,
        { signal: AbortSignal.timeout(8000) }
      );
      const data = await res.json();
      const pair = data?.pairs?.[0];
      if (!pair) { setPriceLoading(false); return; }
      const p = parseFloat(pair.priceUsd ?? "0");
      const change = parseFloat(pair.priceChange?.h24 ?? "0");
      // Format small prices cleanly: count leading zeros after decimal
      let priceStr: string;
      if (p === 0) {
        priceStr = "$0";
      } else if (p >= 1) {
        priceStr = `$${p.toFixed(2)}`;
      } else if (p >= 0.01) {
        priceStr = `$${p.toFixed(4)}`;
      } else {
        // e.g. 0.00008534 → find how many leading zeros, then show 4 sig digits
        const zeros = Math.max(0, Math.floor(-Math.log10(p)) - 1);
        priceStr = `$${p.toFixed(zeros + 4)}`;
      }
      setPrice({
        price: priceStr,
        change24h: `${change >= 0 ? "+" : ""}${change.toFixed(2)}%`,
        positive: change >= 0,
      });
    } catch {
      // silently fail
    } finally {
      setPriceLoading(false);
    }
  };

  const saveSettings = useCallback((s: Strength, p: Preset, dir: Direction) => {
    chrome.storage.local.set({ strength: s, preset: p, direction: dir });
  }, []);

  const handleCopy = () => {
    if (!output) return;
    navigator.clipboard.writeText(output).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  const handleClear = () => { setInput(""); setOutput(""); };

  const handleCopyCa = () => {
    navigator.clipboard.writeText(BETCUIN_CA).then(() => {
      setCaCopied(true);
      setTimeout(() => setCaCopied(false), 1500);
    });
  };

  const handleSwap = () => {
    const newDir: Direction = direction === "en→bc" ? "bc→en" : "en→bc";
    const oldOutput = output;
    setInput(oldOutput);
    setDirection(newDir);
    saveSettings(strength, preset, newDir);
  };

  const sendPageMsg = async (msg: object, newMode: PageMode) => {
    setPageLoading(true);
    const tabs = await new Promise<chrome.tabs.Tab[]>((r) =>
      chrome.tabs.query({ active: true, currentWindow: true }, r)
    );
    const tabId = tabs[0]?.id;
    if (!tabId) { setPageLoading(false); return; }
    await sendToTab(tabId, msg);
    setPageMode(newMode);
    setPageLoading(false);
  };

  const handleBetcuinPage = () => {
    if (pageMode === "forward") {
      sendPageMsg({ type: "REVERT_PAGE" }, false);
    } else {
      sendPageMsg({ type: "TRANSLATE_PAGE", strength, preset }, "forward");
    }
  };

  const handleReversePage = () => {
    if (pageMode === "reverse") {
      sendPageMsg({ type: "REVERT_PAGE" }, false);
    } else {
      sendPageMsg({ type: "REVERSE_PAGE" }, "reverse");
    }
  };

  const isReverse = direction === "bc→en";

  return (
    <div className="popup">
      {/* Header */}
      <header className="header">
        <div className="logo">₿</div>
        <div className="title-block">
          <h1 className="title">Betcuin Translator</h1>
          <p className="subtitle">piir-tu-piir txt translashun</p>
        </div>
        <div className="header-actions">
          {/* Price badge */}
          <div className="price-badge">
            {priceLoading ? (
              <span className="price-loading">...</span>
            ) : price ? (
              <>
                <span className="price-val">{price.price}</span>
                <span className={`price-change ${price.positive ? "up" : "down"}`}>
                  {price.change24h}
                </span>
              </>
            ) : (
              <span className="price-loading">—</span>
            )}
          </div>
          {/* Dark mode toggle */}
          <button
            className={`btn-icon ${dark ? "btn-icon--active" : ""}`}
            onClick={() => setDark(!dark)}
            title={dark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {dark ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="12" r="5"/>
                <line x1="12" y1="1" x2="12" y2="3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <line x1="12" y1="21" x2="12" y2="23" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <line x1="1" y1="12" x2="3" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <line x1="21" y1="12" x2="23" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* Controls */}
      <div className="controls-row">
        <label className="ctrl-label">
          Strength
          <select
            className="select"
            value={strength}
            disabled={isReverse}
            onChange={(e) => {
              const v = e.target.value as Strength;
              setStrength(v);
              saveSettings(v, preset, direction);
            }}
          >
            {STRENGTHS.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
        </label>

        <label className="ctrl-label">
          Preset
          <select
            className="select"
            value={preset}
            disabled={isReverse}
            onChange={(e) => {
              const v = e.target.value as Preset;
              setPreset(v);
              saveSettings(strength, v, direction);
            }}
          >
            {PRESETS.map((p) => (
              <option key={p.value} value={p.value}>{p.label}</option>
            ))}
          </select>
        </label>
      </div>

      {/* Textareas */}
      <div className="textareas">
        <div className="textarea-wrap">
          <label className="area-label">{isReverse ? "Betcuin" : "English"}</label>
          <textarea
            className="area"
            placeholder={isReverse ? "Paste Betcuin txt hir..." : "Paste ur txt hir..."}
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </div>

        <div className="swap-col">
          <button className="btn-swap" onClick={handleSwap} title="Swap direction">⇄</button>
        </div>

        <div className="textarea-wrap">
          <label className="area-label">{isReverse ? "English" : "Betcuin"}</label>
          <textarea
            className="area area-output"
            placeholder={isReverse ? "English output..." : "Betcuin output..."}
            value={output}
            readOnly
          />
        </div>
      </div>

      {/* Buttons */}
      <div className="btn-row">
        <button className="btn btn-orange" onClick={handleCopy} disabled={!output}>
          {copied ? "Copied!" : "Copy"}
        </button>
        <button className="btn btn-ghost" onClick={handleClear}>Clear</button>
      </div>

      {/* Page mode buttons */}
      <div className="page-row">
        <button
          className={`btn btn-page ${pageMode === "forward" ? "btn-active" : "btn-ghost"}`}
          onClick={handleBetcuinPage}
          disabled={pageLoading || pageMode === "reverse"}
        >
          {pageMode === "forward" ? "↩ Revert Page" : "Betcuin Page"}
        </button>
        <button
          className={`btn btn-page ${pageMode === "reverse" ? "btn-active" : "btn-ghost"}`}
          onClick={handleReversePage}
          disabled={pageLoading || pageMode === "forward"}
        >
          {pageMode === "reverse" ? "↩ Revert Page" : "→ English Page"}
        </button>
      </div>

      {/* Footer */}
      <div className="footer">
        <a href="https://betcuin.org" target="_blank" rel="noreferrer" className="footer-link">
          betcuin.org ↗
        </a>
        <span className="footer-sep">·</span>
        <a href={JUP_URL} target="_blank" rel="noreferrer" className="footer-link footer-link--jup">
          Buy on Jup ↗
        </a>
        <span className="footer-sep">·</span>
        <span
          className={`footer-ca${caCopied ? " footer-ca--copied" : ""}`}
          title="Click to copy CA"
          onClick={handleCopyCa}
        >
          {caCopied ? "✓ Copied!" : `CA: ${BETCUIN_CA.slice(0, 6)}…${BETCUIN_CA.slice(-4)}`}
        </span>
      </div>
    </div>
  );
}
