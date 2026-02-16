import { useMemo, useState } from "react";
import { optimizeOccupancy } from "./util";
import backgroundImage from "./assets/backgroundImage.jpeg";
import "./App.css";

// sample guest data - would normally come from backend
const GUESTS = [23, 45, 155, 374, 22, 99, 100, 101, 115, 209];

export default function App() {
  // track room inputs
  const [freePremiumRooms, setFreePremiumRooms] = useState("");
  const [freeEconomyRooms, setFreeEconomyRooms] = useState("");

  // calculate optimized allocation whenever inputs change
  const result = useMemo(() => {
    return optimizeOccupancy(
      Math.max(0, Number(freePremiumRooms) || 0),
      Math.max(0, Number(freeEconomyRooms) || 0),
      GUESTS
    );
  }, [freePremiumRooms, freeEconomyRooms]);

  return (
    <div className="app-container" style={{ backgroundImage: `url(${backgroundImage})` }}>
      <div className="overlay"></div>
      <div className="form-content">
        <h1>Smart Host</h1>

        <div className="input-group">
          <label>Free Premium Rooms:</label>
          <input
            type="number"
            min="0
            data-testid="free-premium-rooms"
            value={freePremiumRooms}
            onChange={(e) =>
              setFreePremiumRooms(e.target.value)
            }
            placeholder="Enter Premium Rooms"
          />
        </div>

        <div className="input-group">
          <label>Free Economy Rooms:</label>
          <input
            type="number"
            min="0"
            data-testid="free-economy-rooms"
            value={freeEconomyRooms}
            onChange={(e) =>
              setFreeEconomyRooms(e.target.value)
            }
            placeholder="Enter Economy Rooms"
          />
        </div>

        <hr />

        <h2>Results</h2>

        <div className="result-item">
          <span className="result-label">Premium Usage:</span> {result.premiumUsage}
          <span
            data-testid="premium-rooms-total-revenue"
            data-value={result.premiumRevenue}
            className="result-revenue"
          >
            (EUR {result.premiumRevenue})
          </span>
        </div>

        <div className="result-item">
          <span className="result-label">Economy Usage:</span> {result.economyUsage}
          <span
            data-testid="economy-rooms-total-revenue"
            data-value={result.economyRevenue}
            className="result-revenue"
          >
            (EUR {result.economyRevenue})
          </span>
        </div>

        <div className="result-item">
          <span className="result-label">Total Revenue:</span>
          <span
            data-testid="total-revenue"
            data-value={result.totalRevenue}
            className="result-total"
          >
            EUR {result.totalRevenue}
          </span>
        </div>
      </div>
    </div>
  );
}
