import { useState } from "react";

// ─── CHARACTER SETS ───────────────────────────────────────────────
const CHARSET = {
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  symbols: "!@#$%^&*()_+-=[]{}|;:,.<>?",
};

export default function PasswordGenerator() {
  // ─── STATE ───────────────────────────────────────────────────────
  const [password, setPassword] = useState("");
  const [length, setLength] = useState(12);
  const [options, setOptions] = useState({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: false,
  });
  const [copied, setCopied] = useState(false);
  const [strength, setStrength] = useState(""); // "weak" | "medium" | "strong"
  // ─────────────────────────────────────────────────────────────────

  // 🔧 TODO 1: Toggle an option on/off (uppercase, lowercase, numbers, symbols)
  // - Use the key param ("uppercase", "lowercase", etc.)
  // - Make sure at least ONE option stays true (don't allow all off)
  function handleToggleOption(key) {
    // your code here
    options[key];
    const updated = { ...options, [key]: !options[key] }
    const atleastOne = Object.values(updated).some(v => v === true);
    if (!atleastOne) return;
    setOptions(updated);
    
    // console.log(updated)
  }

  // 🔧 TODO 2: Calculate password strength and return "weak", "medium", or "strong"
  // Rules (you decide the exact logic, here's a suggestion):
  // - weak:   length < 8  OR only 1 option enabled
  // - strong: length >= 16 AND 3+ options enabled
  // - medium: everything else
  function calcStrength(len, opts) {
    // your code here
    // console.log(len)
    const countTrueValues = Object.values(opts).filter(v => v === true).length;

    if (len < 8 && countTrueValues == 1) {
      return "weak";
    }
    else if (len >= 16 && countTrueValues >= 3) {
      return "strong"
    }
    else {
      return "medium"
    }
  }

  // 🔧 TODO 3: Generate a random password
  // - Build a combined string from all enabled options in CHARSET
  // - If no options selected, return early (do nothing)
  // - Loop `length` times, each time pick a random char from the combined string
  //   Hint: Math.floor(Math.random() * charset.length)
  // - Set the password state
  // - Call calcStrength and set the strength state
  function generatePassword() {
    // your code here
    

    let charset = "";
     
   
    if(options.uppercase) charset += CHARSET.uppercase
    if(options.lowercase) charset += CHARSET.lowercase
    if(options.numbers) charset += CHARSET.numbers
    if(options.symbols) charset += CHARSET.symbols
    
    if(charset === "") return
    

    let password = ""
    for(let i=0; i<length; i++) {
       password += charset[Math.floor( Math.random() * charset.length)]
    }
    // console.log(password);
    setPassword(password);
    setStrength(calcStrength(length, options));
  }

  // 🔧 TODO 4: Copy password to clipboard
  // - Use navigator.clipboard.writeText(password)
  // - Set copied to true, then back to false after 2 seconds
  //   Hint: setTimeout(() => setCopied(false), 2000)
  // - If password is empty, do nothing
  function handleCopy() {
    // your code here
    if(password){
      const copy = navigator.clipboard.writeText(password);
      setCopied(true);
      setTimeout(() => {
        setCopied(false)
      }, 2000);
    }
  }

  // ─── STRENGTH COLORS ─────────────────────────────────────────────
  const strengthColor = {
    weak: "#FF6B6B",
    medium: "#FFC800",
    strong: "#4ADE80",
  }[strength] || "#333";

  const strengthWidth = {
    weak: "33%",
    medium: "66%",
    strong: "100%",
  }[strength] || "0%";

  const enabledCount = Object.values(options).filter(Boolean).length;

  // ─── RENDER ──────────────────────────────────────────────────────
  return (
    <>
      <Styles />
      <div className="page">
        <div className="card">

          {/* Header */}
          <div className="header">
            <span className="lock-icon">🔐</span>
            <div>
              <h1 className="title">Password Generator</h1>
              <p className="subtitle">Create a strong, secure password</p>
            </div>
          </div>

          {/* Password Output */}
          <div className="output-wrap">
            <span className="password-text">
              {password || "Click Generate →"}
            </span>
            <button
              className={`copy-btn ${copied ? "copied" : ""}`}
              onClick={handleCopy}
            >
              {copied ? "✓ Copied!" : "Copy"}
            </button>
          </div>

          {/* Strength Bar */}
          <div className="strength-row">
            <span className="strength-label">Strength</span>
            <div className="strength-bar-wrap">
              <div
                className="strength-bar"
                style={{ width: strengthWidth, background: strengthColor }}
              />
            </div>
            <span className="strength-text" style={{ color: strengthColor }}>
              {strength || "—"}
            </span>
          </div>

          {/* Length Slider */}
          <div className="section">
            <div className="section-header">
              <span className="section-label">Length</span>
              <span className="length-badge">{length}</span>
            </div>
            <input
              type="range"
              min={6}
              max={32}
              value={length}
              className="slider"
              onChange={(e) => setLength(Number(e.target.value))}

            />
            <div className="slider-labels">
              <span>6</span><span>32</span>
            </div>
          </div>

          {/* Options */}
          <div className="section">
            <p className="section-label">Include</p>
            <div className="options-grid">
              {Object.keys(options).map((key) => (
                <button
                  key={key}
                  className={`option-btn ${options[key] ? "on" : "off"}`}
                  onClick={() => handleToggleOption(key)}
                >
                  <span className="option-icon">
                    {key === "uppercase" ? "ABC" : key === "lowercase" ? "abc" : key === "numbers" ? "123" : "!@#"}
                  </span>
                  <span className="option-label">
                    {key.charAt(0).toUpperCase() + key.slice(1)}
                  </span>
                  <span className="option-check">{options[key] ? "✓" : ""}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Generate Button */}
          <button className="generate-btn" onClick={generatePassword}>
            ⚡ Generate Password
          </button>

          {/* Footer hint */}
          <p className="hint">
            {enabledCount} character type{enabledCount !== 1 ? "s" : ""} selected · {length} characters
          </p>

        </div>
      </div>
    </>
  );
}

// ─── STYLES ───────────────────────────────────────────────────────
function Styles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Manrope:wght@400;500;600;700;800&display=swap');

      * { box-sizing: border-box; margin: 0; padding: 0; }

      .page {
        min-height: 100vh;
        background: linear-gradient(135deg, #0A0A0F 0%, #0F0F1A 50%, #0A0F0A 100%);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 24px;
        font-family: 'Manrope', sans-serif;
      }

      .card {
        background: #111118;
        border: 1px solid #1E1E2E;
        border-radius: 24px;
        padding: 36px 32px;
        width: 100%;
        max-width: 480px;
        box-shadow: 0 0 80px rgba(74, 222, 128, 0.05), 0 32px 64px rgba(0,0,0,0.5);
      }

      .header {
        display: flex;
        align-items: center;
        gap: 14px;
        margin-bottom: 28px;
      }

      .lock-icon {
        font-size: 36px;
        animation: spin 6s linear infinite;
      }

      @keyframes spin {
        0%, 90%  { transform: rotate(0deg); }
        95%      { transform: rotate(-15deg); }
        100%     { transform: rotate(0deg); }
      }

      .title {
        font-size: 22px;
        font-weight: 800;
        color: #F0F0F0;
        letter-spacing: -0.5px;
      }

      .subtitle {
        font-size: 13px;
        color: #555;
        font-weight: 500;
        margin-top: 2px;
      }

      /* Output */
      .output-wrap {
        display: flex;
        align-items: center;
        gap: 12px;
        background: #0D0D14;
        border: 1px solid #2A2A3A;
        border-radius: 14px;
        padding: 18px 20px;
        margin-bottom: 16px;
        min-height: 62px;
      }

      .password-text {
        flex: 1;
        font-family: 'Space Mono', monospace;
        font-size: 15px;
        color: #4ADE80;
        word-break: break-all;
        letter-spacing: 1px;
      }

      .copy-btn {
        background: #1A1A2A;
        border: 1px solid #2E2E4E;
        border-radius: 8px;
        color: #888;
        padding: 7px 14px;
        font-size: 12px;
        font-weight: 700;
        font-family: 'Manrope', sans-serif;
        cursor: pointer;
        white-space: nowrap;
        transition: all 0.15s;
        flex-shrink: 0;
      }

      .copy-btn:hover { border-color: #4ADE80; color: #4ADE80; }

      .copy-btn.copied {
        background: #0D2B1A;
        border-color: #4ADE80;
        color: #4ADE80;
      }

      /* Strength */
      .strength-row {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 28px;
      }

      .strength-label {
        font-size: 12px;
        color: #555;
        font-weight: 600;
        width: 56px;
        flex-shrink: 0;
      }

      .strength-bar-wrap {
        flex: 1;
        height: 6px;
        background: #1E1E2E;
        border-radius: 999px;
        overflow: hidden;
      }

      .strength-bar {
        height: 100%;
        border-radius: 999px;
        transition: width 0.4s ease, background 0.4s ease;
      }

      .strength-text {
        font-size: 12px;
        font-weight: 700;
        width: 48px;
        text-align: right;
        text-transform: capitalize;
        flex-shrink: 0;
      }

      /* Section */
      .section { margin-bottom: 24px; }

      .section-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 12px;
      }

      .section-label {
        font-size: 13px;
        font-weight: 700;
        color: #666;
        text-transform: uppercase;
        letter-spacing: 0.8px;
        display: block;
        margin-bottom: 12px;
      }

      .section-header .section-label { margin-bottom: 0; }

      .length-badge {
        background: #1A1A2A;
        border: 1px solid #2E2E4E;
        border-radius: 8px;
        padding: 4px 12px;
        font-family: 'Space Mono', monospace;
        font-size: 14px;
        font-weight: 700;
        color: #4ADE80;
      }

      /* Slider */
      .slider {
        width: 100%;
        appearance: none;
        height: 6px;
        background: #1E1E2E;
        border-radius: 999px;
        outline: none;
        cursor: pointer;
      }

      .slider::-webkit-slider-thumb {
        appearance: none;
        width: 20px;
        height: 20px;
        border-radius: 50%;
        background: #4ADE80;
        border: 3px solid #111118;
        box-shadow: 0 0 10px rgba(74,222,128,0.4);
        cursor: pointer;
      }

      .slider-labels {
        display: flex;
        justify-content: space-between;
        font-size: 11px;
        color: #444;
        margin-top: 6px;
        font-weight: 600;
      }

      /* Options Grid */
      .options-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 10px;
      }

      .option-btn {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 12px 14px;
        border-radius: 12px;
        border: 1px solid #1E1E2E;
        background: #0D0D14;
        cursor: pointer;
        transition: all 0.15s;
        font-family: 'Manrope', sans-serif;
        text-align: left;
      }

      .option-btn.on {
        border-color: #4ADE80;
        background: #0A1F12;
      }

      .option-btn.off:hover { border-color: #2E2E4E; }

      .option-icon {
        font-family: 'Space Mono', monospace;
        font-size: 11px;
        font-weight: 700;
        color: #555;
        width: 28px;
        flex-shrink: 0;
      }

      .option-btn.on .option-icon { color: #4ADE80; }

      .option-label {
        flex: 1;
        font-size: 13px;
        font-weight: 600;
        color: #888;
      }

      .option-btn.on .option-label { color: #CCC; }

      .option-check {
        font-size: 13px;
        color: #4ADE80;
        font-weight: 700;
        width: 16px;
        text-align: center;
      }

      /* Generate Button */
      .generate-btn {
        width: 100%;
        background: linear-gradient(135deg, #4ADE80, #22C55E);
        border: none;
        border-radius: 14px;
        padding: 16px;
        font-size: 16px;
        font-weight: 800;
        font-family: 'Manrope', sans-serif;
        color: #0A0A0F;
        cursor: pointer;
        margin-bottom: 16px;
        transition: transform 0.15s, box-shadow 0.15s, opacity 0.15s;
        box-shadow: 0 4px 24px rgba(74,222,128,0.25);
        letter-spacing: -0.3px;
      }

      .generate-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 32px rgba(74,222,128,0.35);
      }

      .generate-btn:active {
        transform: translateY(1px);
        box-shadow: 0 2px 12px rgba(74,222,128,0.2);
      }

      .hint {
        text-align: center;
        font-size: 12px;
        color: #333;
        font-weight: 500;
      }
    `}</style>
  );
}