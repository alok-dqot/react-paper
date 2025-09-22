import FooterNewsletter from "./FooterNewsletter";
import FooterLinks from "./FooterLinks";
import FooterBottom from "./FooterBottom";
import FooterSocial from "./FooterSocial";
import '../../styles/footer.scss';
import NewsletterFollow from "./NewsLetter";

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer__top">
                <NewsletterFollow />
            </div>

        </footer>
    );
}
