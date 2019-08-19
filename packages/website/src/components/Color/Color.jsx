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
                        hex: 'ffffff',
                        name: 'white',
                    },
                    {
                        hex: '5d5d65',
                        name: 'dark-grey',
                    },
                    {
                        hex: '8a8b93',
                        name: 'grey',
                    },
                    {
                        hex: 'bebec2',
                        name: 'medium-grey',
                    },
                    {
                        hex: 'ececed',
                        name: 'light-grey',
                    },
                    {
                        hex: '111324',
                        name: 'black',
                    },
                    {
                        hex: '2a2941',
                        name: 'almost-black',
                    },
                    {
                        hex: '7856ff',
                        name: 'purple',
                    },
                    {
                        hex: '51cfdb',
                        name: 'teal',
                    },
                    {
                        hex: '65b9ff',
                        name: 'blue',
                    },
                    {
                        hex: 'ff7055',
                        name: 'coral',
                    },
                ],
                name: 'Primary',
            },
            {
                colors: [
                    {
                        hex: '5675dc',
                        name: 'periwinkle',
                    },
                    {
                        hex: '3cd7ab',
                        name: 'aquamarine',
                    },
                    {
                        hex: 'a6dc56',
                        name: 'green',
                    },
                    {
                        hex: 'dcbd56',
                        name: 'yellow',
                    },
                    {
                        hex: 'dc7e56',
                        name: 'tangerine',
                    },
                    {
                        hex: 'd63838',
                        name: 'red',
                    },
                ],
                name: 'Secondary',
            },
        ];
    }

    render() {
        return (
            <div className="c-content">
                <div className="c-content__header">
                    <div className="c-section c-section--description">
                        <Spacing type="outside" size="xx-large">
                            <Spacing type="children">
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
                                    heading="This page reflects the new Color documentation"
                                >
                                    <p>
                                        <Button
                                            appearance="link"
                                            href="/#/color-legacy"
                                        >Visit legacy Color documentation</Button>
                                    </p>
                                </Banner>
                                <p className="doc-shortdesc">The color palette is organised into two groups, primary and secondary. Each color is provided with a variable, color codes in various formats and contrast ratio indicating if it passes WCAG.</p>
                            </Spacing>
                        </Spacing>

                        <p>By clicking on the color section, it changes the background color allowing you to see the font color on both black and white background.</p>
                        <p>Please make sure that the color you choose passes the WCAG depending on the black or white background.</p>

                        <h2>Accessibility - Contrast Ratio</h2>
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
                </div>

                <div className="c-details">
                    <div className="doc-o-container doc-o-container--wider cmds-spacing--outer-4x-large">
                        {this.state.map(color => (
                            <React.Fragment>
                                <h2 className="doc-h2">{color.name}</h2>
                                <ul className="c-color">
                                    {color.colors.map(colorVal => (<ColorPalette colorVal={colorVal} />))}
                                </ul>
                            </React.Fragment>
                        ))}
                    </div>
                </div>
            </div>
        );
    }
}

export {Color};
