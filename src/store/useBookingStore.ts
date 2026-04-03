import { create } from 'zustand';

interface BookingSlot {
  id: string;
  time: string;
  available: boolean;
}

interface BookingStore {
  selectedDate: Date | null;
  selectedTime: string | null;
  isBookingComplete: boolean;
  timeSlots: BookingSlot[];
  selectDate: (date: Date | null) => void;
  selectTime: (time: string) => void;
  completeBooking: () => void;
  resetBooking: () => void;
}

const generateTimeSlots = (): BookingSlot[] => {
  const slots: BookingSlot[] = [];
  const times = [
    '09:00', '10:00', '11:00', '12:00',
    '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'
  ];
  
  times.forEach((time, index) => {
    slots.push({
      id: `slot-${index}`,
      time,
      available: Math.random() > 0.3,
    });
  });
  
  return slots;
};

export const useBookingStore = create<BookingStore>((set) => ({
  selectedDate: null,
  selectedTime: null,
  isBookingComplete: false,
  timeSlots: generateTimeSlots(),
  selectDate: (date) => set({ 
    selectedDate: date,
    selectedTime: null,
    timeSlots: generateTimeSlots(),
  }),
  selectTime: (time) => set({ selectedTime: time }),
  completeBooking: () => set({ isBookingComplete: true }),
  resetBooking: () => set({
    selectedDate: null,
    selectedTime: null,
    isBookingComplete: false,
    timeSlots: generateTimeSlots(),
  }),
}));
