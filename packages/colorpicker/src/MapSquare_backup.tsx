import React, {PureComponent} from 'react';
import ReactDOM from 'react-dom';
import classNames from 'classnames';
import {clamp} from '@cm-utils/clamp';

type MapSquareProps = {
    backgroundColor: string;
    className: string;
    x: number;
    y: number;
};

type MapSquareState = {
    active: boolean;
};

const getDocument = (element: HTMLElement) => element.ownerDocument;

class MapSquare extends PureComponent<MapSquareProps, MapSquareState> {
    constructor(props: MapSquareProps) {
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

    handleUpdate = (e) => {
        e.preventDefault();
        const {x, y} = this.getPosition(e);

        this.updatePosition(this.rect, x, y);
    };

    stopUpdates = () => {
        document.removeEventListener('mousemove', this.handleUpdate);
        document.removeEventListener('touchmove', this.handleUpdate);
        document.removeEventListener('mouseup', this.stopUpdates);
        document.removeEventListener('touchend', this.stopUpdates);

        this.setState({active: false});
    };

    // eslint-disable
    getPosition = (e) => {
        if (e.touches) {
            // eslint-disable-next-line prefer-destructuring
            e = e.touches[0];
        }

        return {
            x: e.clientX,
            y: e.clientY,
        };
    };
    // eslint-enable

    getPercentageValue = (value) => {
        const {max = 1} = this.props;

        return (value / max) * 100 + '%';
    };

    getScaledValue = (value) => {
        const {max = 1} = this.props;

        return clamp(value, 0, 1) * max;
    };

    getBoundingRect = () => {
        return ReactDOM.findDOMNode(this).getBoundingClientRect();
    };

    updatePosition = (rect, clientX, clientY) => {
        const {onChange} = this.props;
        const x = (clientX - rect.left) / rect.width;
        const y = (rect.bottom - clientY) / rect.height;

        // console.log(this.getScaledValue(x), this.getScaledValue(y));

        onChange(this.getScaledValue(x), this.getScaledValue(y));
    };

    render() {
        const {y = 0, x = 0, backgroundColor = 'transparent', className = ''} = this.props;
        const {active} = this.state;

        const classes = classNames('map', className, {active});

        return (
            <div className={classes} onMouseDown={this.startUpdates} onTouchStart={this.startUpdates}>
                <div className="background" style={{backgroundColor}} />
                <div
                    className="pointer"
                    style={{
                        left: this.getPercentageValue(x),
                        bottom: this.getPercentageValue(y),
                    }}
                />
            </div>
        );
    }
}

export {MapSquare};
