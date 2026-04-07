import { useState } from 'react';
import { useCards } from './hooks/useCards';
import { getToday } from './utils/dateUtils';
import CardItem from './components/CardItem';
import AddCardModal from './components/AddCardModal';

export default function App() {
  const { cards, addCard } = useCards();
  const [filter, setFilter] = useState('today');
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);

  const today = getToday();

  const filtered = cards.filter(card => {
    if (!card.title.toLowerCase().includes(search.toLowerCase())) return false;
    if (filter === 'today') return card.revisionDates.includes(today);
    return true;
  });

  const activeBtn = 'px-2 py-1 text-sm underline';
  const inactiveBtn = 'px-2 py-1 text-sm';

  return (
    <div className="bg-stone-100 min-h-screen font-sans">
      {/* Header */}
      {/* <div className="bg-white border-b border-gray-300 px-6 py-3 flex justify-between items-center">
        <h1 className="text-xl font-bold tracking-tight">Spaced Revision</h1>
        <button
          onClick={() => setShowModal(true)}
          className="bg-black text-white px-4 py-2 text-sm font-medium"
        >
          + Add Card
        </button>
      </div> */}

      {/* Main */}
      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Filter Buttons */}

        <div className="flex gap-2 mb-4">
          <button
            onClick={() => setShowModal(true)}
            className="bg-black text-white px-2 py-1 text-sm"
          >
            + Add Card
          </button>
          <button className={filter === 'today' ? activeBtn : inactiveBtn} onClick={() => setFilter('today')}>
            Today's Cards
          </button>
          <button className={filter === 'all' ? activeBtn : inactiveBtn} onClick={() => setFilter('all')}>
            All Cards
          </button>
        </div>

        {/* Search */}
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search by title..."
          className="w-full border border-gray-400 p-1 text-sm mb-4 outline-none focus:border-black"
        />

        {/* Cards */}
        {filtered.length === 0 ? (
          <div className="text-center text-gray-400 text-sm py-12">
            {filter === 'today' ? 'No revisions scheduled for today.' : 'No cards found.'}
          </div>
        ) : (
          filtered.map(card => <CardItem key={card.id} card={card} />)
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <AddCardModal
          onClose={() => setShowModal(false)}
          onSave={addCard}
        />
      )}
    </div>
  );
}

