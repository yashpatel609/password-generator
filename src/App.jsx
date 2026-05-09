import { useState } from "react";

// ─── CHARACTER SETS ───────────────────────────────────────────────
const CHARSET = {
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  symbols: "!@#$%^&*()_+-=[]{}|;:,.<>?",
};

export default function PasswordGenerator() {
  const [password, setPassword] = useState("");
  const [length, setLength] = useState(12);
  const [options, setOptions] = useState({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: false,
  });
  const [copied, setCopied] = useState(false);
  const [strength, setStrength] = useState("");

  function handleToggleOption(key) {
    const updated = { ...options, [key]: !options[key] };
    const atleastOne = Object.values(updated).some((v) => v === true);
    if (!atleastOne) return;
    setOptions(updated);
  }

  function calcStrength(len, opts) {
    const count = Object.values(opts).filter((v) => v === true).length;
    if (len < 8 && count === 1) return "weak";
    if (len >= 16 && count >= 3) return "strong";
    return "medium";
  }

  function generatePassword() {
    let charset = "";
    if (options.uppercase) charset += CHARSET.uppercase;
    if (options.lowercase) charset += CHARSET.lowercase;
    if (options.numbers) charset += CHARSET.numbers;
    if (options.symbols) charset += CHARSET.symbols;
    if (charset === "") return;

    let pwd = "";
    for (let i = 0; i < length; i++) {
      pwd += charset[Math.floor(Math.random() * charset.length)];
    }
    setPassword(pwd);
    setStrength(calcStrength(length, options));
  }

  function handleCopy() {
    if (password) {
      navigator.clipboard.writeText(password);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  const strengthConfig = {
    weak:   { color: "bg-red-400",    text: "text-red-400",    width: "w-1/3",  label: "Weak" },
    medium: { color: "bg-yellow-400", text: "text-yellow-400", width: "w-2/3",  label: "Medium" },
    strong: { color: "bg-green-400",  text: "text-green-400",  width: "w-full", label: "Strong" },
  };
  const s = strengthConfig[strength];

  const optionMeta = {
    uppercase: { icon: "ABC" },
    lowercase: { icon: "abc" },
    numbers:   { icon: "123" },
    symbols:   { icon: "!@#" },
  };

  const enabledCount = Object.values(options).filter(Boolean).length;

  return (
    <div className="min-h-screen bg-linear-to-br from-[#0A0A0F] via-[#0F0F1A] to-[#0A0F0A] flex items-center justify-center p-6 font-sans">
      <div className="bg-[#111118] border border-[#1E1E2E] rounded-3xl p-9 w-full max-w-md shadow-[0_0_80px_rgba(74,222,128,0.05),0_32px_64px_rgba(0,0,0,0.5)]">

        {/* Header */}
        <div className="flex items-center gap-4 mb-7">
          <span className="text-4xl animate-[spin_6s_linear_infinite]">🔐</span>
          <div>
            <h1 className="text-[22px] font-extrabold text-[#F0F0F0] tracking-tight">Password Generator</h1>
            <p className="text-[13px] text-[#555] font-medium mt-0.5">Create a strong, secure password</p>
          </div>
        </div>

        {/* Password Output */}
        <div className="flex items-center gap-3 bg-[#0D0D14] border border-[#2A2A3A] rounded-2xl px-5 py-4 mb-4 min-h-15">
          <span className="flex-1 font-mono text-[15px] text-green-400 break-all tracking-widest">
            {password || "Click Generate →"}
          </span>
          <button
            onClick={handleCopy}
            className={`flex-0 px-3.5 py-1.5 rounded-lg text-xs font-bold border transition-all duration-150 cursor-pointer
              ${copied
                ? "bg-[#0D2B1A] border-green-400 text-green-400"
                : "bg-[#1A1A2A] border-[#2E2E4E] text-[#888] hover:border-green-400 hover:text-green-400"
              }`}
          >
            {copied ? "✓ Copied!" : "Copy"}
          </button>
        </div>

        {/* Strength Bar */}
        <div className="flex items-center gap-3 mb-7">
          <span className="text-xs font-semibold text-[#555] w-14 flex-0">Strength</span>
          <div className="flex-1 h-1.5 bg-[#1E1E2E] rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-400 ${s ? s.color : "w-0 bg-transparent"} ${s ? s.width : ""}`}
            />
          </div>
          <span className={`text-xs font-bold w-12 text-right capitalize flex-0 ${s ? s.text : "text-[#333]"}`}>
            {s ? s.label : "—"}
          </span>
        </div>

        {/* Length Slider */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-3">
            <span className="text-[13px] font-bold text-[#666] uppercase tracking-wider">Length</span>
            <span className="bg-[#1A1A2A] border border-[#2E2E4E] rounded-lg px-3 py-1 font-mono text-sm font-bold text-green-400">
              {length}
            </span>
          </div>
          <input
            type="range"
            min={6}
            max={32}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-full h-1.5 bg-[#1E1E2E] rounded-full outline-none cursor-pointer appearance-none
              [&::-webkit-slider-thumb]:appearance-none
              [&::-webkit-slider-thumb]:w-5
              [&::-webkit-slider-thumb]:h-5
              [&::-webkit-slider-thumb]:rounded-full
              [&::-webkit-slider-thumb]:bg-green-400
              [&::-webkit-slider-thumb]:border-[3px]
              [&::-webkit-slider-thumb]:border-[#111118]
              [&::-webkit-slider-thumb]:shadow-[0_0_10px_rgba(74,222,128,0.4)]
              [&::-webkit-slider-thumb]:cursor-pointer"
          />
          <div className="flex justify-between text-[11px] text-[#444] font-semibold mt-1.5">
            <span>6</span><span>32</span>
          </div>
        </div>

        {/* Options */}
        <div className="mb-6">
          <p className="text-[13px] font-bold text-[#666] uppercase tracking-wider mb-3">Include</p>
          <div className="grid grid-cols-2 gap-2.5">
            {Object.keys(options).map((key) => (
              <button
                key={key}
                onClick={() => handleToggleOption(key)}
                className={`flex items-center gap-2.5 px-3.5 py-3 rounded-xl border transition-all duration-150 cursor-pointer text-left
                  ${options[key]
                    ? "border-green-400 bg-[#0A1F12]"
                    : "border-[#1E1E2E] bg-[#0D0D14] hover:border-[#2E2E4E]"
                  }`}
              >
                <span className={`font-mono text-[11px] font-bold w-7 flex-0 ${options[key] ? "text-green-400" : "text-[#555]"}`}>
                  {optionMeta[key].icon}
                </span>
                <span className={`flex-1 text-[13px] font-semibold ${options[key] ? "text-[#CCC]" : "text-[#888]"}`}>
                  {key.charAt(0).toUpperCase() + key.slice(1)}
                </span>
                <span className="text-[13px] text-green-400 font-bold w-4 text-center">
                  {options[key] ? "✓" : ""}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Generate Button */}
        <button
          onClick={generatePassword}
          className="w-full bg-linear-to-r from-green-400 to-green-500 text-[#0A0A0F] font-extrabold text-base rounded-2xl py-4 mb-4 cursor-pointer
            shadow-[0_4px_24px_rgba(74,222,128,0.25)] transition-all duration-150
            hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(74,222,128,0.35)]
            active:translate-y-px active:shadow-[0_2px_12px_rgba(74,222,128,0.2)]"
        >
          ⚡ Generate Password
        </button>

        {/* Footer hint */}
        <p className="text-center text-xs text-[#333] font-medium">
          {enabledCount} character type{enabledCount !== 1 ? "s" : ""} selected · {length} characters
        </p>

      </div>
    </div>
  );
}