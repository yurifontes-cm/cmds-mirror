import React, {PureComponent} from 'react';
import changelog from './changelog.md';
import ReactMarkdown from 'react-markdown';
import '../../DoDont.scss';

class BrandsCompaniesProducts extends PureComponent {
    constructor(props) {
        super(props);
    }

    render() {
        return (
            <div className="doc-o-content">
                <div className="doc-o-container c-section--description">
                    <h1 className="doc-h1">Brands, companies, and products</h1>
                    <p>Companies are singular, not plural. Refer to a company as &ldquo;it&rdquo;, not &ldquo;they&rdquo;. Likewise, use &ldquo;has&rdquo; and not &ldquo;have&rdquo;.</p>

                    <div className="do-dont">
                        <div className="do">
                            <div className="do-dont-content">
                                <p>Google has released a new algorithm today. It claims it&rsquo;s the fastest yet.</p>
                            </div>
                        </div>
                        <div className="dont">
                            <div className="do-dont-content">
                                <p>Google have released a new algorithm today. They claim it&rsquo;s the fastest yet.</p>
                            </div>
                        </div>
                    </div>
                    
                    <hr />
                    
                    <h2 id="spelling-capitalization">Spelling and capitalization</h2>
                    <p>Try to spell the company name as the company itself spells it. There are exceptions when the company uses:</p>
                        
                    <ul className="doc-margin-paragraph">
                        <li>All caps and isn&rsquo;t an acronym/initalism.</li>
                        <li>Punctuation that causes comprehension problems.</li>
                        <li>Spelling or punctuation that disrupts the flow of the sentence.</li>
                    </ul>

                    <p>Do not use trademark (&trade;) or registered trademark (&reg;) symbols next to brands.</p>

                    <div className="do-dont">
                        <div className="do">
                            <div className="do-dont-content">
                                <p>Apple iPhone, Google Authenticator.</p>
                            </div>
                        </div>
                        <div className="dont">
                            <div className="do-dont-content">
                                <p>Apple Iphone, google authenticator.</p>
                            </div>
                        </div>
                    </div>

                    <div className="do-dont">
                        <div className="do">
                            <div className="do-dont-content">
                                <p>Yahoo, Gigabyte, NERV.</p>
                            </div>
                        </div>
                        <div className="dont">
                            <div className="do-dont-content">
                                <p>Yahoo!, GIGABYTE, N.E.R.V.</p>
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

export {BrandsCompaniesProducts};
