import React from "react";

import Footer from "../components/Footer";
import Header from "../components/Header";

export default function AccessibilityStatement({
    orgName = "Moshe’s Confectionery",
    contactName = "Moshe Weisfish",
    email = "moshesconfectionery@gmail.com",
    phone = "0532781781",
    hours = "Sun–Thu 09:00–17:00",
    lastUpdated = "2025-09-01",
}) {
    return (
        <>
            <Header />
            <main className="a11y-container" role="main">
                <header className="a11y-hero" aria-labelledby="a11y-title">
                    <h1 id="a11y-title">Accessibility Statement</h1>
                    <p className="a11y-subtitle">
                        {orgName} is committed to providing an accessible website and digital
                        services in accordance with Israeli Standard 5568 (based on WCAG 2.0/2.1 AA).
                    </p>
                </header>

                <nav className="a11y-toc" aria-label="Table of contents">
                    <a href="#commitment">Our Commitment</a>
                    <a href="#standards">Standards & Compliance</a>
                    <a href="#measures">Measures We Implement</a>
                    <a href="#compatibility">Technical Compatibility</a>
                    <a href="#known-issues">Known Limitations</a>
                    <a href="#testing">Testing & Monitoring</a>
                    <a href="#feedback">Feedback & Requests for Accommodation</a>
                    <a href="#contact">Contact Details</a>
                    <a href="#legal">Legal & Policy Notes</a>
                </nav>

                <section id="commitment">
                    <h2>Our Commitment</h2>
                    <p>
                        We strive to ensure that our digital services are usable by people with
                        diverse abilities, including users of assistive technologies. Our goal is
                        to enable equal, respectful, accessible and professional service aligned
                        with the Israeli Equal Rights for Persons with Disabilities Law and the
                        Accessibility Regulations for Service.
                    </p>
                </section>

                <section id="standards">
                    <h2>Standards & Compliance</h2>
                    <ul className="a11y-list">
                        <li>
                            Compliance target: <strong>WCAG 2.1 AA</strong> (and Israeli Standard
                            5568, based on WCAG 2.0 AA).
                        </li>
                        <li>
                            We follow core success criteria such as perceivable content, operable
                            navigation, understandable interfaces, and robust code (POUR).
                        </li>
                        <li>
                            Where WCAG 2.1 adds requirements (e.g., reflow, pointer gestures, input
                            purpose), we adopt them when technically feasible.
                        </li>
                    </ul>
                </section>

                <section id="measures">
                    <h2>Measures We Implement</h2>
                    <div className="a11y-grid">
                        <ul className="a11y-list">
                            <li>Keyboard navigation for all primary functionality.</li>
                            <li>Visible focus indicators and logical tab order.</li>
                            <li>“Skip to content” and landmark roles for quick navigation.</li>
                            <li>Headings hierarchy (h1–h6) and semantic HTML.</li>
                            <li>ARIA attributes only when necessary (no ARIA where native works).</li>
                            <li>Text alternatives for images, icons and media.</li>
                            <li>Meaningful link text and accessible button labels.</li>
                            <li>Forms with labels, instructions, required field indicators and error feedback.</li>
                            <li>Color contrast target of at least 4.5:1 (3:1 for large text).</li>
                        </ul>
                        <ul className="a11y-list">
                            <li>Resizable text via browser (200%+) without loss of content.</li>
                            <li>Responsive layouts and reflow on small screens.</li>
                            <li>
                                Control over motion and animations; reduce motion respects OS settings.
                            </li>
                            <li>No content that flashes more than three times per second.</li>
                            <li>Captions/transcripts for time-based media where applicable.</li>
                            <li>Language attributes for pages and passages (e.g., <code>lang</code>).</li>
                            <li>Accessible PDFs/Docs where provided, or alternative formats upon request.</li>
                            <li>Maps and complex visuals accompanied by accessible alternatives.</li>
                            <li>Clear status messages and announcements for dynamic updates.</li>
                        </ul>
                    </div>
                </section>

                <section id="compatibility">
                    <h2>Technical Compatibility</h2>
                    <p>
                        The site is designed to work with modern browsers and assistive technologies,
                        including screen readers, screen magnifiers and voice recognition.
                        Best experience is with current Chrome, Edge, Firefox, and Safari.
                    </p>
                </section>

                <section id="known-issues">
                    <h2>Known Limitations & Roadmap</h2>
                    <p>
                        We continuously improve. If you encounter an issue not listed here, please
                        notify us. Current items under review:
                    </p>
                    <ul className="a11y-list">
                        <li>
                            Legacy third-party widgets may have partial keyboard support – we provide
                            alternatives where possible or coordinate fixes with vendors.
                        </li>
                        <li>
                            Some historical PDFs are not fully accessible; accessible alternatives
                            are available upon request.
                        </li>
                    </ul>
                </section>

                <section id="testing">
                    <h2>Testing & Monitoring</h2>
                    <ul className="a11y-list">
                        <li>Manual audits against WCAG success criteria (AA).</li>
                        <li>Assistive technology spot-checks (NVDA/JAWS/VoiceOver).</li>
                        <li>Automated checks (e.g., axe, Lighthouse) for regressions.</li>
                        <li>Design and code reviews for accessible patterns.</li>
                        <li>User feedback loop and periodic re-testing after changes.</li>
                    </ul>
                </section>

                <section id="feedback">
                    <h2>Feedback & Requests for Accommodation</h2>
                    <p>
                        If you need assistance, alternative formats, or found a barrier, let us know.
                        We aim to respond within 5 business days and provide an accessible solution
                        as soon as reasonably possible.
                    </p>
                    <ul className="a11y-list">
                        <li>Describe the page/feature, the barrier, and your assistive technology (if any).</li>
                        <li>We will propose alternatives (e.g., phone assistance, accessible file, UI fix).</li>
                    </ul>
                </section>

                <section id="contact" aria-labelledby="contact-heading">
                    <h2 id="contact-heading">Accessibility Contact</h2>
                    <div className="a11y-card">
                        <p>
                            <strong>{contactName}</strong><br />
                            Email: <a href={`mailto:${email}`}>{email}</a><br />
                            Phone: <a href={`tel:${phone.replace(/[^0-9+]/g, "")}`}>{phone}</a><br />
                            Hours: {hours}
                        </p>
                    </div>
                </section>

                <section id="legal">
                    <h2>Legal & Policy Notes (Israel)</h2>
                    <ul className="a11y-list">
                        <li>
                            This statement is aligned with <strong>Israeli Standard 5568</strong>, based on
                            WCAG 2.0/2.1 AA, and with the{" "}
                            <em>Equal Rights for Persons with Disabilities Law</em> and Service
                            Accessibility Regulations.
                        </li>
                        <li>
                            Where full compliance is not feasible due to technological or vendor constraints,
                            we provide reasonable accommodations and alternatives.
                        </li>
                        <li>
                            <strong>Last updated:</strong> {lastUpdated}. We review this statement at least annually.
                        </li>
                    </ul>
                    <p className="a11y-disclaimer">
                        * This statement is informative and does not constitute legal advice.
                    </p>
                </section>

            </main>
            <Footer />
        </>
    );
}
