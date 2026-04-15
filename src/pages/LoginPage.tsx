import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoginPageProps {
  onLogin: (name: string, email: string) => void;
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [lampOn, setLampOn] = useState(false);
  const [tab, setTab] = useState<"login" | "signup" | "social" | "forgot">("login");

  // Login state
  const [loginId, setLoginId] = useState("");
  const [loginPwd, setLoginPwd] = useState("");
  const [loginMsg, setLoginMsg] = useState("");

  // Forgot state
  const [forgotId, setForgotId] = useState("");
  const [forgotMsg, setForgotMsg] = useState("");

  // Signup state
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPwd, setSignupPwd] = useState("");
  const [signupMsg, setSignupMsg] = useState("");

  // Social state
  const [socialProvider, setSocialProvider] = useState<"Google" | "Apple" | null>(null);
  const [socialEmail, setSocialEmail] = useState("");
  const [socialMsg, setSocialMsg] = useState("");

  // ── Helpers ──────────────────────────────────────────────────────────────
  const getUsers = (): Record<string, { name: string; pwd: string }> => {
    try { return JSON.parse(localStorage.getItem("tt_accounts") || "{}"); }
    catch { return {}; }
  };
  const saveUsers = (data: Record<string, { name: string; pwd: string }>) =>
    localStorage.setItem("tt_accounts", JSON.stringify(data));

  // ── Login ────────────────────────────────────────────────────────────────
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginMsg("");
    if (!loginId || !loginPwd) { setLoginMsg("⚠️ Please fill in all fields."); return; }

    const users = getUsers();
    const inputKey = loginId.trim().toLowerCase();
    
    let user = users[inputKey];
    let matchedEmail = inputKey;

    if (!user) {
      const foundEntry = Object.entries(users).find(([_email, u]) => u.name.trim().toLowerCase() === inputKey);
      if (foundEntry) {
        matchedEmail = foundEntry[0];
        user = foundEntry[1];
      }
    }

    if (!user) { setLoginMsg("❌ No account found. Please sign up."); return; }
    if (user.pwd !== loginPwd) { setLoginMsg("❌ Incorrect password."); return; }

    setLoginMsg("✅ Welcome back, " + user.name + "!");
    setTimeout(() => onLogin(user.name, matchedEmail), 900);
  };

  // ── Sign Up ──────────────────────────────────────────────────────────────
  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setSignupMsg("");
    if (!signupName || !signupEmail || !signupPwd) { setSignupMsg("⚠️ All fields are required."); return; }
    if (signupPwd.length < 6) { setSignupMsg("⚠️ Password must be at least 6 characters."); return; }

    const users = getUsers();
    const emailKey = signupEmail.trim().toLowerCase();
    if (users[emailKey]) { setSignupMsg("❌ An account already exists with this email."); return; }

    const trimmedName = signupName.trim();
    const isNameTaken = Object.values(users).some(u => u.name.trim().toLowerCase() === trimmedName.toLowerCase());
    if (isNameTaken) { setSignupMsg("❌ This username is already taken."); return; }

    users[emailKey] = { name: trimmedName, pwd: signupPwd };
    saveUsers(users);
    setSignupMsg("✅ Account created! Signing you in…");
    setTimeout(() => onLogin(trimmedName, emailKey), 900);
  };

  // ── Social mock ─────────────────────────────────────────────────────────────
  const initiateSocialLogin = (provider: "Google" | "Apple") => {
    setSocialProvider(provider);
    setSocialEmail("");
    setSocialMsg("");
    setTab("social");
  };

  const handleSocialSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!socialEmail) { setSocialMsg("⚠️ Please enter your email."); return; }

    const emailKey = socialEmail.trim().toLowerCase();
    let n = emailKey.split("@")[0];
    n = n.charAt(0).toUpperCase() + n.slice(1);

    const users = getUsers();
    if (!users[emailKey]) {
      // Ensure the generated name is unique
      let baseName = n;
      let counter = 1;
      while (Object.values(users).some(u => u.name.trim().toLowerCase() === n.toLowerCase())) {
        n = `${baseName}${counter}`;
        counter++;
      }

      users[emailKey] = { name: n, pwd: `${socialProvider}_dummy_pwd` };
      saveUsers(users);
      setSocialMsg(`✅ Linked new ${socialProvider} account! Signing you in…`);
    } else {
      n = users[emailKey].name;
      setSocialMsg(`✅ Welcome back, ${n}!`);
    }

    setTimeout(() => onLogin(n, emailKey), 900);
  };

  // ── Forgot mock ─────────────────────────────────────────────────────────────
  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setForgotMsg("");
    if (!forgotId) { setForgotMsg("⚠️ Please enter your email or username."); return; }

    const users = getUsers();
    const inputKey = forgotId.trim().toLowerCase();
    
    let user = users[inputKey];

    if (!user) {
      const foundEntry = Object.entries(users).find(([_email, u]) => u.name.trim().toLowerCase() === inputKey);
      if (foundEntry) {
        user = foundEntry[1];
      }
    }

    if (!user) {
      setForgotMsg("❌ No account found with that detail.");
      return;
    }

    if (user.pwd.includes("_dummy_pwd")) {
      setForgotMsg(`ℹ️ Your username is "${user.name}". You sign in via Social Auth.`);
    } else {
      setForgotMsg(`✅ Found! Username: "${user.name}" | Password: "${user.pwd}"`);
    }
  };

  // ── Letter bounce ─────────────────────────────────────────────────────────
  const letterVariants = {
    initial: { y: 0, color: "#ffffff" },
    hover: { y: -14, color: "#CDB885", transition: { type: "spring", stiffness: 300 } },
  } as const;

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-black font-sans">

      {/* BG VIDEO */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src="/loginvd.mp4" type="video/mp4" />
      </video>
      {/* DARK OVERLAY */}
      <div className="absolute inset-0 z-[1]"
        style={{ background: "linear-gradient(to bottom, rgba(10,8,20,0.55) 0%, rgba(10,8,20,0.80) 100%)" }} />

      {/* ── PULL CORD & LAMP ──────────────────────────────────── */}
      <div className="absolute top-0 left-[10%] z-10 flex flex-col items-center">
        <motion.div
          className="w-[2px]"
          style={{ background: "linear-gradient(#000, #CDB885)" }}
          animate={{ height: lampOn ? 100 : 150 }}
          transition={{ type: "spring", stiffness: 180, damping: 20 }}
        />
        <motion.div
          className="cursor-pointer border border-white/10"
          style={{
            width: 56, height: 84, borderRadius: "30% 30% 50% 50%",
            background: lampOn
              ? "radial-gradient(circle at 30% 30%, #fff, #CDB885 60%, #8B6B35)"
              : "radial-gradient(circle at 30% 30%, #3a3a3a, #1a1a1a 80%, #000)",
            boxShadow: lampOn
              ? "0 0 80px 30px rgba(205,184,133,0.35), 0 0 160px 60px rgba(205,184,133,0.12)"
              : "0 10px 20px rgba(0,0,0,0.8)",
          }}
          whileTap={{ y: 14 }}
          onClick={() => setLampOn(!lampOn)}
          title="Pull to enter"
        />
      </div>

      {/* AMBIENT GLOW when lamp ON */}
      <AnimatePresence>
        {lampOn && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="absolute top-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none z-[2]"
            style={{
              background: "radial-gradient(circle, rgba(205,184,133,0.18) 0%, transparent 70%)",
              left: "calc(10% - 170px)",
            }}
          />
        )}
      </AnimatePresence>

      {/* ── HERO TITLE (lamp OFF) ─────────────────────────────── */}
      <AnimatePresence>
        {!lampOn && (
          <motion.div
            exit={{ opacity: 0, scale: 0.92, filter: "blur(10px)" }}
            transition={{ duration: 0.4 }}
            className="absolute z-[5] w-full text-center"
            style={{ top: "50%", transform: "translateY(-50%)" }}
          >
            <h1 className="m-0 font-black" style={{ fontSize: "clamp(48px,11vw,110px)", letterSpacing: "18px" }}>
              {"TELANGANA".split("").map((ch, i) => (
                <motion.span key={i} variants={letterVariants} initial="initial" whileHover="hover" style={{ display: "inline-block" }}>
                  {ch}
                </motion.span>
              ))}
            </h1>
            <p className="mt-5 text-white/70 font-bold tracking-[8px] text-xs uppercase">
              Pull the lamp to enter the portal
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── AUTH CARD (lamp ON) ───────────────────────────────── */}
      <AnimatePresence>
        {lampOn && (
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 60 }}
            transition={{ type: "spring", damping: 26, stiffness: 200 }}
            className="absolute right-[6%] top-[8%] z-[50] w-[380px] max-h-[90vh] overflow-y-auto rounded-[2.5rem] p-10"
            style={{
              background: "rgba(18,15,30,0.75)",
              backdropFilter: "blur(28px)",
              border: "1px solid rgba(205,184,133,0.2)",
              boxShadow: "0 40px 100px rgba(0,0,0,0.6)",
            }}
          >
            {/* BRAND */}
            <div className="flex items-center gap-3 mb-8">
              <div className="w-9 h-9 rounded-xl bg-[#CDB885]/20 border border-[#CDB885]/30 flex items-center justify-center font-black italic text-[#CDB885] text-base">T</div>
              <span className="text-white font-black tracking-widest text-sm uppercase">Tales of Telangana</span>
            </div>

            {/* TABS */}
            <div className={`flex bg-white/5 border border-white/10 rounded-2xl p-1 mb-8 ${tab === "social" || tab === "forgot" ? "hidden" : ""}`}>
              {(["login", "signup"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => { setTab(t); setLoginMsg(""); setSignupMsg(""); setSocialMsg(""); setForgotMsg(""); }}
                  className={`flex-1 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${tab === t
                      ? "bg-[#CDB885]/20 text-[#CDB885] border border-[#CDB885]/30"
                      : "text-white/30 hover:text-white/60"
                    }`}
                >
                  {t === "login" ? "Sign In" : "Sign Up"}
                </button>
              ))}
            </div>

            {/* ── SOCIAL BUTTONS ── */}
            <div className={tab === "social" || tab === "forgot" ? "hidden" : "flex flex-col gap-3 mb-6"}>
              {/* GOOGLE */}
              <button
                onClick={() => initiateSocialLogin("Google")}
                className="w-full flex items-center justify-center gap-3 py-3.5 rounded-2xl font-bold text-sm text-white/90 transition-all hover:bg-white/10 active:scale-95"
                style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)" }}
              >
                {/* Google G logo */}
                <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                Continue with Google
              </button>

              {/* APPLE */}
              <button
                onClick={() => initiateSocialLogin("Apple")}
                className="w-full flex items-center justify-center gap-3 py-3.5 rounded-2xl font-bold text-sm text-white/90 transition-all hover:bg-white/10 active:scale-95"
                style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)" }}
              >
                {/* Apple logo */}
                <svg className="w-5 h-5 shrink-0 fill-white" viewBox="0 0 24 24">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98l-.09.06c-.22.14-2.18 1.27-2.16 3.8.03 3.02 2.65 4.03 2.68 4.04l-.07.28zM13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
                Continue with Apple
              </button>
            </div>

            {/* DIVIDER */}
            <div className={tab === "social" || tab === "forgot" ? "hidden" : "flex items-center gap-3 mb-6"}>
              <div className="flex-1 h-px bg-white/10" />
              <span className="text-white/25 text-[10px] font-bold uppercase tracking-widest">or</span>
              <div className="flex-1 h-px bg-white/10" />
            </div>

            {/* ── SIGN IN FORM ── */}
            <AnimatePresence mode="wait">
              {tab === "login" && (
                <motion.form
                  key="login"
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                  onSubmit={handleLogin}
                  className="flex flex-col gap-4"
                >
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-[0.25em] text-[#CDB885] mb-2">Email or Username</label>
                    <input
                      type="text"
                      placeholder="Email or Username"
                      value={loginId}
                      onChange={(e) => setLoginId(e.target.value)}
                      className="w-full px-5 py-3.5 rounded-xl text-sm font-medium text-white placeholder-white/25 focus:outline-none transition-all"
                      style={{ background: "rgba(0,0,0,0.4)", border: "1px solid rgba(255,255,255,0.12)" }}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-[0.25em] text-[#CDB885] mb-2">Password</label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      value={loginPwd}
                      onChange={(e) => setLoginPwd(e.target.value)}
                      className="w-full px-5 py-3.5 rounded-xl text-sm font-medium text-white placeholder-white/25 focus:outline-none transition-all"
                      style={{ background: "rgba(0,0,0,0.4)", border: "1px solid rgba(255,255,255,0.12)" }}
                    />
                  </div>

                  <div className="flex justify-end mt-[-8px]">
                    <button type="button" onClick={() => { setTab("forgot"); setForgotMsg(""); setForgotId(""); }} className="text-[#CDB885]/70 text-[10px] hover:text-[#CDB885] font-bold uppercase tracking-wider transition-all">
                      Forgot details?
                    </button>
                  </div>

                  {loginMsg && (
                    <p className={`text-xs font-semibold text-center ${loginMsg.includes("✅") ? "text-green-400" : "text-red-400"}`}>
                      {loginMsg}
                    </p>
                  )}

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                    className="w-full py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest text-[#0D0B18] transition-all mt-2"
                    style={{ background: "linear-gradient(135deg, #CDB885, #a88c5a)" }}
                  >
                    Sign In →
                  </motion.button>

                  <p className="text-center text-white/30 text-xs mt-1">
                    No account?{" "}
                    <button type="button" onClick={() => setTab("signup")} className="text-[#CDB885] font-bold hover:underline">
                      Sign Up
                    </button>
                  </p>
                </motion.form>
              )}

              {/* ── SIGN UP FORM ── */}
              {tab === "signup" && (
                <motion.form
                  key="signup"
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                  onSubmit={handleSignup}
                  className="flex flex-col gap-4"
                >
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-[0.25em] text-[#CDB885] mb-2">Full Name</label>
                    <input
                      type="text"
                      placeholder="Your name"
                      value={signupName}
                      onChange={(e) => setSignupName(e.target.value)}
                      className="w-full px-5 py-3.5 rounded-xl text-sm font-medium text-white placeholder-white/25 focus:outline-none transition-all"
                      style={{ background: "rgba(0,0,0,0.4)", border: "1px solid rgba(255,255,255,0.12)" }}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-[0.25em] text-[#CDB885] mb-2">Email</label>
                    <input
                      type="email"
                      placeholder="you@example.com"
                      value={signupEmail}
                      onChange={(e) => setSignupEmail(e.target.value)}
                      className="w-full px-5 py-3.5 rounded-xl text-sm font-medium text-white placeholder-white/25 focus:outline-none transition-all"
                      style={{ background: "rgba(0,0,0,0.4)", border: "1px solid rgba(255,255,255,0.12)" }}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-[0.25em] text-[#CDB885] mb-2">Password</label>
                    <input
                      type="password"
                      placeholder="Min. 6 characters"
                      value={signupPwd}
                      onChange={(e) => setSignupPwd(e.target.value)}
                      className="w-full px-5 py-3.5 rounded-xl text-sm font-medium text-white placeholder-white/25 focus:outline-none transition-all"
                      style={{ background: "rgba(0,0,0,0.4)", border: "1px solid rgba(255,255,255,0.12)" }}
                    />
                  </div>

                  {signupMsg && (
                    <p className={`text-xs font-semibold text-center ${signupMsg.includes("✅") ? "text-green-400" : "text-red-400"}`}>
                      {signupMsg}
                    </p>
                  )}

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                    className="w-full py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest text-[#0D0B18] transition-all mt-2"
                    style={{ background: "linear-gradient(135deg, #CDB885, #a88c5a)" }}
                  >
                    Create Account →
                  </motion.button>

                  <p className="text-center text-white/30 text-xs mt-1">
                    Already have an account?{" "}
                    <button type="button" onClick={() => setTab("login")} className="text-[#CDB885] font-bold hover:underline">
                      Sign In
                    </button>
                  </p>
                </motion.form>
              )}

              {/* ── SOCIAL FORM ── */}
              {tab === "social" && (
                <motion.form
                  key="social"
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                  onSubmit={handleSocialSubmit}
                  className="flex flex-col gap-4"
                >
                  <div className="text-center mb-1">
                    <p className="text-white text-sm font-bold">Sign in with {socialProvider}</p>
                    <p className="text-white/50 text-xs mt-1">This is a mock OAuth flow. Enter your email to proceed.</p>
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-[0.25em] text-[#CDB885] mb-2">{socialProvider} Email</label>
                    <input
                      type="email"
                      placeholder="you@example.com"
                      value={socialEmail}
                      onChange={(e) => setSocialEmail(e.target.value)}
                      className="w-full px-5 py-3.5 rounded-xl text-sm font-medium text-white placeholder-white/25 focus:outline-none transition-all"
                      style={{ background: "rgba(0,0,0,0.4)", border: "1px solid rgba(255,255,255,0.12)" }}
                    />
                  </div>

                  {socialMsg && (
                    <p className={`text-xs font-semibold text-center ${socialMsg.includes("✅") ? "text-green-400" : "text-red-400"}`}>
                      {socialMsg}
                    </p>
                  )}

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                    className="w-full py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest text-[#0D0B18] transition-all mt-2"
                    style={{ background: "linear-gradient(135deg, #CDB885, #a88c5a)" }}
                  >
                    Continue →
                  </motion.button>

                  <p className="text-center text-white/30 text-xs mt-1">
                    <button type="button" onClick={() => setTab("login")} className="text-[#CDB885] font-bold hover:underline">
                      Cancel Mock Login
                    </button>
                  </p>
                </motion.form>
              )}

              {/* ── FORGOT FORM ── */}
              {tab === "forgot" && (
                <motion.form
                  key="forgot"
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                  onSubmit={handleForgotSubmit}
                  className="flex flex-col gap-4"
                >
                  <div className="text-center mb-1">
                    <p className="text-white text-sm font-bold">Account Recovery</p>
                    <p className="text-white/50 text-xs mt-1">Enter your email or username to retrieve your details.</p>
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-[0.25em] text-[#CDB885] mb-2">Email or Username</label>
                    <input
                      type="text"
                      placeholder="you@example.com or Username"
                      value={forgotId}
                      onChange={(e) => setForgotId(e.target.value)}
                      className="w-full px-5 py-3.5 rounded-xl text-sm font-medium text-white placeholder-white/25 focus:outline-none transition-all"
                      style={{ background: "rgba(0,0,0,0.4)", border: "1px solid rgba(255,255,255,0.12)" }}
                    />
                  </div>

                  {forgotMsg && (
                    <p className={`text-xs font-semibold text-center mt-1 ${forgotMsg.startsWith("❌") || forgotMsg.startsWith("⚠️") ? "text-red-400" : "text-green-400"}`}>
                      {forgotMsg}
                    </p>
                  )}

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                    className="w-full py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest text-[#0D0B18] transition-all mt-2"
                    style={{ background: "linear-gradient(135deg, #CDB885, #a88c5a)" }}
                  >
                    Recover Account →
                  </motion.button>

                  <p className="text-center text-white/30 text-xs mt-1">
                    Remember your details?{" "}
                    <button type="button" onClick={() => setTab("login")} className="text-[#CDB885] font-bold hover:underline">
                      Sign In
                    </button>
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {/* BOTTOM HINT */}
      <AnimatePresence>
        {!lampOn && (
          <motion.div
            exit={{ opacity: 0 }}
            className="absolute bottom-8 w-full flex justify-center z-10 pointer-events-none"
          >
            <span className="text-white/20 text-[10px] uppercase tracking-[6px] font-bold">
              Tales of Telangana · Cultural Heritage Portal
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
