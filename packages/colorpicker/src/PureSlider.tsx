import React, {PureComponent} from 'react';
import classNames from 'classnames';
import ReactDOM from 'react-dom';
import {clamp} from '@cm-utils/clamp';

interface PureSliderProps {
    max: number;
    vertical: boolean;
    value: number;
    onChange: (event: number) => void;
}

interface PureSliderState {
    active: boolean;
}

class PureSlider extends PureComponent<PureSliderProps, PureSliderState> {
    rect!: number;

    constructor(props: PureSliderProps) {
        super(props);

        this.state = {
            active: false,
        };
    }

    componentDidMount() {
        this.rect = this.getBoundingRect();
    }

    startUpdates = (event: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>): void => {
        document.addEventListener('mousemove', this.handleUpdate);
        document.addEventListener('touchmove', this.handleUpdate);
        document.addEventListener('mouseup', this.stopUpdates);
        document.addEventListener('touchend', this.stopUpdates);

        event.preventDefault();

        const {x, y} = this.getPosition(event);

        this.rect = this.getBoundingRect();
        this.setState({active: true});
        this.updatePosition(this.rect, x, y);
    };

    handleUpdate = (event) => {
        event.preventDefault();
        const {x, y} = this.getPosition(event);

        this.updatePosition(this.rect, x, y);
    };

    stopUpdates = () => {
        document.removeEventListener('mousemove', this.handleUpdate);
        document.removeEventListener('touchmove', this.handleUpdate);
        document.removeEventListener('mouseup', this.stopUpdates);
        document.removeEventListener('touchend', this.stopUpdates);

        this.setState({active: false});
    };

    getPosition = (event: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>): {x: number; y: number} => {
        // pretty sure this just exists to determine if its touch or mouse
        const eventTouch = event.touches ? event.touches[0] : event;

        return {
            x: eventTouch.clientX,
            y: eventTouch.clientY,
        };
    };

    getPercentageValue = (value) => {
        const {max = 1} = this.props;

        return (value / max) * 100 + '%';
    };

    getScaledValue = (value) => {
        const {max = 1} = this.props;

        return clamp(value, 0, 1) * max;
    };

    // don't know why this type error
    getBoundingRect = () => {
        // const domNode = ReactDOM.findDOMNode(this) as HTMLElement;
        const domNode = ReactDOM.findDOMNode(this);

        return domNode.getBoundingClientRect();
    };

    updatePosition = (rect, clientX, clientY) => {
        const {vertical, onChange} = this.props;

        const value = vertical ? (rect.bottom - clientY) / rect.height : (clientX - rect.left) / rect.width;

        console.log(this.getScaledValue(value));

        onChange(this.getScaledValue(value));
    };

    getCss = () => {
        const {vertical, value} = this.props;
        const attr = vertical ? 'bottom' : 'left';

        // console.log('pointer', value);

        return {
            [attr]: this.getPercentageValue(value),
        };
    };

    render() {
        const {vertical} = this.props;
        const classes = classNames('slider', vertical ? 'vertical' : 'horizontal');

        return (
            <div className={classes} onMouseDown={this.startUpdates} onTouchStart={this.startUpdates}>
                <div className="track" />
                <div className="pointer" style={this.getCss()} />
            </div>
        );
    }
}

export {PureSlider};
