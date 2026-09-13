import { useState } from "react";

const parseDate = (dateString) => {
    const [year, month, day] = dateString
        .split("-")
        .map(Number);

    return new Date(year, month - 1, day);
};

const formatApiDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
};

const formatDisplayDate = (date) => {
    return date.toLocaleDateString("fr-FR", {
        day: "2-digit",
        month: "short",
    });
};

export const usePeriodNavigation = (
    initialStartDate,
    initialEndDate,
    stepDays
) => {
    const [startDate, setStartDate] = useState(
        parseDate(initialStartDate)
    );

    const [endDate, setEndDate] = useState(
        parseDate(initialEndDate)
    );

    const changePeriod = (days) => {
        setStartDate((currentDate) => {
            const newDate = new Date(currentDate);
            newDate.setDate(newDate.getDate() + days);

            return newDate;
        });

        setEndDate((currentDate) => {
            const newDate = new Date(currentDate);
            newDate.setDate(newDate.getDate() + days);

            return newDate;
        });
    };

    const previousPeriod = () => {
        changePeriod(-stepDays);
    };

    const nextPeriod = () => {
        changePeriod(stepDays);
    };

    return {
        startWeek: formatApiDate(startDate),
        endWeek: formatApiDate(endDate),

        periodLabel: `${formatDisplayDate(startDate)} - ${formatDisplayDate(endDate)}`,

        previousPeriod,
        nextPeriod,
    };
};
