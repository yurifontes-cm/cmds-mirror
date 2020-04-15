import React, {PureComponent} from 'react';
import changelog from './changelog.md';
import ReactMarkdown from 'react-markdown';
import {Banner} from '@cmds/banner';
import {Button} from '@cmds/button';
import {Feedback} from '~components/Feedback';
class LogInLogOut extends PureComponent {
    constructor(props) {
        super(props);
    }

    componentDidMount() {
        document.title = 'Log in, log out, sign up | CMDS Website';
    }

    render() {
        return (
            <div className="c-content">
                <div className="doc-description">
                    <div className="cmds-grid cmds-grid--fluid cmds-grid--v-center cmds-grid--gutter-h">
                        <div className="cmds-grid__item">
                            <h1 className="doc-h1">Log in, log out, sign up</h1>
                        </div>
                        <div className="cmds-grid__item cmds-grid--split">
                            <Feedback componentName="Login-logout" />
                        </div>
                    </div>
                    <p>
                        Or is it login, logout, signup? Grammar mistakes are frequently made around login and signup elements.
                        Here&rsquo;s how to make sure you get things right every time.
                    </p>

                    <hr />

                    <h2 className="doc-h2" id="verb">Buttons, menu items</h2>
                    <p>
                        If the user is performing the action, by clicking a button, menu item or otherwise, you want the verb form:
                    </p>

                    <ul>
                        <li>Log in</li>
                        <li>Log out</li>
                        <li>Sign up</li>
                    </ul>

                    <p>If you&rsquo;re still unsure, ask yourself &ldquo;what is the user doing?&rdquo;
                        If the answer is &ldquo;logging in&rdquo;, &ldquo;logging out&rdquo;, or &ldquo;signing up&rdquo;,
                        then you want the verb form.
                    </p>

                    <div className="cmds-grid cmds-grid--gutter-h cmds-spacing--outer-large">
                        <span className="cmds-g-visuallyhidden">Examples of correct (“do”) and incorrect (“don’t”) usage.</span>
                        <div className="cmds-grid-6 cmds-grid__item u-flex-column">
                            <span className="cmds-g-visuallyhidden">Do:</span>
                            <div className="c-usage-guide cmds-spacing--inner-x-large u-flex-grow">
                                <div>
                                    <Button>Log in</Button>
                                </div>
                            </div>
                            <div className="cmds-spacing--inner c-usage-guide-correct">
                                <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h"
                                    role="presentation">
                                    <div className="cmds-grid__item">✔</div>
                                    <div className="cmds-grid__item">Do</div>
                                </div>
                            </div>
                        </div>
                        <div className="cmds-grid-6 cmds-grid__item u-flex-column">
                            <span className="cmds-g-visuallyhidden">Don’t:</span>
                            <div className="c-usage-guide cmds-spacing--inner-x-large u-flex-grow">
                                <div>
                                    <Button>Login</Button>
                                </div>
                            </div>
                            <div className="cmds-spacing--inner c-usage-guide-incorrect">
                                <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h"
                                    role="presentation">
                                    <div className="cmds-grid__item">✘</div>
                                    <div className="cmds-grid__item">Don’t</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <hr />

                    <h2 className="doc-h2" id="noun">The page or form itself</h2>
                    <p>If you&rsquo;re referring to the login page or signup form itself, you want the noun form:</p>

                    <ul>
                        <li>The login page</li>
                        <li>The signup form</li>
                    </ul>

                    <div className="cmds-grid cmds-grid--gutter-h cmds-spacing--outer-large">
                        <span className="cmds-g-visuallyhidden">Examples of correct (“do”) and incorrect (“don’t”) usage.</span>
                        <div className="cmds-grid-6 cmds-grid__item u-flex-column">
                            <span className="cmds-g-visuallyhidden">Do:</span>
                            <div className="c-usage-guide cmds-spacing--inner-x-large u-flex-grow">
                                <div>
                                    <p>Edit the signup form.</p>
                                </div>
                            </div>
                            <div className="cmds-spacing--inner c-usage-guide-correct">
                                <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h"
                                    role="presentation">
                                    <div className="cmds-grid__item">✔</div>
                                    <div className="cmds-grid__item">Do</div>
                                </div>
                            </div>
                        </div>
                        <div className="cmds-grid-6 cmds-grid__item u-flex-column">
                            <span className="cmds-g-visuallyhidden">Don’t:</span>
                            <div className="c-usage-guide cmds-spacing--inner-x-large u-flex-grow">
                                <div>
                                    <p>Edit the sign up form.</p>
                                </div>
                            </div>
                            <div className="cmds-spacing--inner c-usage-guide-incorrect">
                                <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h"
                                    role="presentation">
                                    <div className="cmds-grid__item">✘</div>
                                    <div className="cmds-grid__item">Don’t</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <Banner appearance="info"
                        className="cmds-spacing--outer-3x-large cmds-spacing--auto-large cmds-spacing--inner-large">
                        The phrase <em>signup form</em> is being phased out &mdash; it should be referred to as a <em>subscribe form</em>.
                    </Banner>
                </div>

                <div className="doc-changelog cmds-spacing--auto-large cmds-spacing--inside-vertical-base">
                    <h2 className="cmds-heading-headline--large"
                        id="changelog">Changelog</h2>
                    <div className="c-changelog">
                        <ReactMarkdown className="c-changelog__content"
                            source={changelog} />
                    </div>
                </div>
            </div>
        );
    }
}

export {LogInLogOut};
