import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth.js";

import "../styles/components/loginForm.css";

export default function LoginForm() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const { authenticate } = useAuth();

    const navigate = useNavigate();

    const handleSubmit = async (event) => {
        event.preventDefault();

        try {
            setLoading(true);
            setError(null);

            await authenticate(username, password);

            navigate("/dashboard");
        }
        catch (error) {
            setError(error);
        }
        finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-card">
            <h1 className="login-card__title">
                Transformez
                <br />
                vos stats en résultats
            </h1>

            <h2 className="login-card__subtitle">
                Se connecter
            </h2>

            <form
                className="login-form"
                onSubmit={handleSubmit}
            >
                <div className="login-form__field">
                    <label htmlFor="username">
                        Adresse email
                    </label>

                    <input
                        id="username"
                        type="text"
                        value={username}
                        onChange={(event) =>
                            setUsername(event.target.value)
                        }
                        autoComplete="username"
                    />
                </div>

                <div className="login-form__field">
                    <label htmlFor="password">
                        Mot de passe
                    </label>

                    <input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(event) =>
                            setPassword(event.target.value)
                        }
                        autoComplete="current-password"
                    />
                </div>

                {error && (
                    <p className="login-form__error">
                        {error.message}
                    </p>
                )}

                <button
                    className="login-form__button"
                    type="submit"
                    disabled={loading}
                >
                    {loading ? "Connexion..." : "Se connecter"}
                </button>
            </form>

            <button
                className="login-card__forgot-password"
                type="button"
            >
                Mot de passe oublié ?
            </button>
        </div>
    );
}
