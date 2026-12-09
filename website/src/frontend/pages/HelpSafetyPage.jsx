import React, { useState } from 'react';
import { CheckCircle2, ChevronDown, ChevronUp, PhoneCall, Shield, Send } from 'lucide-react';
import { EMERGENCY_CONTACTS, HELP_FAQS } from '../../backend/data/hassanData';
import { useTransit } from '../../backend/state/TransitContext';
import { DemoBadge, DemoNotice } from '../components/DemoBadge';

export function HelpSafetyPage() {
  const { submitIssueReport, navigate } = useTransit();
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  const [category, setCategory] = useState('Stop Info');
  const [target, setTarget] = useState('');
  const [description, setDescription] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!target.trim() || !description.trim()) {
      setErrorMsg('Please enter the stop/route location and a brief issue description.');
      return;
    }
    setErrorMsg('');
    const record = submitIssueReport({
      category,
      target: target.trim(),
      description: description.trim(),
    });
    setSubmittedRecord(record);
    setTarget('');
    setDescription('');
  };

  return (
    <div className="main-content container">
      <div className="section-header">
        <div>
          <h1 className="section-title" style={{ fontSize: '1.55rem' }}>
            Help, Safety &amp; Issue Reporting
          </h1>
          <p className="section-desc">
            Emergency contact placeholders, commuter safety guidance, FAQs, and issue reporting.
          </p>
        </div>
        <DemoBadge label="Civic Support Prototype" />
      </div>

      {/* Emergency Contacts */}
      <section className="section-block">
        <h2 className="section-title" style={{ fontSize: '1.16rem', marginBottom: 10 }}>
          Emergency &amp; Civic Helpline Placeholders
        </h2>
        <div className="grid-3">
          {EMERGENCY_CONTACTS.map((c) => (
            <div key={c.label} className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                <PhoneCall size={18} color="#b91c1c" aria-hidden="true" />
                <strong style={{ color: '#092748', fontSize: '0.96rem' }}>{c.label}</strong>
              </div>
              <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0f3d6e', marginBottom: 4 }}>
                {c.number}
              </div>
              <div style={{ fontSize: '0.82rem', color: '#486581' }}>{c.note}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        {/* Safety Tips & FAQs */}
        <div style={{ display: 'grid', gap: 16 }}>
          <section className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
              <Shield size={20} color="#0d7a5f" aria-hidden="true" />
              <h2 className="section-title" style={{ fontSize: '1.14rem' }}>
                Local Travel Safety Tips
              </h2>
            </div>
            <ul style={{ margin: 0, paddingLeft: 18, color: '#334e68', fontSize: '0.92rem', display: 'grid', gap: 8 }}>
              <li>
                <strong>Verify auto &amp; taxi fares upfront:</strong> Agree on meter or total fare
                before boarding, especially late at night or to rural destinations.
              </li>
              <li>
                <strong>Keep belongings close at busy hubs:</strong> Stay attentive around Hassan
                New KSRTC Bus Stand bays and Railway Station gates during peak arrivals.
              </li>
              <li>
                <strong>Evening travel planning:</strong> Mofussil buses to Belur, Halebidu, and
                Gorur reduce after dusk; confirm last return departure locally.
              </li>
              <li>
                <strong>Share trip details:</strong> Note the vehicle registration number when
                taking hired autos or cabs for inter-town trips.
              </li>
            </ul>
          </section>

          <section className="card">
            <h2 className="section-title" style={{ fontSize: '1.14rem', marginBottom: 12 }}>
              Frequently Asked Questions
            </h2>
            <div style={{ display: 'grid', gap: 8 }}>
              {HELP_FAQS.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={faq.q}
                    style={{ border: '1px solid #d5e0ec', borderRadius: 10, overflow: 'hidden' }}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      style={{
                        width: '100%',
                        background: isOpen ? '#eaf2fa' : '#fff',
                        border: 'none',
                        padding: '12px 14px',
                        textAlign: 'left',
                        fontWeight: 700,
                        color: '#092748',
                        cursor: 'pointer',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 10,
                      }}
                    >
                      <span>{faq.q}</span>
                      {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </button>
                    {isOpen && (
                      <div style={{ padding: '10px 14px', fontSize: '0.9rem', color: '#334e68', background: '#fff' }}>
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Report-an-Issue Form */}
        <section className="card">
          <h2 className="section-title" style={{ fontSize: '1.16rem', marginBottom: 6 }}>
            Report an Issue (Demo Form)
          </h2>
          <p className="section-desc" style={{ marginBottom: 14 }}>
            Flag incorrect stop details, accessibility barriers, or fare concerns. Submissions appear
            in the Admin Dashboard mockup during this session.
          </p>

          {submittedRecord && (
            <div className="notice-box notice-success" style={{ marginBottom: 14 }} role="status">
              <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
              <div>
                <strong>Demo Report Logged ({submittedRecord.id}):</strong> Saved for{' '}
                <em>{submittedRecord.target}</em>.{' '}
                <button
                  type="button"
                  className="footer-link-btn"
                  style={{ color: '#095945', fontWeight: 700, textDecoration: 'underline', padding: 0 }}
                  onClick={() => navigate('admin')}
                >
                  View in Admin Reports &rarr;
                </button>
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="notice-box notice-error" style={{ marginBottom: 14 }} role="alert">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 14 }} noValidate>
            <div className="field-group">
              <label className="field-label" htmlFor="rep-cat">Issue Category</label>
              <select
                id="rep-cat"
                className="select-control"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="Stop Info">Stop Info / Shelter</option>
                <option value="Route Timing">Route Timing / Board</option>
                <option value="Fare Dispute">Auto / Taxi Fare Concern</option>
                <option value="Accessibility">Accessibility Barrier</option>
                <option value="Safety">Safety Concern</option>
              </select>
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="rep-target">
                Stop, Route, or Corridor
              </label>
              <input
                id="rep-target"
                type="text"
                className="input-control"
                placeholder="e.g. Route 104 / Vidyanagar Cross"
                value={target}
                onChange={(e) => setTarget(e.target.value)}
              />
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="rep-desc">
                Description
              </label>
              <textarea
                id="rep-desc"
                className="textarea-control"
                placeholder="Describe what commuters should know or what needs updating..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn-primary btn-lg">
              <Send size={17} aria-hidden="true" />
              Submit Demo Report
            </button>
          </form>

          <div style={{ marginTop: 14 }}>
            <DemoNotice>
              Do not enter sensitive personal data. For urgent emergencies, dial <strong>112</strong>{' '}
              or <strong>108</strong> directly.
            </DemoNotice>
          </div>
        </section>
      </div>
    </div>
  );
}
