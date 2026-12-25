import { useSelector, useDispatch } from "react-redux";
import { removeSeat, confirmBooking } from "../redux/bookingReducer";

const BookingSummary = () => {
  const dispatch = useDispatch();

  const selectedSeats = useSelector((state) => state.booking.selectedSeats);

  const totalPrice = selectedSeats.reduce((total, seat) => total + seat.gia, 0);

  return (
    <div className="booking-summary">
      <h2>Danh sách ghế đang chọn</h2>

      <div className="seat-legend">
        <div>
          <span className="legend-box booked"></span>
          Ghế đã đặt
        </div>

        <div>
          <span className="legend-box selected"></span>
          Ghế đang chọn
        </div>

        <div>
          <span className="legend-box available"></span>
          Ghế chưa đặt
        </div>
      </div>

      <table className="booking-table">
        <thead>
          <tr>
            <th>Số ghế</th>
            <th>Giá vé</th>
            <th>Hủy</th>
          </tr>
        </thead>

        <tbody>
          {selectedSeats.map((seat) => {
            return (
              <tr key={seat.soGhe}>
                <td>{seat.soGhe}</td>
                <td>{seat.gia.toLocaleString("vi-VN")}đ</td>
                <td>
                  <button
                    className="remove-seat"
                    onClick={() => dispatch(removeSeat(seat.soGhe))}
                  >
                    X
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>

        <tfoot>
          <tr>
            <td>Tổng tiền</td>
            <td colSpan={2}>{totalPrice.toLocaleString("vi-VN")}đ</td>
          </tr>
        </tfoot>
      </table>
      <button
        className="confirm-booking"
        disabled={selectedSeats.length === 0}
        onClick={() => {
          dispatch(confirmBooking());
          alert("Đặt vé thành công!");
        }}
      >
        Xác nhận đặt vé
      </button>
    </div>
  );
};

export default BookingSummary;
