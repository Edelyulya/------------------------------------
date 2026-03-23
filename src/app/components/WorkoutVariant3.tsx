import { useState } from "react";
import { Calendar, Dumbbell, Image as ImageIcon, CalendarIcon, Ruler, Utensils, Plus, Minus, ChevronDown, Activity, Zap } from "lucide-react";
import { Link } from "react-router";

interface WorkoutRow {
  id: number;
  exercise: string;
  sets: string;
  reps: string;
  weight1: string;
  weight2: string;
}

export function WorkoutVariant3() {
  const [workoutName, setWorkoutName] = useState("Новая тренировка");
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [difficulty, setDifficulty] = useState(7);
  const [comment, setComment] = useState("");
  const [rows, setRows] = useState<WorkoutRow[]>([
    { id: 1, exercise: "", sets: "", reps: "", weight1: "", weight2: "" },
    { id: 2, exercise: "", sets: "", reps: "", weight1: "", weight2: "" },
    { id: 3, exercise: "", sets: "", reps: "", weight1: "", weight2: "" },
    { id: 4, exercise: "", sets: "", reps: "", weight1: "", weight2: "" },
    { id: 5, exercise: "", sets: "", reps: "", weight1: "", weight2: "" },
  ]);

  const addRow = () => {
    setRows([...rows, { 
      id: rows.length + 1, 
      exercise: "", 
      sets: "", 
      reps: "", 
      weight1: "", 
      weight2: "" 
    }]);
  };

  const removeRow = (id: number) => {
    if (rows.length > 1) {
      setRows(rows.filter(row => row.id !== id));
    }
  };

  const updateRow = (id: number, field: keyof WorkoutRow, value: string) => {
    setRows(rows.map(row => row.id === id ? { ...row, [field]: value } : row));
  };

  const removeLastSession = () => {
    alert("Последняя сессия удалена");
  };

  const startNewSession = () => {
    alert("Начата новая сессия");
  };

  const today = new Date().toLocaleDateString('ru-RU');

  return (
    <div style={{ backgroundColor: '#0f0a1f' }} className="min-h-screen w-full flex flex-col">
      {/* Main Content - Scrollable */}
      <div className="flex-1 overflow-y-auto pb-24">
        <div className="max-w-[800px] mx-auto px-4 py-4 space-y-4">
          
          {/* Header with energy */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Zap size={26} style={{ color: '#f3ff84' }} className="animate-pulse" />
              <div>
                <h1 
                  className="text-xl font-bold"
                  style={{ 
                    color: '#f3ff84',
                    textShadow: '0 0 20px rgba(243, 255, 132, 0.4)'
                  }}
                >
                  Edel Way Fit
                </h1>
                <Link to="/" className="text-[9px] opacity-60 hover:opacity-100 transition-opacity" style={{ color: '#f3ff84' }}>
                  ← Назад к выбору
                </Link>
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs mb-1" style={{ color: '#f3ff84', opacity: 0.7 }}>Сложность</div>
              <div className="flex items-center gap-1">
                <div className="text-2xl font-bold" style={{ color: '#f3ff84' }}>{difficulty}</div>
                <div className="flex flex-col gap-0.5">
                  {[...Array(difficulty)].map((_, i) => (
                    <div 
                      key={i}
                      className="w-1 h-1 rounded-full"
                      style={{ 
                        backgroundColor: i < 3 ? '#0a6b2e' : i < 7 ? '#f3ff84' : '#b23a3a'
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Info Card with neon effect */}
          <div 
            className="rounded-2xl p-4 space-y-3"
            style={{ 
              backgroundColor: 'rgba(42, 31, 61, 0.6)',
              border: '1px solid #4e0d87',
              boxShadow: '0 0 20px rgba(78, 13, 135, 0.3)'
            }}
          >
            <div className="grid grid-cols-1 md:grid-cols-[auto,1fr] gap-2 items-center">
              <label className="text-sm font-semibold whitespace-nowrap" style={{ color: '#f3ff84' }}>
                Название тренировки:
              </label>
              <input
                type="text"
                value={workoutName}
                onChange={(e) => setWorkoutName(e.target.value)}
                className="px-3 py-2.5 rounded-xl outline-none text-sm"
                style={{ 
                  backgroundColor: '#2a1f3d', 
                  color: '#f3ff84',
                  border: '1px solid #4e0d87',
                }}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-sm mb-1.5 font-semibold" style={{ color: '#f3ff84' }}>
                  Дата:
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl outline-none text-sm"
                  style={{ 
                    backgroundColor: '#2a1f3d', 
                    color: '#f3ff84',
                    border: '1px solid #4e0d87',
                  }}
                />
              </div>

              <div>
                <label className="block text-sm mb-1.5 font-semibold" style={{ color: '#f3ff84' }}>
                  Оценка сложности (от 1 до 10):
                </label>
                <div className="relative">
                  <select
                    value={difficulty}
                    onChange={(e) => setDifficulty(Number(e.target.value))}
                    className="w-full px-3 py-2.5 rounded-xl outline-none appearance-none text-sm"
                    style={{ 
                      backgroundColor: '#2a1f3d', 
                      color: '#f3ff84',
                      border: '1px solid #4e0d87',
                    }}
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                      <option key={num} value={num}>{num}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" size={16} style={{ color: '#f3ff84' }} />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm mb-1.5 font-semibold" style={{ color: '#f3ff84' }}>
                Комментарий:
              </label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={2}
                className="w-full px-3 py-2.5 rounded-xl outline-none resize-none text-sm"
                style={{ 
                  backgroundColor: '#2a1f3d', 
                  color: '#f3ff84',
                  border: '1px solid #4e0d87',
                }}
                placeholder="Заметки о тренировке..."
              />
            </div>
          </div>

          {/* Table with vibrant style */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse min-w-[600px]" style={{ borderSpacing: 0 }}>
              <thead>
                <tr>
                  <th 
                    className="text-xs font-bold text-center py-2.5 px-2"
                    style={{ 
                      color: '#0f0a1f',
                      backgroundColor: '#f3ff84',
                      width: '40px',
                      borderTopLeftRadius: '10px'
                    }}
                  >
                    №
                  </th>
                  <th 
                    className="text-xs font-bold text-center py-2.5 px-2"
                    style={{ 
                      color: '#0f0a1f',
                      backgroundColor: '#f3ff84',
                      minWidth: '200px'
                    }}
                  >
                    Упражнение
                  </th>
                  <th 
                    className="text-xs font-bold text-center py-2.5 px-2"
                    style={{ 
                      color: '#0f0a1f',
                      backgroundColor: '#f3ff84',
                      width: '80px'
                    }}
                  >
                    Подх.
                  </th>
                  <th 
                    className="text-xs font-bold text-center py-2.5 px-2"
                    style={{ 
                      color: '#0f0a1f',
                      backgroundColor: '#f3ff84',
                      width: '80px'
                    }}
                  >
                    Повт.
                  </th>
                  <th 
                    className="text-xs font-bold text-center py-2.5 px-2"
                    style={{ 
                      color: '#0f0a1f',
                      backgroundColor: '#f3ff84',
                      width: '100px'
                    }}
                  >
                    Вес ({today})
                  </th>
                  <th 
                    className="text-xs font-bold text-center py-2.5 px-2"
                    style={{ 
                      color: '#0f0a1f',
                      backgroundColor: '#f3ff84',
                      width: '100px'
                    }}
                  >
                    Вес ({today})
                  </th>
                  <th 
                    style={{ 
                      backgroundColor: '#f3ff84',
                      width: '40px',
                      borderTopRightRadius: '10px'
                    }}
                  ></th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, index) => (
                  <tr key={row.id}>
                    <td className="p-1 pt-2">
                      <div 
                        className="flex items-center justify-center rounded-lg py-2 text-xs font-bold"
                        style={{ 
                          backgroundColor: '#4e0d87',
                          color: '#f3ff84',
                          border: '2px solid #f3ff84'
                        }}
                      >
                        {index + 1}
                      </div>
                    </td>
                    <td className="p-1 pt-2">
                      <input
                        type="text"
                        value={row.exercise}
                        onChange={(e) => updateRow(row.id, 'exercise', e.target.value)}
                        className="w-full px-3 py-2 rounded-lg text-sm outline-none"
                        style={{ 
                          backgroundColor: '#2a1f3d', 
                          color: '#f3ff84',
                          border: '1px solid #4e0d87'
                        }}
                        placeholder="Упражнение"
                      />
                    </td>
                    <td className="p-1 pt-2">
                      <input
                        type="text"
                        value={row.sets}
                        onChange={(e) => updateRow(row.id, 'sets', e.target.value)}
                        className="w-full px-2 py-2 rounded-lg text-sm text-center outline-none"
                        style={{ 
                          backgroundColor: '#2a1f3d', 
                          color: '#f3ff84',
                          border: '1px solid #4e0d87'
                        }}
                      />
                    </td>
                    <td className="p-1 pt-2">
                      <input
                        type="text"
                        value={row.reps}
                        onChange={(e) => updateRow(row.id, 'reps', e.target.value)}
                        className="w-full px-2 py-2 rounded-lg text-sm text-center outline-none"
                        style={{ 
                          backgroundColor: '#2a1f3d', 
                          color: '#f3ff84',
                          border: '1px solid #4e0d87'
                        }}
                      />
                    </td>
                    <td className="p-1 pt-2">
                      <input
                        type="text"
                        value={row.weight1}
                        onChange={(e) => updateRow(row.id, 'weight1', e.target.value)}
                        className="w-full px-2 py-2 rounded-lg text-sm text-center outline-none"
                        style={{ 
                          backgroundColor: '#2a1f3d', 
                          color: '#f3ff84',
                          border: '1px solid #4e0d87'
                        }}
                      />
                    </td>
                    <td className="p-1 pt-2">
                      <input
                        type="text"
                        value={row.weight2}
                        onChange={(e) => updateRow(row.id, 'weight2', e.target.value)}
                        className="w-full px-2 py-2 rounded-lg text-sm text-center outline-none"
                        style={{ 
                          backgroundColor: '#2a1f3d', 
                          color: '#f3ff84',
                          border: '1px solid #4e0d87'
                        }}
                      />
                    </td>
                    <td className="p-1 pt-2">
                      <button
                        onClick={() => removeRow(row.id)}
                        className="flex items-center justify-center rounded-full w-8 h-8 transition-all hover:scale-110 mx-auto"
                        style={{ backgroundColor: '#b23a3a' }}
                      >
                        <Minus size={16} style={{ color: '#ffffff' }} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Action Buttons - Vibrant */}
            <div className="flex flex-wrap gap-3 mt-5">
              <button
                onClick={addRow}
                className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-medium transition-all hover:scale-105"
                style={{ 
                  backgroundColor: '#0a6b2e',
                  color: '#ffffff',
                  boxShadow: '0 0 15px rgba(10, 107, 46, 0.4)'
                }}
              >
                <Plus size={16} />
                <span className="text-sm">Добавить строку</span>
              </button>
              
              <button
                onClick={startNewSession}
                className="flex-1 px-6 py-3 rounded-xl font-bold transition-all hover:scale-105 flex items-center justify-center gap-2"
                style={{ 
                  backgroundColor: '#0a6b2e',
                  color: '#ffffff',
                  boxShadow: '0 0 25px rgba(10, 107, 46, 0.6)'
                }}
              >
                <span className="text-sm">🚀 Начать новую сессию</span>
              </button>
              
              <button
                onClick={removeLastSession}
                className="flex-1 px-6 py-3 rounded-xl font-medium transition-all hover:scale-105"
                style={{ 
                  backgroundColor: '#b23a3a',
                  color: '#ffffff',
                  boxShadow: '0 0 15px rgba(178, 58, 58, 0.4)'
                }}
              >
                <span className="text-sm">Удалить последнюю сессию</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation - Vibrant */}
      <div 
        className="fixed bottom-0 left-0 right-0 max-w-[800px] mx-auto"
        style={{ 
          background: 'linear-gradient(to top, #0f0a1f 0%, rgba(15, 10, 31, 0.98) 100%)',
          borderTop: '2px solid #4e0d87',
        }}
      >
        <div className="flex justify-around items-center py-2.5">
          <button className="flex flex-col items-center gap-1 px-2 py-1 transition-all hover:scale-110">
            <div className="p-1.5 rounded-xl" style={{ backgroundColor: '#4e0d87' }}>
              <Dumbbell size={20} style={{ color: '#f3ff84' }} />
            </div>
            <span className="text-[9px] font-bold" style={{ color: '#f3ff84' }}>Тренировки</span>
          </button>
          
          <button className="flex flex-col items-center gap-1 px-2 py-1 transition-all hover:scale-110 opacity-50 hover:opacity-100">
            <ImageIcon size={20} style={{ color: '#ffffff' }} />
            <span className="text-[9px]" style={{ color: '#ffffff' }}>Фото</span>
          </button>
          
          <button className="flex flex-col items-center gap-1 px-2 py-1 transition-all hover:scale-110 opacity-50 hover:opacity-100">
            <CalendarIcon size={20} style={{ color: '#ffffff' }} />
            <span className="text-[9px]" style={{ color: '#ffffff' }}>Календарь</span>
          </button>
          
          <button className="flex flex-col items-center gap-1 px-2 py-1 transition-all hover:scale-110 opacity-50 hover:opacity-100">
            <Ruler size={20} style={{ color: '#ffffff' }} />
            <span className="text-[9px]" style={{ color: '#ffffff' }}>Замеры</span>
          </button>
          
          <button className="flex flex-col items-center gap-1 px-2 py-1 transition-all hover:scale-110 opacity-50 hover:opacity-100">
            <Utensils size={20} style={{ color: '#ffffff' }} />
            <span className="text-[9px]" style={{ color: '#ffffff' }}>Питание</span>
          </button>
        </div>
      </div>
    </div>
  );
}
