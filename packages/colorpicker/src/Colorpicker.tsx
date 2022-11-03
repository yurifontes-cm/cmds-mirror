import React, {PureComponent} from 'react';
import classNames from 'classnames';
import {MapSquare} from './MapSquare';
import {PureSlider} from './PureSlider';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {ColorKeys} from './Keys';
import {ColorpickerOutput} from './ColorpickerOutput';

import {parseToHsv, toRgbString, hsvToHex, isDark, getBackgroundHue} from './colorHelpers';
import './Colorpicker.scss';

type ColorPickerProps = {
    savedColors?: string[];
    /**
     * Sets a default color for the Colorpicker.
     */
    defaultColor: string;
    /**
     * Visually hides the label.
     */
    hideLabel?: boolean;
    /**
     * A unique identifier for the component.
     */
    id: string;
    /**
     * Provides a label for the component. Hide with `hideLabel`.
     */
    label?: string;
    /**
     * Triggers any time a color changes, returns a color string.
     */
    onChange: (color: string) => void;
    /**
     * Provide a way to detect clicks on the input for manual triggering.
     */
    onInputClick?: () => void;
    /**
     * Triggers when the popup closes, such as clicking outside or hitting escape.
     */
    onClose?: () => void;
    /**
     * Manually sets the colorpicker open.
     */
    isColorpickerControlledOpen?: boolean;
    /**
     * I am so sorry, I can't name things. Also discrete needs hideLabel to happen.
     */
    type: 'default' | 'discrete';
    topSlot?: React.ReactNode;
    /**
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
     */
    qaOverride?: string;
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

        this.updateInputValue([h, saturation, value as any, a]);
        this.update([h, saturation, value as any, a]);
    };

    onToggleActive = () => {
        this.setState(({isActive}) => {
            return {
                isActive: !isActive,
            };
        });
    };

    onToggleClosed = () => {
        const {onClose = () => {}} = this.props;

        onClose();

        this.setState(() => {
            return {
                isActive: false,
            }
        })
    }

    onFocus = () => {
        const {onInputClick = () => {}} = this.props;

        onInputClick();
        if (this.state.initLoading) {
            this.setState({initLoading: false});
        }

        const input = (this.inputRef as any).current;

        if (input) {
            (this.inputRef as any).current.focus();
        }

        const {defaultColor} = this.props;
        const hsvColor = parseToHsv(defaultColor);
        const hex = hsvToHex(hsvColor);

        this.setState(() => ({
            isActive: true,
            color: hsvColor,
            inputValue: hex,
        }));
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
        const {
            id,
            label,
            hideLabel,
            defaultColor,
            qaOverride,
            isColorpickerControlledOpen,
            type = 'default',
            onChange,
            topSlot,
            onClose = () => {},
        } = this.props;
        const {color, isActive, inputValue, initLoading} = this.state;
        const [hue, saturation, value] = color;

        const colorClassnames = classNames({
            'colorpicker-container': true,
            'is-horizontal': !this.state.isSliderVertical,
        });

        const displayColor = initLoading ? defaultColor : inputValue;

        const activeProperty = isColorpickerControlledOpen !== undefined ? isColorpickerControlledOpen : isActive;

        const savedColors = ['#b9b9b9', '#307fb0', '#c95454', '#7e9aba', '#256bba', '#f5f7fa', '#60666d', '#44a8c7', '#b9b9b9', '#307fb0']

        return (
            <div
                className={classNames({
                'cmds-colorpicker-wrapper': true,
                [`cmds-colorpicker-wrapper--type-${type}`]: type,
                [`qa-colorpicker-${id}`]: id && !qaOverride,
                [`qa-${qaOverride}`]: qaOverride,
            })}>
                <label
                    className={classNames({
                        'cmds-g-visuallyhidden': hideLabel,
                        'cmds-label': true,
                    })}
                    htmlFor={id}>
                    {label}
                </label>
                <div className="cmds-colorpicker-inner">
                    <ColorpickerOutput background={defaultColor} onClick={this.onFocus} />
                    <div className="picker picker-right">
                        <div id={`colorpicker-${id}`} className={colorClassnames}>
                            <div className="colorpicker__preview">
                                <button
                                    className="cmds-colorpicker__preview-box"
                                    style={{backgroundColor: toRgbString(color)}}
                                    onClick={this.onToggleActive}
                                />
                               {type === 'default' ? <input
                                   onFocus={this.onFocus}
                                   className="cmds-colorpicker__preview-text"
                                   type="text"
                                   onKeyDown={(event) => {
                                        if (event.key === 'Tab') {
                                            this.onToggleClosed();
                                        }
                                    }}
                                   spellCheck={false}
                                   maxLength={7}
                                   onChange={this.onInputChange}
                                   value={displayColor}
                                   ref={this.inputRef}
                                   id={id}
                                /> : null}
                            </div>
                            {activeProperty && (
                                <ReactClickOutside
                                    id={`click-colorpicker-${id}`} callback={() => {
                                    this.onToggleClosed();
                                }}>
                                    <ColorKeys keyMap={{Escape: this.onToggleClosed}}>
                                        <div className="cmds-colorpicker">
                                            {topSlot}
                                            <div className="cmds-colorpicker__saved-colors">
                                                <h4 className="cmds-colorpicker__saved-colors-title">SAVED COLORS</h4>
                                                {savedColors.map((savedColor, index) => {
                                                    return (
                                                        <button
                                                            key={`${savedColor}-${index}`}
                                                            aria-label={`Saved color ${color}`}
                                                            className="cmds-colorpicker__saved-color"
                                                            type="button"
                                                            onClick={() => {

                                                                onChange(savedColor);

                                                                this.setState({
                                                                    color: parseToHsv(savedColor),
                                                                    inputValue: savedColor,
                                                                });
                                                            }}
                                                            style={{backgroundColor: savedColor}} />);
                                                })}
                                            </div>
                                            <div className="cmds-colorpicker__hue-slider">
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
                                                className={isDark(color) ? 'is-dark' : 'is-light'}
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
