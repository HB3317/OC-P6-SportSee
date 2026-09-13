import ProfileStatCard from "./ProfileStatCard.jsx";

import "../styles/components/profileStatistics.css";

const formatDuration = (duration) => {
    const hours = Math.floor(duration / 60);
    const minutes = duration % 60;

    return {
        hours,
        minutes,
    };
};

export default function ProfileStatistics({
    statistics,
    memberSince,
}) {
    const duration = formatDuration(
        statistics.totalDuration
    );

    const statisticCards = [
        {
            label: "Temps total couru",
            value: `${duration.hours}h`,
            unit: duration.minutes > 0
                ? `${duration.minutes}min`
                : "",
        },
        {
            label: "Calories brûlées",
            value: Math.round(
                statistics.totalCalories ?? 0
            ).toLocaleString("fr-FR"),
            unit: "cal",
        },
        {
            label: "Distance totale parcourue",
            value: statistics.totalDistance,
            unit: "km",
        },
        {
            label: "Nombre de jours de repos",
            value: statistics.restDays ?? 0,
            unit: "jours",
        },
        {
            label: "Nombre de sessions",
            value: statistics.totalSessions,
            unit: "sessions",
        },
    ];

    return (
        <section className="profile-statistics">
            <header className="profile-statistics__header">
                <h2 className="profile-statistics__title">
                    Vos statistiques
                </h2>

                <p className="profile-statistics__since">
                    depuis le {memberSince}
                </p>
            </header>

            <div className="profile-statistics__grid">
                {statisticCards.map((statistic) => (
                    <ProfileStatCard
                        key={statistic.label}
                        label={statistic.label}
                        value={statistic.value}
                        unit={statistic.unit}
                    />
                ))}
            </div>
        </section>
    );
}
