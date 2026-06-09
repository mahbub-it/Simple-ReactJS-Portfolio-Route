import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

function Contact() {
    return (
        <>
            <Helmet>
                <meta charSet="utf-8" />
                <title>Contact</title>
            </Helmet>

            <div data-path-to-root="./" data-include-products="false" className="u-body u-clearfix u-overlap u-xl-mode" data-lang="en">
                {/* header start*/}
                <header className="u-clearfix u-header u-header" id="header">
                    <div className="u-clearfix u-sheet u-valign-middle u-sheet-1">
                        <a href="#" className="u-image u-logo u-image-1">
                            <img src="images/default-logo.png" className="u-logo-image u-logo-image-1" />
                        </a>

                        {/* nav start */}
                        <nav className="u-menu u-menu-one-level u-offcanvas u-menu-1" role="navigation" aria-label="Menu navigation">
                            <div className="menu-collapse" style={{ fontSize: '1rem', letterSpacing: '0px' }}>
                                <a className="u-button-style u-custom-left-right-menu-spacing u-custom-padding-bottom u-custom-top-bottom-menu-spacing u-hamburger-link u-nav-link u-text-active-palette-1-base u-text-hover-palette-2-base"
                                    href="#" tabIndex="-1" aria-label="Open menu" aria-controls="4efa">
                                    <svg className="u-svg-link" viewBox="0 0 24 24">
                                        <use href="#menu-hamburger"></use>
                                    </svg>
                                    <svg className="u-svg-content" version="1.1" id="menu-hamburger" viewBox="0 0 16 16" x="0px" y="0px"
                                        xmlnsXlink="http://www.w3.org/1999/xlink" xmlns="http://www.w3.org/2000/svg">

                                    </svg>
                                </a>
                            </div>
                            <div className="u-nav-container">
                                <ul className="u-nav u-unstyled u-nav-1" role="menubar">
                                    <li className="u-nav-item" role="none"><Link
                                        className="u-button-style u-nav-link u-text-active-palette-1-base u-text-hover-palette-2-base u-nav-link-2"
                                        to="/">Home</Link>
                                    </li>
                                    <li className="u-nav-item" role="none"><Link
                                        className="u-button-style u-nav-link u-text-active-palette-1-base u-text-hover-palette-2-base u-nav-link-2"
                                        to="/About">About</Link>
                                    </li>
                                    <li className="u-nav-item" role="none"><Link
                                        className="u-button-style u-nav-link u-text-active-palette-1-base u-text-hover-palette-2-base u-nav-link-2 active"
                                        to="/Contact">Contact</Link>
                                    </li>
                                    <li className="u-nav-item" role="none"><Link
                                        className="u-button-style u-nav-link u-text-active-palette-1-base u-text-hover-palette-2-base u-nav-link-2"
                                        to="/Page-1">Page 1</Link>
                                    </li>
                                    <li className="u-nav-item" role="none"><Link
                                        className="u-button-style u-nav-link u-text-active-palette-1-base u-text-hover-palette-2-base u-nav-link-2"
                                        to="/Page-2">Page 2</Link>
                                    </li>
                                </ul>
                            </div>
                            <div className="u-nav-container-collapse" id="4efa" role="region" aria-label="Menu panel">
                                <div className="u-black u-container-style u-inner-container-layout u-opacity u-opacity-95 u-sidenav">
                                    <div className="u-inner-container-layout u-sidenav-overflow">
                                        <div className="u-menu-close" tabIndex="-1" aria-label="Close menu"></div>
                                        <ul className="u-align-center u-nav u-popupmenu-items u-unstyled u-nav-2">
                                            <li className="u-nav-item"><a className="u-button-style u-nav-link" href="./">Home</a>
                                            </li>
                                            <li className="u-nav-item"><a className="u-button-style u-nav-link" href="About.html">About</a>
                                            </li>
                                            <li className="u-nav-item"><a className="u-button-style u-nav-link" href="Contact.html">Contact</a>
                                            </li>
                                            <li className="u-nav-item"><a className="u-button-style u-nav-link" href="Page-1.html">Page 1</a>
                                            </li>
                                            <li className="u-nav-item"><a className="u-button-style u-nav-link" href="Page-2.html">Page 2</a>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="u-black u-menu-overlay u-opacity u-opacity-70"></div>
                            </div>
                        </nav>
                        {/* nav end */}
                    </div>
                </header>
                {/* header end */}

                {/* Contact section start */}
                <section className="u-clearfix u-expanded-width-xl u-section-9" id="block-14">
                    <div className="u-clearfix u-sheet u-sheet-1">
                        <div className="u-clearfix u-expanded-width u-gutter-0 u-layout-wrap u-layout-wrap-1">
                            <div className="u-gutter-0 u-layout">
                                <div className="u-layout-row">
                                    <div className="u-size-27">
                                        <div className="u-layout-col">
                                            <div className="u-container-style u-layout-cell u-left-cell u-size-30 u-layout-cell-1">
                                                <div className="u-container-layout u-valign-middle u-container-layout-1">
                                                    <h5 className="u-text u-text-1">location</h5>
                                                    <p className="u-text u-text-grey-50 u-text-2">28 Jackson Blvd Ste 1020 Chicago <br />IL 60604-2340&nbsp;
                                                    </p>
                                                </div>
                                            </div>
                                            <div
                                                className="u-align-left u-container-align-left u-container-style u-layout-cell u-left-cell u-size-30 u-layout-cell-2">
                                                <div className="u-container-layout u-container-layout-2">
                                                    <h5 className="u-text u-text-3">follow us</h5>
                                                    <div className="u-social-icons u-social-icons-1">
                                                        <a className="u-social-url" target="_blank" href=""><span
                                                            className="u-icon u-icon-circle u-social-facebook u-social-icon u-icon-1"><svg className="u-svg-link"
                                                                preserveAspectRatio="xMidYMin slice" viewBox="0 0 112.2 112.2">
                                                                <use href="#svg-05cd"></use>
                                                            </svg><svg x="0px" y="0px" viewBox="0 0 112.2 112.2"
                                                                style={{ enableBackground: 'new 0 0 112.2 112.2' }} xmlSpace="preserve" id="svg-05cd"
                                                                className="u-svg-content">

                                                            </svg></span>
                                                        </a>
                                                        <a className="u-social-url" target="_blank" href=""><span
                                                            className="u-icon u-icon-circle u-social-icon u-social-twitter u-icon-2"><svg className="u-svg-link"
                                                                preserveAspectRatio="xMidYMin slice" viewBox="0 0 112.2 112.2">
                                                                <use href="#svg-ed78"></use>
                                                            </svg><svg x="0px" y="0px" viewBox="0 0 112.2 112.2"
                                                                style={{ enableBackground: 'new 0 0 112.2 112.2' }} xmlSpace="preserve" id="svg-ed78"
                                                                className="u-svg-content">

                                                            </svg></span>
                                                        </a>
                                                        <a className="u-social-url" target="_blank" href=""><span
                                                            className="u-icon u-icon-circle u-social-icon u-social-instagram u-icon-3"><svg className="u-svg-link"
                                                                preserveAspectRatio="xMidYMin slice" viewBox="0 0 112.2 112.2">
                                                                <use href="#svg-556d"></use>
                                                            </svg><svg x="0px" y="0px" viewBox="0 0 112.2 112.2"
                                                                style={{ enableBackground: 'new 0 0 112.2 112.2' }} xmlSpace="preserve" id="svg-556d"
                                                                className="u-svg-content">

                                                            </svg></span>
                                                        </a>
                                                        <a className="u-social-url" target="_blank" href=""><span
                                                            className="u-icon u-icon-circle u-social-google u-social-icon u-icon-4"><svg className="u-svg-link"
                                                                preserveAspectRatio="xMidYMin slice" viewBox="0 0 112.2 112.2">
                                                                <use href="#svg-af15"></use>
                                                            </svg><svg x="0px" y="0px" viewBox="0 0 112.2 112.2"
                                                                style={{ enableBackground: 'new 0 0 112.2 112.2' }} xmlSpace="preserve" id="svg-af15"
                                                                className="u-svg-content">

                                                            </svg></span>
                                                        </a>
                                                    </div>
                                                    <p className="u-text u-text-4">©2018 Privacy policy</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="u-size-33">
                                        <div className="u-layout-row">
                                            <div className="u-container-style u-layout-cell u-right-cell u-size-60 u-layout-cell-3">
                                                <div className="u-container-layout u-valign-middle u-container-layout-3">
                                                    <h2 className="u-text u-text-5">contact form</h2>
                                                    <div className="u-expanded-width u-form u-form-1">
                                                        <form action="https://service.nicepagesrv.com/form/v4/form-process"
                                                            className="u-block-2561-21 u-clearfix u-form-spacing-25 u-form-vertical u-inner-form"
                                                            source="email">
                                                            {/* hidden inputs for siteId and pageId */}
                                                            <div className="u-form-group u-form-name">
                                                                <label htmlFor="name-e4cc" className="u-form-control-hidden u-label">Name</label>
                                                                <input type="text" placeholder="Enter your Name" id="name-e4cc" name="name"
                                                                    className="u-border-no-bottom u-border-no-left u-border-no-right u-border-no-top u-grey-5 u-input u-input-rectangle"
                                                                    required="" />
                                                            </div>
                                                            {/* always visible */}
                                                            <div className="u-form-email u-form-group">
                                                                <label htmlFor="email-e4cc" className="u-form-control-hidden u-label">Email</label>
                                                                <input type="email" placeholder="Enter a valid email address" id="email-e4cc" name="email"
                                                                    className="u-border-no-bottom u-border-no-left u-border-no-right u-border-no-top u-grey-5 u-input u-input-rectangle"
                                                                    required="" />
                                                            </div>
                                                            <div className="u-form-group u-form-message">
                                                                <label htmlFor="message-e4cc" className="u-form-control-hidden u-label">Message</label>
                                                                <textarea placeholder="Enter your message" rows="4" cols="50" id="message-e4cc" name="message"
                                                                    className="u-border-no-bottom u-border-no-left u-border-no-right u-border-no-top u-grey-5 u-input u-input-rectangle"
                                                                    required=""></textarea>
                                                            </div>
                                                            <div className="u-form-group u-form-submit">
                                                                <a href="#" className="u-btn u-btn-submit u-button-style u-palette-2-base u-btn-1">Submit</a>
                                                                <input type="submit" value="submit" className="u-form-control-hidden u-grey-5" />
                                                            </div>
                                                            <div className="u-form-send-message u-form-send-success">Thank you! Your message has been sent.
                                                            </div>
                                                            <div className="u-form-send-error u-form-send-message">Unable to send your message. Please fix
                                                                errors then try again.</div>
                                                            <input type="hidden" value="" name="recaptchaResponse" />
                                                            <input type="hidden" name="formServices" value="2b2844f2-d4e0-2c7a-4dfd-dc9c734fadcf" />
                                                        </form>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* Contact section end */}

                {/* footer start */}
                <footer className="u-align-center u-clearfix u-footer u-grey-80 u-footer" id="sec-900a"><div className="u-clearfix u-sheet u-sheet-1">
                    <p className="u-small-text u-text u-text-variant u-text-1">Sample text. Enter your text here.</p>
                </div></footer>
                {/* footer end */}
            </div>
            <section className="u-backlink u-clearfix u-grey-80"></section>
        </>
    );
}
export default Contact;