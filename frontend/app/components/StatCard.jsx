import "../styles/components/statCard.css";

export default function StatCard({
    label,
    value,
    type,
}) {
    return (
        <article className="stat-card">
            <p className="stat-card__label">
                {label}
            </p>

            <p className={`stat-card__value stat-card__value--${type}`}>
                {value}
            </p>
        </article>
    );
}
