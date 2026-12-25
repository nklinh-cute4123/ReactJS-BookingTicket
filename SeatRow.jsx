import { useSelector, useDispatch } from "react-redux";
import { toggleSeat } from "../redux/bookingReducer";

const SeatRow = ({ row }) => {
  const dispatch = useDispatch();

  const selectedSeats = useSelector((state) => state.booking.selectedSeats);

  const bookedSeats = useSelector((state) => state.booking.bookedSeats);

  return (
    <div className="seat-row">
      <span className="firstChar">{row.hang}</span>

      {row.danhSachGhe.map((seat) => {
        if (row.hang === "") {
          return (
            <span key={seat.soGhe} className="rowNumber">
              {seat.soGhe}
            </span>
          );
        }

        const isSelected = selectedSeats.some(
          (item) => item.soGhe === seat.soGhe,
        );

        const isBooked = seat.daDat || bookedSeats.includes(seat.soGhe);

        return (
          <button
            key={seat.soGhe}
            className={`ghe ${isBooked ? "gheDuocChon" : ""}
    ${isSelected ? "gheDangChon" : ""}`}
            disabled={isBooked}
            onClick={() => dispatch(toggleSeat(seat))}
          >
            {seat.soGhe}
          </button>
        );
      })}
    </div>
  );
};

export default SeatRow;
