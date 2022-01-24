import React, {PureComponent} from 'react';
import {BarData} from './BarDataType';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './BarChart.scss';

const colourMap = Object.freeze(['green-300', 'blue-500', 'grey-900', 'orange-400']);

interface Props {
    /**
     * Data for the component.
     */
    data: BarData[];
    /**
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook
     */
    qaOverride?: string;
    /**
     * Provides a way to manage visual breaking changes.
     */
    version?: 'legacy' | 'current' | 'next';
}

class BarChart extends PureComponent<Props, {}> {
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
