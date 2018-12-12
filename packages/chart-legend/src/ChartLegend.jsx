import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './ChartLegend.scss';

/**
 * The Chart legend is a legend/key that gives context to a chart.
 */
class ChartLegend extends PureComponent {
    static propTypes = {
        /**
         * A Chart legend's data, as an array of objects.
         */
        data: PropTypes.arrayOf(
            PropTypes.shape({
                /**
                 * A value for a legend item which is the name of its data set.
                 */
                displayValue: PropTypes.string.isRequired,
                /**
                 * A unique identifier for the component.
                 */
                id: PropTypes.string.isRequired,
                /**
                 * The shade of blue for a legend item.
                 */
                shade: PropTypes.oneOf([
                    '100',
                    '300',
                    '500',
                    '700',
                    '900',
                ]),
            })
        ).isRequired,
        /**
         * Makes a Chart legend be ignored by screen readers as some charts will always be accompanied by a textual representation.
         */
        isHidden: PropTypes.bool,
        /**
         * Makes legend items stack on top of each other.
         */
        isStacked: PropTypes.bool,
    };

    static defaultProps = {
        isHidden: true,
    }

    render() {
        const {
            className,
            data,
            isHidden,
            isStacked,
        } = this.props;

        const classList = classNames({
            'cmds-chart-legend': true,
            'cmds-chart-legend--stacked': isStacked,
        }, className);

        return (
            <ul
                aria-hidden={isHidden}
                className={classList}
            >
                {
                    data.map(item => (
                        <li
                            className={`cmds-chart-legend__item cmds-chart-legend__item--shade-${item.shade}`}
                            key={item.id}
                        >
                            {item.displayValue}
                        </li>
                    ))
                }
            </ul>
        );
    }
}

export {ChartLegend};
