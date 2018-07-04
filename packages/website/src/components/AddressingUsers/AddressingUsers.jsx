import React, {PureComponent} from 'react';
import {Button} from '@cmds/button';
import changelog from './changelog.md';
import ReactMarkdown from 'react-markdown';
import '../../DoDont.scss';

class AddressingUsers extends PureComponent {
    constructor(props) {
        super(props);
    }

    handleClick = targetId => e => {
        const scrollPos = document.querySelector(targetId).offsetTop;
        const scrollPad = 50;

        window.scrollTo({
            top: scrollPos - scrollPad,
            behavior: 'smooth',
        });
    }

    render() {
        return (
            <div className="doc-o-content">
                <div className="doc-o-container c-section--description">
                    <h1 className="doc-h1">Addressing users</h1>
                    <p>Keep things conversational, as if addressing the user directly (second person).</p>

                    <ul className="doc-margin-paragraph">
                        <li><Button appearance="link"
                            onClick={this.handleClick('#user-focused')}>Focus on what the user can do</Button></li>
                        <li><Button appearance="link"
                            onClick={this.handleClick('#no-user-shame')}>No user shame</Button></li>
                        <li><Button appearance="link"
                            onClick={this.handleClick('#you-your')}>You and your</Button></li>
                        <li><Button appearance="link"
                            onClick={this.handleClick('#i-me-my')}>I, me, and my</Button></li>
                        <li><Button appearance="link"
                            onClick={this.handleClick('#cm-features')}>Referring to Campaign Monitor and its features</Button></li>
                    </ul>
                    
                    <hr />
                    <h2 id="user-focused">Focus on what the user can do</h2>
                    <p>When addressing a user, focus on what they can achieve with our product, rather than what our product does for them.</p>

                    <div className="do-dont">
                        <div className="do">
                            <div className="do-dont-content">
                                <p>Create amazing things with our email builder.</p>
                            </div>
                        </div>
                        <div className="dont">
                            <div className="do-dont-content">
                                <p>Our email builder lets you create amazing things.</p>
                            </div>
                        </div>
                    </div>

                    <hr />

                    <h2 id="no-user-shame">No user shame</h2>
                    <p>Don&rsquo;t bully a user into a choice, or make them feel that their choice is wrong.</p>

                    <div className="do-dont">
                        <div className="do">
                            <div className="do-dont-content"
                                style={{textAlign: 'center'}}>
                                <Button>Sign up</Button><p className="smallgrey">Skip</p>
                            </div>
                        </div>
                        <div className="dont">
                            <div className="do-dont-content"
                                style={{textAlign: 'center'}}>
                                <Button>Sign up</Button><p className="smallgrey">Nope, I don&rsquo;t wanna be cool</p>
                            </div>
                        </div>
                    </div>

                    <hr />

                    <h2 id="you-your">You and your</h2>
                    <p>Use these wherever appropriate, as if talking directly to the user.</p>

                    <p>Even if someone technically doesn&rsquo;t own, or didn&rsquo;t create something, still use &ldquo;your&rdquo;.</p>

                    <div className="do-dont">
                        <div className="do">
                            <div className="do-dont-content">
                                <p>Copy your templates to another account.</p>
                            </div>
                        </div>
                        <div className="dont">
                            <div className="do-dont-content">
                                <p>Copy the templates to another account.</p>
                            </div>
                        </div>
                    </div>

                    <hr />

                    <h2 id="i-me-my">I, me, and my</h2>
                    <p>Only use these when you need to write from the user&rsquo;s point of view. For example:</p>

                    <ul className="doc-margin-paragraph">
                        <li>I agree with the terms and conditions</li>
                        <li>Remind me tomorrow</li>
                        <li>Change my location</li>
                    </ul>

                    <hr />

                    <h2 id="cm-features">Referring to Campaign Monitor and its features</h2>
                    <p>Avoid the word &lsquo;we&rsquo; &mdash; focus on what a user can do with Campaign Monitor, rather than what we&rsquo;re doing for them.</p>

                    <div className="do-dont">
                        <div className="do">
                            <div className="do-dont-content">
                                <p>Try these great new templates for your email campaigns.</p>
                            </div>
                        </div>
                        <div className="dont">
                            <div className="do-dont-content">
                                <p>We&rsquo;ve made these great new templates, just for you!</p>
                            </div>
                        </div>
                    </div>

                    <p>An exception is if we&rsquo;re personally involved in a process.</p>

                    <div className="do-dont">
                        <div className="do">
                            <div className="do-dont-content">
                                <p>Thanks! We&rsquo;ll review your approval information and respond within a few days.</p>
                            </div>
                        </div>
                    </div>

                    <p>Products are capitalized, but features are not.</p>

                    <div className="do-dont">
                        <div className="do">
                            <div className="do-dont-content">
                                <p>Campaign Monitor&rsquo;s email builder.</p>
                            </div>
                        </div>
                        <div className="dont">
                            <div className="do-dont-content">
                                <p>Campaign Monitor&rsquo;s Email Builder.</p>
                            </div>
                        </div>
                    </div>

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

export {AddressingUsers};
