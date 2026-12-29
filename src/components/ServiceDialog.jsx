import { useEffect, useRef, useState } from 'react';
import { SETTINGS } from '../config/settings';
import { FORMS } from '../data/content';
import { Logo } from './Logo';
import { CheckCircleIcon, ExternalArrowIcon } from './Icons';

export function ServiceDialog({ activeForm, onClose }) {
  const dialogRef = useRef(null);
  const stepRef = useRef(null);
  const msgRef = useRef(null);
  const formRef = useRef(null);

  const [drafts, setDrafts] = useState({});
  const [view, setView] = useState('form'); // 'form' | 'sending' | 'sent' | 'review'
  const [sentFirst, setSentFirst] = useState('');
  const [copyStatus, setCopyStatus] = useState('');

  const formConfig = activeForm ? FORMS[activeForm] : null;
  const externalUrl = activeForm ? SETTINGS.links[activeForm] : '';

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;

    if (activeForm && FORMS[activeForm]) {
      setView('form');
      setCopyStatus('');
      if (!dlg.open) {
        dlg.showModal();
        document.body.style.overflow = 'hidden';
      }
      dlg.scrollTop = 0;
    } else if (dlg.open) {
      dlg.close();
    }
  }, [activeForm]);

  useEffect(() => {
    if (view === 'sent' || view === 'review') {
      stepRef.current?.focus({ preventScroll: true });
      stepRef.current?.scrollIntoView({ block: 'center' });
    }
  }, [view]);

  const handleNativeClose = () => {
    document.body.style.overflow = '';
    onClose();
  };

  const currentValues = (activeForm && drafts[activeForm]) || {};

  const updateField = (name, value) => {
    if (!activeForm) return;
    setDrafts((prev) => ({
      ...prev,
      [activeForm]: {
        ...(prev[activeForm] || {}),
        [name]: value,
      },
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formEl = formRef.current;
    if (!formEl || !activeForm || !formConfig) return;

    for (const el of formEl.elements) {
      if (el.required && !el.value.trim()) {
        el.value = '';
        updateField(el.name, '');
        el.reportValidity();
        return;
      }
    }

    const values = Object.fromEntries(new FormData(formEl));
    setDrafts((prev) => ({ ...prev, [activeForm]: values }));

    if (!SETTINGS.formKey) {
      setView('review');
      return;
    }

    const data = {
      access_key: SETTINGS.formKey,
      subject: `${formConfig.subject}: ${(values.organisation || values.name || '').trim()}`,
      from_name: 'Your website',
      name: (values.name || '').trim(),
      ...(values.email && {
        email: values.email.trim(),
        replyto: values.email.trim(),
      }),
    };

    for (const [n, l] of formConfig.fields) {
      if (n !== 'name' && n !== 'email' && values[n] && values[n].trim()) {
        data[l] = values[n].trim();
      }
    }

    setView('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      const out = await res.json();
      if (!res.ok || !out.success) throw new Error('Submission failed');

      setDrafts((prev) => {
        const next = { ...prev };
        delete next[activeForm];
        return next;
      });
      setSentFirst((values.name || '').trim().split(/\s+/)[0]);
      setView('sent');
    } catch {
      setView('review');
    }
  };

  const buildReviewPayload = () => {
    if (!formConfig) return { subject: '', body: '' };
    const v = currentValues;
    const subject = `${formConfig.subject}: ${(v.organisation || v.name || '').trim()}`;
    const body =
      'Hello Bolanle,\n\n' +
      formConfig.fields
        .filter((f) => v[f[0]] && v[f[0]].trim())
        .map((f) => {
          const x = v[f[0]].trim();
          return (
            f[1] +
            '\n' +
            (f[2] === 'date'
              ? new Date(x + 'T12:00').toLocaleDateString('en-GB', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })
              : x)
          );
        })
        .join('\n\n');
    return { subject, body };
  };

  const handleCopy = async (body) => {
    try {
      await navigator.clipboard.writeText(body);
      setCopyStatus(`Copied. Paste it into an email to ${SETTINGS.email}.`);
    } catch {
      if (msgRef.current) {
        window.getSelection()?.selectAllChildren(msgRef.current);
      }
      setCopyStatus('Press and hold, or use Ctrl/Cmd+C, to copy the selected message.');
    }
  };

  const renderSheetContent = () => {
    if (!activeForm || !formConfig) return null;

    if (externalUrl) {
      return (
        <>
          <h3 tabIndex={-1} id="step" ref={stepRef}>
            {activeForm === 'strategy-session' ? 'Book a strategy call' : formConfig.title}
          </h3>
          <p className="note">You’ll continue on Nestuge, which opens in a new tab.</p>
          <a className="btn" id="go" href={externalUrl} target="_blank" rel="noopener noreferrer">
            {activeForm === 'strategy-session' ? 'Choose a time and pay' : 'Continue'}
            <ExternalArrowIcon />
          </a>
        </>
      );
    }

    if (view === 'sent') {
      const call =
        ['strategic-partner', 'project'].includes(activeForm) && SETTINGS.introCallUrl;
      return (
        <>
          <div className="success-badge">
            <CheckCircleIcon size={26} />
            <h3 tabIndex={-1} id="step" ref={stepRef}>
              {call ? 'Now choose a time to talk' : 'Thank you, I’ve got it'}
            </h3>
          </div>
          <p>
            Thank you, {sentFirst}.{' '}
            {call
              ? `I’ve received your ${activeForm === 'project' ? 'project brief' : 'application'}. Pick a time for our free 20-minute call, so we can talk through your goals and whether we’re a good fit.`
              : formConfig.thanks || 'I’ve received your message and I’ll reply by email.'}
          </p>
          {call && (
            <a
              className="btn"
              id="call"
              href={SETTINGS.introCallUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Choose a time
              <ExternalArrowIcon />
            </a>
          )}
          {!formConfig.thanks && (
            <p className="note">This isn’t a confirmed engagement, and nothing is payable yet.</p>
          )}
        </>
      );
    }

    if (view === 'review') {
      const { subject, body } = buildReviewPayload();
      const mailtoHref = `mailto:${SETTINGS.email}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`;

      return (
        <>
          <h3 tabIndex={-1} id="step" ref={stepRef}>
            One last step: send it
          </h3>
          <p className="note">
            <strong>
              Your {activeForm === 'feedback' ? 'feedback' : 'enquiry'} hasn’t been sent yet.
            </strong>{' '}
            Send it from your email app, or copy it and email <strong>{SETTINGS.email}</strong>.
          </p>
          <p className="msg" id="msg" tabIndex={0} ref={msgRef}>
            {body}
          </p>
          <div className="row">
            <a className="btn" id="mail" href={mailtoHref}>
              Open in my email app
            </a>
            <button className="btn line" type="button" id="copy" onClick={() => handleCopy(body)}>
              Copy message
            </button>
            <button
              className="btn line"
              type="button"
              id="back"
              onClick={() => {
                setCopyStatus('');
                setView('form');
              }}
            >
              Edit
            </button>
          </div>
          <p id="status" className="status-text" role="status" aria-live="polite">
            {copyStatus}
          </p>
        </>
      );
    }

    const buttonText =
      view === 'sending'
        ? 'Sending…'
        : formConfig.button && SETTINGS.formKey
        ? formConfig.button
        : SETTINGS.formKey
        ? activeForm === 'strategic-partner'
          ? 'Submit my application'
          : 'Send my enquiry'
        : 'Prepare my enquiry';

    const today = new Date();
    const minDate = [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, '0'),
      String(today.getDate()).padStart(2, '0'),
    ].join('-');

    return (
      <>
        <h3 tabIndex={-1} id="step" ref={stepRef}>
          {formConfig.title}
        </h3>
        <p className="note">{formConfig.note}</p>
        <form id="enquiry" ref={formRef} onSubmit={handleSubmit}>
          {formConfig.fields.map(([n, l, t, o = {}]) => {
            const id = `${activeForm}-${n}`;
            const val = currentValues[n] || '';
            return (
              <label htmlFor={id} key={id}>
                <span>
                  {l}
                  {o.opt ? (
                    <>
                      {' '}
                      <small>(optional)</small>
                    </>
                  ) : null}
                </span>
                {t === 'area' ? (
                  <textarea
                    id={id}
                    name={n}
                    required={!o.opt}
                    value={val}
                    onChange={(e) => updateField(n, e.target.value)}
                  />
                ) : t === 'select' ? (
                  <select
                    id={id}
                    name={n}
                    required={!o.opt}
                    value={val}
                    onChange={(e) => updateField(n, e.target.value)}
                  >
                    <option value="">Please choose</option>
                    {o.opts.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    type={t}
                    id={id}
                    name={n}
                    required={!o.opt}
                    autoComplete={o.auto}
                    min={t === 'date' ? minDate : undefined}
                    value={val}
                    onChange={(e) => updateField(n, e.target.value)}
                  />
                )}
              </label>
            );
          })}
          <button className="btn" id="prepare" type="submit" disabled={view === 'sending'}>
            {buttonText}
          </button>
        </form>
      </>
    );
  };

  return (
    <dialog id="dlg" aria-labelledby="dlg-title" ref={dialogRef} onClose={handleNativeClose}>
      <div className="bar">
        <div className="wrap">
          <div className="bar-brand">
            <Logo size={28} />
            <b>Bolanle Oyewole</b>
          </div>
          <button
            className="btn line"
            type="button"
            id="close"
            onClick={() => dialogRef.current?.close()}
          >
            Back to services
          </button>
        </div>
      </div>
      <div className="wrap page">
        <div id="info">
          {formConfig && (
            <>
              <h2 id="dlg-title">{formConfig.name}</h2>
              <p>{formConfig.about}</p>
              <dl>
                {formConfig.info.map(([term, desc]) => (
                  <div key={term}>
                    <dt>{term}</dt>
                    <dd>{desc}</dd>
                  </div>
                ))}
              </dl>
            </>
          )}
        </div>
        <div className="panel" id="sheet">
          <div className="sheet-stage" key={`${activeForm}-${view}`}>
            {renderSheetContent()}
          </div>
        </div>
      </div>
    </dialog>
  );
}
