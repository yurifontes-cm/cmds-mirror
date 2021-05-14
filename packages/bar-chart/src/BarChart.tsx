import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './BarChart.scss';

const colourMap = Object.freeze(['green-300', 'blue-500', 'grey-900', 'orange-400']);

interface BarData {
    id: string;
    maxValue: number;
    value: number;
}

interface Props {
    data: BarData[];
    qaOverride?: string;
    version?: 'legacy' | 'current' | 'next';
}

class BarChart extends PureComponent<Props, {}> {
    static propTypes = {
        /**
         * A Bar chart’s data as an array of objects.
         */
        data: PropTypes.arrayOf(
            PropTypes.shape({
                /**
                 * A unique identifier for the component.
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
        /**
         * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook
         */
        qaOverride: PropTypes.string,
        /**
         * Provides a way to manage visual breaking changes.
         */
        version: PropTypes.oneOf(['legacy', 'current', 'next']),
    };

    render() {
        const {data, qaOverride, version = 'current'} = this.props;

        const classList = classNames(
            {
                'cmds-bar-chart': true,
                [`qa-${qaOverride}`]: qaOverride,
                [`cmds-bar-chart--version-${version}`]: version,
            }
        );

        return (
            <div aria-hidden={true} className={classList}>
                {data.map((item, i) => (
                    <span className="cmds-bar-chart__item" key={item.id}>
                        <span
                            className={`cmds-bar-chart__item-value cmds-bar-chart__item-value--${colourMap[i % colourMap.length]}`}
                            style={{transform: `scaleX(${item.value / item.maxValue})`}}
                        />
                    </span>
                ))}
            </div>
        );
    }
}

export {BarChart};
