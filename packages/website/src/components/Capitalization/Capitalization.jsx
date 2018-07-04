import React, {PureComponent} from 'react';
import changelog from './changelog.md';
import ReactMarkdown from 'react-markdown';
import {Banner} from '@cmds/banner';
import {Button} from '@cmds/button';
import '../../DoDont.scss';

class Capitalization extends PureComponent {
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
                    <h1 className="doc-h1">Capitalization</h1>
                    <p>Use sentence case everywhere, including headings, buttons, navigation, menu items and regular copy. This includes features found within Campaign Monitor. When in doubt, don&rsquo;t capitalize.</p>

                    <p>There are only a few situations where sentence case isn&rsquo;t used:</p>

                    <ul className="doc-margin-paragraph">
                        <li><Button appearance="link"
                            onClick={this.handleClick('#positions')}>Positions and departments</Button></li>
                        <li><a href="/#/brands-companies-products">Brands, companies, and products</a></li>
                        <li>The title for a piece of work. For this, you should use title case. For example, &ldquo;The Wind in the Willows&rdquo;, or &ldquo;Don&rsquo;t Be a Menace to South Central While Drinking Your Juice in the Hood&rdquo;.</li>
                    </ul>

                    <Banner appearance="info"
                        className="cmds-spacing--outer-3x-large cmds-spacing--auto-large">
                        <p>Certain UI elements may use all caps for the sake of readability. This is controlled by the CMDS element style, and copy should still be written in sentence case.</p>
                    </Banner>

                    <div className="do-dont">
                        <div className="do">
                            <div className="do-dont-content">
                                <h3 className="margin-padding-reset">Import subscribers</h3>
                            </div>
                        </div>
                        <div className="dont">
                            <div className="do-dont-content">
                                <h3 className="margin-padding-reset">Import <span className="red-validate">S</span>ubscribers</h3>
                            </div>
                        </div>
                    </div>

                    <div className="do-dont">
                        <div className="do">
                            <div className="do-dont-content">
                                <Button>Create journey</Button>
                            </div>
                        </div>
                        <div className="dont">
                            <div className="do-dont-content">
                                <Button>Create&nbsp;<span className="red-validate">J</span>ourney</Button>
                            </div>
                        </div>
                    </div>

                    <div className="do-dont">
                        <div className="do">
                            <div className="do-dont-content">
                                <p>Open the email builder.</p>
                            </div>
                        </div>
                        <div className="dont">
                            <div className="do-dont-content">
                                <p>Open the <span className="red-validate">E</span>mail <span className="red-validate">B</span>uilder.</p>
                            </div>
                        </div>
                    </div>

                    <hr />

                    <h2 id="positions">Positions and departments</h2>
                    <p>Positions and departments are spelled in title case. If you need to add the word &ldquo;team&rdquo; or &ldquo;department&rdquo;, they are spelled lower case.</p>

                    <div className="do-dont">
                        <div className="do">
                            <div className="do-dont-content">
                                <p>The Full Stack Developer is part of the Engineering team.</p>
                            </div>
                        </div>
                        <div className="dont">
                            <div className="do-dont-content">
                                <p>The full stack developer is part of the Engineering Team.</p>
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

export {Capitalization};
