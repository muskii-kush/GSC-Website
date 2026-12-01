"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { requestOtp, verifyPhoneOtp } from "@/lib/otp-auth";

const OTP_LENGTH = 4;
const RETRY_SECONDS = 30;

const errorText = (e: unknown) => {
  const v = e as Error & { errorMessage?: string };
  return v?.errorMessage || v?.message || "Something went wrong. Please try again.";
};

/** Signs the founder in on the server (same session as applications). `next dev` has no
 *  Pages Functions, so local previews fall back to checking the code in the browser. */
async function verifyOnServer(phone: string, otp: string) {
  let res: Response | null = null;
  try {
    res = await fetch("/api/auth/verify", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ phone, otp }) });
  } catch { /* handled below */ }
  const local = process.env.NODE_ENV !== "production" && (!res || res.status === 404 || res.status >= 500);
  if (local) { await verifyPhoneOtp(phone, otp); return; }
  const out = await res?.json().catch(() => null);
  if (!out?.ok) throw new Error(out?.message || "Could not verify the code. Please try again.");
}

export default function MentorLogin({ open, onClose, onSignedIn, notice }: {
  open: boolean;
  onClose: () => void;
  /** Called after the OTP is verified. Resolve with an error message to show, or "" when done. */
  onSignedIn: () => Promise<string>;
  notice?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const phoneInput = useRef<HTMLInputElement>(null);
  const codeInput = useRef<HTMLInputElement>(null);
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");
  const [sentTo, setSentTo] = useState("");
  const [otp, setOtp] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [retryAt, setRetryAt] = useState(0);
  const [left, setLeft] = useState(0);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) { d.showModal(); setError(""); }
    if (!open && d.open) d.close();
  }, [open]);

  useEffect(() => { if (open && !busy) (step === "otp" ? codeInput : phoneInput).current?.focus(); }, [open, step, busy]);

  useEffect(() => {
    if (!retryAt) return;
    const tick = () => setLeft(Math.max(0, Math.ceil((retryAt - Date.now()) / 1000)));
    tick();
    const t = window.setInterval(tick, 1000);
    return () => window.clearInterval(t);
  }, [retryAt]);

  const send = async (e?: FormEvent) => {
    e?.preventDefault();
    if (busy) return;
    const digits = (sentTo && !e ? sentTo : phone).replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
    if (!/^[6-9]\d{9}$/.test(digits)) { setError("Enter a valid 10-digit Indian mobile number."); return; }
    setBusy(true); setError("");
    try {
      await requestOtp(digits);
      setSentTo(digits); setOtp(""); setStep("otp");
      setRetryAt(Date.now() + RETRY_SECONDS * 1000);
    } catch (err) { setError(errorText(err)); }
    finally { setBusy(false); }
  };

  const verify = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    if (otp.length !== OTP_LENGTH) { setError(`Enter the ${OTP_LENGTH}-digit code from your SMS.`); return; }
    setBusy(true); setError("");
    try {
      await verifyOnServer(sentTo, otp);
      const problem = await onSignedIn();
      if (problem) setError(problem);
      else { setStep("phone"); setOtp(""); setSentTo(""); }
    } catch (err) { setError(errorText(err)); }
    finally { setBusy(false); }
  };

  return (
    <dialog ref={dialog} className="mp-dialog" aria-labelledby="mp-login-title" onClose={onClose}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="mp-dialog-box">
        <button type="button" className="mp-dialog-close" onClick={onClose} aria-label="Close">×</button>
        <p className="label accent">Shortlisted startups</p>
        <h2 id="mp-login-title">{step === "phone" ? "Sign in to book" : "Check your phone"}</h2>
        <p className="mp-dialog-lede">
          {step === "phone"
            ? (notice || "Use the mobile number you applied with. We’ll text you a one-time code, then show your mentor.")
            : <>We sent a {OTP_LENGTH}-digit code to <strong>+91 {sentTo.slice(0, 5)} {sentTo.slice(5)}</strong>.</>}
        </p>

        {step === "phone" ? (
          <form onSubmit={send} noValidate className="mp-form">
            <label htmlFor="mp-phone">Mobile number</label>
            <div className="mp-phone">
              <span aria-hidden="true">+91</span>
              <input ref={phoneInput} id="mp-phone" type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="98765 43210"
                maxLength={14} value={phone} disabled={busy} aria-invalid={!!error} aria-describedby="mp-login-error"
                onChange={(e) => { setPhone(e.target.value.replace(/[^\d\s]/g, "")); setError(""); }} />
            </div>
            <button className="btn mp-submit" type="submit" disabled={busy}>{busy ? "Sending code…" : "Send code"}</button>
          </form>
        ) : (
          <form onSubmit={verify} noValidate className="mp-form">
            <label htmlFor="mp-otp">One-time code</label>
            <input ref={codeInput} id="mp-otp" className="mp-otp" type="text" inputMode="numeric" autoComplete="one-time-code"
              placeholder={"•".repeat(OTP_LENGTH)} maxLength={OTP_LENGTH} value={otp} disabled={busy} aria-invalid={!!error} aria-describedby="mp-login-error"
              onChange={(e) => { setOtp(e.target.value.replace(/\D/g, "").slice(0, OTP_LENGTH)); setError(""); }} />
            <button className="btn mp-submit" type="submit" disabled={busy}>{busy ? "Checking…" : "Verify and see my mentor"}</button>
            <div className="mp-form-links">
              <button type="button" onClick={() => send()} disabled={busy || left > 0}>Resend code{left ? ` in ${left}s` : ""}</button>
              <button type="button" onClick={() => { setStep("phone"); setOtp(""); setError(""); }} disabled={busy}>Change number</button>
            </div>
          </form>
        )}
        <p id="mp-login-error" className="mp-error" role="alert" aria-live="polite">{error}</p>
      </div>
    </dialog>
  );
}
