import React, {PureComponent} from 'react';
import changelog from './changelog.md';
import ReactMarkdown from 'react-markdown';
import {Banner} from '@cmds/banner';
import {Button} from '@cmds/button';
import '../../DoDont.scss';

class LogInLogOut extends PureComponent {
    constructor(props) {
        super(props);
    }

    render() {
        return (
            <div className="doc-o-content">
                <div className="doc-o-container c-section--description">
                    <h1 className="doc-h1">Log in, log out, sign up</h1>
                    <p>Or is it login, logout, signup? Grammar mistakes are frequently made around login and signup elements. Here&rsquo;s how to make sure you get things right every time.</p>
                    
                    <hr />
                    
                    <h2 id="verb">Buttons, menu items</h2>
                    <p>If the user is performing the action, by clicking a button, menu item or otherwise, you want the verb form:</p>

                    <ul className="doc-margin-paragraph">
                        <li>Log in</li>
                        <li>Log out</li>
                        <li>Sign up</li>
                    </ul>

                    <p>If you&rsquo;re still unsure, ask yourself &ldquo;what is the user doing?&rdquo; If the answer is &ldquo;logging in&rdquo;, &ldquo;logging out&rdquo;, or &ldquo;signing up&rdquo;, then you want the verb form.</p>

                    <div className="do-dont">
                        <div className="do">
                            <div className="do-dont-content">
                                <Button>Log in</Button>
                            </div>
                        </div>
                        <div className="dont">
                            <div className="do-dont-content">
                                <Button>Login</Button>
                            </div>
                        </div>
                    </div>

                    <hr />

                    <h2 id="noun">The page or form itself</h2>
                    <p>If you&rsquo;re referring to the login page or signup form itself, you want the noun form:</p>

                    <ul className="doc-margin-paragraph">
                        <li>The login page</li>
                        <li>The signup form</li>
                    </ul>

                    <div className="do-dont">
                        <div className="do">
                            <div className="do-dont-content">
                                <p>Edit the signup form.</p>
                            </div>
                        </div>
                        <div className="dont">
                            <div className="do-dont-content">
                                <p>Edit the sign up form.</p>
                            </div>
                        </div>
                    </div>

                    <Banner appearance="info"
                        className="cmds-spacing--outer-3x-large cmds-spacing--auto-large">
                        <p>The phrase <em>signup form</em> is being phased out &mdash; it should be referred to as a <em>subscribe form</em>.</p>
                    </Banner>
                </div>

                <div className="c-section c-section--changelog cmds-spacing--auto-large">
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
