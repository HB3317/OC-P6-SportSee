import "../styles/components/logo.css";

export default function Logo({ iconOnly = false }) {
    return (
        <div
            className={
                iconOnly
                    ? "sportsee-logo sportsee-logo--icon-only"
                    : "sportsee-logo"
            }
            aria-label={iconOnly ? undefined : "SportSee"}
            aria-hidden={iconOnly ? "true" : undefined}
        >
            <div
                className="sportsee-logo__icon"
                aria-hidden="true"
            >
                <div className="sportsee-logo__bar sportsee-logo__bar--1">
                    <span className="sportsee-logo__segment sportsee-logo__segment--top" />
                    <span className="sportsee-logo__segment sportsee-logo__segment--bottom" />
                </div>

                <div className="sportsee-logo__bar sportsee-logo__bar--2">
                    <span className="sportsee-logo__segment sportsee-logo__segment--top" />
                    <span className="sportsee-logo__segment sportsee-logo__segment--bottom" />
                </div>

                <div className="sportsee-logo__bar sportsee-logo__bar--3">
                    <span className="sportsee-logo__segment sportsee-logo__segment--top" />
                    <span className="sportsee-logo__segment sportsee-logo__segment--bottom" />
                </div>

                <div className="sportsee-logo__bar sportsee-logo__bar--4">
                    <span className="sportsee-logo__segment sportsee-logo__segment--top" />
                    <span className="sportsee-logo__segment sportsee-logo__segment--bottom" />
                </div>

                <div className="sportsee-logo__bar sportsee-logo__bar--5">
                    <span className="sportsee-logo__segment sportsee-logo__segment--top" />
                    <span className="sportsee-logo__segment sportsee-logo__segment--bottom" />
                </div>
            </div>

            {!iconOnly && (
                <span className="sportsee-logo__wordmark">
                    SPORTSEE
                </span>
            )}
        </div>
    );
}
