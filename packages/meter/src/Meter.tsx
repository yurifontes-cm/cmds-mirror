import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import {MeterGauge, MeterIndicator} from './Icons';
import './Meter.scss';

interface MeterProps {
    color: string;
    value: number;
}

const meterTotalValue = 65;
const meterMaxDegree = 50;

/**
 * Display the meter gauge with different state.
 */
class Meter extends PureComponent<MeterProps> {
    static propTypes = {
        /** Color of the gauge */
        color: PropTypes.string,
        /** Ranged between 0 and 100  */
        value: PropTypes.number,
    };

    static defaultProps = {
        color: '#dcbd56',
        value: 50,
    };

    render() {
        const {color, value} = this.props;

        // Need `meterTotalValue * 2` at the end as the negative stroke-dashoffset is not working with Safari so force to make it positive.
        const meterValue = (meterTotalValue * value) / 100 - meterTotalValue + meterTotalValue * 2;
        let meterDegree = 0;

        meterDegree = (value % 180) - meterMaxDegree;

        return (
            <div className="cmds-meter">
                <MeterGauge color={color} value={meterValue} />
                <MeterIndicator degree={meterDegree} />
            </div>
        );
    }
}

export {Meter};
