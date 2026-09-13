import "../styles/components/profileDetails.css";

const formatGender = (gender) => {
    if (gender === "female") {
        return "Femme";
    }
    else if (gender === "male") {
        return "Homme";
    }
    else {
        return "Non renseigné";
    }
};

const formatHeight = (height) => {
    const meters =
        Math.floor(height / 100);

    const centimeters =
        String(height % 100)
            .padStart(2, "0");

    return `${meters}m${centimeters}`;
};

export default function ProfileDetails({
    profile,
}) {
    return (
        <section className="profile-details">

            <h2 className="profile-details__title">
                Votre profil
            </h2>

            <div className="profile-details__separator" />

            <div className="profile-details__content">

                <p>
                    Âge : {profile.age}
                </p>

                <p>
                    Genre :{" "}
                    {formatGender(
                        profile.gender
                    )}
                </p>

                <p>
                    Taille :{" "}
                    {formatHeight(
                        profile.height
                    )}
                </p>

                <p>
                    Poids :{" "}
                    {profile.weight}kg
                </p>

            </div>

        </section>
    );
}
