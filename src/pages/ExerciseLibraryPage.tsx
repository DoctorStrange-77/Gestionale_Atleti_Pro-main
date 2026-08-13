import React, { useState } from 'react';
 // Import the exercises context using the correct relative path.
 // The file is located under src/pages, while the context lives in src/context.
 // Therefore we need to go up one directory only: '../context/...'.
 import { useExercises } from '../context/ExercisesContext';
import { Exercise, ExerciseFilter, ExerciseSort, MuscleGroup, Equipment, MovementPattern, DifficultyLevel, BilateralMode } from '../../types';
import { Modal } from '../components/common/Modal';

interface ExerciseLibraryPageProps {
  view?: 'card' | 'list';
}

export const ExerciseLibraryPage: React.FC<ExerciseLibraryPageProps> = ({ view = 'card' }) => {
  const { exercises, searchAndFilterExercises, addExercise } = useExercises();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilters, setActiveFilters] = useState<ExerciseFilter>({});
  const [sortConfig, setSortConfig] = useState<ExerciseSort>({ field: 'name', direction: 'asc' });
  const [currentView, setCurrentView] = useState<'card' | 'list'>(view);
  const [isNewExerciseModalOpen, setIsNewExerciseModalOpen] = useState(false);

  // Load view preference from localStorage
  useEffect(() => {
    const savedView = localStorage.getItem('exerciseLibraryView');
    if (savedView && (savedView === 'card' || savedView === 'list')) {
      setCurrentView(savedView);
    }
  }, []);

  // Save view preference to localStorage
  useEffect(() => {
    localStorage.setItem('exerciseLibraryView', currentView);
  }, [currentView]);

  const filteredExercises = searchAndFilterExercises(
    { ...activeFilters, searchTerm },
    sortConfig
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-zinc-100 flex items-center gap-3">
          <Grid2x2 className="w-6 h-6 text-amber-400" />
          Libreria Esercizi Globale
        </h1>
      </div>

      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-end">
        <div className="relative flex-grow max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="w-5 h-5 text-zinc-400" />
          </div>
          <input
            type="text"
            placeholder="Cerca esercizi, muscoli, attrezzatura..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-zinc-800 border border-zinc-700 rounded-lg py-2 pl-10 pr-4 text-zinc-100 focus:outline-none focus:border-amber-500 transition-colors"
          />
        </div>

        <div className="flex items-center gap-2">
          <button className="px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-zinc-100 hover:bg-zinc-700 transition-colors flex items-center gap-2">
            <Filter className="w-4 h-4" />
            Filtri
          </button>
          <button className="px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-zinc-100 hover:bg-zinc-700 transition-colors flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Nuovo Esercizio
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="text-sm text-zinc-400">
          Mostrando {filteredExercises.length} di {exercises.length} esercizi
        </div>
        <div className="flex items-center gap-1">
          <button
            className={`px-3 py-1.5 text-xs rounded-md transition-colors ${currentView === 'card' ? 'bg-zinc-700 text-white' : 'text-zinc-400 hover:bg-zinc-800'}`}
            onClick={() => setCurrentView('card')}
          >
            <Grid2x2 className="w-3 h-3 inline" />
          </button>
          <button
            className={`px-3 py-1.5 text-xs rounded-md transition-colors ${currentView === 'list' ? 'bg-zinc-700 text-white' : 'text-zinc-400 hover:bg-zinc-800'}`}
            onClick={() => setCurrentView('list')}
          >
            <List className="w-3 h-3 inline" />
          </button>
        </div>
      </div>

      {filteredExercises.length > 0 ? (
        currentView === 'card' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredExercises.map((exercise) => (
              <ExerciseCard key={exercise.id} exercise={exercise} />
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            {filteredExercises.map((exercise) => (
              <ExerciseListItem key={exercise.id} exercise={exercise} />
            ))}
          </div>
        )
      ) : (
        <div className="text-center py-12">
          <p className="text-zinc-400">Nessun esercizio trovato</p>
        </div>
      )}
    </div>
  );
};

interface ExerciseCardProps {
  exercise: Exercise;
}

const ExerciseCard: React.FC<ExerciseCardProps> = ({ exercise }) => {
  return (
    <div className="bg-zinc-800 border border-zinc-700 rounded-xl overflow-hidden hover:border-amber-500/20 transition-colors cursor-pointer">
      <div className="p-4">
        <h3 className="font-semibold text-zinc-100 mb-2">{exercise.name}</h3>
        <div className="flex flex-wrap gap-1 mb-3">
          {exercise.tags?.map((tag: string) => (
            <span key={tag} className="px-2 py-1 bg-zinc-700 text-xs rounded-full text-zinc-300">{tag}</span>
          ))}
        </div>
        <div className="flex items-center justify-between text-sm text-zinc-400">
          <span>{exercise.primaryMuscleGroup}</span>
          <span className="font-semibold text-zinc-200">{exercise.difficulty}</span>
        </div>
      </div>
    </div>
  );
};

interface ExerciseListItemProps {
  exercise: Exercise;
}

const ExerciseListItem: React.FC<ExerciseListItemProps> = ({ exercise }) => {
  return (
    <div className="flex items-center justify-between p-4 bg-zinc-800 border border-zinc-700 rounded-lg hover:border-amber-500/20 transition-colors">
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-zinc-100 truncate">{exercise.name}</h3>
        <div className="flex flex-wrap gap-1 mt-1">
          {exercise.tags?.map((tag: string) => (
            <span key={tag} className="px-2 py-1 bg-zinc-700 text-xs rounded-full text-zinc-300">{tag}</span>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-2 ml-4">
        <span className="text-sm text-zinc-400">{exercise.difficulty}</span>
        <button className="p-1.5 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-700 rounded-lg">
          <MoreVertical className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
