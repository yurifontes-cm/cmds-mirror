import React, {PureComponent} from 'react';
import changelog from './changelog.md';
import ReactMarkdown from 'react-markdown';
import {Banner} from '@cmds/banner';
import {Feedback} from '~components/Feedback';
class Errors extends PureComponent {
    constructor(props) {
        super(props);
    }

    componentDidMount() {
        document.title = 'Errors | CMDS Website';
    }

    render() {
        return (
            <div className="c-content">
                <div className="doc-description">
                    <div className="cmds-grid cmds-grid--fluid cmds-grid--v-center cmds-grid--gutter-h">
                        <div className="cmds-grid__item">
                            <h1 className="doc-h1">Errors</h1>
                        </div>
                        <div className="cmds-grid__item cmds-grid--split">
                            <Feedback componentName="Errors" />
                        </div>
                    </div>
                    <p>
                        How we handle errors defines our personality as a company. Here more than anywhere, it&rsquo;s important to be human
                        and understanding, while not insulting the reader&rsquo;s intelligence. Depending on the severity of the error,
                        sometimes the copy will need to reassure the reader as well.
                    </p>

                    <p>
                        Most importantly, <strong>be honest</strong>. Things break on the internet, and the more up front we are, the better
                        our reputation will be with customers. If we&rsquo;re trying to hide why something broke, we&rsquo;ve built the
                        feature incorrectly.
                    </p>

                    <Banner appearance="info"
                        className="cmds-spacing--outer-3x-large cmds-spacing--inner-large cmds-spacing--auto-large">
                        Red text or a red background worries people. For long sentences, they see the color and often don&rsquo;t read the
                        content. If you have to use red, use it sparingly.
                    </Banner>

                    <hr />

                    <h2 className="doc-h2" id="specific">Be specific, be sincere</h2>
                    <p>
                        Non-specific, or &ldquo;humorous&rdquo; error messages can quickly become infuriating, especially after seeing them
                        multiple times.
                    </p>

                    <div className="cmds-grid cmds-grid--gutter-h cmds-spacing--outer-large">
                        <span className="cmds-g-visuallyhidden">Examples of correct (“do”) and incorrect (“don’t”) usage.</span>
                        <div className="cmds-grid-6 cmds-grid__item u-flex-column">
                            <span className="cmds-g-visuallyhidden">Do:</span>
                            <div className="c-usage-guide cmds-spacing--inner-x-large u-flex-grow">
                                <div>
                                    <h3>Sorry, we couldn&rsquo;t contact our servers</h3>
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
                                    <h3>Something broke!</h3>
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

                    <h2 className="doc-h2" id="actionable">Give the reader something to do</h2>
                    <p>
                        If a reader can possibly resolve an issue themselves, give them the agency to do so. If not, show respect for their
                        time and let them know we&rsquo;re aware of the problem.
                    </p>

                    <div className="cmds-grid cmds-grid--gutter-h cmds-spacing--outer-large">
                        <span className="cmds-g-visuallyhidden">Examples of correct (“do”) and incorrect (“don’t”) usage.</span>
                        <div className="cmds-grid-6 cmds-grid__item u-flex-column">
                            <span className="cmds-g-visuallyhidden">Do:</span>
                            <div className="c-usage-guide cmds-spacing--inner-x-large u-flex-grow">
                                <div>
                                    <h3>Sorry, we couldn&rsquo;t contact our servers</h3>
                                    <p>
                                        Our transactional service is busy, and hasn&rsquo;t responded quickly enough. Wait a few moments,
                                        then try to <a href="#/errors">send your message again</a>.
                                    </p>
                                    <p>
                                        If you&rsquo;re still having trouble, check our{' '}
                                        <a href="https://status.campaignmonitor.com">status page</a> for known issues, or{' '}
                                        <a href="https://help.campaignmonitor.com/contact">contact support</a>.
                                    </p>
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
                                    <h3>Sorry, we couldn&rsquo;t contact our servers</h3>
                                    <p>They&rsquo;ll be back in a few minutes.</p>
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

                    <h2 className="doc-h2" id="precise">Don&rsquo;t be too technical, but don&rsquo;t insult their intelligence</h2>
                    <p>
                        There&rsquo;s no point getting down to the nitty gritty of how our system is architected &mdash; leave that for
                        logs. But non-specific, or intentionally obscure error messages only lead to frustration. Give users the information
                        they need not only to understand, but to be able to troubleshoot, or feel useful.
                    </p>

                    <div className="cmds-grid cmds-grid--gutter-h cmds-spacing--outer-large">
                        <span className="cmds-g-visuallyhidden">Examples of correct (“do”) and incorrect (“don’t”) usage.</span>
                        <div className="cmds-grid-6 cmds-grid__item u-flex-column">
                            <span className="cmds-g-visuallyhidden">Do:</span>
                            <div className="c-usage-guide cmds-spacing--inner-x-large u-flex-grow">
                                <div>
                                    <h3>Sorry, we couldn&rsquo;t contact our servers</h3>
                                    <p>Our engineers have been notified and are working on the problem.</p>
                                    <p>
                                        Keep an eye on our <a href="https://status.campaignmonitor.com">status page</a> for the latest updates.
                                    </p>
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
                                    <h3>Latency exceeded 1800ms</h3>
                                    <p>AWS cluster east has timed out [Err: AE32-436].</p>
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
                        id="changelog">
                        Changelog
                    </h2>
                    <div className="c-changelog">
                        <ReactMarkdown className="c-changelog__content"
                            source={changelog} />
                    </div>
                </div>
            </div>
        );
    }
}

export {Errors};
