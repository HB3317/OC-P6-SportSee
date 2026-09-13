import UserIdentity from "./UserIdentity.jsx";

import "../styles/components/dashboardProfile.css";

export default function DashboardProfile({
    userInfo,
    loading,
    error,
}) {
    return (
        <section className="dashboard-profile">
            {loading && (
                <p className="dashboard-profile__status">
                    Chargement...
                </p>
            )}

            {error && (
                <p className="dashboard-profile__status">
                    {error.message}
                </p>
            )}

            {userInfo && (
                <>
                    <UserIdentity profile={userInfo.profile} />

                    <div className="dashboard-profile__distance">
                        <span className="dashboard-profile__distance-label">
                            Distance totale parcourue
                        </span>

                        <div className="dashboard-profile__distance-value">
                            {userInfo.statistics.totalDistance}
                            <span> km</span>
                        </div>
                    </div>
                </>
            )}
        </section>
    );
}
