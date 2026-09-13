import "../styles/components/userIdentity.css";

export default function UserIdentity({ profile }) {
    const memberSince = new Date(profile.createdAt).toLocaleDateString(
        "fr-FR",
        {
            day: "2-digit",
            month: "long",
            year: "numeric",
        }
    );

    return (
        <div className="user-identity">
            <img
                className="user-identity__picture"
                src={profile.profilePicture}
                alt={`Profil de ${profile.firstName} ${profile.lastName}`}
            />

            <div className="user-identity__content">
                <h1 className="user-identity__name">
                    {profile.firstName} {profile.lastName}
                </h1>

                <p className="user-identity__member">
                    Membre depuis le {memberSince}
                </p>
            </div>
        </div>
    );
}
