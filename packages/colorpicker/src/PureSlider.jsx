import React, {PureComponent} from 'react';
import classNames from 'classnames';
import ReactDOM from 'react-dom';
import {clamp} from '@cm-utils/clamp';

// const getDocument = (element: HTMLElement) => element.ownerDocument;
const getDocument = (element) => element.ownerDocument;

// interface PureSliderProps {
//     max?: number;
//     vertical: any;
//     background: any;
//     value: any;
//     onChange: any;
// }

// interface ClientRect {
//     width: number;
//     height: number;
//     left: number;
//     bottom: number;
// }

// interface PureSliderState {
//     active: boolean;
// }

// class PureSlider extends PureComponent<PureSliderProps, PureSliderState> {
class PureSlider extends PureComponent {
    // public rect: any;

    constructor(props) {
        super(props);

        this.state = {
            active: false,
        };
    }

    componentDidMount() {
        this.document = getDocument(ReactDOM.findDOMNode(this));
        this.rect = this.getBoundingRect();
    }

    startUpdates = (e) => {
        document.addEventListener('mousemove', this.handleUpdate);
        document.addEventListener('touchmove', this.handleUpdate);
        document.addEventListener('mouseup', this.stopUpdates);
        document.addEventListener('touchend', this.stopUpdates);

        e.preventDefault();
        const {x, y} = this.getPosition(e);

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

    getPosition = (event) => {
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
        const {vertical, background} = this.props;
        const classes = classNames('slider', vertical ? 'vertical' : 'horizontal');

        return (
            <div className={classes} onMouseDown={this.startUpdates} onTouchStart={this.startUpdates}>
                <div className="track" style={{background}} />
                <div className="pointer" style={this.getCss()} />
            </div>
        );
    }
}

export {PureSlider};
