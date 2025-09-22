import React, { useState } from 'react';
import {
    Linkedin,
    Instagram,
    Youtube,
    Mic,
    Twitter,
    Facebook
} from 'lucide-react';

const NewsletterFollow = () => {
    const [email, setEmail] = useState('norman@gmail.com');

    const handleSubscribe = () => {
        console.log('Subscribing with email:', email);
        // Handle subscription logic here
    };

    const socialLinks = [
        { icon: Linkedin, label: 'LinkedIn', url: '#' },
        { icon: Instagram, label: 'Instagram', url: '#' },
        { icon: Youtube, label: 'Youtube', url: '#' },
        { icon: Mic, label: 'Podcast', url: '#' },
        { icon: Twitter, label: 'X (Twitter)', url: '#' },
        { icon: Facebook, label: 'Facebook', url: '#' }
    ];

    return (
        <section className="newsletter-follow">
            <div className="container">
                <div className="content-wrapper">
                    {/* Newsletter Section */}
                    <div className="newsletter-section">
                        <h2 className="newsletter-title">Subscribe to Our Newsletter</h2>
                        <p className="newsletter-description">
                            Get weekly UX articles, videos, and upcoming training events
                            straight to your inbox.
                        </p>

                        <div className="newsletter-form">
                            <div className="input-wrapper">
                                <input
                                    type="email"
                                    id="email"
                                    placeholder="norman@gmail.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="email-input"
                                />
                                <span className="input-label">EMAIL</span>
                            </div>
                            <button onClick={handleSubscribe} className="subscribe-btn">
                                Subscribe
                            </button>
                        </div>
                    </div>


                    <div className="follow-section">
                        <h2 className="follow-title">Follow Us</h2>

                        <div className="social-links">
                            {socialLinks.map((social, index) => {
                                const IconComponent = social.icon;
                                return (
                                    <a
                                        key={index}
                                        href={social.url}
                                        className="social-link"
                                        aria-label={social.label}
                                    >
                                        <IconComponent className="social-icon" />
                                        <span className="social-label">{social.label}</span>
                                    </a>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default NewsletterFollow;