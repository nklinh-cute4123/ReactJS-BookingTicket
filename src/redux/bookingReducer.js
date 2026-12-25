import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  selectedSeats: [],
  bookedSeats: [],
};

const bookingSlice = createSlice({
  name: "booking",
  initialState,
  reducers: {
    toggleSeat: (state, action) => {
      const seat = action.payload;

      if (seat.daDat || state.bookedSeats.includes(seat.soGhe)) return;

      const index = state.selectedSeats.findIndex(
        (item) => item.soGhe === seat.soGhe,
      );

      if (index !== -1) {
        state.selectedSeats.splice(index, 1);
      } else {
        state.selectedSeats.push(seat);
      }
    },

    removeSeat: (state, action) => {
      state.selectedSeats = state.selectedSeats.filter(
        (item) => item.soGhe !== action.payload,
      );
    },
    confirmBooking: (state) => {
      state.selectedSeats.forEach((seat) => {
        state.bookedSeats.push(seat.soGhe);
      });

      state.selectedSeats = [];
    },
  },
});

export const { toggleSeat, removeSeat, confirmBooking } = bookingSlice.actions;

export default bookingSlice.reducer;
