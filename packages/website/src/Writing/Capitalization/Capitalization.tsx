import React, {PureComponent} from 'react';
import changelog from './changelog.md';
import ReactMarkdown from 'react-markdown';
import {Banner} from '@cmds/banner';
import {Button} from '@cmds/button';
import {Spacing} from '@cmds/spacing';
import {Feedback} from '~components/Feedback';

class Capitalization extends PureComponent {
    constructor(props) {
        super(props);
    }

    componentDidMount() {
        document.title = 'Capitalization | CMDS Website';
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
                            <h1 className="doc-h1">Capitalization</h1>
                        </div>
                        <div className="cmds-grid__item cmds-grid--split">
                            <Feedback componentName="Capitalization" />
                        </div>
                    </div>
                    <p>
                        Use sentence case everywhere, including headings, buttons, navigation, menu items and regular copy.
                        This includes features found within Campaign Monitor. When in doubt, don&rsquo;t capitalize.
                    </p>

                    <p>There are only a few situations where sentence case isn&rsquo;t used:</p>

                    <ul>
                        <li><Button appearance="link"
                            onClick={this.handleClick('#positions')}>Positions and departments</Button></li>
                        <li><a href="/#/brands-companies-products">Brands, companies, and products</a></li>
                        <li>
                            The title for a piece of work. For this, you should use title case.
                            For example, &ldquo;The Wind in the Willows&rdquo;, or &ldquo;Don&rsquo;t
                            Be a Menace to South Central While Drinking Your Juice in the Hood&rdquo;.
                        </li>
                    </ul>

                    <Spacing below="medium">
                        <Banner appearance="info"
                            className="cmds-spacing--outer-3x-large cmds-spacing--inner-large">
                            Certain UI elements may use all caps for the sake of readability.
                            This is controlled by the CMDS element style, and copy should still be written in sentence case.
                        </Banner>
                    </Spacing>

                    <div className="cmds-grid cmds-grid--gutter-h cmds-spacing--outer-large">
                        <span className="cmds-g-visuallyhidden">Examples of correct (“do”) and incorrect (“don’t”) usage.</span>
                        <div className="cmds-grid-6 cmds-grid__item u-flex-column">
                            <span className="cmds-g-visuallyhidden">Do:</span>
                            <div className="c-usage-guide cmds-spacing--inner-x-large">
                                <div className="u-flex-grow">
                                    <h3 className="margin-padding-reset">Import subscribers</h3>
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
                                    <h3 className="margin-padding-reset">Import <span className="c-highlight-error">S</span>ubscribers</h3>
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

                    <div className="cmds-grid cmds-grid--gutter-h cmds-spacing--outer-large">
                        <span className="cmds-g-visuallyhidden">Examples of correct (“do”) and incorrect (“don’t”) usage.</span>
                        <div className="cmds-grid-6 cmds-grid__item u-flex-column">
                            <span className="cmds-g-visuallyhidden">Do:</span>
                            <div className="c-usage-guide cmds-spacing--inner-x-large">
                                <div className="u-flex-grow">
                                    <Button>Create journey</Button>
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
                                    <Button>Create&nbsp;<span className="c-highlight-error">J</span>ourney</Button>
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

                    <div className="cmds-grid cmds-grid--gutter-h cmds-spacing--outer-large">
                        <span className="cmds-g-visuallyhidden">Examples of correct (“do”) and incorrect (“don’t”) usage.</span>
                        <div className="cmds-grid-6 cmds-grid__item u-flex-column">
                            <span className="cmds-g-visuallyhidden">Do:</span>
                            <div className="c-usage-guide cmds-spacing--inner-x-large">
                                <div className="u-flex-grow">
                                    <p>Open the email builder.</p>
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
                                    <p>
                                        Open the <span className="c-highlight-error">E</span>mail
                                        <span className="c-highlight-error">B</span>uilder.
                                    </p>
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

                    <h2 className="doc-h2" id="positions">Positions and departments</h2>
                    <p>
                        Positions and departments are spelled in title case.
                        If you need to add the word &ldquo;team&rdquo; or &ldquo;department&rdquo;, they are spelled lower case.
                    </p>

                    <div className="cmds-grid cmds-grid--gutter-h cmds-spacing--outer-large">
                        <span className="cmds-g-visuallyhidden">Examples of correct (“do”) and incorrect (“don’t”) usage.</span>
                        <div className="cmds-grid-6 cmds-grid__item u-flex-column">
                            <span className="cmds-g-visuallyhidden">Do:</span>
                            <div className="c-usage-guide cmds-spacing--inner-x-large">
                                <div className="u-flex-grow">
                                    <p>The Full Stack Developer is part of the Engineering team.</p>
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
                                    <p>The full stack developer is part of the Engineering Team.</p>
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

export {Capitalization};
