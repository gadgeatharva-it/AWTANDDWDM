import { useState } from 'react';
import { KeyRound, Mail, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useToast } from '../context/ToastContext';
import { authService } from '../services/authService';

export default function ForgotPassword() {
  const [email, setEmail] = useState(''); const [loading, setLoading] = useState(false); const { toast } = useToast();
  const submit = async (event) => { event.preventDefault(); if (!email.trim()) return toast.error('Email is required'); setLoading(true); try { const { data } = await authService.forgotPassword({ email: email.trim().toLowerCase() }); toast.success(data?.message || 'If the account exists, a reset email has been sent.'); } catch (err) { toast.error(err?.response?.data?.message || 'Request failed'); } finally { setLoading(false); } };
  return <main className="login-sky auth-static-sky"><header className="login-brand"><span className="login-brand-mark"><Sparkles size={15}/></span><span>EventFlow</span></header><div className="login-card-tilt"><section className="login-card login-split-card forgot-split-card" aria-labelledby="forgot-title"><div className="login-card-content login-form-panel"><div className="login-badge"><KeyRound size={24}/></div><h1 id="forgot-title">Forgot password</h1><p>We&apos;ll email you a reset link.</p><form onSubmit={submit} className="login-form"><label className="login-input"><Mail size={16}/><span className="sr-only">Email</span><input type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" required placeholder="Your email"/></label><button className="login-submit" disabled={loading} type="submit">{loading ? 'Sending...' : 'Send reset link'}</button></form><div className="login-register"><Link to="/login">Back to login</Link></div></div><aside className="login-illustration-panel" aria-hidden="true"><img src="/eventflow-illustration.svg" alt="" /></aside></section></div></main>;
}
