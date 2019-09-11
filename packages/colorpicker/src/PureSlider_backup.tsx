import React, {PureComponent} from 'react';
import classNames from 'classnames';
import ReactDOM from 'react-dom';
import {clamp} from '@cm-utils/clamp';
import {ColorpickerHelper} from './ColorpickerHelper';

type PureSliderProps = {
    max: number;
    vertical: boolean;
    value: number;
    onChange: (event: number) => void;
};

type PureSliderState = {
    active: boolean;
};

class PureSlider extends PureComponent<PureSliderProps, PureSliderState> {
    rect!: ClientRect;
    slider: any;

    constructor(props: PureSliderProps) {
        super(props);

        this.slider = React.createRef<HTMLDivElement>();

        this.state = {
            active: false,
        };
    }

    startUpdates = (event: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>): void => {
        document.addEventListener('mousemove', this.handleUpdate);
        document.addEventListener('touchmove', this.handleUpdate);
        document.addEventListener('mouseup', this.stopUpdates);
        document.addEventListener('touchend', this.stopUpdates);

        event.preventDefault();

        const {x, y} = this.getPosition(event as any);

        this.rect = this.getBoundingRect();
        this.setState({active: true});
        this.updatePosition(this.rect, x, y);
    };

    handleUpdate = (event: MouseEvent | TouchEvent): void => {
        event.preventDefault();

        const {x, y} = this.getPosition(event as any);

        this.updatePosition(this.rect, x, y);
    };

    stopUpdates = () => {
        document.removeEventListener('mousemove', this.handleUpdate);
        document.removeEventListener('touchmove', this.handleUpdate);
        document.removeEventListener('mouseup', this.stopUpdates);
        document.removeEventListener('touchend', this.stopUpdates);

        this.setState({active: false});
    };

    getPosition = (event: React.MouseEvent | TouchEvent): {x: number; y: number} => {
        // pretty sure this just exists to determine if its touch or mouse
        const eventTouch = (event as TouchEvent).touches ? (event as TouchEvent).touches[0] : event;

        return {
            x: (eventTouch as React.MouseEvent).clientX,
            y: (eventTouch as React.MouseEvent).clientY,
        };
    };

    getPercentageValue = (value: number) => {
        const {max = 1} = this.props;

        return (value / max) * 100 + '%';
    };

    getScaledValue = (value: number) => {
        const {max = 1} = this.props;

        return clamp(value, 0, 1) * max;
    };

    getBoundingRect = () => {
        return this.slider.current.getBoundingClientRect();
    };

    updatePosition = (rect: ClientRect, clientX: number, clientY: number) => {
        const {vertical, onChange} = this.props;

        const value = vertical ? (rect.bottom - clientY) / rect.height : (clientX - rect.left) / rect.width;

        onChange(this.getScaledValue(value));
    };

    getCss = () => {
        const {vertical, value} = this.props;
        const attr = vertical ? 'bottom' : 'left';

        return {
            [attr]: this.getPercentageValue(value),
        };
    };

    render() {
        const {vertical} = this.props;
        const classes = classNames('slider', vertical ? 'vertical' : 'horizontal');

        return (
            <div ref={this.slider} className={classes} onMouseDown={this.startUpdates} onTouchStart={this.startUpdates}>
                <div className="track" />
                <div className="pointer" style={this.getCss()} />
            </div>
        );
    }
}

export {PureSlider};
