import React, { useMemo, useState } from 'react';
import { STORAGE_KEYS, getFromStorage, saveToStorage } from '../utils/storage';

function FeedbackPanel({ user, role, moduleOptions = [], defaultModule }) {
  const [formData, setFormData] = useState({
    module: defaultModule || moduleOptions[0]?.id || 'general',
    rating: '5',
    message: ''
  });
  const [status, setStatus] = useState('');

  const entries = useMemo(() => {
    const allFeedback = getFromStorage(STORAGE_KEYS.FEEDBACK);

    return allFeedback
      .filter((entry) => entry.role === role && entry.module === formData.module)
      .slice()
      .reverse()
      .slice(0, 3);
  }, [formData.module, role, status]);

  const handleSubmit = (event) => {
    event.preventDefault();

    const allFeedback = getFromStorage(STORAGE_KEYS.FEEDBACK);
    const selectedModule = moduleOptions.find((option) => option.id === formData.module);

    allFeedback.push({
      id: Date.now(),
      role,
      module: formData.module,
      moduleLabel: selectedModule?.label || formData.module,
      rating: Number(formData.rating),
      message: formData.message,
      userName: user.name,
      userEmail: user.email,
      createdAt: new Date().toLocaleString()
    });

    saveToStorage(STORAGE_KEYS.FEEDBACK, allFeedback);
    setFormData((current) => ({
      ...current,
      rating: '5',
      message: ''
    }));
    setStatus('Feedback saved successfully.');
    setTimeout(() => setStatus(''), 2500);
  };

  return (
    <article className="section-card feedback-card">
      <div className="section-head">
        <div>
          <h2>Module feedback</h2>
          <p>Share what is working well or what should improve in this module.</p>
        </div>
        <span className="pill">Internal review</span>
      </div>

      <div className="dashboard-grid dashboard-grid--feedback">
        <form className="ops-form" onSubmit={handleSubmit}>
          <div className="ops-form__row ops-form__row--2">
            <select
              className="ops-input focus-outline"
              value={formData.module}
              onChange={(event) => setFormData((current) => ({ ...current, module: event.target.value }))}
            >
              {moduleOptions.map((option) => (
                <option key={option.id} value={option.id}>{option.label}</option>
              ))}
            </select>
            <select
              className="ops-input focus-outline"
              value={formData.rating}
              onChange={(event) => setFormData((current) => ({ ...current, rating: event.target.value }))}
            >
              <option value="5">5 - Excellent</option>
              <option value="4">4 - Good</option>
              <option value="3">3 - Average</option>
              <option value="2">2 - Needs work</option>
              <option value="1">1 - Poor</option>
            </select>
          </div>
          <textarea
            className="ops-input ops-textarea focus-outline"
            rows="4"
            placeholder="Tell us what should be improved in this module..."
            required
            value={formData.message}
            onChange={(event) => setFormData((current) => ({ ...current, message: event.target.value }))}
          />
          {status && <div className="status-banner success">{status}</div>}
          <button type="submit" className="primary-btn focus-outline">Submit Feedback</button>
        </form>

        <div className="feedback-history">
          <div className="section-head">
            <div>
              <h2>Recent responses</h2>
              <p>Latest feedback saved for the selected module.</p>
            </div>
          </div>

          <div className="record-list">
            {entries.length === 0 ? (
              <div className="empty-state">No feedback has been submitted for this module yet.</div>
            ) : (
              entries.map((entry) => (
                <div key={entry.id} className="record-row">
                  <div>
                    <strong>{entry.moduleLabel}</strong>
                    <p>{entry.message}</p>
                  </div>
                  <div className="record-meta">
                    <span>{entry.rating}/5</span>
                    <span>{entry.userName}</span>
                    <span>{entry.createdAt}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default FeedbackPanel;
