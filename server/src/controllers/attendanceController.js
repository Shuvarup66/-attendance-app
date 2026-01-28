import Holiday from "../models/Holiday.model.js";
import {
  getTotalDaysInMonth,
  getWeekendCount,
  isWeekday
} from "../utils/dateUtils.js";

export const calculateAttendance = async (req, res) => {
  try {
    const {
      month,
      year,
      locationName,
      employeeLeave = 0,
      optionalHolidays = 0,
      approvedExceptions = 0,
      clientCampusDays = 0,
      alreadyAttended = 0
    } = req.body;

    const holidayDoc = await Holiday.findOne({ locationName, year });

    if (!holidayDoc) {
      return res.status(404).json({ message: "Holiday data not found" });
    }

    const totalDaysInMonth = getTotalDaysInMonth(month, year);
    const weekendCount = getWeekendCount(month, year);

    const weekdayPublicHolidays = holidayDoc.holidays.filter(h => {
      const hMonth = new Date(h.date).getMonth() + 1;
      return hMonth === month && isWeekday(h.date);
    }).length;

    const workingDays =
      totalDaysInMonth - weekendCount - weekdayPublicHolidays;

    const denominator =
      workingDays -
      employeeLeave -
      optionalHolidays -
      approvedExceptions -
      clientCampusDays;

    const requiredDays =
      denominator <= 0 ? 0 : Math.ceil(0.6 * denominator);

    const remainingDays =
      Math.max(requiredDays - alreadyAttended, 0);

    res.json({
      totalDaysInMonth,
      weekendCount,
      weekdayPublicHolidays,
      workingDays,
      denominator,
      requiredDays,
      alreadyAttended,
      remainingDays
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
