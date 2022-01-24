import React, {PureComponent} from 'react';
import {ChartData} from './ChartDataType';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './ChartLegend.scss';

interface Props {
    /**
     * A Chart legend's data, as an array of objects.
     */
    data: ChartData[];
    /**
     * Makes a Chart legend be ignored by screen readers as some charts will always be accompanied by a textual representation.
     */
    isHidden: boolean;
    /**
     * Makes legend items stack on top of each other.
     */
    isStacked: boolean;
    /**
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook
     */
    qaOverride?: string;
    /**
     * Provides a way to manage visual breaking changes.
     */
    version?: 'legacy' | 'current' | 'next';
}

class ChartLegend extends PureComponent<Props, {}> {
    static defaultProps = {
        isHidden: true,
        isStacked: false,
        version: 'current',
    };

    render() {
        const {data, isHidden, isStacked, qaOverride, version} = this.props;

        const classList = classNames(
            {
                'cmds-chart-legend': true,
                [`cmds-chart-legend--version-${version}`]: true,
                'cmds-chart-legend--stacked': isStacked,
                [`qa-${qaOverride}`]: qaOverride,
            }
        );

        return (
            <ul aria-hidden={isHidden} className={classList}>
                {data.map(item => (
                    <li className={`cmds-chart-legend__item cmds-chart-legend__item--shade-${item.shade}`} key={item.id}>
                        {item.displayValue}
                    </li>
                ))}
            </ul>
        );
    }
}

export {ChartLegend};
