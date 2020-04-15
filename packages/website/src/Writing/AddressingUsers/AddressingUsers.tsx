import React, {PureComponent} from 'react';
import {Button} from '@cmds/button';
import changelog from './changelog.md';
import ReactMarkdown from 'react-markdown';
import {Feedback} from '~components/Feedback';
class AddressingUsers extends PureComponent {
    constructor(props) {
        super(props);
    }

    componentDidMount() {
        document.title = 'Addressing users | CMDS Website';
    }

    handleClick = targetId => () => {
        const scrollPos = document.querySelector(targetId).offsetTop;
        const scrollPad = 50;

        window.scrollTo({
            top: scrollPos - scrollPad,
            behavior: 'smooth',
        });
    }

    render() {
        return (
            <div className="c-content">
                <div className="doc-description">
                    <div className="cmds-grid cmds-grid--fluid cmds-grid--v-center cmds-grid--gutter-h">
                        <div className="cmds-grid__item">
                            <h1 className="doc-h1">Addressing users</h1>
                        </div>
                        <div className="cmds-grid__item cmds-grid--split">
                            <Feedback componentName="Addressing-users" />
                        </div>
                    </div>
                    <p>Keep things conversational, as if addressing the user directly (second person).</p>

                    <ul>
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
                    <h2 className="doc-h2" id="user-focused">Focus on what the user can do</h2>
                    <p>
                        When addressing a user, focus on what they can achieve with our product, rather than what our product does for them.
                    </p>


                    <div className="cmds-grid cmds-grid--gutter-h">
                        <span className="cmds-g-visuallyhidden">Examples of correct (“do”) and incorrect (“don’t”) usage.</span>
                        <div className="cmds-grid-6 cmds-grid__item u-flex-column">
                            <span className="cmds-g-visuallyhidden">Do:</span>
                            <div className="c-usage-guide cmds-spacing--inner-x-large">
                                <div className="u-flex-grow">
                                    <p>Create amazing things with our email builder.</p>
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
                            <div className="c-usage-guide cmds-spacing--inner-x-large">
                                <div className="u-flex-grow">
                                    <p>Our email builder lets you create amazing things.</p>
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

                    <h2 className="doc-h2" id="no-user-shame">No user shame</h2>
                    <p>Don&rsquo;t bully a user into a choice, or make them feel that their choice is wrong.</p>

                    <div className="cmds-grid cmds-grid--gutter-h">
                        <span className="cmds-g-visuallyhidden">Examples of correct (“do”) and incorrect (“don’t”) usage.</span>
                        <div className="cmds-grid-6 cmds-grid__item u-flex-column">
                            <span className="cmds-g-visuallyhidden">Do:</span>
                            <div className="c-usage-guide c-usage-guide--dialog u-remove-vertical-spacing cmds-spacing--inner-x-large">
                                <Button>Sign up</Button>
                                <p>Skip</p>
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
                            <div className="c-usage-guide c-usage-guide--dialog u-remove-vertical-spacing cmds-spacing--inner-x-large">
                                <Button>Sign up</Button>
                                <p>Nope, I don&rsquo;t wanna be cool</p>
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

                    <h2 className="doc-h2" id="you-your">You and your</h2>
                    <p>Use these wherever appropriate, as if talking directly to the user.</p>

                    <p>Even if someone technically doesn&rsquo;t own, or didn&rsquo;t create something, still use &ldquo;your&rdquo;.</p>


                    <div className="cmds-grid cmds-grid--gutter-h">
                        <span className="cmds-g-visuallyhidden">Examples of correct (“do”) and incorrect (“don’t”) usage.</span>
                        <div className="cmds-grid-6 cmds-grid__item u-flex-column">
                            <span className="cmds-g-visuallyhidden">Do:</span>
                            <div className="c-usage-guide cmds-spacing--inner-x-large">
                                <div className="u-flex-grow">
                                    <p>Copy your templates to another account.</p>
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
                            <div className="c-usage-guide cmds-spacing--inner-x-large">
                                <div className="u-flex-grow">
                                    <p>Copy the templates to another account.</p>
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

                    <h2 className="doc-h2" id="i-me-my">I, me, and my</h2>
                    <p>Only use these when you need to write from the user&rsquo;s point of view. For example:</p>

                    <ul>
                        <li>I agree with the terms and conditions</li>
                        <li>Remind me tomorrow</li>
                        <li>Change my location</li>
                    </ul>

                    <hr />

                    <h2 className="doc-h2" id="cm-features">Referring to Campaign Monitor and its features</h2>
                    <p>
                        Avoid the word &lsquo;we&rsquo; &mdash; focus on what a user can do with Campaign Monitor,
                        rather than what we&rsquo;re doing for them.
                    </p>

                    <div className="cmds-grid cmds-grid--gutter-h">
                        <span className="cmds-g-visuallyhidden">Examples of correct (“do”) and incorrect (“don’t”) usage.</span>
                        <div className="cmds-grid-6 cmds-grid__item u-flex-column">
                            <span className="cmds-g-visuallyhidden">Do:</span>
                            <div className="c-usage-guide cmds-spacing--inner-x-large">
                                <div className="u-flex-grow">
                                    <p>Try these great new templates for your email campaigns.</p>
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
                            <div className="c-usage-guide cmds-spacing--inner-x-large">
                                <div className="u-flex-grow">
                                    <p>We&rsquo;ve made these great new templates, just for you!</p>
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

                    <p>An exception is if we&rsquo;re personally involved in a process.</p>

                    <div className="cmds-grid cmds-grid--gutter-h">
                        <span className="cmds-g-visuallyhidden">Example of correct (“do”) usage.</span>
                        <div className="cmds-grid-12 cmds-grid__item">
                            <span className="cmds-g-visuallyhidden">Do:</span>
                            <div className="c-usage-guide cmds-spacing--inner-x-large">
                                <div className="u-flex-grow">
                                    <p>Thanks! We&rsquo;ll review your approval information and respond within a few days.</p>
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
                    </div>

                    <p>Products are capitalized, but features are not.</p>

                    <div className="cmds-grid cmds-grid--gutter-h">
                        <span className="cmds-g-visuallyhidden">Examples of correct (“do”) and incorrect (“don’t”) usage.</span>
                        <div className="cmds-grid-6 cmds-grid__item u-flex-column">
                            <span className="cmds-g-visuallyhidden">Do:</span>
                            <div className="c-usage-guide cmds-spacing--inner-x-large">
                                <div className="u-flex-grow">
                                    <p>Campaign Monitor&rsquo;s email builder.</p>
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
                            <div className="c-usage-guide cmds-spacing--inner-x-large">
                                <div className="u-flex-grow">
                                    <p>Campaign Monitor&rsquo;s Email Builder.</p>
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

export default AddressingUsers;
