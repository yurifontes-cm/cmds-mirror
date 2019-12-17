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
                        name: 'black',
                    },
                ],
                name: 'Black',
            },
            {
                colors: [
                    {
                        hex: 'fff',
                        name: 'white',
                    },
                ],
                name: 'White',
            },
            {
                colors: [
                    {
                        name: 'grey-50',
                        hex: 'fafafb',
                    },
                    {
                        name: 'grey-100',
                        hex: 'f5f6f8',
                    },
                    {
                        name: 'grey-200',
                        hex: 'e9ebef',
                    },
                    {
                        name: 'grey-300',
                        hex: 'd2d7df',
                    },
                    {
                        name: 'grey-400',
                        hex: 'c7cdd6',
                    },
                    {
                        name: 'grey-500',
                        hex: 'bcc3ce',
                    },
                    {
                        name: 'grey-600',
                        hex: 'a5afbe',
                    },
                    {
                        name: 'grey-700',
                        hex: '8e9aad',
                    },
                    {
                        name: 'grey-800',
                        hex: '717a8a',
                    },
                    {
                        name: 'grey-900',
                        hex: '434d5d',
                    },
                ],
                name: 'Greys',
            },
            {
                colors: [
                    {
                        name: 'green-50',
                        hex: 'f3fbf7',
                    },
                    {
                        name: 'green-100',
                        hex: 'bae8cf',
                    },
                    {
                        name: 'green-200',
                        hex: '98ddb8',
                    },
                    {
                        name: 'green-300',
                        hex: '76d1a1',
                    },
                    {
                        name: 'green-400',
                        hex: '23c576',
                    },
                    {
                        name: 'green-500',
                        hex: '1bb362',
                    },
                    {
                        name: 'green-600',
                        hex: '14a553',
                    },
                    {
                        name: 'green-700',
                        hex: '0e9843',
                    },
                    {
                        name: 'green-800',
                        hex: '088a35',
                    },
                    {
                        name: 'green-900',
                        hex: '016a19',
                    },
                ],
                name: 'Greens',
            },
            {
                colors: [
                    {
                        name: 'blue-50',
                        hex: 'eef5ff',
                    },
                    {
                        name: 'blue-100',
                        hex: 'cae1fc',
                    },
                    {
                        name: 'blue-200',
                        hex: 'b0d2fb',
                    },
                    {
                        name: 'blue-300',
                        hex: '96c4fa',
                    },
                    {
                        name: 'blue-400',
                        hex: '63b1f9',
                    },
                    {
                        name: 'blue-500',
                        hex: '509cf6',
                    },
                    {
                        name: 'blue-600',
                        hex: '428cf4',
                    },
                    {
                        name: 'blue-700',
                        hex: '347df1',
                    },
                    {
                        name: 'blue-800',
                        hex: '266ef0',
                    },
                    {
                        name: 'blue-900',
                        hex: '104ce8',
                    },
                ],
                name: 'Blues',
            },
            {
                colors: [
                    {
                        name: 'sky-blue-500',
                        hex: '19a9e5',
                    },
                ],
                name: 'Sky blues',
            },
            {
                colors: [
                    {
                        name: 'red-50',
                        hex: 'fef7f6',
                    },
                    {
                        name: 'red-100',
                        hex: 'f9cbc7',
                    },
                    {
                        name: 'red-200',
                        hex: 'f5b1ab',
                    },
                    {
                        name: 'red-300',
                        hex: 'f2988f',
                    },
                    {
                        name: 'red-400',
                        hex: 'f26d5c',
                    },
                    {
                        name: 'red-500',
                        hex: 'e85244',
                    },
                    {
                        name: 'red-600',
                        hex: 'e24437',
                    },
                    {
                        name: 'red-700',
                        hex: 'dd362a',
                    },
                    {
                        name: 'red-800',
                        hex: 'd8281e',
                    },
                    {
                        name: 'red-900',
                        hex: 'ad0201',
                    },
                ],
                name: 'Reds',
            },
            {
                colors: [
                    {
                        name: 'orange-400',
                        hex: 'fb911b',
                    },
                ],
                name: 'Oranges',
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
                                {color.colors.map(colorVal => (<ColorPalette colorVal={colorVal} />))}
                            </ul>
                        </React.Fragment>
                    ))}
                </Spacing>
            </div>
        );
    }
}

export {Color};
