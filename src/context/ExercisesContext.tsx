import React, { createContext, useContext, useState, useEffect } from 'react';
import { Exercise, ExerciseFormData, ExerciseFilter, ExerciseSort } from '../types';
import { STORAGE_KEYS } from '../config/storageKeys';
import { useToast } from './ToastContext';

interface ExercisesContextType {
  exercises: Exercise[];
  addExercise: (data: ExerciseFormData) => Exercise;
  updateExercise: (id: string, data: Partial<ExerciseFormData>) => void;
  deleteExercise: (id: string) => void;
  archiveExercise: (id: string) => void;
  bulkArchiveExercises: (ids: string[]) => void;
  bulkDeleteExercises: (ids: string[]) => void;
  searchAndFilterExercises: (filter?: ExerciseFilter, sort?: ExerciseSort) => Exercise[];
  exportToCSV: (selectedIds?: string[]) => void;
}

const ExercisesContext = createContext<ExercisesContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = STORAGE_KEYS.EXERCISES;

// Helper function to generate stable IDs
function generateExerciseId(name: string): string {
  const timestamp = Date.now();
  return `ex-${timestamp}-${name.toLowerCase().replace(/\s+/g, '-').substring(0, 20)}`;
}

const INITIAL_EXERCISES: Exercise[] = [
  {
    id: 'ex-1756342187-squat-base',
    name: 'Squat con bilanciere',
    alias: 'Back Squat',
    primaryMuscleGroup: 'quadricipiti',
    secondaryMuscleGroups: ['hamstrings', 'glutei', 'core'],
    equipment: 'barbell',
    movementPattern: 'squat',
    difficulty: 'intermediate',
    bilateralMode: 'bilateral',
    setup: 'Piedi alla larghezza delle spalle, barbell appoggiato sulle trapezio posteriori. Schiena dritta, sguardo avanti.',
    execution: 'Scendi fino a quando le cosce sono parallele al pavimento, poi risali con controllo.',
    concentricPhase: 'Estensione degli arti inferiori per tornare in posizione eretta.',
    eccentricPhase: 'Flessione controllata delle ginocchia e fianchi per scendere.',
    commonErrors: [
      'Schiena arrotondata',
      'Talloni che si staccano da terra',
      'Eccessiva flessione in avanti',
      'Ginocchia che vanno oltre le punte dei piedi'
    ],
    tags: ['lower_body', 'compound', 'leg_day'],
    isActive: true,
    createdAt: '2024-01-15T09:00:00.000Z',
    updatedAt: '2026-07-20T10:00:00.000Z',
  },
  {
    id: 'ex-1756342245-bench-press',
    name: 'Panca piana con bilanciere',
    alias: 'Bench Press',
    primaryMuscleGroup: 'pettorali',
    secondaryMuscleGroups: ['deltoidi', 'tricipiti'],
    equipment: 'barbell',
    movementPattern: 'push',
    difficulty: 'intermediate',
    bilateralMode: 'bilateral',
    setup: 'Sdraiato sulla panca, piedi appoggiati a terra. Presa leggermente più larga delle spalle.',
    execution: 'Abbassa il bilanciere fino a toccare lo sterno, poi spingi verso l\'alto senza bloccare i gomiti.',
    concentricPhase: 'Estensione degli arti superiori per spingere il peso verso l\'alto.',
    eccentricPhase: 'Discesa controllata del bilanciere verso lo sterno.',
    commonErrors: [
      'Rebound del bilanciere sullo sterno',
      'Gomiti troppo divaricati',
      'Schiena che si solleva dalla panca',
      'Movimento eccessivamente rapido'
    ],
    tags: ['upper_body', 'push', 'chest_day'],
    isActive: true,
    createdAt: '2024-03-10T11:30:00.000Z',
    updatedAt: '2026-07-22T14:15:00.000Z',
  },
  {
    id: 'ex-1756342489-pullup',
    name: 'Trazione alla sbarra',
    alias: 'Pull-Up',
    primaryMuscleGroup: 'dorsali',
    secondaryMuscleGroups: ['bicipiti', 'romboidi'],
    equipment: 'pullup_bar',
    movementPattern: 'pull',
    difficulty: 'intermediate',
    bilateralMode: 'bilateral',
    setup: 'Presa supina alla sbarra, spalle leggermente più larghe delle anche. Corpo sospeso.',
    execution: 'Sollevare il corpo tirando le scapole verso il basso e indietro, poi scendere con controllo.',
    concentricPhase: 'Trazione del corpo verso la sbarra tramite azione dei dorsali.',
    eccentricPhase: 'Discesa controllata fino a estensione completa delle braccia.',
    commonErrors: [
      'Eccessiva oscillazione del corpo',
      'Spalle non attivate prima della trazione',
      'Movimento troppo rapido',
      'Incomplete range of motion'
    ],
    tags: ['upper_body', 'pull', 'back_day'],
    isActive: true,
    createdAt: '2024-07-15T14:30:00.000Z',
    updatedAt: '2026-08-05T11:15:00.000Z',
  },
  {
    id: 'ex-1756342592-lunges',
    name: 'Affondi con manubri',
    alias: 'Dumbbell Lunges',
    primaryMuscleGroup: 'quadricipiti',
    secondaryMuscleGroups: ['glutei', 'hamstrings'],
    equipment: 'dumbbell',
    movementPattern: 'lunge',
    difficulty: 'intermediate',
    bilateralMode: 'unilateral',
    setup: 'Manubri in mano, posizione eretta. Passo avanti con un piede.',
    execution: 'Scendere fino a quando entrambi i ginocchia formano angolo retto, poi tornare alla posizione iniziale.',
    concentricPhase: 'Estensione degli arti inferiori per tornare in posizione eretta.',
    eccentricPhase: 'Flessione controllata del ginocchio posteriore verso il pavimento.',
    commonErrors: [
      'Ginocchio anteriore che va oltre la punta del piede',
      'Eccessiva rotazione del busto',
      'Peso non distribuito correttamente',
      'Schiena non mantenuta dritta'
    ],
    tags: ['lower_body', 'unilateral', 'leg_day'],
    isActive: true,
    createdAt: '2024-09-20T16:45:00.000Z',
    updatedAt: '2026-08-10T09:30:00.000Z',
  },
  {
    id: 'ex-1756342705-shoulder-press',
    name: 'Military Press con bilanciere',
    alias: 'Overhead Press',
    primaryMuscleGroup: 'deltoidi',
    secondaryMuscleGroups: ['tricipiti'],
    equipment: 'barbell',
    movementPattern: 'push',
    difficulty: 'intermediate',
    bilateralMode: 'bilateral',
    setup: 'Bilanciere alla altezza delle spalle, piedi alla larghezza delle anche. Schiena dritta.',
    commonErrors: ['Eccessiva estensione della schiena',
      'Movimento a scatti',
      'Peso troppo avanti rispetto ai piedi',
      'Gomiti che si chiudono completamente'
    ],
    tags: ['upper_body', 'push', 'shoulder_day'],
    isActive: true,
    createdAt: '2024-11-30T15:20:00.000Z',
    updatedAt: '2026-08-15T14:00:00.000Z',
  },
  {
    id: 'ex-1756342818-plank',
    name: 'Panca militare',
    alias: 'Plank',
    primaryMuscleGroup: 'core',
    secondaryMuscleGroups: ['addome', 'lombari'],
    equipment: 'bodyweight',
    movementPattern: 'flexion',
    difficulty: 'beginner',
    bilateralMode: 'bilateral',
    setup: 'Appoggio sugli avambracci e punte dei piedi. Corpo allineato in posizione orizzontale.',
    execution: 'Mantenere la posizione con addome contratto, schiena dritta e respirazione controllata.',
    concentricPhase: 'Contrazione isometrica di tutti i muscoli del core.',
    eccentricPhase: 'N/A - esercizio isometrico',
    commonErrors: [
      'Schiena che si inarca o affossa',
      'Spalle non allineate con le braccia',
      'Respirazione troppo rapida',
      'Peso distribuito sui gomiti invece che sugli avambracci'
    ],
    tags: ['core', 'isometrico', 'abs_day'],
    isActive: true,
    createdAt: '2025-01-10T10:15:00.000Z',
    updatedAt: '2026-08-20T10:45:00.000Z',
  },
];

