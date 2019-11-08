import React, {PureComponent} from 'react';
import classNames from 'classnames';
import {MapSquare} from './MapSquare';
import {PureSlider} from './PureSlider';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {ColorKeys} from './Keys';
import {parseToHsv, toRgbString, hsvToHex, isDark, getBackgroundHue} from './colorHelpers';
import './Colorpicker.scss';

type ColorPickerProps = {
    defaultColor: string;
    hideLabel?: boolean;
    id: string;
    label?: string;
    onChange: (color: string) => void;
};

type ColorPickerState = {
    isActive: boolean;
    inputValue: string;
    color: number[];
    isSliderVertical: boolean;
    initLoading: boolean;
};

class ColorPicker extends PureComponent<ColorPickerProps, ColorPickerState> {
    inputRef!: React.RefObject<HTMLInputElement>;

    static defaultProps = {
        hideLabel: false,
    };

    constructor(props: ColorPickerProps) {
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
            initLoading: true,
        };
    }

    componentDidUpdate(prevProps: ColorPickerProps) {
        const nextState = this.getStateFrom(prevProps);
    }

    getStateFrom = (props: ColorPickerProps) => {
        return {
            color: parseToHsv(props.defaultColor),
        };
    };

    updateInputValue = (color: number[]) => {
        this.setState(() => {
            return {
                inputValue: hsvToHex(color),
            };
        });
    };

    handleHueChange = (hue: number) => {
        const {color} = this.state;
        const [, s, v, a] = color;

        this.updateInputValue(color);
        this.update([hue, s, v, a]);
    };

    handleSaturationValueChange = (saturation: number, value?: number) => {
        const {color} = this.state;
        const [h, , , a] = color;

        this.updateInputValue(color);
        this.update([h, saturation, value as any, a]);
    };

    onToggleActive = () => {
        this.setState(({isActive}) => {
            return {
                isActive: !isActive,
            };
        });
    };

    onFocus = () => {
        if (this.state.initLoading) this.setState({initLoading: false});

        (this.inputRef as any).current.focus();

        const {defaultColor} = this.props;
        const hsvColor = parseToHsv(defaultColor);
        const hex = hsvToHex(hsvColor);

        this.setState(() => ({
            isActive: true,
            color: hsvColor,
            inputValue: hex,
        }));
    };

    onBlur = () => {
        this.setState(() => ({isActive: false}));
    };

    update = (color: number[]) => {
        const {onChange} = this.props;

        // when we get the hsv, lets save input value
        this.setState({
            color,
        });

        onChange(hsvToHex(color));
    };

    onInputChange = (event: React.FormEvent<HTMLInputElement>): void => {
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

    render() {
        const {id, label, hideLabel, defaultColor} = this.props;
        const {color, isActive, inputValue, initLoading} = this.state;
        const [hue, saturation, value] = color;

        const colorClassnames = classNames({
            'colorpicker-container': true,
            'is-horizontal': !this.state.isSliderVertical,
        });

        const displayColor = initLoading ? defaultColor : inputValue;

        return (
            <div className="colorpicker-wrapper">
                <label
                    className={classNames({
                        'cmds-g-visuallyhidden': hideLabel,
                        'cmds-label': true,
                    })}
                    htmlFor={id}>
                    {label}
                </label>
                <div className="colorpicker-inner">
                    <div style={{background: defaultColor}} className="output" onClick={this.onFocus}>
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
                                    onBlur={this.onBlur}
                                    onFocus={this.onFocus}
                                    className="colorpicker__preview-text"
                                    type="text"
                                    spellCheck={false}
                                    maxLength={7}
                                    onChange={this.onInputChange}
                                    value={displayColor}
                                    ref={this.inputRef}
                                    id={id}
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
