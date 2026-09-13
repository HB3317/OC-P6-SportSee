export const formatActivityByWeek = (data, startWeek) => {
    const startDate = new Date(startWeek);

    const weeks = [
        { week: "S1", distance: 0 },
        { week: "S2", distance: 0 },
        { week: "S3", distance: 0 },
        { week: "S4", distance: 0 },
    ];

    data.forEach((session) => {
        const sessionDate = new Date(session.date);

        const differenceInMilliseconds =
            sessionDate - startDate;

        const differenceInDays = Math.floor(
            differenceInMilliseconds / (1000 * 60 * 60 * 24)
        );

        const weekIndex = Math.floor(
            differenceInDays / 7
        );

        if (weekIndex >= 0 && weekIndex < 4) {
            weeks[weekIndex].distance += session.distance;
        }
    });

    return weeks;
};
