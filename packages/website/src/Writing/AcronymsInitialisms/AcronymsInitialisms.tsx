import React, {PureComponent} from 'react';
import changelog from './changelog.md';
import ReactMarkdown from 'react-markdown';
import {Feedback} from '~components/Feedback';

class AcronymsInitialisms extends PureComponent {

    componentDidMount() {
        document.title = 'Acronyms and initialisms | CMDS Website';
    }

    render() {
        return (
            <div className="c-content">
                <div className="doc-description">
                    <div className="cmds-grid cmds-grid--fluid cmds-grid--v-center cmds-grid--gutter-h">
                        <div className="cmds-grid__item">
                            <h1 className="doc-h1">Acronyms and initialisms</h1>
                        </div>
                        <div className="cmds-grid__item cmds-grid--split">
                            <Feedback componentName="Acronyms" />
                        </div>
                    </div>
                    <p>Acryonyms and initalisms are in all caps, with no periods.</p>

                    <div className="cmds-grid cmds-grid--gutter-h">
                        <span className="cmds-g-visuallyhidden">Examples of correct (“do”) and incorrect (“don’t”) usage.</span>
                        <div className="cmds-grid-6 cmds-grid__item u-flex-column">
                            <span className="cmds-g-visuallyhidden">Do:</span>
                            <div className="c-usage-guide cmds-spacing--inner-x-large u-flex-grow">
                                <p>Campaign Monitor is an ESP.</p>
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
                                <p>Campaign Monitor is an E.S.P.</p>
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

                    <p>
                        If the acronym or initialism begins with a vowel, whether you prefix it with <em>a</em> or <em>an</em> depends on pronunciation.
                    </p>

                    <ul>
                        <li>An ESP</li>
                        <li>An IP</li>
                        <li>A URL</li>
                    </ul>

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

export default AcronymsInitialisms;
