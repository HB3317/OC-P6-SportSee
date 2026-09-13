import {
    Bar,
    ComposedChart,
    Line,
    ResponsiveContainer,
    XAxis,
    YAxis,
} from "recharts";

import { useUserActivity } from "../hooks/useUserActivity.js";
import { formatHeartRateByDay } from "../utils/formatHeartRateByDay.js";
import { usePeriodNavigation } from "../hooks/usePeriodNavigation.js";

import "../styles/components/heartratechart.css";

export default function HeartRateChart() {
    const {
        startWeek,
        endWeek,
        periodLabel,
        previousPeriod,
        nextPeriod,
    } = usePeriodNavigation(
        "2025-05-28",
        "2025-06-04",
        7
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

    const chartData = formatHeartRateByDay(data);

    const averageHeartRate =
        chartData.length > 0
            ? chartData.reduce(
                (sum, session) => sum + session.average,
                0
            ) / chartData.length
            : 0;

    return (
        <section className="heart-rate-chart">

            <header className="heart-rate-chart__header">

                <div>
                    <p className="heart-rate-chart__average">
                        {averageHeartRate.toFixed(0)} BPM
                    </p>

                    <p className="heart-rate-chart__subtitle">
                        Fréquence cardiaque moyenne
                    </p>
                </div>

                <div className="heart-rate-chart__period">

                    <button
                        className="heart-rate-chart__arrow"
                        type="button"
                        onClick={previousPeriod}
                        aria-label="Semaine précédente"
                    >
                        ‹
                    </button>

                    <span>
                        {periodLabel}
                    </span>

                    <button
                        className="heart-rate-chart__arrow"
                        type="button"
                        onClick={nextPeriod}
                        aria-label="Semaine suivante"
                    >
                        ›
                    </button>

                </div>

            </header>

            <div className="heart-rate-chart__graph">

                <ResponsiveContainer
                    width="100%"
                    height="100%"
                >
                    <ComposedChart
                        data={chartData}
                        margin={{
                            top: 10,
                            right: 15,
                            bottom: 0,
                            left: -15,
                        }}
                        barGap={2}
                    >

                        <XAxis
                            dataKey="day"
                            tickLine={false}
                            tick={{
                                fontSize: 10,
                                fill: "#777777",
                            }}
                        />

                        <YAxis
                            domain={[130, 190]}
                            tickLine={false}
                            tick={{
                                fontSize: 9,
                                fill: "#777777",
                            }}
                        />

                        <Bar
                            dataKey="min"
                            fill="#f9a294"
                            barSize={10}
                            radius={[5, 5, 5, 5]}
                        />

                        <Bar
                            dataKey="max"
                            fill="#f4320b"
                            barSize={10}
                            radius={[5, 5, 5, 5]}
                        />

                        <Line
                            type="monotone"
                            dataKey="average"
                            stroke="#0b23f4"
                            strokeWidth={2}
                            dot={{
                                r: 3,
                                fill: "#0b23f4",
                                strokeWidth: 0,
                            }}
                        />

                    </ComposedChart>
                </ResponsiveContainer>

            </div>

            <div className="heart-rate-chart__legend">

                <div className="heart-rate-chart__legend-item">
                    <span className="heart-rate-chart__legend-dot heart-rate-chart__legend-dot--min" />
                    <span>Min</span>
                </div>

                <div className="heart-rate-chart__legend-item">
                    <span className="heart-rate-chart__legend-dot heart-rate-chart__legend-dot--max" />
                    <span>Max BPM</span>
                </div>

                <div className="heart-rate-chart__legend-item">
                    <span className="heart-rate-chart__legend-dot heart-rate-chart__legend-dot--average" />
                    <span>Moy. BPM</span>
                </div>

            </div>

        </section>
    );
}
