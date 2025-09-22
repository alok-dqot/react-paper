import { Link } from "react-router-dom";
import "../../styles/navbar.scss";
import { AuthButtons } from "./AuthButtons";

const navLinks = [
    { label: "Home", href: "/", isActive: true },
    {
        label: "Test Series",
        children: [
            { label: "CA Foundation", href: "/test-series/foundation" },
            { label: "CA Inter", href: "/test-series/inter" },
            { label: "CA Final", href: "/test-series/final" },
        ],
    },
    {
        label: "Lectures",
        children: [
            { label: "Recorded", href: "/lectures/recorded" },
            { label: "Live", href: "/lectures/live" },
        ],
    },
    { label: "Syllabus", href: "/syllabus" },
    { label: "Fees", href: "/fees" },
    { label: "Contact Us", href: "/contact" },
];

export function NavLinks() {
    return (
        <nav className="navlinks">
            <ul className="navlinks__list">
                {navLinks.map((item) => (
                    <li
                        key={item.label}
                        className={`navlinks__item ${item.children ? "navlinks__item--dropdown" : ""}`}
                    >
                        <Link
                            to={item.href || "#"}
                            className={`navlinks__link ${item.isActive ? "is-active" : ""}`}
                        >
                            {item.label} {item.children ? "▾" : ""}
                        </Link>

                        {item.children && (
                            <ul className="navlinks__dropdown">
                                {item.children.map((child) => (
                                    <li key={child.label} className="navlinks__dropdown-item">
                                        <Link to={child.href} className="navlinks__dropdown-link">
                                            {child.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </li>
                ))}
                <AuthButtons />
            </ul>
        </nav>
    );
}
