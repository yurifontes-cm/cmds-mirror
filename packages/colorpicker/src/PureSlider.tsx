import React, {PureComponent} from "react";
import classNames from "classnames";
import ReactDOM from "react-dom";
import {clamp} from '@cm-utils/clamp';

function noop() { }
const getDocument = element => element.ownerDocument;

class PureSlider extends PureComponent {
    constructor(props) {
        super(props);

        this.state = {
            active: false
        }
    }

    componentDidMount() {
        this.document = getDocument(ReactDOM.findDOMNode(this));
        this.rect = this.getBoundingRect();
    };

    startUpdates = (e) => {

        document.addEventListener("mousemove", this.handleUpdate);
        document.addEventListener("touchmove", this.handleUpdate);
        document.addEventListener("mouseup", this.stopUpdates);
        document.addEventListener("touchend", this.stopUpdates);

        e.preventDefault();
        const { x, y } = this.getPosition(e);

        this.rect = this.getBoundingRect();
        this.setState({ active: true });
        this.updatePosition(this.rect, x, y);
    };

    handleUpdate = (e) => {
        e.preventDefault();
        const { x, y } = this.getPosition(e);
        this.updatePosition(this.rect, x, y);
    };

    stopUpdates = () => {

        document.removeEventListener("mousemove", this.handleUpdate);
        document.removeEventListener("touchmove", this.handleUpdate);
        document.removeEventListener("mouseup", this.stopUpdates);
        document.removeEventListener("touchend", this.stopUpdates);

        this.setState({ active: false });
    };

    getPosition = (e) => {
        if (e.touches) {
            e = e.touches[0];
        }

        return {
            x: e.clientX,
            y: e.clientY
        };
    };

    getPercentageValue = (value) => {
        const { max = 1 } = this.props;
        return (value / max) * 100 + "%";
    };

    getScaledValue = (value) => {
        const { max = 1 } = this.props;
        return clamp(value, 0, 1) * max;
    };

    getBoundingRect = () => {
        return ReactDOM.findDOMNode(this).getBoundingClientRect();
    };

    updatePosition = (rect, clientX, clientY) => {
        const { vertical, onChange } = this.props

        const value = vertical ?
            (rect.bottom - clientY) / rect.height :
            (clientX - rect.left) / rect.width;

        onChange(this.getScaledValue(value));
    };

    getCss = () => {
        const { vertical, value } = this.props;
        const attr = vertical ? "bottom" : "left";

        return {
            [attr]: this.getPercentageValue(value),
        };
    };

    render() {
        const { vertical, background } = this.props
        const classes = classNames("slider", (vertical ? "vertical" : "horizontal"));

        return (
            <div
                className={classes}
                onMouseDown={this.startUpdates}
                onTouchStart={this.startUpdates}
            >
                <div className="track" style={{ background }} />
                <div className="pointer" style={this.getCss()} />
            </div>
        );
    }
}

export { PureSlider };
