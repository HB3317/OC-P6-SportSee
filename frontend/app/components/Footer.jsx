import Logo from "./Logo.jsx";

import "../styles/components/footer.css";

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer__copyright">
                <span>©Sportsee</span>
                <span>Tous droits réservés</span>
            </div>

            <div className="footer__right">
                <span>
                    Conditions générales
                </span>

                <span>
                    Contact
                </span>

                <Logo iconOnly />
            </div>
        </footer>
    );
}
