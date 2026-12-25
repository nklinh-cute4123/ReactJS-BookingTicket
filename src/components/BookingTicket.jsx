import SeatList from "./SeatList";
import BookingSummary from "./BookingSummary";
import "../BaiTapBookingTicket.css";

const BookingTicket = () => {
  return (
    <div className="booking-page">
      <h1>Đặt vé xem phim</h1>

      <div className="booking-content">
        <SeatList />
        <BookingSummary />
      </div>
    </div>
  );
};

export default BookingTicket;
