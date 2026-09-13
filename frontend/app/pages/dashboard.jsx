import DashboardProfile from "../components/DashboardProfile.jsx";
import DashboardWeekStats from "../components/DashboardWeekStats.jsx";
import DistanceChart from "../components/DistanceChart.jsx";
import HeartRateChart from "../components/HeartRateChart.jsx";
import WeeklyGoalChart from "../components/WeeklyGoalChart.jsx";

import { useUserInfo } from "../hooks/useUserInfo.js";
import { useUserActivity } from "../hooks/useUserActivity.js";
import { usePeriodNavigation } from "../hooks/usePeriodNavigation.js";

import "../styles/pages/dashboard.css";

export default function Dashboard() {
    const {
        data: userInfo,
        loading: userLoading,
        error: userError,
    } = useUserInfo();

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
        data: weeklyActivity,
        loading: weeklyLoading,
        error: weeklyError,
    } = useUserActivity(
        startWeek,
        endWeek
    );

    const formatWeekDate = (date) => {
        const [year, month, day] =
            date.split("-");

        return `${day}/${month}/${year}`;
    };

    return (
        <div className="dashboard">

            <DashboardProfile
                userInfo={userInfo}
                loading={userLoading}
                error={userError}
            />

            <section className="dashboard-performances">
                <h2 className="dashboard__section-title">
                    Vos dernières performances
                </h2>

                <div className="dashboard-performances__grid">
                    <DistanceChart />

                    <HeartRateChart />
                </div>
            </section>

            <section className="dashboard-week">
                <header className="dashboard-week__heading">
                    <h2 className="dashboard__section-title">
                        Cette semaine
                    </h2>

                    <p className="dashboard-week__dates">
                        Du {formatWeekDate(startWeek)} au{" "}
                        {formatWeekDate(endWeek)}
                    </p>
                </header>

                <div className="dashboard-week__grid">
                    <WeeklyGoalChart
                        data={weeklyActivity}
                        loading={weeklyLoading}
                        error={weeklyError}
                        periodLabel={periodLabel}
                        previousPeriod={previousPeriod}
                        nextPeriod={nextPeriod}
                    />

                    <DashboardWeekStats
                        activity={weeklyActivity}
                        loading={weeklyLoading}
                        error={weeklyError}
                    />
                </div>
            </section>

        </div>
    );
}
