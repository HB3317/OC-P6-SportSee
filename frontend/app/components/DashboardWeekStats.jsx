import StatCard from "./StatCard.jsx";

import "../styles/components/dashboardWeekStats.css";

export default function DashboardWeekStats({
    activity = [],
    loading,
    error,
}) {
    const weeklyDuration = activity.reduce(
        (sum, session) => sum + session.duration,
        0
    );

    const weeklyDistance = activity.reduce(
        (sum, session) => sum + session.distance,
        0
    );

    let durationValue = `${weeklyDuration} minutes`;
    let distanceValue = `${weeklyDistance.toFixed(1)} kilomètres`;

    if (loading) {
        durationValue = "Chargement...";
        distanceValue = "Chargement...";
    }
    else if (error) {
        durationValue = "Indisponible";
        distanceValue = "Indisponible";
    }

    return (
        <div className="dashboard-week__stats">
            <StatCard
                label="Durée d'activité"
                value={durationValue}
                type="duration"
            />

            <StatCard
                label="Distance"
                value={distanceValue}
                type="distance"
            />
        </div>
    );
}
