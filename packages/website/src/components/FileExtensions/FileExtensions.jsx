import React, {PureComponent} from 'react';
import changelog from './changelog.md';
import ReactMarkdown from 'react-markdown';
import {Feedback} from '~components/Feedback';
class FileExtensions extends PureComponent {
    constructor(props) {
        super(props);
    }

    render() {
        return (
            <div className="doc-o-content">
                <div className="doc-o-container c-section--description">
                    <div className="cmds-grid cmds-grid--fluid cmds-grid--v-center cmds-grid--gutter-h">
                        <div className="cmds-grid__item">
                            <h1 className="doc-h1">File extensions</h1>
                        </div>
                        <div className="cmds-grid__item cmds-grid--split">
                            <Feedback componentName="File-extensions" />
                        </div>
                    </div>
                    <p>File extensions are in all caps, with no periods.</p>

                    <div className="cmds-grid cmds-grid--gutter-h cmds-spacing--outer-large">
                        <span className="cmds-g-visuallyhidden">Examples of correct (“do”) and incorrect (“don’t”) usage.</span>
                        <div className="cmds-grid-6 cmds-grid__item u-flex-column">
                            <span className="cmds-g-visuallyhidden">Do:</span>
                            <div className="c-usage-guide cmds-spacing--inner-x-large u-flex-grow">
                                <div>
                                    <p>GIF, PNG, XLS, CSV.</p>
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
                                    <p>.gif, png, Xls, C.S.V.</p>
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

export {FileExtensions};
