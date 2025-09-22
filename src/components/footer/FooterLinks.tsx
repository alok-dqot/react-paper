import { Link } from "react-router-dom";

const linkSections = [
    {
        title: "Resources",
        links: [
            { label: "Test Series", href: "/test-series" },
            { label: "Lectures", href: "/lectures" },
            { label: "Syllabus", href: "/syllabus" },
        ],
    },
    {
        title: "About",
        links: [
            { label: "About Me", href: "/about" },
            { label: "Clients", href: "/clients" },
            { label: "Contact", href: "/contact" },
        ],
    },
    {
        title: "Legal",
        links: [
            { label: "Privacy Policy", href: "/privacy" },
            { label: "Return Policy", href: "/return" },
        ],
    },
];

export default function FooterLinks() {
    return (
        <div className="footer-links">
            {linkSections.map((section) => (
                <div className="footer-links__col" key={section.title}>
                    <h4>{section.title}</h4>
                    <ul>
                        {section.links.map((link) => (
                            <li key={link.label}>
                                <Link to={link.href}>{link.label}</Link>
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    );
}
