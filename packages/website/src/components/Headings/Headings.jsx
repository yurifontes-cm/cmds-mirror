import React, {PureComponent} from 'react';
import {Feedback} from '~components/Feedback';
import {CodeBlock} from '../CodeBlock';

class Headings extends PureComponent {
    render() {
        return (
            <div className="doc-o-content">
                <div className="doc-o-container c-section--description">
                    <div className="cmds-grid cmds-grid--fluid cmds-grid--v-center cmds-grid--gutter-h">
                        <div className="cmds-grid__item">
                            <h1 className="doc-h1">Headings</h1>
                        </div>
                        <div className="cmds-grid__item cmds-grid--split">
                            <Feedback componentName="Headings" />
                        </div>
                    </div>
                    <h2 className="doc-h2">Heading elements</h2>
                    <p>
                        When using headings, the elements <code>h1</code> through to <code>h6</code> should be used and correctly
                        represent hierarchy.
                    </p>
                    <p>
                        There should only be one <code>h1</code> on a page – the title of the page. <code>h2</code> should be used for the
                        first subheading level, <code>h3</code> for the second subheading level, and so on.
                    </p>
                </div>
                <div className="doc-o-container c-section--description">
                    <h2 className="doc-h2">Heading classes</h2>
                    <p>
                        Heading classes should only be used if the default appearance of the correct heading element is not desired.
                    </p>
                    <h3 className="doc-h3">Usage</h3>
                    <p>
                        Use the class on the heading element that requires modification.
                    </p>
                    <CodeBlock>
                        {`<h2 class="cmds-heading-title">Coffee queue</h2>`}
                    </CodeBlock>
                </div>
                <div className="doc-o-container">
                    <h3 className="doc-h3">Examples</h3>
                </div>
                <div className="doc-o-container doc-o-container--wider doc-c-zebra">
                    <div className="doc-c-samplebox">
                        <h3 className="doc-c-samplebox_example cmds-heading-headline">
                            Headline
                        </h3>
                        <div>
                            <div className="doc-c-subtitle">
                                <div className="doc-c-subtitle__heading">CSS Class:</div>
                                <div className="doc-c-subtitle__value">.cmds-heading-headline</div>
                            </div>
                            <div className="doc-c-subtitle">
                                <div className="doc-c-subtitle__heading">Font size:</div>
                                <div className="doc-c-subtitle__value">$cmds-g-font-size-x-large</div>
                            </div>
                            <div className="doc-c-subtitle">
                                <div className="doc-c-subtitle__heading">Font weight:</div>
                                <div className="doc-c-subtitle__value">$cmds-g-font-weight-bold</div>
                            </div>
                            <div className="doc-c-subtitle">
                                <div className="doc-c-subtitle__heading">Color:</div>
                                <div className="doc-c-subtitle__value">$cmds-g-color-text</div>
                            </div>
                        </div>
                    </div>
                    <div className="doc-c-samplebox">
                        <h3 className="doc-c-samplebox_example cmds-heading-headline--large">
                            Headline Large
                        </h3>
                        <div>
                            <div className="doc-c-subtitle">
                                <div className="doc-c-subtitle__heading">CSS Class:</div>
                                <div className="doc-c-subtitle__value">.cmds-heading-headline--large</div>
                            </div>
                            <div className="doc-c-subtitle">
                                <div className="doc-c-subtitle__heading">Font size:</div>
                                <div className="doc-c-subtitle__value">$cmds-g-font-size-2x-large</div>
                            </div>
                            <div className="doc-c-subtitle">
                                <div className="doc-c-subtitle__heading">Font weight:</div>
                                <div className="doc-c-subtitle__value"><em>inherit</em></div>
                            </div>
                        </div>
                    </div>
                    <div className="doc-c-samplebox">
                        <h3 className="doc-c-samplebox_example cmds-heading-title">
                            Title
                        </h3>
                        <div>
                            <div className="doc-c-subtitle">
                                <div className="doc-c-subtitle__heading">CSS Class:</div>
                                <div className="doc-c-subtitle__value">.cmds-heading-title</div>
                            </div>
                            <div className="doc-c-subtitle">
                                <div className="doc-c-subtitle__heading">Font size:</div>
                                <div className="doc-c-subtitle__value">$cmds-g-font-size-large</div>
                            </div>
                            <div className="doc-c-subtitle">
                                <div className="doc-c-subtitle__heading">Font weight:</div>
                                <div className="doc-c-subtitle__value"><em>inherit</em></div>
                            </div>
                        </div>
                    </div>
                    <div className="doc-c-samplebox">
                        <h3 className="doc-c-samplebox_example cmds-heading-sub-title">
                            Subtitle
                        </h3>
                        <div>
                            <div className="doc-c-subtitle">
                                <div className="doc-c-subtitle__heading">CSS Class:</div>
                                <div className="doc-c-subtitle__value">.cmds-heading-sub-title</div>
                            </div>
                            <div className="doc-c-subtitle">
                                <div className="doc-c-subtitle__heading">Font size:</div>
                                <div className="doc-c-subtitle__value"><em>inherit</em></div>
                            </div>
                            <div className="doc-c-subtitle">
                                <div className="doc-c-subtitle__heading">Font weight:</div>
                                <div className="doc-c-subtitle__value">$cmds-g-font-weight-bold</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }
}

export {Headings};
