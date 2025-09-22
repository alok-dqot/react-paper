import { Instagram, Facebook, Twitter, Youtube, Linkedin } from "lucide-react";

export default function FooterSocial() {
    return (
        <div className="footer-social">
            <h3>Follow Me</h3>
            <div className="footer-social__icons">
                <a href="#"><Linkedin /></a>
                <a href="#"><Instagram /></a>
                <a href="#"><Youtube /></a>
                <a href="#"><Twitter /></a>
                <a href="#"><Facebook /></a>
            </div>
        </div>
    );
}
