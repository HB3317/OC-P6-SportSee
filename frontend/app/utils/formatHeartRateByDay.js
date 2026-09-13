export const formatHeartRateByDay = (data) => {
    const days = [
        "Dim",
        "Lun",
        "Mar",
        "Mer",
        "Jeu",
        "Ven",
        "Sam",
    ];

    return data.map((session) => {
        const date = new Date(session.date);

        return {
            day: days[date.getDay()],
            min: session.heartRate.min,
            max: session.heartRate.max,
            average: session.heartRate.average,
        };
    });
};
