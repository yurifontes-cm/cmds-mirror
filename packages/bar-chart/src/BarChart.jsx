import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './BarChart.scss';

const colourMap = Object.freeze([
    'green-300',
    'grey-900',
    'orange-400',
    'blue-500',
    'red-400',
    'grey-800',
]);

/**
 * A set of horizontal bars that visually represents data.
 */
class BarChart extends PureComponent {
    static propTypes = {
        /**
         * A Bar chart’s data as an array of objects.
         */
        data: PropTypes.arrayOf(
            PropTypes.shape({
                /**
                 * A unique id for a Bar sparkline's bar.
                 */
                id: PropTypes.string.isRequired,
                /**
                 * A Bar sparkline bar's maximum value.
                 */
                maxValue: PropTypes.number.isRequired,
                /**
                 * A Bar sparkline bar's value.
                 */
                value: PropTypes.number.isRequired,
            })
        ).isRequired,
    };

    render() {
        const {
            children,
            className,
            data,
        } = this.props;

        const classList = classNames({
            'cmds-bar-chart': true,
        }, className);

        return (
            <div
                aria-hidden={true}
                className={classList}
            >
                {
                    data.map((item, i) => (
                        <span
                            className="cmds-bar-chart__item"
                            key={item.id}
                        >
                            <span
                                className={`cmds-bar-chart__item-value cmds-bar-chart__item-value--${colourMap[i % colourMap.length]}`}
                                style={{transform: `scaleX(${item.value / item.maxValue})`}}
                            />
                        </span>
                    ))
                }
            </div>
        )
    }
};

export { BarChart };
