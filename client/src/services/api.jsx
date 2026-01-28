export const calculateAttendance = async (payload) => {
  const res = await fetch("http://localhost:5000/api/attendance/calculate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (!res.ok) {
    throw new Error("Calculation failed");
  }

  return res.json();
};
