import seatData from "../data/danhSachGhe.json";
import SeatRow from "./SeatRow";

const SeatList = () => {
  return (
    <div className="seat-list">
      <h2>Màn chiếu</h2>
      <div className="screen"></div>

      {seatData.map((row) => {
        return <SeatRow key={row.hang} row={row} />;
      })}
    </div>
  );
};

export default SeatList;
