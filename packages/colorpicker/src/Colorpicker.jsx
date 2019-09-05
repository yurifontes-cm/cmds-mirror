import React, {PureComponent} from 'react';
import classNames from 'classnames';
import {MapSquare} from './MapSquare';
import {PureSlider} from './PureSlider';
import {rgbToString} from '@cm-utils/rgb-to-string';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {hsvToRgb} from '@cm-utils/hsv-to-rgb';
import {rgbToHsv} from '@cm-utils/rgb-to-hsv';
import {rgbToHex} from '@cm-utils/rgb-to-hex';
import {colorStringToRgb} from '@cm-utils/color-string-to-rgb';
import {isColorDark} from '@cm-utils/is-color-dark';
import {ColorKeys} from './Keys';
import './Colorpicker.scss';

// rgba or hex to HSV array
export const parseToHsv = (color) => {
    const newColor = colorStringToRgb(color);
    const hsv = rgbToHsv(newColor);

    const alpha = newColor.length === 4 ? color[3] : 1;

    hsv.push(alpha);

    return hsv;
};

export const toRgbString = (hsv) => {
    const rgb = hsvToRgb(hsv);

    if (hsv.length === 4) {
        rgb.push(hsv[3]);
    }

    return rgbToString(rgb);
};

export const toRgbStringOnly = (hsv) => {
    const rgb = hsvToRgb(hsv);

    return rgbToString(rgb);
};

export const hsvToHex = (hsv) => {
    const rgb = hsvToRgb(hsv);

    return rgbToHex(rgb);
};

export const hsvEquals = (hsv1, hsv2) => toRgbString(hsv1) === toRgbString(hsv2);

export const isDark = (hsv) => {
    const [red, green, blue] = hsvToRgb(hsv);

    return isColorDark({red, green, blue});
};

export const getBackgroundHue = (color) => {
    return toRgbString([color[0], 100, 100]);
};

// interface ColorPickerProps {
//     defaultColor: string;
//     onChange: (color: string) => void;
// }

// interface ColorPickerState {
//     isActive: boolean;
//     inputValue: string;
//     color: number[];
//     isSliderVertical: boolean;
// }

// class ColorPicker extends PureComponent<ColorPickerProps, ColorPickerState> {
class ColorPicker extends PureComponent {
    constructor(props) {
        super(props);

        this.inputRef = React.createRef();

        const {defaultColor = 'rgba(0,0,0,1)'} = this.props;

        const hsvColor = parseToHsv(defaultColor);

        const hex = hsvToHex(hsvColor);

        this.state = {
            isActive: false,
            color: hsvColor,
            inputValue: hex,
            isSliderVertical: false,
        };
    }

    componentDidUpdate(nextProps) {
        const nextState = this.getStateFrom(nextProps);

        // if (!hsvEquals(this.state.color, nextState.color)) {
        //     // eslint-disable-next-line
        //     this.setState((currentState) => {
        //         return {
        //             ...currentState,
        //             ...nextState,
        //         };
        //     });
        // }
    }

    getStateFrom = (props) => {
        return {
            color: parseToHsv(props.defaultColor),
        };
    };

    updateInputValue = (color) => {
        this.setState(() => {
            return {
                inputValue: hsvToHex(color),
            };
        });
    };

    handleHueChange = (hue) => {
        const {color} = this.state;
        const [, s, v, a] = color;

        // console.log('hue', hue);

        this.updateInputValue(color);
        this.update([hue, s, v, a]);
    };

    handleSaturationValueChange = (saturation, value) => {
        const {color} = this.state;
        const [h, , , a] = color;

        // console.log(color);

        this.updateInputValue(color);
        this.update([h, saturation, value, a]);
    };

    onToggleActive = () => {
        this.setState(({isActive}) => {
            return {
                isActive: !isActive,
            };
        });
    };

    onFocus = () => {
        this.inputRef.current.focus();

        this.setState(() => ({isActive: true}));
    };

    onBlur = (e) => {
        this.setState(() => ({isActive: false}));
    };

    onKeyChange = (e) => {
        const {color} = this.state;
        const {key} = e;

        // what?
    };

    update = (color) => {
        const {onChange} = this.props;

        // when we get the hsv, lets save input value
        this.setState({
            color,
        });

        onChange(toRgbStringOnly(color));
    };

    onInputChange = (event) => {
        const {currentTarget} = event;
        const {value} = currentTarget;

        // if the first character is not a hash, add a hash
        const hashValue = value.startsWith('#') ? value : `#${value}`;

        // the input won't work because if the colour is invalid, it doesn't update

        const newColor = value ? parseToHsv(hashValue) : [];

        const newColorValid = newColor.filter((colorValue) => colorValue >= 0);

        const isValidUpdate = newColorValid.length === 4;

        this.setState(
            () => {
                return {
                    inputValue: hashValue,
                };
            },
            () => {
                if (isValidUpdate) {
                    this.update(newColor);
                }
            }
        );
    };

    onColorPickerKey = (e) => {
        console.log('e', e);
    };

    render() {
        const {color, isActive, inputValue} = this.state;
        const [hue, saturation, value] = color;

        const colorClassnames = classNames({
            'colorpicker-container': true,
            'is-horizontal': !this.state.isSliderVertical,
        });

        if (this.props.defaultColor !== this.state.inputValue) {
            this.setState((prev) => {
                const {defaultColor} = this.props;

                const hsvColor = parseToHsv(defaultColor);

                const hex = hsvToHex(hsvColor);

                return {
                    ...prev,
                    inputValue: hex,
                };
            });
        }

        return (
            <div className="colorpicker-wrapper">
                <div className="colorpicker-inner">
                    <div style={{background: this.props.defaultColor}} className="output" onClick={this.onFocus}>
                        <svg className="output-icon" width="9" height="9" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M6.88 1.12C8.05-.05 9 .35 9 2v4c0 1.657-1.349 3-3 3H2C.343 9-.05 8.05 1.12 6.88l5.76-5.76z"
                                fill="#FFF"
                                fillRule="evenodd"
                            />
                        </svg>
                    </div>
                    <div className="picker picker-right">
                        <div id="colorpicker1" style={{maxWidth: '202px'}} className={colorClassnames}>
                            <div className="colorpicker__preview">
                                <button
                                    className="colorpicker__preview-box"
                                    style={{backgroundColor: toRgbString(color)}}
                                    onClick={this.onToggleActive}
                                />
                                <input
                                    onKeyDown={this.onKeyChange}
                                    onBlur={this.onBlur}
                                    onFocus={this.onFocus}
                                    className="colorpicker__preview-text"
                                    type="text"
                                    maxLength={7}
                                    onChange={this.onInputChange}
                                    value={inputValue}
                                    ref={this.inputRef}
                                />
                            </div>
                            {isActive && (
                                <ReactClickOutside id="colorpicker1" excludeIds={['colorpicker1']} callback={() => {}}>
                                    <ColorKeys keyMap={{Escape: this.onToggleActive}}>
                                        <div className="colorpicker">
                                            <div className="hue-slider">
                                                <PureSlider
                                                    vertical={this.state.isSliderVertical}
                                                    value={hue}
                                                    max={360}
                                                    onChange={this.handleHueChange}
                                                />
                                            </div>
                                            <MapSquare
                                                x={saturation}
                                                y={value}
                                                max={100}
                                                className={isDark(color) ? 'dark' : 'light'}
                                                backgroundColor={getBackgroundHue(color)}
                                                onChange={this.handleSaturationValueChange}
                                            />
                                        </div>
                                    </ColorKeys>
                                </ReactClickOutside>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        );
    }
}

export {ColorPicker};
