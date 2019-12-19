import React, {PureComponent} from 'react';
import {Feedback} from '~components/Feedback';
import {Codeblock} from '@cmds/codeblock';
import {Banner} from '@cmds/banner';
import {Button} from '@cmds/button';
import {Spacing} from '@cmds/spacing';
import './Typography.scss';

const cmdsFontStack = '$cmds-g-font-family: \'Helvetica Neue\', sans-serif;';

const cmdsRemFontSize = 'font-size: rem($cmds-g-font-size--x-large);';

class Typography extends PureComponent {
    constructor(props) {
        super(props);

        this.state = {
            fontSize: [
                {
                    size: 42,
                    token: '3x-large',
                },
                {
                    size: 36,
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
                    token: 'base',
                },
                {
                    size: 14,
                    token: 'small',
                },
                {
                    size: 12,
                    token: 'x-small',
                },
            ],
        };
    }

    render() {
        return (
            <div className="c-content">
                <Spacing outsideSize="x-large">
                    <Spacing childrenSize="base">
                        <div className="cmds-grid cmds-grid--fluid cmds-grid--v-center cmds-grid--gutter-h">
                            <div className="cmds-grid__item">
                                <h1 className="doc-h1">Typography</h1>
                            </div>
                            <div className="cmds-grid__item cmds-grid--split">
                                <Feedback componentName="Typography" />
                            </div>
                        </div>
                        <Spacing topSize="large" bottomSize="base">
                            <div style={{display: 'grid', gridGap: '1rem', gridTemplateColumns: '220px 220px 220px'}}>
                                <div style={{border: '1px solid #d2d7df', borderRadius: '3px', background: '#fff', padding: '2rem', textAlign: 'center', width: '220px'}}>
                                    <p style={{fontSize: '5rem'}}>Aa</p>
                                    <p>Helvetica Neue Regular</p>
                                </div>

                                <div style={{border: '1px solid #d2d7df', borderRadius: '3px', background: '#fff', padding: '2rem', textAlign: 'center', width: '220px'}}>
                                    <p style={{fontSize: '5rem', fontWeight: '500'}}>Aa</p>
                                    <p>Helvetica Neue Semi-bold</p>
                                </div>

                                <div style={{border: '1px solid #d2d7df', borderRadius: '3px', background: '#fff', padding: '2rem', textAlign: 'center', width: '220px'}}>
                                    <p style={{fontSize: '5rem', fontWeight: '700'}}>Aa</p>
                                    <p>Helvetica Neue Bold</p>
                                </div>
                            </div>
                        </Spacing>
                        
                        <p className="doc-shortdesc">Typography consists of heading sizes, font sizes, and font weights. Where possible, an existing heading class should be used.</p>
                        
                    </Spacing>
                </Spacing>
                <div className="doc-description">
                    <h2 className="doc-h2">Headings</h2>
                    <p>
                        When using headings, the elements <code>h1</code> through to <code>h6</code> should be used and correctly
                        represent hierarchy.
                    </p>
                    <p>
                        There should only be one <code>h1</code> in a <code>section</code> – the title of the section. <code>h2</code> should be used for the
                        first subheading level, <code>h3</code> for the second subheading level, and so on.
                    </p>
                    <p>
                        Heading classes should only be used if the default appearance of the correct heading element is
                        not desired. Use the class on the heading element that requires modification.
                    </p>
                    <Spacing outsideSize="medium">
                        <Codeblock>
                            {`<h2 class="cmds-title-large">Coffee queue</h2>`}
                        </Codeblock>
                    </Spacing>

                    <Banner
                            appearance="info"
                            heading="This page reflects the new Typography documentation"
                        >
                            <p>
                                <Button
                                    appearance="link"
                                    href="/#/typography-legacy"
                                >Visit legacy Typography documentation</Button>
                            </p>
                        </Banner>
                </div>

                <div className="doc-c-zebra">
                    <div className="doc-c-samplebox">
                        <h3 className="doc-c-samplebox_example cmds-title">
                            Title
                        </h3>
                        <div>
                            <div className="doc-c-subtitle">
                                <div className="doc-c-subtitle__heading">Font size:</div>
                                <div className="doc-c-subtitle__value">24px</div>
                            </div>
                            <div className="doc-c-subtitle">
                                <div className="doc-c-subtitle__heading">Rem function:</div>
                                <div className="doc-c-subtitle__value"><code>rem($cmds-g-font-size--x-large)</code></div>
                            </div>
                            <div className="doc-c-subtitle">
                                <div className="doc-c-subtitle__heading">CSS Class:</div>
                                <div className="doc-c-subtitle__value"><code>.cmds-title</code></div>
                            </div>
                            <div className="doc-c-subtitle">
                                <div className="doc-c-subtitle__heading">Font size variable:</div>
                                <div className="doc-c-subtitle__value"><code>$cmds-g-font-size--x-large</code></div>
                            </div>
                            <div className="doc-c-subtitle">
                                <div className="doc-c-subtitle__heading">Font weight:</div>
                                <div className="doc-c-subtitle__value"><code>$cmds-g-font-weight--medium</code></div>
                            </div>
                            <div className="doc-c-subtitle">
                                <div className="doc-c-subtitle__heading">Color:</div>
                                <div className="doc-c-subtitle__value"><code>$cmds-g-color-almost-black</code></div>
                            </div>
                        </div>
                    </div>
                    <div className="doc-c-samplebox">
                        <h3 className="doc-c-samplebox_example cmds-title--large">
                            Title Large
                        </h3>
                        <div>
                            <div className="doc-c-subtitle">
                                <div className="doc-c-subtitle__heading">Font size:</div>
                                <div className="doc-c-subtitle__value">36px</div>
                            </div>
                            <div className="doc-c-subtitle">
                                <div className="doc-c-subtitle__heading">Rem function:</div>
                                <div className="doc-c-subtitle__value"><code>rem($cmds-g-font-weight--medium)</code></div>
                            </div>
                            <div className="doc-c-subtitle">
                                <div className="doc-c-subtitle__heading">CSS Class:</div>
                                <div className="doc-c-subtitle__value"><code>.cmds-title--large</code></div>
                            </div>
                            <div className="doc-c-subtitle">
                                <div className="doc-c-subtitle__heading">Font size variable:</div>
                                <div className="doc-c-subtitle__value"><code>$cmds-g-font-size--2x-large</code></div>
                            </div>
                            <div className="doc-c-subtitle">
                                <div className="doc-c-subtitle__heading">Font weight:</div>
                                <div className="doc-c-subtitle__value"><code>$cmds-g-font-weight--medium</code></div>
                            </div>
                            <div className="doc-c-subtitle">
                                <div className="doc-c-subtitle__heading">Color:</div>
                                <div className="doc-c-subtitle__value"><code>$cmds-g-color-almost-black</code></div>
                            </div>
                        </div>
                    </div>
                    <div className="doc-c-samplebox">
                        <h3 className="doc-c-samplebox_example cmds-title--x-large">
                            Title Extra Large
                        </h3>
                        <div>
                            <div className="doc-c-subtitle">
                                <div className="doc-c-subtitle__heading">Font size:</div>
                                <div className="doc-c-subtitle__value">42px</div>
                            </div>
                            <div className="doc-c-subtitle">
                                <div className="doc-c-subtitle__heading">Rem function:</div>
                                <div className="doc-c-subtitle__value"><code>rem($cmds-g-font-size--3x-large)</code></div>
                            </div>
                            <div className="doc-c-subtitle">
                                <div className="doc-c-subtitle__heading">CSS Class:</div>
                                <div className="doc-c-subtitle__value"><code>.cmds-title--x-large</code></div>
                            </div>
                            <div className="doc-c-subtitle">
                                <div className="doc-c-subtitle__heading">Font size variable:</div>
                                <div className="doc-c-subtitle__value"><code>$cmds-g-font-size--3x-large</code></div>
                            </div>
                            <div className="doc-c-subtitle">
                                <div className="doc-c-subtitle__heading">Font weight:</div>
                                <div className="doc-c-subtitle__value"><code>$cmds-g-font-weight--medium</code></div>
                            </div>
                            <div className="doc-c-subtitle">
                                <div className="doc-c-subtitle__heading">Color:</div>
                                <div className="doc-c-subtitle__value"><code>$cmds-g-color-almost-black</code></div>
                            </div>
                        </div>
                    </div>
                </div>

                <Spacing childrenSize="base">
                    <h2 className="doc-h2">Font stacks</h2>
                    <Codeblock>{cmdsFontStack}</Codeblock>
                    <h2 className="doc-h2">Font sizes</h2>
                    <p>
                        When copying these variables, make sure you use the <code>rem()</code> function,
                        which will convert the value into <code>rem</code> units:
                    </p>
                    <Spacing outsideSize="medium">
                        <Codeblock>{cmdsRemFontSize}</Codeblock>
                    </Spacing>
                </Spacing>

                <div className="doc-c-zebra">
                    {this.state.fontSize.map(font => (
                        <div className="doc-c-samplebox">
                            <h3 className={`doc-c-samplebox_example cmds-font-size--${font.token}`}>
                                Text size {font.token || <span>base</span>}
                            </h3>
                            <div>
                                <div className="doc-c-subtitle">
                                    <div className="doc-c-subtitle__heading">Font size:</div>
                                    <div className="doc-c-subtitle__value">{font.size}px</div>
                                </div>
                                <div className="doc-c-subtitle">
                                    <div className="doc-c-subtitle__heading">Rem function:</div>
                                    <div className="doc-c-subtitle__value"><code>rem($cmds-g-font-size{font.token && <span>--{font.token}</span>})</code></div>
                                </div>
                                <div className="doc-c-subtitle">
                                    <div className="doc-c-subtitle__heading">CSS Class:</div>
                                    <div className="doc-c-subtitle__value">
                                        <code>.cmds-font-size{font.token && <span>--{font.token}</span>}</code>
                                    </div>
                                </div>
                                <div className="doc-c-subtitle">
                                    <div className="doc-c-subtitle__heading">SASS token:</div>
                                    <div className="doc-c-subtitle__value">
                                        <code>$cmds-g-font-size{font.token && <span>--{font.token}</span>}</code>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <h2 className="doc-h2">Font weights</h2>
                <div className="doc-c-zebra">
                    <div className="doc-c-samplebox">
                        <h3 className="doc-c-samplebox_example cmds-font-weight--normal">
                            Font weight 400
                        </h3>
                        <div>
                            <div className="doc-c-subtitle">
                                <div className="doc-c-subtitle__heading">Font weight:</div>
                                <div className="doc-c-subtitle__value">400</div>
                            </div>
                            <div className="doc-c-subtitle">
                                <div className="doc-c-subtitle__heading">CSS Class:</div>
                                <div className="doc-c-subtitle__value"><code>.cmds-font-weight--normal</code></div>
                            </div>
                            <div className="doc-c-subtitle">
                                <div className="doc-c-subtitle__heading">SASS token:</div>
                                <div className="doc-c-subtitle__value"><code>$cmds-g-font-weight--normal</code></div>
                            </div>
                        </div>
                    </div>
                    <div className="doc-c-samplebox">
                        <h3 className="doc-c-samplebox_example cmds-font-weight--medium">
                            Font weight 500
                        </h3>
                        <div>
                            <div className="doc-c-subtitle">
                                <div className="doc-c-subtitle__heading">Font weight:</div>
                                <div className="doc-c-subtitle__value"><code>500</code></div>
                            </div>
                            <div className="doc-c-subtitle">
                                <div className="doc-c-subtitle__heading">CSS Class:</div>
                                <div className="doc-c-subtitle__value"><code>.cmds-font-weight--medium</code></div>
                            </div>
                            <div className="doc-c-subtitle">
                                <div className="doc-c-subtitle__heading">SASS token:</div>
                                <div className="doc-c-subtitle__value"><code>$cmds-g-font-weight--medium</code></div>
                            </div>
                        </div>
                    </div>
                </div>

                <h2 className="doc-h2">Leading</h2>
                <Spacing outsideSize="medium">
                    <Codeblock>line-height: 1.5;</Codeblock>
                </Spacing>
            </div>
        );
    }
}

export {Typography};
