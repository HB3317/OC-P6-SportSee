import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    ResponsiveContainer,
} from "recharts";

import { useUserActivity } from "../hooks/useUserActivity.js";
import { formatActivityByWeek } from "../utils/formatActivityByWeek.js";
import { usePeriodNavigation } from "../hooks/usePeriodNavigation.js";

import "../styles/components/distanceChart.css";

export default function DistanceChart() {
    const {
        startWeek,
        endWeek,
        periodLabel,
        previousPeriod,
        nextPeriod,
    } = usePeriodNavigation(
        "2025-05-28",
        "2025-06-25",
        28
    );

    const {
        data,
        loading,
        error,
    } = useUserActivity(
        startWeek,
        endWeek
    );

    if (loading) {
        return <p>Chargement...</p>;
    }

    if (error) {
        return <p>{error.message}</p>;
    }

    const chartData = formatActivityByWeek(
        data,
        startWeek
    );

    const totalDistance = chartData.reduce(
        (sum, week) => sum + week.distance,
        0
    );

    const averageDistance =
        totalDistance / chartData.length;

    return (
        <section className="distance-chart">
            <header className="distance-chart__header">
                <div>
                    <p className="distance-chart__average">
                        {averageDistance.toFixed(0)}km en moyenne
                    </p>

                    <p className="distance-chart__subtitle">
                        Total des kilomètres 4 dernières semaines
                    </p>
                </div>

                <div className="distance-chart__period">
                    <button
                        className="distance-chart__arrow"
                        type="button"
                        onClick={previousPeriod}
                        aria-label="Période précédente"
                    >
                        ‹
                    </button>

                    <span>
                        {periodLabel}
                    </span>

                    <button
                        className="distance-chart__arrow"
                        type="button"
                        onClick={nextPeriod}
                        aria-label="Période suivante"
                    >
                        ›
                    </button>
                </div>
            </header>

            <div className="distance-chart__graph">
                <ResponsiveContainer
                    width="100%"
                    height="100%"
                >
                    <BarChart
                        data={chartData}
                        margin={{
                            top: 10,
                            right: 12,
                            bottom: 0,
                            left: -20,
                        }}
                    >
                        <XAxis
                            dataKey="week"
                            axisLine={true}
                            tickLine={false}
                            tick={{
                                fontSize: 10,
                                fill: "#777777",
                            }}
                        />

                        <YAxis
                            axisLine={true}
                            tickLine={false}
                            tick={{
                                fontSize: 9,
                                fill: "#777777",
                            }}
                        />

                        <Bar
                            dataKey="distance"
                            fill="#a7b4ff"
                            barSize={10}
                            radius={[5, 5, 5, 5]}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>

            <div className="distance-chart__legend">
                <span className="distance-chart__legend-dot" />
                <span>Km</span>
            </div>
        </section>
    );
}
