import React, {PureComponent} from 'react';
import changelog from './changelog.md';
import ReactMarkdown from 'react-markdown';
import '../../DoDont.scss';

class FileExtensions extends PureComponent {
    constructor(props) {
        super(props);
    }

    render() {
        return (
            <div className="doc-o-content">
                <div className="doc-o-container c-section--description">
                    <h1 className="doc-h1">File extensions</h1>
                    <p>File extensions are in all caps, with no periods.</p>

                    <section className="audit">
                        <div className="do-dont">
                            <div className="do">
                                <div className="do-dont-content">
                                    <p>GIF, PNG, XLS, CSV.</p>
                                </div>
                            </div>
                            <div className="dont">
                                <div className="do-dont-content">
                                    <p>.gif, png, Xls, C.S.V.</p>
                                </div>
                            </div>
                        </div>
                    </section>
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
