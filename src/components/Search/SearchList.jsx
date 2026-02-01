import { useState } from 'react';
import { Search } from 'lucide-react';

const SearchList = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const names = [
    'Alexander Hamilton',
    'Benjamin Franklin',
    'Catherine the Great',
    'David Copperfield',
    'Elizabeth Bennet',
    'Franklin Roosevelt',
    'George Washington',
    'Hannah Montana',
    'Isaac Newton',
    'Jane Austen',
    'Katherine Johnson',
    'Leonardo da Vinci',
    'Marie Curie',
    'Napoleon Bonaparte',
    'Oliver Twist',
    'Pablo Picasso',
    'Queen Victoria',
    'Rachel Green',
    'Stephen Hawking',
    'Thomas Edison',
    'Ursula Le Guin',
    'Vincent van Gogh',
    'William Shakespeare',
    'Xavier Charles',
    'Yara Shahidi',
    'Zachary Taylor'
  ];

  const getHighlightedText = (text, highlight) => {
    if (!highlight.trim()) {
      return <span>{text}</span>;
    }

    try {
      const parts = text.split(new RegExp(`(${highlight})`, 'gi'));
      return (
        <span>
          {parts.map((part, index) => {
            if (part.toLowerCase() === highlight.toLowerCase()) {
              return (
                <mark key={index} className="bg-amber-200 text-slate-900 font-semibold px-1 rounded">
                  {part}
                </mark>
              );
            }
            return <span key={index}>{part}</span>;
          })}
        </span>
      );
    } catch (error) {
      return <span>{text}</span>;
    }
  };

  const filteredNames = names.filter(name =>
    name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 border border-slate-200">
        <h2 className="text-4xl font-bold text-slate-800 mb-2">Live Search</h2>
        <p className="text-slate-600 mb-8">Search through names with real-time highlighting</p>

        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Type to search..."
              className="w-full pl-12 pr-4 py-4 border-2 border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-transparent text-lg"
            />
          </div>
        </div>

        <div className="mb-6 flex items-center justify-between p-4 bg-slate-100 rounded-lg">
          <span className="text-slate-700 font-medium">
            {searchQuery ? 'Matching Results' : 'All Names'}
          </span>
          <span className="text-2xl font-bold text-slate-800">
            {filteredNames.length}
          </span>
        </div>

        <div className="space-y-2 max-h-96 overflow-y-auto">
          {filteredNames.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-xl text-slate-500">No matches found</p>
              <p className="text-sm text-slate-400 mt-2">Try a different search term</p>
            </div>
          ) : (
            filteredNames.map((name, index) => (
              <div
                key={index}
                className="p-4 bg-white border border-slate-200 rounded-lg hover:shadow-md transition-all duration-200 task-animation"
              >
                <p className="text-lg text-slate-800">
                  {getHighlightedText(name, searchQuery)}
                </p>
              </div>
            ))
          )}
        </div>

        {searchQuery && filteredNames.length > 0 && (
          <div className="mt-6 p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
            <p className="text-sm text-emerald-700">
              <strong>{filteredNames.length}</strong> name{filteredNames.length !== 1 ? 's' : ''} matching "{searchQuery}"
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchList;