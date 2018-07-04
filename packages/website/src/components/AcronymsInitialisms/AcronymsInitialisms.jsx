import React, {PureComponent} from 'react';
import changelog from './changelog.md';
import ReactMarkdown from 'react-markdown';
import '../../DoDont.scss';

class AcronymsInitialisms extends PureComponent {
    constructor(props) {
        super(props);
    }

    render() {
        return (
            <div className="doc-o-content">
                <div className="doc-o-container c-section--description">
                    <h1 className="doc-h1">Acronyms and initialisms</h1>
                    <p>Acryonyms and initalisms are in all caps, with no periods.</p>

                    <div className="do-dont">
                        <div className="do">
                            <div className="do-dont-content">
                                <p>Campaign Monitor is an ESP.</p>
                            </div>
                        </div>
                        <div className="dont">
                            <div className="do-dont-content">
                                <p>Campaign Monitor is an E.S.P.</p>
                            </div>
                        </div>
                    </div>

                    <p>If the acronym or initialism begins with a vowel, whether you prefix it with <em>a</em> or <em>an</em> depends on pronunciation.</p>

                    <ul className="doc-margin-paragraph">
                        <li>An ESP</li>
                        <li>An IP</li>
                        <li>A URL</li>
                    </ul>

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

export {AcronymsInitialisms};