const loadExercises = (): Exercise[] => {
  try {
    const savedData = localStorage.getItem(LOCAL_STORAGE_KEY);
    return savedData ? JSON.parse(savedData) : INITIAL_EXERCISES;
  } catch (error) {
    console.error('Errore nel caricamento degli esercizi:', error);
    return INITIAL_EXERCISES;
  }
};

const saveExercises = (exercises: Exercise[]): void => {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(exercises));
  } catch (error) {
    console.error('Errore nel salvataggio degli esercizi:', error);
  }
};

const filterAndSortExercises = (exercises: Exercise[], filter?: ExerciseFilter, sort?: ExerciseSort): Exercise[] => {
  let result = [...exercises];

  // Apply filters
  if (filter) {
    if (filter.searchTerm) {
      const searchTerm = filter.searchTerm.toLowerCase();
      result = result.filter(exercise =>
        exercise.name.toLowerCase().includes(searchTerm) ||
        (exercise.alias && exercise.alias.toLowerCase().includes(searchTerm)) ||
        exercise.tags?.some(tag => tag.toLowerCase().includes(searchTerm)) ||
        Object.values(exercise.primaryMuscleGroup).includes(searchTerm) ||
        Object.values(exercise.equipment).includes(searchTerm)
      );
    }

    if (filter.muscleGroups && filter.muscleGroups.length > 0) {
      result = result.filter(exercise =>
        filter.muscleGroups.includes(exercise.primaryMuscleGroup) ||
        (exercise.secondaryMuscleGroups && exercise.secondaryMuscleGroups.some(muscle => filter.muscleGroups.includes(muscle)))
      );
    }

    if (filter.equipmentTypes && filter.equipmentTypes.length > 0) {
      result = result.filter(exercise =>
        filter.equipmentTypes.includes(exercise.equipment)
      );
    }

    if (filter.movementPatterns && filter.movementPatterns.length > 0) {
      result = result.filter(exercise =>
        filter.movementPatterns.includes(exercise.movementPattern)
      );
    }

    if (filter.difficultyLevels && filter.difficultyLevels.length > 0) {
      result = result.filter(exercise =>
        filter.difficultyLevels.includes(exercise.difficulty)
      );
    }

    if (filter.bilateralModes && filter.bilateralModes.length > 0) {
      result = result.filter(exercise =>
        filter.bilateralModes.includes(exercise.bilateralMode)
      );
    }

    if (filter.tags && filter.tags.length > 0) {
      result = result.filter(exercise =>
        exercise.tags?.some(tag => filter.tags.includes(tag))
      );
    }

    if (filter.isActive !== undefined) {
      result = result.filter(exercise => exercise.isActive === filter.isActive);
    }
  }

  // Apply sorting
  if (sort) {
    result.sort((a, b) => {
      let comparison = 0;
      
      switch (sort.field) {
        case 'name':
          comparison = a.name.localeCompare(b.name);
          break;
        case 'difficulty':
          const difficultyOrder: Record<string, number> = { beginner: 1, intermediate: 2, advanced: 3 };
          comparison = (difficultyOrder[a.difficulty] || 0) - (difficultyOrder[b.difficulty] || 0);
          break;
        case 'createdAt':
          comparison = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
          break;
        case 'updatedAt':
          comparison = new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime();
          break;
      }

      return sort.direction === 'asc' ? comparison : -comparison;
    });
  }

  return result;
};

