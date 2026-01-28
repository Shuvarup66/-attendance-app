import { useState } from "react";
import { calculateAttendance } from "../services/api.jsx";
import { YEARS, MONTHS, LOCATIONS } from "../constants/dropdowns.jsx";

const AttendanceCalculator = () => {
  const [form, setForm] = useState({
    month: 5,
    year: 2026,
    locationName: "Kolkata",
    employeeLeave: 0,
    optionalHolidays: 0,
    approvedExceptions: 0,
    clientCampusDays: 0,
    alreadyAttended: 0
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: Number(e.target.value) || e.target.value
    });
  };

  const handleCalculate = async () => {
    setLoading(true);
    try {
      const data = await calculateAttendance(form);
      setResult(data);
    } catch {
      alert("Calculation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>Attendance Calculator</h2>

      <div className="grid">

        {/* Year */}
        <select name="year" value={form.year} onChange={handleChange}>
          {YEARS.map(y => (
            <option key={y} value={y}>{y}</option>
          ))}
        </select>

        {/* Month */}
        <select name="month" value={form.month} onChange={handleChange}>
          {MONTHS.map(m => (
            <option key={m.value} value={m.value}>{m.label}</option>
          ))}
        </select>

        {/* Location */}
        <select name="locationName" value={form.locationName} onChange={handleChange}>
          {LOCATIONS.map(loc => (
            <option key={loc} value={loc}>{loc}</option>
          ))}
        </select>

        <input name="employeeLeave" type="number" placeholder="Employee Leave" onChange={handleChange} />
        <input name="optionalHolidays" type="number" placeholder="Optional Holidays" onChange={handleChange} />
        <input name="approvedExceptions" type="number" placeholder="Approved Exceptions" onChange={handleChange} />
        <input name="clientCampusDays" type="number" placeholder="Client Campus Days" onChange={handleChange} />
        <input name="alreadyAttended" type="number" placeholder="Already Attended Days" onChange={handleChange} />
      </div>

      <button onClick={handleCalculate} disabled={loading}>
        {loading ? "Calculating..." : "Calculate"}
      </button>

      {result && (
        <div className="result">
          <p><b>Working Days:</b> {result.workingDays}</p>
          <p><b>Required Office Days:</b> {result.requiredDays}</p>
          <p className="highlight">Days Remaining: {result.remainingDays}</p>
        </div>
      )}
    </div>
  );
};

export default AttendanceCalculator;
