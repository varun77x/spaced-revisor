import { useState, useEffect } from 'react';
import { DEFAULT_OFFSETS, getToday, addDays } from '../utils/dateUtils';

function buildDefaultDates(startDate) {
  return DEFAULT_OFFSETS.map(offset => ({
    type: 'default',
    offset,
    value: addDays(startDate, offset),
  }));
}

export default function AddCardModal({ onClose, onSave }) {
  const today = getToday();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [startDate, setStartDate] = useState(today);
  const [revisionRows, setRevisionRows] = useState(buildDefaultDates(today));

  // Recalculate default rows when start date changes
  useEffect(() => {
    if (!startDate) return;
    setRevisionRows(prev => {
      const custom = prev.filter(r => r.type === 'custom');
      return [...buildDefaultDates(startDate), ...custom];
    });
  }, [startDate]);

  function handleAddCustomDate() {
    setRevisionRows(prev => [
      ...prev,
      { type: 'custom', id: Date.now(), value: '' },
    ]);
  }

  function handleRowChange(index, value) {
    setRevisionRows(prev =>
      prev.map((r, i) => (i === index ? { ...r, value } : r))
    );
  }

  function handleRemoveCustom(index) {
    setRevisionRows(prev => prev.filter((_, i) => i !== index));
  }

  function handleSave() {
    if (!title.trim()) {
      alert('Title is required.');
      return;
    }
    const revisionDates = revisionRows.map(r => r.value).filter(Boolean);
    if (revisionDates.length === 0) {
      alert('Add at least one revision date.');
      return;
    }
    onSave({ title: title.trim(), description: description.trim(), date: startDate, revisionDates });
    onClose();
  }

  return (
    <div
      className="fixed inset-0 bg-black/60 z-50 flex items-start justify-center pt-10 px-4"
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="bg-white w-full max-w-lg p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-lg font-bold">New Card</h2>
          <button onClick={onClose} className="text-gray-500 text-2xl leading-none font-bold">&times;</button>
        </div>

        {/* Title */}
        <div className="mb-4">
          <label className="block text-xs font-semibold mb-1 uppercase tracking-wide">
            Title <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            className="w-full border border-gray-400 p-2 text-sm outline-none focus:border-black"
            placeholder="e.g. Photosynthesis"
            autoFocus
          />
        </div>

        {/* Description */}
        <div className="mb-4">
          <label className="block text-xs font-semibold mb-1 uppercase tracking-wide">Description</label>
          <textarea
            value={description}
            onChange={e => setDescription(e.target.value)}
            rows={3}
            className="w-full border border-gray-400 p-2 text-sm outline-none focus:border-black resize-none"
            placeholder="Key notes, summary..."
          />
        </div>

        {/* Start Date */}
        <div className="mb-4">
          <label className="block text-xs font-semibold mb-1 uppercase tracking-wide">Start Date</label>
          <input
            type="date"
            value={startDate}
            onChange={e => setStartDate(e.target.value)}
            className="border border-gray-400 p-2 text-sm outline-none focus:border-black"
          />
        </div>

        {/* Revision Dates */}
        <div className="mb-4">
          <label className="block text-xs font-semibold mb-2 uppercase tracking-wide">Revision Dates</label>

          {revisionRows.map((row, i) => (
            <div key={row.type === 'default' ? `def-${row.offset}` : `custom-${row.id}`}
              className="flex items-center gap-2 mb-2">
              <span className="text-xs text-gray-400 w-16">
                {row.type === 'default' ? `+${row.offset} day${row.offset > 1 ? 's' : ''}` : 'custom'}
              </span>
              <input
                type="date"
                value={row.value}
                onChange={e => handleRowChange(i, e.target.value)}
                className="border border-gray-400 p-1 text-sm flex-1 outline-none focus:border-black"
              />
              {row.type === 'custom' ? (
                <button
                  onClick={() => handleRemoveCustom(i)}
                  className="w-5 text-red-500 text-sm font-bold"
                >
                  &times;
                </button>
              ) : (
                <span className="w-5" />
              )}
            </div>
          ))}

          <button
            onClick={handleAddCustomDate}
            className="mt-2 border border-gray-400 px-3 py-1 text-xs hover:bg-gray-50"
          >
            + Add Date
          </button>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-2 mt-6 pt-4 border-t border-gray-200">
          <button onClick={onClose} className="border border-gray-400 px-4 py-2 text-sm hover:bg-gray-50">
            Cancel
          </button>
          <button onClick={handleSave} className="bg-black text-white px-4 py-2 text-sm hover:bg-gray-800">
            Save Card
          </button>
        </div>
      </div>
    </div>
  );
}
