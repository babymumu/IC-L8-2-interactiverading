import React from 'react';

interface InventoryProps {
  items: string[];
}

export const Inventory: React.FC<InventoryProps> = ({ items }) => {
  return (
    <div className="fixed top-4 right-4 z-10">
      <div className="bg-gray-800 border border-gray-600 rounded-lg p-3 shadow-lg opacity-90 w-48">
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-backpack"><path d="M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/><path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M8 21v-5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v5"/><path d="M8 10h8"/><path d="M9 21v-5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v5"/></svg>
          Inventory (东西)
        </h3>
        {items.length === 0 ? (
          <p className="text-gray-500 text-sm italic">Empty (没东西)</p>
        ) : (
          <ul className="space-y-1">
            {items.map((item, idx) => (
              <li key={idx} className="text-yellow-400 text-sm flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-yellow-400 rounded-full"></span>
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};