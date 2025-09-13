import React, { useState, useMemo } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Habit, HabitLogs } from './types';
import Header from './components/Header';
import HabitGrid from './components/HabitGrid';
import Stats from './components/Stats';
import Quote from './components/Quote';
import HabitFormModal from './components/HabitFormModal';
import { PlusCircle } from 'lucide-react'; // Placeholder, will use SVG component

const PlusCircleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="16" />
        <line x1="8" y1="12" x2="16" y2="12" />
    </svg>
);


const App: React.FC = () => {
  const [habits, setHabits] = useLocalStorage<Habit[]>('habits', []);
  const [logs, setLogs] = useLocalStorage<HabitLogs>('logs', {});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingHabit, setEditingHabit] = useState<Habit | null>(null);

  const sortedHabits = useMemo(() => {
    return [...habits].sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
  }, [habits]);

  const handleOpenModal = (habit: Habit | null = null) => {
    setEditingHabit(habit);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setEditingHabit(null);
    setIsModalOpen(false);
  };

  const handleSaveHabit = (habitData: Omit<Habit, 'id' | 'createdAt'>) => {
    if (editingHabit) {
      // Update existing habit
      setHabits(habits.map(h => h.id === editingHabit.id ? { ...h, ...habitData } : h));
    } else {
      // Add new habit
      const newHabit: Habit = {
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        ...habitData,
      };
      setHabits([...habits, newHabit]);
    }
    handleCloseModal();
  };

  const handleDeleteHabit = (habitId: string) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer cette habitude ?")) {
      setHabits(habits.filter(h => h.id !== habitId));
      // Also clean up logs for this habit
      const newLogs = { ...logs };
      Object.keys(newLogs).forEach(key => {
        if (key.startsWith(`${habitId}:`)) {
          delete newLogs[key];
        }
      });
      setLogs(newLogs);
      handleCloseModal();
    }
  };

  const handleToggleLog = (habitId: string, date: string) => {
    const logKey = `${habitId}:${date}`;
    const newLogs = { ...logs };
    if (newLogs[logKey]) {
      delete newLogs[logKey];
    } else {
      newLogs[logKey] = true;
    }
    setLogs(newLogs);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <Header />
      <main className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2">
             <h1 className="text-3xl font-bold text-gray-800 mb-2">Tableau de Bord</h1>
             <p className="text-gray-500 mb-6">Je veux m'améliorer je veux devenir la meilleure version de moi même je dois progresser et me dépasser chaque jour je veux devenir une meilleure personne et être fier de moi je dois changer mon comportement et devenir plus responsable, ordonné, sérieux et attentif aux remarques qu'on me fait</p>
          </div>
          <div className="flex items-start justify-start lg:justify-end">
             <Quote />
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 order-2 lg:order-1">
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center mb-4">
                <h2 className="text-2xl font-semibold">Mes Habitudes</h2>
                <button
                    onClick={() => handleOpenModal()}
                    className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-lg shadow-md hover:bg-orange-600 transition-colors duration-300 font-semibold"
                >
                    <PlusCircleIcon />
                    <span>Nouvelle Habitude</span>
                </button>
            </div>
            {habits.length > 0 ? (
                <HabitGrid
                    habits={sortedHabits}
                    logs={logs}
                    onToggleLog={handleToggleLog}
                    onEditHabit={handleOpenModal}
                />
            ) : (
                <div className="text-center py-16 px-6 bg-white rounded-lg shadow-sm border border-gray-200">
                    <h3 className="text-xl font-semibold text-gray-700">Commencez votre voyage</h3>
                    <p className="text-gray-500 mt-2 mb-4">Tu n'en as pas l'habitude. Clique sur "Nouvelle Habitude" pour en créer une.</p>
                     <button
                        onClick={() => handleOpenModal()}
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-orange-500 text-white rounded-lg shadow-md hover:bg-orange-600 transition-colors duration-300 font-semibold"
                    >
                        <PlusCircleIcon />
                        <span>Créer ma première habitude</span>
                    </button>
                </div>
            )}
          </div>
          <div className="lg:col-span-1 order-1 lg:order-2">
            <h2 className="text-2xl font-semibold mb-4">Statistiques</h2>
            <Stats habits={sortedHabits} logs={logs} />
          </div>
        </div>
      </main>
      
      {isModalOpen && (
        <HabitFormModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          onSave={handleSaveHabit}
          onDelete={handleDeleteHabit}
          habit={editingHabit}
        />
      )}
    </div>
  );
};

export default App;