export const ExercisesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [exercises, setExercises] = useState<Exercise[]>(loadExercises);
  const { showSuccess, showError } = useToast();

  // Load exercises from localStorage on initial render
  useEffect(() => {
    const savedExercises = loadExercises();
    setExercises(savedExercises);
  }, []);

  const addExercise = (data: ExerciseFormData): Exercise => {
    try {
      const newExercise: Exercise = {
        id: generateExerciseId(data.name),
        ...data,
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      const updatedExercises = [...exercises, newExercise];
      setExercises(updatedExercises);
      saveExercises(updatedExercises);
      showSuccess('Esercizio aggiunto con successo');
      return newExercise;
    } catch (error) {
      console.error('Errore nell\'aggiunta dell\'esercizio:', error);
      showError('Errore nell\'aggiunta dell\'esercizio');
      throw error;
    }
  };

  const updateExercise = (id: string, data: Partial<ExerciseFormData>): void => {
    try {
      setExercises(prevExercises => {
        const updatedExercises = prevExercises.map(exercise =>
          exercise.id === id 
            ? { ...exercise, ...data, updatedAt: new Date().toISOString() }
            : exercise
        );
        saveExercises(updatedExercises);
        showSuccess('Esercizio aggiornato con successo');
        return updatedExercises;
      });
    } catch (error) {
      console.error('Errore nell\'aggiornamento dell\'esercizio:', error);
      showError('Errore nell\'aggiornamento dell\'esercizio');
      throw error;
    }
  };

  const deleteExercise = (id: string): void => {
    try {
      setExercises(prevExercises => {
        const updatedExercises = prevExercises.filter(exercise => exercise.id !== id);
        saveExercises(updatedExercises);
        showSuccess('Esercizio eliminato con successo');
        return updatedExercises;
      });
    } catch (error) {
      console.error('Errore nell\'eliminazione dell\'esercizio:', error);
      showError('Errore nell\'eliminazione dell\'esercizio');
      throw error;
    }
  };

  const archiveExercise = (id: string): void => {
    try {
      setExercises(prevExercises => {
        const updatedExercises = prevExercises.map(exercise =>
          exercise.id === id ? { ...exercise, isActive: false, updatedAt: new Date().toISOString() } : exercise
        );
        saveExercises(updatedExercises);
        showSuccess('Esercizio archiviato con successo');
        return updatedExercises;
      });
    } catch (error) {
      console.error('Errore nell\'archiviazione dell\'esercizio:', error);
      showError('Errore nell\'archiviazione dell\'esercizio');
      throw error;
    }
  };

  const bulkArchiveExercises = (ids: string[]): void => {
    try {
      setExercises(prevExercises => {
        const updatedExercises = prevExercises.map(exercise =>
          ids.includes(exercise.id) ? { ...exercise, isActive: false, updatedAt: new Date().toISOString() } : exercise
        );
        saveExercises(updatedExercises);
        showSuccess(`${ids.length} esercizi archiviati con successo`);
        return updatedExercises;
      });
    } catch (error) {
      console.error('Errore nell\'archiviazione di massa degli esercizi:', error);
      showError('Errore nell\'archiviazione di massa degli esercizi');
      throw error;
    }
  };

  const bulkDeleteExercises = (ids: string[]): void => {
    try {
      setExercises(prevExercises => {
        const updatedExercises = prevExercises.filter(exercise => !ids.includes(exercise.id));
        saveExercises(updatedExercises);
        showSuccess(`${ids.length} esercizi eliminati con successo`);
        return updatedExercises;
      });
    } catch (error) {
      console.error('Errore nell\'eliminazione di massa degli esercizi:', error);
      showError('Errore nell\'eliminazione di massa degli esercizi');
      throw error;
    }
  };

  const searchAndFilterExercises = (filter?: ExerciseFilter, sort?: ExerciseSort): Exercise[] => {
    return filterAndSortExercises(exercises, filter, sort);
  };

  const exportToCSV = (selectedIds?: string[]): void => {
    try {
      const exercisesToExport = selectedIds 
        ? exercises.filter(exercise => selectedIds.includes(exercise.id))
        : exercises;

      if (exercisesToExport.length === 0) {
        showError('Nessun esercizio selezionato per l\'esportazione');
        return;
      }

      const headers = [
        'ID', 'Nome', 'Alias', 'Gruppo Muscolare Principale', 'Gruppi Muscolari Secondari', 
        'Attrezzatura', 'Pattern di Movimento', 'Difficoltà', 'Modalità Bilaterale', 
        'Setup', 'Esecuzione', 'Fase Concentrica', 'Fase Eccentrica', 'Errori Comuni',
        'Note', 'Immagine URL', 'Video URL', 'Tags', 'Stato Attivo'
      ];

      const rows = exercisesToExport.map(exercise => [
        exercise.id,
        `"${exercise.name}"`,
        exercise.alias ? `"${exercise.alias}"` : '',
        exercise.primaryMuscleGroup,
        exercise.secondaryMuscleGroups?.join(', ') || '',
        exercise.equipment,
        exercise.movementPattern,
        exercise.difficulty,
        exercise.bilateralMode,
        `"${exercise.setup}"`,
        `"${exercise.execution}"`,
        `"${exercise.concentricPhase}"`,
        `"${exercise.eccentricPhase}"`,
        exercise.commonErrors.join('; '),
        exercise.notes ? `"${exercise.notes}"` : '',
        exercise.imageUrl || '',
        exercise.videoUrl || '',
        exercise.tags?.join(', ') || '',
        exercise.isActive
      ]);

      const csvContent = [headers, ...rows].map(row => row.join(',')).join('\n');
      
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', `esercizi_${new Date().toISOString().split('T')[0]}.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      showSuccess('Esportazione CSV completata');
    } catch (error) {
      console.error('Errore nell\'esportazione CSV:', error);
      showError('Errore nell\'esportazione CSV');
      throw error;
    }
  };

  return (
    <ExercisesContext.Provider 
      value={{
        exercises,
        addExercise,
        updateExercise,
        deleteExercise,
        archiveExercise,
        bulkArchiveExercises,
        bulkDeleteExercises,
        searchAndFilterExercises,
        exportToCSV,
      }}
    >
      {children}
    </ExercisesContext.Provider>
  );
};

export const useExercises = () => {
  const context = useContext(ExercisesContext);
  if (!context) {
    throw new Error('useExercises deve essere utilizzato all\'interno di un ExercisesProvider');
  }
  return context;
};
