import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './ChartLegend.scss';

interface ChartData {
    displayValue: string;
    id: string;
    shade: '100' | '300' | '500' | '700' | '900';
}
interface Props {
    data: ChartData[];
    isHidden: boolean;
    isStacked: boolean;
    qaOverride?: string;
    version?: 'legacy' | 'current' | 'next';
}

class ChartLegend extends PureComponent<Props, {}> {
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
                shade: PropTypes.oneOf(['100', '300', '500', '700', '900']),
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
        /**
         * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook
         */
        qaOverride: PropTypes.string,
        /**
         * Provides a way to manage visual breaking changes.
         */
        version: PropTypes.oneOf(['legacy', 'current', 'next']),
    };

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
