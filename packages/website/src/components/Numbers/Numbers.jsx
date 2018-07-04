import React, {PureComponent} from 'react';
import changelog from './changelog.md';
import ReactMarkdown from 'react-markdown';
import '../../DoDont.scss';

class Numbers extends PureComponent {
    constructor(props) {
        super(props);
    }

    render() {
        return (
            <div className="doc-o-content">
                <div className="doc-o-container c-section--description">
                    <h1 className="doc-h1">Numbers</h1>
                    <p>If you are describing a value that can change, always use numerals instead of words.</p>

                    <div className="do-dont">
                        <div className="do">
                            <div className="do-dont-content">
                                <p>You have 2 unfinished tasks.</p>
                            </div>
                        </div>
                        <div className="dont">
                            <div className="do-dont-content">
                                <p>You have two unfinished tasks.</p>
                            </div>
                        </div>
                    </div>

                    <p>If the value never changes, use words for values below 10.</p>

                    <div className="do-dont">
                        <div className="do">
                            <div className="do-dont-content">
                                <p>There are two steps to complete.</p>
                            </div>
                        </div>
                        <div className="dont">
                            <div className="do-dont-content">
                                <p>There are 2 steps to complete.</p>
                            </div>
                        </div>
                    </div>

                    <p>When using values four digits or longer in length, comma delineate.</p>

                    <ul className="doc-margin-paragraph">
                        <li>200</li>
                        <li>1,567</li>
                        <li>2,523,908</li>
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

export {Numbers};
