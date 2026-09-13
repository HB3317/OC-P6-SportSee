import Logo from "../components/Logo.jsx";
import LoginForm from "../components/LoginForm.jsx";
import runningImage from "/images/login-running.jpg";
import "../styles/pages/login.css";

export default function Login() {
    return (
        <main className="login-page">
            <section className="login-page__content">
                <Logo />

                <LoginForm />
            </section>

            <section className="login-page__visual">
                <img
                    src={runningImage}
                    alt="login-running"
                    className="login-page__image"
                />

                <p className="login-page__caption">
                    Analysez vos performances en un clin d'œil,
                    <br />
                    suivez vos progrès et atteignez vos objectifs.
                </p>
            </section>
        </main>
    );
}
