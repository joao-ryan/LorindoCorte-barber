import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useBookingStore } from '../store/useBookingStore';
import { Button } from '../components/ui/Button';
import { SectionTitle } from '../components/ui/SectionTitle';
import { Calendar, Clock, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../utils/cn';

const weekDays = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
const months = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];

export function Booking() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [currentMonth, setCurrentMonth] = useState(new Date());
  
  const {
    selectedDate,
    selectedTime,
    isBookingComplete,
    timeSlots,
    selectDate,
    selectTime,
    completeBooking,
    resetBooking,
  } = useBookingStore();

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const days = [];
    
    for (let i = 0; i < firstDay.getDay(); i++) {
      days.push(null);
    }
    
    for (let i = 1; i <= lastDay.getDate(); i++) {
      days.push(new Date(year, month, i));
    }
    
    return days;
  };

  const isToday = (date: Date | null) => {
    if (!date) return false;
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const isSelected = (date: Date | null) => {
    if (!date) return false;
    return selectedDate?.toDateString() === date.toDateString();
  };

  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const handleBook = () => {
    completeBooking();
    setTimeout(() => {
      alert('Agendamento confirmado! Entraremos em contato via WhatsApp.');
      resetBooking();
    }, 500);
  };

  return (
    <section id="agendamento" ref={ref} className="py-20 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-deep-black to-black" />
      
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <SectionTitle subtitle="Escolha o melhor horário para você.">
            Agende seu Horário
          </SectionTitle>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-gradient-to-br from-white/5 to-transparent border border-white/10 rounded-2xl p-6 md:p-10 backdrop-blur-xl"
        >
          {isBookingComplete ? (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center py-12"
            >
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-green-500/20 to-green-500/5 flex items-center justify-center">
                <Check className="w-10 h-10 text-green-500" />
              </div>
              <h3 className="text-3xl font-black text-white mb-4 uppercase tracking-wider">
                Agendamento Confirmado!
              </h3>
              <p className="text-gray text-lg mb-8">
                {selectedDate?.toLocaleDateString('pt-BR')} às {selectedTime}
              </p>
              <Button onClick={resetBooking}>Fazer novo agendamento</Button>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <button
                    onClick={prevMonth}
                    className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                  >
                    <ChevronLeft className="w-6 h-6 text-white" />
                  </button>
                  <h3 className="text-xl font-bold text-white uppercase tracking-wider">
                    {months[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                  </h3>
                  <button
                    onClick={nextMonth}
                    className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                  >
                    <ChevronRight className="w-6 h-6 text-white" />
                  </button>
                </div>

                <div className="grid grid-cols-7 gap-2 mb-4">
                  {weekDays.map((day) => (
                    <div key={day} className="text-center text-xs text-gray uppercase tracking-wider py-2">
                      {day}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-2">
                  {getDaysInMonth(currentMonth).map((date, index) => (
                    <button
                      key={index}
                      disabled={!date || date < new Date()}
                      onClick={() => date && selectDate(date)}
                      className={cn(
                        'aspect-square rounded-xl flex items-center justify-center text-sm font-medium transition-all duration-200',
                        !date && 'invisible',
                        date && date < new Date() && 'opacity-30 cursor-not-allowed',
                        date && date >= new Date() && 'hover:bg-white/10',
                        isToday(date) && 'border border-orange/50',
                        isSelected(date) && 'bg-orange text-white hover:bg-orange'
                      )}
                    >
                      {date?.getDate()}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-3 mb-6">
                  <Clock className="w-6 h-6 text-orange" />
                  <h3 className="text-xl font-bold text-white uppercase tracking-wider">
                    Horários Disponíveis
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-8">
                  {timeSlots.map((slot) => (
                    <button
                      key={slot.id}
                      disabled={!slot.available}
                      onClick={() => slot.available && selectTime(slot.time)}
                      className={cn(
                        'py-4 px-4 rounded-xl text-sm font-semibold transition-all duration-200',
                        !slot.available && 'bg-white/5 text-gray/50 cursor-not-allowed line-through',
                        slot.available && !selectedTime?.includes(slot.time) && 'bg-white/5 hover:bg-white/10 text-white',
                        selectedTime === slot.time && 'bg-orange text-white shadow-[0_0_20px_rgba(255,106,0,0.4)]'
                      )}
                    >
                      {slot.time}
                    </button>
                  ))}
                </div>

                {selectedDate && selectedTime && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white/5 rounded-xl p-6 mb-6"
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <Calendar className="w-6 h-6 text-orange" />
                      <div>
                        <p className="text-gray text-sm">Data selecionada</p>
                        <p className="text-white font-bold">
                          {selectedDate.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Clock className="w-6 h-6 text-orange" />
                      <div>
                        <p className="text-gray text-sm">Horário selecionado</p>
                        <p className="text-white font-bold">{selectedTime}</p>
                      </div>
                    </div>
                  </motion.div>
                )}

                <Button
                  size="lg"
                  className="w-full"
                  disabled={!selectedDate || !selectedTime}
                  onClick={handleBook}
                >
                  Confirmar Agendamento
                </Button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
