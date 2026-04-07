import { useState } from 'react';
import { getToday } from '../utils/dateUtils';

export default function CardItem({ card }) {
  const today = getToday();
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="bg-white border border-gray-300 p-2 mb-3">
        <div className="flex justify-between items-start gap-4">
          <h3 className="text-base">{card.title}</h3>
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs text-gray-400 whitespace-nowrap mt-0.5">
              Started: {card.date}
            </span>
            {card.description && (
              <button
                onClick={() => setOpen(true)}
                className="text-xs border border-gray-400 px-2 py-0.5 mt-0.5"
              >
                Details
              </button>
            )}
          </div>
        </div>

        <div className="mt-1">
          {/* <p className="text-xs text-gray-400 mb-1">Revision dates:</p> */}
          <div className="flex flex-wrap gap-1">
            {card.revisionDates.map(d => {
              const isToday = d === today;
              return (
                <span
                  key={d}
                  className={
                    isToday
                      ? 'text-xs px-2 py-0.5 border border-black bg-gray-700 text-white'
                      : 'text-xs px-2 py-0.5 border border-gray-300 text-gray-500'
                  }
                >
                  {d}{isToday ? ' ✓' : ''}
                </span>
              );
            })}
          </div>
        </div>
      </div>

      {/* Description Modal */}
      {open && (
        <div
          className="fixed inset-0 bg-black/60 z-50 flex justify-center px-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="bg-white w-full max-w-lg p-6"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-base font-bold">{card.title}</h2>
              <button
                onClick={() => setOpen(false)}
                className="text-gray-500 text-2xl leading-none font-bold"
              >
                &times;
              </button>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed">{card.description}</p>
          </div>
        </div>
      )}
    </>
  );
}
