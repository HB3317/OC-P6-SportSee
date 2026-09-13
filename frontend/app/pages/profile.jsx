import ProfileDetails from "../components/ProfileDetails.jsx";
import ProfileStatistics from "../components/ProfileStatistics.jsx";
import UserIdentity from "../components/UserIdentity.jsx";

import { useProfileData } from "../hooks/useProfileData.js";

import "../styles/pages/profile.css";

const formatMemberDate = (dateString) => {
    return new Date(dateString).toLocaleDateString(
        "fr-FR",
        {
            day: "2-digit",
            month: "long",
            year: "numeric",
        }
    );
};

export default function Profile() {
    const {
        data,
        loading,
        error,
    } = useProfileData();

    if (loading) {
        return (
            <section className="profile-page">
                <p>Chargement...</p>
            </section>
        );
    }
    else if (error) {
        return (
            <section className="profile-page">
                <p>
                    Une erreur est survenue : {error.message}
                </p>
            </section>
        );
    }
    else if (!data) {
        return null;
    }

    const { profile, statistics } = data;
    const memberSince = formatMemberDate(profile.createdAt);

    return (
        <section className="profile-page">
            <div className="profile-page__grid">

                <div className="profile-page__left">
                    <div className="profile-identity-card">
                        <UserIdentity profile={profile} />
                    </div>

                    <ProfileDetails profile={profile} />
                </div>

                <ProfileStatistics
                    statistics={statistics}
                    memberSince={memberSince}
                />

            </div>
        </section>
    );
}
