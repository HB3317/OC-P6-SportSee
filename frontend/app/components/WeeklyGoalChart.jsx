import {
    Pie,
    PieChart,
    ResponsiveContainer,
} from "recharts";

import { useAuth } from "../hooks/useAuth.js";
import { getWeeklyGoal } from "../utils/getWeeklyGoal.js";

import "../styles/components/weeklyGoalChart.css";

export default function WeeklyGoalChart({
    data,
    loading,
    error,
}) {
    const { userId } = useAuth();

    if (loading) {
        return (
            <section className="weekly-goal-chart">
                <p>Chargement...</p>
            </section>
        );
    }

    if (error) {
        return (
            <section className="weekly-goal-chart">
                <p>{error.message}</p>
            </section>
        );
    }

    const weeklyGoal = getWeeklyGoal(userId);
    const completedSessions = data.length;

    const completedForChart = Math.min(
        completedSessions,
        weeklyGoal
    );

    const remainingSessions = Math.max(
        weeklyGoal - completedSessions,
        0
    );

    const chartData = [
        {
            name: "Réalisé",
            value: completedForChart,
            fill: "#0b23f4",
        },
        {
            name: "Restant",
            value: remainingSessions,
            fill: "#adb8ff",
        },
    ];

    return (
        <section className="weekly-goal-chart">
            <p className="weekly-goal-chart__result">
                x{completedSessions}
                <span> sur objectif de {weeklyGoal}</span>
            </p>

            <p className="weekly-goal-chart__subtitle">
                Courses hebdomadaires réalisées
            </p>

            <div className="weekly-goal-chart__graph">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={chartData}
                            dataKey="value"
                            innerRadius={35}
                            outerRadius={70}
                            startAngle={120}
                            endAngle={-240}
                            stroke="none"
                        />
                    </PieChart>
                </ResponsiveContainer>

                <div className="weekly-goal-chart__legend weekly-goal-chart__legend--completed">
                    <span className="weekly-goal-chart__dot weekly-goal-chart__dot--completed" />
                    {completedSessions} réalisées
                </div>

                <div className="weekly-goal-chart__legend weekly-goal-chart__legend--remaining">
                    <span className="weekly-goal-chart__dot weekly-goal-chart__dot--remaining" />
                    {remainingSessions} restants
                </div>
            </div>
        </section>
    );
}
