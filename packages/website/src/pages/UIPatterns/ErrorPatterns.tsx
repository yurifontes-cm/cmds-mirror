import React, {useEffect} from 'react';
import {PageHeading} from '../../components/PageHeading';
import {HeadingWithLink} from '../../components/HeadingLink';
import {Link} from 'react-router-dom';

import './ErrorPatterns.scss';
import {CautionIcon, CloseIcon} from '@cmds/icon';

const ErrorPatterns = () => {
    useEffect(() => {
        document.title = `CMDS Website | UI Patterns – Error Patterns`;
    }, []);
    return (
        <div className="cmds-docs-styled-links">
            <PageHeading
                title="Error patterns"
                introduction="When errors occur we may need to communicate to the user that there is a problem, or that an action needs to be taken."
            />
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <p>
                        Errors are used to communicate to the user when something is wrong. This includes user based
                        errors or application/operation errors.
                    </p>
                    <p>
                        It is important to give timely, contextual feedback so the user knows what to expect and what
                        they can do.
                    </p>
                    <p>
                        Proper error handling reduces stress and confusion with the user when things go wrong, meaning
                        they'll have a more positive outlook on a negative experience.
                    </p>
                    <p>
                        See <Link to="/writing/errors">our error writing guide</Link> for tone and language around
                        errors.
                    </p>
                    <p>
                        See <Link to="/writing/validation">our validation writing guide</Link> for tone and language
                        around validation errors.
                    </p>
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Inline errors</h2>}
                        id="inline-errors"
                    />
                    <p>
                        Inline errors are usually used for validation errors so the user can recieve feedback directly
                        in the location of the page they need to change. This prevents the user from having to hunt
                        through the form to find the problem, enabling them to correct problems faster.
                    </p>
                </div>
                <figure id="inline-errors">
                    <div
                        style={{
                            alignItems: 'center',
                            background: 'var(--cmds-docs-usage-panel-background-color)',
                            display: 'flex',
                            justifyContent: 'center',
                        }}>
                        <div style={{background: 'var(--cmds-docs-background-color)', width: '500px', padding: '24px', margin: '32px'}}>
                            <div style={{fontSize: '16px'}}>Your email</div>
                            <div
                                style={{
                                    border: '1px solid #dd362a',
                                    borderRadius: '3px',
                                    height: '3rem',
                                    marginTop: '0.5rem',
                                    width: '100%',
                                }}></div>
                            <div style={{fontSize: '16px', color: '#dd362a'}}>Enter a valid email address</div>
                        </div>
                    </div>
                    <figcaption>
                        Example of an error message under an input for an email address.
                    </figcaption>
                </figure>
            </div>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <p>
                        Examples of <Link to="/components/tooltip?type=tooltip">inline errors</Link>:
                    </p>
                    <ul>
                        <li>A user leaves a required input empty and we inform them it is required.</li>
                        <li>A user enters an invalid email address in an email field.</li>
                        <li>A user has selected an invalid date to schedule a campaign.</li>
                    </ul>
                </div>
            </div>

            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Banner errors</h2>}
                        id="banner-errors"
                    />
                    <p>
                        <Link to="/components/banner/examples?appearance=error">Banner errors</Link> are used for synchronus
                        network, application, and server side validation errors.
                    </p>
                    <p>
                        They are usually placed above the form or the section of the page that had the issue. It should
                        be as close as possible to where the error occured so that the user has context.
                    </p>
                    <p>
                        Banner errors are automatically announced by a screen reader if they use the error appearance.
                    </p>
                </div>
                <figure id="banner-errors">
                    <div
                        style={{
                            alignItems: 'center',
                            background: 'var(--cmds-docs-usage-panel-background-color)',
                            display: 'flex',
                            justifyContent: 'center',
                            minHeight: '550px',
                        }}>
                        <div
                            style={{
                                border: '1px solid var(--cmds-g-color-border-primary)',
                                background: 'var(--cmds-g-color-background-primary)',
                                borderRadius: '8px 8px 0 0',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'space-between',
                                position: 'relative',
                                width: 'min(75%, 620px)',
                                marginTop: '12px',
                            }}>
                            <div
                                style={{
                                    borderBottom: '1px solid var(--cmds-g-color-border-primary)',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    padding: '1.5rem 2rem',
                                }}>
                                <div>
                                    <p className="cmds-font-graphik cmds-font-size--large" style={{fontWeight: '500'}}>
                                        Edit your details
                                    </p>
                                </div>
                                <div style={{alignItems: 'center', display: 'flex'}}>
                                    <CloseIcon size="base" />
                                </div>
                            </div>
                            <div style={{padding: '2rem'}}>
                                <div className="c-error-patterns__banner">
                                    <p>There was a problem sending the form, please try again.</p>
                                </div>
                                <div style={{fontSize: '16px', paddingTop: '16px'}}>Your name</div>
                                <div
                                    style={{
                                        border: '1px solid var(--cmds-g-color-border-primary)',
                                        borderRadius: '3px',
                                        height: '3rem',
                                        marginTop: '0.5rem',
                                        width: '100%',
                                    }}></div>
                                <div style={{fontSize: '16px', paddingTop: '16px'}}>Your address</div>
                                <div
                                    style={{
                                        border: '1px solid var(--cmds-g-color-border-primary)',
                                        borderRadius: '3px',
                                        height: '3rem',
                                        marginTop: '0.5rem',
                                        width: '100%',
                                    }}></div>
                            </div>
                            <div
                                style={{
                                    alignItems: 'center',
                                    borderTop: '1px solid var(--cmds-g-color-border-primary)',
                                    display: 'flex',
                                    flexDirection: 'row',
                                    padding: '1.5rem 2rem',
                                }}>
                                <div
                                    className="cmds-g-button cmds-g-button--primary"
                                    style={{
                                        borderRadius: '3px',
                                        lineHeight: '1.5',
                                        marginRight: '24px',
                                        padding: '0.5rem 1rem',
                                    }}>
                                    Save
                                </div>
                                <div>Cancel</div>
                            </div>
                        </div>
                    </div>
                    <figcaption>
                        Example of a dialog with a form containing an error message in a <Link to="/components/banner">banner</Link>,
                        indicating that the form could not be submitted.
                    </figcaption>
                </figure>
            </div>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <p>
                        Examples of <Link to="/components/banner">banners as errors</Link>:
                    </p>
                    <ul>
                        <li>
                            A user inputs a wrong email address or password, a banner will appear above a login form
                            with instructions.
                        </li>
                        <li>
                            A user attempts to submit the feedback form and there is a network error, a banner appears
                            above the feedback letting the user know there was a problem submitting.
                        </li>
                    </ul>
                    <p>
                        For any other dynamic message that needs to be announced by a screen reader promptly, or if you are
                        using a different banner appearance but need the message to be announced, use a wrapping element
                        with <code>role="alert"</code>.
                    </p>
                </div>
            </div>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Toast errors</h2>}
                        id="toast-errors"
                    />
                    <p>
                        Toasts are used for network, application, and server side validation errors for asyncronous
                        tasks. It could be seen as the asynchronous version of the banner.
                    </p>
                    <p>
                        We should always make sure that there is inline client validation as well before we attempt to
                        submit an asynchronus task to avoid using toasts for server side validation errors as it is a
                        more difficult feedback loop. However, toasts work well for the these errors if they directly
                        link you to a location where you can make the update, and that location has inline validation
                        information.
                    </p>
                    <p>
                        Toasts are occasionally used for data load network errors that can be retried through refresh or
                        action.
                    </p>
                </div>
                <figure id="toast-errors">
                    <div
                        style={{
                            alignItems: 'center',
                            background: 'var(--cmds-docs-usage-panel-background-color)',
                            display: 'flex',
                            justifyContent: 'center',
                        }}>
                        <div className="c-error-patterns__toast">
                            <p>Can’t duplicate ‘The Curse – Atreyu’ right now.</p>
                            <a href="">Refresh</a>
                        </div>
                    </div>
                    <figcaption>
                        Example of a possible toast error indicating that a campaign cannot be copied. This would normally
                        be placed in the bottom left corner of the screen with other toast messages.
                    </figcaption>
                </figure>
            </div>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <p>
                        Examples of <Link to="/components/tooltip?type=infotip">toasts for errors</Link>:
                    </p>
                    <ul>
                        <li>
                            There was an internal error with copying a campaign and the user needs to be notified the
                            copy failed.
                        </li>
                        <li>
                            There was invalid subscriber data on a list import and the toast appears to direct the user
                            to fix the data.
                        </li>
                    </ul>
                </div>
            </div>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Snackbar errors</h2>}
                        id="snackbar-errors"
                    />
                    <p>
                        Snackbar errors are used for similar to toasts, but only one can exist at a time and they are
                        also used for synchronus network requests.
                    </p>
                    <p>
                        It is recommended that a single action is given to the user to either retry through refresh or
                        other action.
                    </p>
                    <p>
                        Do not use these for server side validation errors as they should be given in context to the
                        form with inline or banner errors.
                    </p>
                </div>
                <figure id="snackbar-errors">
                    <div
                        style={{
                            alignItems: 'center',
                            background: 'var(--cmds-docs-usage-panel-background-color)',
                            display: 'flex',
                            justifyContent: 'center',
                        }}>
                        <div className="c-error-patterns__snackbar">
                            <CautionIcon size="20" />
                            <p>An error occurred while saving changes</p>
                            <button style={{color: '#51cfdb'}} onClick={() => {}}>
                                Retry
                            </button>
                        </div>
                    </div>
                    <figcaption>
                        Example of a possible snackbar error, normally shown at the bottom of the screen, overlaying content.
                    </figcaption>
                </figure>
            </div>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <p>
                        Examples of <Link to="/components/tooltip?type=infotip">snackbar for errors</Link>:
                    </p>
                    <ul>
                        <li>A user attempts to save a campaign checklist section but the network errors.</li>
                    </ul>
                </div>
            </div>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Page errors</h2>}
                        id="page-errors"
                    />
                    <p>
                        Page errors are useful when there is an error that affects the entire page and it is not
                        recoverable outside of a refresh or going back to a previous page.
                    </p>
                    <p>
                        It is recommended that a suggested action is given to the user to have a way forward. This could
                        be instructions to refresh or go to a previous page.
                    </p>
                    <p>
                        If the error is an authorisation or permission error then redirecting is preferred over an error
                        page.
                    </p>
                </div>
                <figure id="page-error">
                    <div
                        style={{
                            alignItems: 'center',
                            background: 'var(--cmds-docs-usage-panel-background-color)',
                            display: 'flex',
                            justifyContent: 'center',
                        }}>
                        <div
                            style={{
                                width: '95%',
                                height: '300px',
                                margin: '1rem',
                                background: 'transparent',
                            }}>
                            <div style={{width: '100%', background: '#000', height: '20px'}}></div>
                            <div
                                style={{
                                    display: 'flex',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    height: '100%',
                                }}>
                                <div className="c-error-patterns__page">
                                    <p>There was a problem loading the page.</p>
                                    <p>
                                        Please <Link>Refresh</Link> the page.
                                    </p>
                                    <p>
                                        We have updates about outages on <Link>our status page</Link>.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <figcaption>
                        Example of a possible page error, suggesting the user reload the page.
                    </figcaption>
                </figure>
            </div>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <p>
                        Examples of <Link to="/components/tooltip?type=infotip">page errors</Link>:
                    </p>
                    <ul>
                        <li>A user attempts to open a page and a internal server error occurs.</li>
                        <li>A user attempts to open a page and network failure happens on a necessary early call.</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export {ErrorPatterns};
