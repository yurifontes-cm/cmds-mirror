import React, {PureComponent} from 'react';
import tinycolor from 'tinycolor2';
import copy from 'clipboard-copy';

 const copyCode = (event: React.FormEvent<HTMLButtonElement>) => {

        const {currentTarget} = event;

        const targetText = currentTarget.textContent;

        copy(targetText);

    }

class ColorPalette extends PureComponent {
    constructor(props) {
        super(props);

        this.state = {
            bgColorBlack: 'transparent',
            bgColorWhite: 'transparent',
            contrastBlack: this.getContrastRatio('000', this.props.colorVal.hex),
            contrastWhite: this.getContrastRatio('fff', this.props.colorVal.hex),
            fgColorBlack: '#000',
            fgColorWhite: '#fff',
        };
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

        r /= 255;
        g /= 255;
        b /= 255;

        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        // eslint-disable-next-line init-declarations
        let h;
        // eslint-disable-next-line init-declarations
        let s;
        const l = (max + min) / 2;

        if (max === min) {
            h = s = 0;
        } else {
            const d = max - min;

            s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

            switch (max) {
                case r: h = (g - b) / d + (g < b ? 6 : 0); break;
                case g: h = (b - r) / d + 2; break;
                case b: h = (r - g) / d + 4; break;
                // eslint-disable-next-line no-console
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
            level,
        };
    };

    changeColorTheme = colorHex => {
        this.setState({
            bgColorBlack: (this.state.bgColorBlack === 'transparent') ? '#000' : 'transparent',
            bgColorWhite: (this.state.bgColorWhite === 'transparent') ? '#fff' : 'transparent',
            contrastBlack: this.getContrastRatio(colorHex, '000'),
            contrastWhite: this.getContrastRatio(colorHex, 'fff'),
            fgColorBlack: (this.state.fgColorBlack === '#000') ? `#${colorHex}` : '#000',
            fgColorWhite: (this.state.fgColorWhite === '#fff') ? `#${colorHex}` : '#fff',
        });
    };

    render() {
        const bgBlackStyle = {
            backgroundColor: this.state.bgColorBlack,
            color: this.state.fgColorBlack,
        };

        const bgWhiteStyle = {
            backgroundColor: this.state.bgColorWhite,
            color: this.state.fgColorWhite,
        };

        return(
            <li className="c-color__item">
                <div className="c-color__box"
                    onClick={() => this.changeColorTheme(this.props.colorVal.hex)}
                    style={{backgroundColor: `#${this.props.colorVal.hex}`}}
                >

                    <div className="c-color__inner"
                        style={bgBlackStyle}
                    >
                        <p className="c-color__level">{this.state.contrastBlack.level}</p>
                        <p className="c-color__ratio">Contrast ratio: {this.state.contrastBlack.ratio}</p>
                    </div>

                    <div className="c-color__inner"
                        style={bgWhiteStyle}
                    >
                        <p className="c-color__level">{this.state.contrastWhite.level}</p>
                        <p className="c-color__ratio">Contrast ratio: {this.state.contrastWhite.ratio}</p>
                    </div>
                </div>
                <div className="c-color__details">
                    <ul className="c-color__details-list">
                        <li>
                            <div className="c-color__label">SASS Variable</div>
                            <div>
                                <button onClick={copyCode}>{this.props.colorVal.name}</button>
                            </div>
                        </li>
                        <li>
                            <div className="c-color__label">HEX</div>
                            <div>#{this.props.colorVal.hex}</div>
                        </li>
                        <li>
                            <div className="c-color__label">RGBa</div>
                            <div>{this.getHexToRgb(this.props.colorVal.hex)}</div>
                        </li>
                        <li>
                            <div className="c-color__label">HSLa</div>
                            <div>{this.hexToHsl(this.props.colorVal.hex)}</div>
                        </li>
                    </ul>
                </div>
            </li>
        );
    }
}

export {ColorPalette};
