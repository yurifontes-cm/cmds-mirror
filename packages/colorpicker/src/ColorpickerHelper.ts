import React, {PureComponent} from 'react';
import ReactDOM from 'react-dom';
import {clamp} from '@cm-utils/clamp';

type onChangeProps = {
    startUpdates: (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => void;
    getPercentageValue: (value: number) => string;
    getCss: () => {};
};

type PureSliderProps = {
    max: number;
    vertical?: boolean;
    value?: number;
    render: (onChangeProps: onChangeProps) => JSX.Element;
    onChange: (x: number, y?: number) => void;
};

class ColorpickerHelper extends PureComponent<PureSliderProps> {
    rect!: ClientRect;

    componentDidMount() {
        this.rect = this.getBoundingRect();
    }

    startUpdates = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>): void => {
        document.addEventListener('mousemove', this.handleUpdate);
        document.addEventListener('touchmove', this.handleUpdate);
        document.addEventListener('mouseup', this.stopUpdates);
        document.addEventListener('touchend', this.stopUpdates);

        e.preventDefault();
        const {x, y} = this.getPosition(e as any);

        this.rect = this.getBoundingRect();
        this.updatePosition(this.rect, x, y);
    };

    handleUpdate = (e: MouseEvent | TouchEvent): void => {
        e.preventDefault();
        const {x, y} = this.getPosition(e as any);

        this.updatePosition(this.rect, x, y);
    };

    stopUpdates = () => {
        document.removeEventListener('mousemove', this.handleUpdate);
        document.removeEventListener('touchmove', this.handleUpdate);
        document.removeEventListener('mouseup', this.stopUpdates);
        document.removeEventListener('touchend', this.stopUpdates);
    };

    // eslint-disable
    getPosition = (e: React.MouseEvent | TouchEvent): {x: number; y: number} => {
        const eventTouch = (e as TouchEvent).touches ? (e as TouchEvent).touches[0] : event;

        return {
            x: (e as React.MouseEvent).clientX,
            y: (e as React.MouseEvent).clientY,
        };
    };
    // eslint-enable

    getPercentageValue = (value: number) => {
        const {max = 1} = this.props;

        return (value / max) * 100 + '%';
    };

    getScaledValue = (value: number) => {
        const {max = 1} = this.props;

        return clamp(value, 0, 1) * max;
    };

    getBoundingRect = () => {
        const colorComponent = ReactDOM.findDOMNode(this) as HTMLDivElement;

        return colorComponent.getBoundingClientRect();
    };

    updatePosition = (rect: ClientRect, clientX: number, clientY: number) => {
        const {vertical, onChange} = this.props;

        if (vertical === undefined) {
            // MapSquare
            const x = (clientX - rect.left) / rect.width;
            const y = (rect.bottom - clientY) / rect.height;

            onChange(this.getScaledValue(x), this.getScaledValue(y));
        } else {
            // PureSlider
            const value = vertical ? (rect.bottom - clientY) / rect.height : (clientX - rect.left) / rect.width;

            onChange(this.getScaledValue(value));
        }
    };

    getCss = () => {
        const {vertical, value} = this.props;
        const attr = vertical ? 'bottom' : 'left';

        return {
            [attr]: this.getPercentageValue(value!),
        };
    };

    render() {
        return this.props.render({
            startUpdates: this.startUpdates,
            getPercentageValue: this.getPercentageValue,
            getCss: this.getCss,
        });
    }
}

export {ColorpickerHelper};
