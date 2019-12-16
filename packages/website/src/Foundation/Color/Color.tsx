import React, {PureComponent} from 'react';
import {ColorPalette} from './ColorPalette';
import {Banner} from '@cmds/banner';
import {Button} from '@cmds/button';
import {Spacing} from '@cmds/spacing';
import {Feedback} from '~components/Feedback';
import './Color.scss';

class Color extends PureComponent {
    constructor(props) {
        super(props);

        this.state = [
            {
                colors: [
                    {
                        hex: '000',
                    },
                ],
                name: 'Black',
                sass: 'black',
            },
            {
                colors: [
                    {
                        hex: 'fff',
                    },
                ],
                name: 'White',
                sass: 'white',
            },
            {
                colors: [
                    {
                        name: 50,
                        hex: 'fafafb',
                    },
                    {
                        name: 100,
                        hex: 'f5f6f8',
                    },
                    {
                        name: 200,
                        hex: 'e9ebef',
                    },
                    {
                        name: 300,
                        hex: 'd2d7df',
                    },
                    {
                        name: 400,
                        hex: 'c7cdd6',
                    },
                    {
                        name: 500,
                        hex: 'bcc3ce',
                    },
                    {
                        name: 600,
                        hex: 'a5afbe',
                    },
                    {
                        name: 700,
                        hex: '8e9aad',
                    },
                    {
                        name: 800,
                        hex: '717a8a',
                    },
                    {
                        name: 900,
                        hex: '434d5d',
                    },
                ],
                name: 'Greys',
                sass: 'grey',
            },
            {
                colors: [
                    {
                        name: 50,
                        hex: 'f3fbf7',
                    },
                    {
                        name: 100,
                        hex: 'bae8cf',
                    },
                    {
                        name: 200,
                        hex: '98ddb8',
                    },
                    {
                        name: 300,
                        hex: '76d1a1',
                    },
                    {
                        name: 400,
                        hex: '23c576',
                    },
                    {
                        name: 500,
                        hex: '1bb362',
                    },
                    {
                        name: 600,
                        hex: '14a553',
                    },
                    {
                        name: 700,
                        hex: '0e9843',
                    },
                    {
                        name: 800,
                        hex: '088a35',
                    },
                    {
                        name: 900,
                        hex: '016a19',
                    },
                ],
                name: 'Greens',
                sass: 'green',
            },
            {
                colors: [
                    {
                        name: 50,
                        hex: 'eef5ff',
                    },
                    {
                        name: 100,
                        hex: 'cae1fc',
                    },
                    {
                        name: 200,
                        hex: 'b0d2fb',
                    },
                    {
                        name: 300,
                        hex: '96c4fa',
                    },
                    {
                        name: 400,
                        hex: '63b1f9',
                    },
                    {
                        name: 500,
                        hex: '509cf6',
                    },
                    {
                        name: 600,
                        hex: '428cf4',
                    },
                    {
                        name: 700,
                        hex: '347df1',
                    },
                    {
                        name: 800,
                        hex: '266ef0',
                    },
                    {
                        name: 900,
                        hex: '104ce8',
                    },
                ],
                name: 'Blues',
                sass: 'blue',
            },
            {
                colors: [
                    {
                        name: 500,
                        hex: '19a9e5',
                    },
                ],
                name: 'Sky blues',
                sass: 'sky-blue',
            },
            {
                colors: [
                    {
                        name: 50,
                        hex: 'fef7f6',
                    },
                    {
                        name: 100,
                        hex: 'f9cbc7',
                    },
                    {
                        name: 200,
                        hex: 'f5b1ab',
                    },
                    {
                        name: 300,
                        hex: 'f2988f',
                    },
                    {
                        name: 400,
                        hex: 'f26d5c',
                    },
                    {
                        name: 500,
                        hex: 'e85244',
                    },
                    {
                        name: 600,
                        hex: 'e24437',
                    },
                    {
                        name: 700,
                        hex: 'dd362a',
                    },
                    {
                        name: 800,
                        hex: 'd8281e',
                    },
                    {
                        name: 900,
                        hex: 'ad0201',
                    },
                ],
                name: 'Reds',
                sass: 'red',
            },
            {
                colors: [
                    {
                        name: 400,
                        hex: 'fb911b',
                    },
                ],
                name: 'Oranges',
                sass: 'orange',
            },
        ];
    }

    render() {
        return (
            <div className="c-content">
                <Spacing outsideSize="xx-large">
                    <Spacing childrenSize="base">
                        <div className="cmds-grid cmds-grid--fluid cmds-grid--v-center cmds-grid--gutter-h">
                            <div className="cmds-grid__item">
                                <h1 className="doc-h1">Color</h1>
                            </div>
                            <div className="cmds-grid__item cmds-grid--split">
                                <Feedback componentName="Color" />
                            </div>
                        </div>
                        <Banner
                            appearance="info"
                            heading="This page reflects current CMDS color documentation"
                        >
                            <p>
                                <Button
                                    appearance="link"
                                    href="/#/color-envelope"
                                >Visit Envelope (future) Color documentation</Button>
                            </p>
                        </Banner>
                        <p className="doc-shortdesc">This color palette uses a numbering system where lower numbers represent lighter shades and higher numbers represent darker shades.</p>
                    </Spacing>
                </Spacing>
                <div className="doc-description">
                    <h2 className="doc-h2">Accessibility - Contrast Ratio</h2>
                    <p>
                        <strong>
                            <a
                                href="https://www.w3.org/TR/UNDERSTANDING-WCAG20/visual-audio-contrast-contrast.html#larger-scaledef"
                                target="_blank"
                            >
                                WCAG 2.0
                            </a>{' '}
                            level AA
                        </strong>{' '}
                        requires a contrast ratio of at least <em>4.5:1</em> for normal text and <em>3:1</em> for large text.
                    </p>
                    <p>
                        <strong>Level AAA</strong> requires a contrast ratio of at least <em>7:1</em> for normal text and <em>4.5:1</em> for
                        large text.
                    </p>
                    <p>Large text is defined as 14 point (typically 18.66px) and bold or larger, or 18 point (typically 24px) or larger.</p>
                    <p>To switch the color between the background and foreground, click on the color area for each color palette.</p>
                </div>
                <Spacing outsideSize="large">
                    {this.state.map(color => (
                        <React.Fragment>
                            <h2 className="doc-h2">{color.name}</h2>
                            <ul className="c-color">
                                {color.colors.map(colorVal => (<ColorPalette colorSass={color.sass}
                                    colorVal={colorVal} />))}
                            </ul>
                        </React.Fragment>
                    ))}
                </Spacing>
            </div>
        );
    }
}

export {Color};
