import React, {PureComponent} from 'react';
import './Color.scss';
import tinycolor from 'tinycolor2';
// import '../../../../css-internal/index.scss';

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
                        code: 50,
                        hex: 'fafafb',
                    },
                    {
                        code: 100,
                        hex: 'f5f6f8',
                    },
                    {
                        code: 200,
                        hex: 'e9ebef',
                    },
                    {
                        code: 300,
                        hex: 'd2d7df',
                    },
                    {
                        code: 400,
                        hex: 'c7cdd6',
                    },
                    {
                        code: 500,
                        hex: 'bcc3ce',
                    },
                    {
                        code: 600,
                        hex: 'a5afbe',
                    },
                    {
                        code: 700,
                        hex: '8e9aad',
                    },
                    {
                        code: 800,
                        hex: '717a8a',
                    },
                    {
                        code: 900,
                        hex: '434d5d',
                    },
                ],
                name: 'Greys',
                sass: 'grey',
            },
            {
                colors: [
                    {
                        code: 50,
                        hex: 'f3fbf7',
                    },
                    {
                        code: 100,
                        hex: 'bae8cf',
                    },
                    {
                        code: 200,
                        hex: '98ddb8',
                    },
                    {
                        code: 300,
                        hex: '76d1a1',
                    },
                    {
                        code: 400,
                        hex: '23c576',
                    },
                    {
                        code: 500,
                        hex: '1bb362',
                    },
                    {
                        code: 600,
                        hex: '14a553',
                    },
                    {
                        code: 700,
                        hex: '0e9843',
                    },
                    {
                        code: 800,
                        hex: '088a35',
                    },
                    {
                        code: 900,
                        hex: '016a19',
                    },
                ],
                name: 'Greens',
                sass: 'green',
            },
            {
                colors: [
                    {
                        code: 50,
                        hex: 'eef5ff',
                    },
                    {
                        code: 100,
                        hex: 'cae1fc',
                    },
                    {
                        code: 200,
                        hex: 'b0d2fb',
                    },
                    {
                        code: 300,
                        hex: '96c4fa',
                    },
                    {
                        code: 400,
                        hex: '63b1f9',
                    },
                    {
                        code: 500,
                        hex: '509cf6',
                    },
                    {
                        code: 600,
                        hex: '428cf4',
                    },
                    {
                        code: 700,
                        hex: '347df1',
                    },
                    {
                        code: 800,
                        hex: '266ef0',
                    },
                    {
                        code: 900,
                        hex: '104ce8',
                    },
                ],
                name: 'Blues',
                sass: 'blue',
            },
            {
                colors: [
                    {
                        code: 500,
                        hex: '19a9e5',
                    },
                ],
                name: 'Sky blues',
                sass: 'sky-blue',
            },
            {
                colors: [
                    {
                        code: 50,
                        hex: 'fef7f6',
                    },
                    {
                        code: 100,
                        hex: 'f9cbc7',
                    },
                    {
                        code: 200,
                        hex: 'f5b1ab',
                    },
                    {
                        code: 300,
                        hex: 'f2988f',
                    },
                    {
                        code: 400,
                        hex: 'f26d5c',
                    },
                    {
                        code: 500,
                        hex: 'e85244',
                    },
                    {
                        code: 600,
                        hex: 'e24437',
                    },
                    {
                        code: 700,
                        hex: 'dd362a',
                    },
                    {
                        code: 800,
                        hex: 'd8281e',
                    },
                    {
                        code: 900,
                        hex: 'ad0201',
                    },
                ],
                name: 'Reds',
                sass: 'red',
            },
            {
                colors: [
                    {
                        code: 400,
                        hex: 'fb911b',
                    },
                ],
                name: 'Oranges',
                sass: 'orange',
            },
        ];
    }

    getHexToRgb = hex => {
        const result = this.hexToRgb(hex);

        return `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}, 1`;
    };

    hexToRgb = hex => {
        // Expand shorthand form (e.g. "03F") to full form (e.g. "0033FF")
        const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;

        // eslint-disable-next-line
        let hexFull = hex.replace(shorthandRegex, (m, r, g, b) => {
            return r + r + g + g + b + b;
        });

        // eslint-disable-next-line
        let result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hexFull);

        return result;
    };

    hexToHsl = hex => {
        const result = this.hexToRgb(hex);

        let r = parseInt(result[1], 16);
        let g = parseInt(result[2], 16);
        let b = parseInt(result[3], 16);

        r /= 255, g /= 255, b /= 255;

        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        let h, s, l = (max + min) / 2;

        if (max === min) {
            h = s = 0;
        } else {
            const d = max - min;

            s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

            switch (max) {
                case r: h = (g - b) / d + (g < b ? 6 : 0); break;
                case g: h = (b - r) / d + 2; break;
                case b: h = (r - g) / d + 4; break;
                default: console.log('Something went wrong');
            }

            h /= 6;
        }

        return `${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%, 1`;
    };

    getColorLevel = (fgColor, bgColor) => {
        const levelAA = tinycolor.isReadable(fgColor, bgColor, {level: 'AA', size: 'small'});
        const levelAALarge = tinycolor.isReadable(fgColor, bgColor, {level: 'AA', size: 'large'});
        const levelAAA = tinycolor.isReadable(fgColor, bgColor, {level: 'AAA'});

        if (levelAAA) {
            return 'AAA';
        }

        if (levelAA) {
            return 'AA';
        }

        if (levelAALarge) {
            return 'AA Large';
        }

        return 'Fail';
    };

    getContrastRatio = (fgColor, bgColor) => {
        const ratio = tinycolor.readability(fgColor, bgColor);
        const level = this.getColorLevel(fgColor, bgColor);

        return {
            ratio: ratio.toFixed(2),
            level: level,
        };
    };

    render() {
        return (
            <div className="doc-o-content">
                <div className="doc-o-container c-section--description">
                    <h1 className="doc-h1">Color</h1>
                    <p>
                        The number scale works like the standard typography numbering system, lower numbers represent lighter
                        shades of the colour, with the higher numbers representing the darker shades.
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
                        <strong><a href="https://www.w3.org/TR/UNDERSTANDING-WCAG20/visual-audio-contrast-contrast.html#larger-scaledef"
                            target="_blank"
                        >WCAG 2.0</a> level AA</strong> requires a contrast ratio of at least <em>4.5:1</em> for normal text and <em>3:1</em> for large text.
                    </p>
                    <p>
                        <strong>Level AAA</strong> requires a contrast ratio of at least <em>7:1</em> for normal text and <em>4.5:1</em> for large text.
                    </p>
                    <p>
                        Large text is defined as 14 point (typically 18.66px) and bold or larger, or 18 point (typically 24px) or larger.
                    </p>
                </div>

                <div className="doc-o-container doc-o-container--wider">
                    {this.state.map(color => (
                        <React.Fragment>
                            <h2 className="doc-h2">{color.name}</h2>
                            <ul className="c-color">
                                {color.colors.map(colorVal => (
                                    <li className="c-color__item">
                                        <div className="c-color__box"
                                            style={{backgroundColor: `#${colorVal.hex}`}}
                                        >
                                            <p className="c-color__level">{this.getContrastRatio('#000', colorVal.hex).level}</p>
                                            <p className="c-color__ratio">Contrast ratio: {this.getContrastRatio('#000', colorVal.hex).ratio}</p>

                                            <p className="c-color__level c-color--white">{this.getContrastRatio('#fff', colorVal.hex).level}</p>
                                            <p className="c-color__ratio c-color--white">Contrast ratio: {this.getContrastRatio('#fff', colorVal.hex).ratio}</p>
                                        </div>
                                        <div className="c-color__details">
                                            <ul className="c-color__details-list">
                                                <li>
                                                    <div className="c-color__label">SASS Variable</div>
                                                    <div>
                                                        $cmds-g-color-{color.sass}
                                                        {colorVal.code && <span>-{colorVal.code}</span>}
                                                    </div>
                                                </li>
                                                <li>
                                                    <div className="c-color__label">HEX</div>
                                                    <div>#{colorVal.hex}</div>
                                                </li>
                                                <li>
                                                    <div className="c-color__label">RGBa</div>
                                                    <div>{this.getHexToRgb(colorVal.hex)}</div>
                                                </li>
                                                <li>
                                                    <div className="c-color__label">HSLa</div>
                                                    <div>{this.hexToHsl(colorVal.hex)}</div>
                                                </li>
                                            </ul>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </React.Fragment>
                    ))}
                </div>
            </div>
        );
    }
}

export {Color};
