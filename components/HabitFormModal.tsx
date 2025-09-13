import React, { useState, useEffect } from 'react';
import { Habit } from '../types';
import { EMOJI_ICONS } from '../constants';

interface HabitFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (habitData: Omit<Habit, 'id' | 'createdAt'>) => void;
  onDelete: (habitId: string) => void;
  habit: Habit | null;
}

const HabitFormModal: React.FC<HabitFormModalProps> = ({ isOpen, onClose, onSave, onDelete, habit }) => {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [icon, setIcon] = useState('💪');

  useEffect(() => {
    if (habit) {
      setName(habit.name);
      setCategory(habit.category);
      setIcon(habit.icon);
    } else {
      setName('');
      setCategory('');
      setIcon('💪');
    }
  }, [habit, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && category.trim()) {
      onSave({ name, category, icon });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
        <div className="p-6">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-gray-800">{habit ? "Modifier l'habitude" : 'Nouvelle Habitude'}</h2>
                <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-3xl font-light">&times;</button>
            </div>
        
            <form onSubmit={handleSubmit}>
            <div className="mb-4">
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nom</label>
                <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                placeholder="Ex: Lire 10 pages"
                required
                />
            </div>
            <div className="mb-4">
                <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">Catégorie</label>
                <input
                type="text"
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                placeholder="Ex: Développement Personnel"
                required
                />
            </div>
            <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Icône</label>
                <div className="grid grid-cols-6 sm:grid-cols-8 gap-2">
                {EMOJI_ICONS.map(emoji => (
                    <button
                    key={emoji}
                    type="button"
                    onClick={() => setIcon(emoji)}
                    className={`text-2xl p-2 rounded-lg transition-transform transform hover:scale-125 ${icon === emoji ? 'bg-orange-100 ring-2 ring-orange-500' : 'bg-gray-100'}`}
                    >
                    {emoji}
                    </button>
                ))}
                </div>
            </div>
            <div className="flex flex-col-reverse sm:flex-row justify-between sm:items-center gap-3 pt-5 mt-5 border-t border-gray-200">
                <div>
                {habit && (
                    <button
                        type="button"
                        onClick={() => onDelete(habit.id)}
                        className="w-full sm:w-auto px-4 py-2 bg-red-600 text-white rounded-md shadow-sm hover:bg-red-700 transition-colors"
                    >
                        Supprimer
                    </button>
                )}
                </div>
                <div className="flex gap-3 w-full sm:w-auto">
                    <button
                        type="button"
                        onClick={onClose}
                        className="flex-1 px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 transition-colors"
                    >
                        Annuler
                    </button>
                    <button
                        type="submit"
                        className="flex-1 px-4 py-2 bg-orange-500 text-white rounded-md shadow-sm hover:bg-orange-600 transition-colors"
                    >
                        {habit ? 'Enregistrer' : 'Créer'}
                    </button>
                </div>
            </div>
            </form>
        </div>
      </div>
    </div>
  );
};

export default HabitFormModal;