import React, {PureComponent} from 'react';
import {ColorPalette} from './ColorPalette';
import {Feedback} from '~components/Feedback';
import './Color.scss';

class Color extends PureComponent {
    constructor(props) {
        super(props);

        this.state = [
            {
                colors: [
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
            <div className="doc-o-content">
                <div className="doc-o-container c-section--description">
                    <h1 className="doc-h1">Color</h1>
                    <p>
                        The number scale works like the standard typography numbering system, lower numbers represent lighter shades of the
                        colour, with the higher numbers representing the darker shades.
                    </p>
                    <ul className="doc-margin-paragraph">
                        <li>
                            <strong>50</strong> - The lightiest of lights
                        </li>
                        <li>
                            <strong>100</strong> – Ultra-light
                        </li>
                        <li>
                            <strong>200</strong> – Extra-light
                        </li>
                        <li>
                            <strong>300</strong> – Semi-light
                        </li>
                        <li>
                            <strong>400</strong> – Light
                        </li>
                        <li>
                            <strong>500</strong> – Normal
                        </li>
                        <li>
                            <strong>600</strong> – Dark
                        </li>
                        <li>
                            <strong>700</strong> – Semi-dark
                        </li>
                        <li>
                            <strong>800</strong> – Extra-dark
                        </li>
                        <li>
                            <strong>900</strong> – Ultra-dark
                        </li>
                    </ul>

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
                <div className="doc-o-container doc-o-container--wider  cmds-spacing--outer-4x-large">
                    <Feedback componentName="Color" />
                </div>
            </div>
        );
    }
}

export {Color};
