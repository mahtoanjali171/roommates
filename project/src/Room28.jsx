import "./Room28.css";
import anjali from "./assets/anjali.jpg";
import saumya from "./assets/saumya.jpg";
import teja from "./assets/teja.jpg";

function Room28() {
  return (
    <div className="room-container">
      {/* Floating doodles */}
      <div className="doodle">⭐</div>
      <div className="doodle">💡</div>
      <div className="doodle">💬</div>
      <div className="doodle">📘</div>
      <div className="doodle">🎵</div>
      <div className="doodle">🌸</div>
      <div className="doodle">💖</div>
      <div className="doodle">🌈</div>

      <div className="header">
        <h1>My Roommates</h1>
        <p>This is about the roommates from Room No. 28 🏠</p>
      </div>

      <div className="card-container">
        <div className="roommate-card card1">
          <img src={anjali} alt="Anjali" className="roommate-img" />
          <h2>Anjali Kumari</h2>
          <p>BTECH CSE 1st Sem</p>
          <p>From Muri, Jharkhand</p>
        </div>

        <div className="roommate-card card2">
          <img src={saumya} alt="Saumya" className="roommate-img" />
          <h2>Saumya Shreya</h2>
          <p>BTECH CSE 1st Sem</p>
          <p>From Begusarai, Bihar</p>
        </div>

        <div className="roommate-card card3">
          <img src={teja} alt="Tejaswini" className="roommate-img" />
          <h2>Jinkuntala Tejaswini</h2>
          <p>BTECH CSE 1st Sem</p>
          <p>From Hyderabad, Telangana</p>
        </div>
      </div>
    </div>
  );
}

export default Room28;
