import { useState } from "react";
import { Logo } from "./Logo";
import { SocialIcons } from "./SocialIcons";
import { AuthButtons } from "./AuthButtons";
import { NavLinks } from "./NavLinks";
import "../../styles/navbar.scss";
import { X } from "lucide-react";
import { Menu } from "lucide-react";

export default function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <header className="navbar">
            <div className="navbar__container">
                <div className="navbar__content">
                    <div className="navbar__logo">
                        <Logo />
                    </div>

                    <NavLinks />


                    <button
                        className="navbar__burger"
                        onClick={() => setOpen(true)}
                        aria-label="Toggle menu"
                    >
                        <Menu size={28} />
                    </button>
                </div>
            </div>
            {open && <div className={`navbar__drawer ${open ? "is-open" : ""}`}>
                <button
                    className="navbar__close"
                    onClick={() => setOpen(false)}
                    aria-label="Close menu"
                >
                    <X size={24} />
                </button>
                <NavLinks />
                <div className="navbar__drawer-actions">
                    <SocialIcons />
                    <AuthButtons />
                </div>
            </div>}
        </header>
    );
}
