import "../styles/components/profileStatCard.css";

export default function ProfileStatCard({
    label,
    value,
    unit,
}) {
    return (
        <article className="profile-stat-card">
            <p className="profile-stat-card__label">
                {label}
            </p>

            <p className="profile-stat-card__value">
                {value}

                {unit && (
                    <span> {unit}</span>
                )}
            </p>
        </article>
    );
}
