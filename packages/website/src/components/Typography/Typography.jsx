import React, {PureComponent} from 'react';
import {Feedback} from '~components/Feedback';
import {CodeBlock} from '../CodeBlock';
import './Typography.scss';

const cmdsFontStack = '$cmds-g-font-family: \'Helvetica Neue\', sans-serif;';

class Typography extends PureComponent {
    constructor(props) {
        super(props);

        this.state = {
            fontSize: [
                {
                    size: 72,
                    token: '7x-large',
                },
                {
                    size: 56,
                    token: '6x-large',
                },
                {
                    size: 48,
                    token: '5x-large',
                },
                {
                    size: 40,
                    token: '4x-large',
                },
                {
                    size: 32,
                    token: '3x-large',
                },
                {
                    size: 28,
                    token: '2x-large',
                },
                {
                    size: 24,
                    token: 'x-large',
                },
                {
                    size: 18,
                    token: 'large',
                },
                {
                    size: 16,
                },
                {
                    size: 14,
                    token: 'small',
                },
                {
                    size: 13,
                    token: 'x-small',
                },
                {
                    size: 12,
                    token: '2x-small',
                },
            ],
        };
    }

    render() {
        return (
            <div className="doc-o-content">
                <div className="doc-o-container">
                    <h1 className="doc-h1">Typography</h1>
                    <p>
                        The number scale works like lower numbers represent lighter shades of the colour,
                        with the higher numbers representing the darker shades.
                    </p>
                </div>

                <div className="doc-o-container">
                    <h2 className="doc-h2">Font stacks</h2>
                    <CodeBlock>{cmdsFontStack}</CodeBlock>
                </div>

                <div>
                    <div className="doc-o-container">
                        <h2 className="doc-h2">Font sizes</h2>
                    </div>
                    <div className="doc-o-container doc-o-container--wider doc-c-zebra">
                        {this.state.fontSize.map(font => (
                            <div className="doc-c-samplebox">
                                <h3 className={`doc-c-samplebox_example c-font__size-${font.token}`}>
                                    Text size {font.token || <span>base</span>}
                                </h3>
                                <div>
                                    <div className="doc-c-subtitle">
                                        <div className="doc-c-subtitle__heading">Font size:</div>
                                        <div className="doc-c-subtitle__value">{font.size}px</div>
                                    </div>
                                    <div className="doc-c-subtitle">
                                        <div className="doc-c-subtitle__heading">SASS token:</div>
                                        <div className="doc-c-subtitle__value">
                                            $cmds-g-font-size{font.token && <span>-{font.token}</span>}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div>
                    <div className="doc-o-container">
                        <h2 className="doc-h2">Font weights</h2>
                    </div>
                    <div className="doc-o-container doc-o-container--wider doc-c-zebra">
                        <div className="doc-c-samplebox">
                            <h3 className="doc-c-samplebox_example c-font__weight-300">
                                Font weight 300
                            </h3>
                            <div>
                                <div className="doc-c-subtitle">
                                    <div className="doc-c-subtitle__heading">Font weight:</div>
                                    <div className="doc-c-subtitle__value">300</div>
                                </div>
                                <div className="doc-c-subtitle">
                                    <div className="doc-c-subtitle__heading">SASS token:</div>
                                    <div className="doc-c-subtitle__value">$cmds-g-font-weight-light</div>
                                </div>
                            </div>
                        </div>
                        <div className="doc-c-samplebox">
                            <h3 className="doc-c-samplebox_example c-font__weight-400">
                                Font weight 400
                            </h3>
                            <div>
                                <div className="doc-c-subtitle">
                                    <div className="doc-c-subtitle__heading">Font weight:</div>
                                    <div className="doc-c-subtitle__value">400</div>
                                </div>
                                <div className="doc-c-subtitle">
                                    <div className="doc-c-subtitle__heading">SASS token:</div>
                                    <div className="doc-c-subtitle__value">$cmds-g-font-weight-normal</div>
                                </div>
                            </div>
                        </div>
                        <div className="doc-c-samplebox">
                            <h3 className="doc-c-samplebox_example c-font__weight-500">
                                Font weight 500
                            </h3>
                            <div>
                                <div className="doc-c-subtitle">
                                    <div className="doc-c-subtitle__heading">Font weight:</div>
                                    <div className="doc-c-subtitle__value">500</div>
                                </div>
                                <div className="doc-c-subtitle">
                                    <div className="doc-c-subtitle__heading">SASS token:</div>
                                    <div className="doc-c-subtitle__value">$cmds-g-font-weight-semi-bold</div>
                                </div>
                            </div>
                        </div>
                        <div className="doc-c-samplebox">
                            <h3 className="doc-c-samplebox_example c-font__weight-700">
                                Font weight 700
                            </h3>
                            <div>
                                <div className="doc-c-subtitle">
                                    <div className="doc-c-subtitle__heading">Font weight:</div>
                                    <div className="doc-c-subtitle__value">700</div>
                                </div>
                                <div className="doc-c-subtitle">
                                    <div className="doc-c-subtitle__heading">SASS token:</div>
                                    <div className="doc-c-subtitle__value">$cmds-g-font-weight-bold</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="doc-o-container">
                    <h2 className="doc-h2">Leading</h2>
                    <CodeBlock>line-height: 1.5;</CodeBlock>
                </div>

                <div className="cmds-spacing--outer-4x-large">
                    <div className="doc-o-container">
                        <h2 className="doc-h2">Headings</h2>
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
                    <div className="doc-o-container doc-o-container--wider cmds-spacing--outer-4x-large">
                        <Feedback componentName="Typography" />
                    </div>
                </div>

            </div>
        );
    }
}

export {Typography};
