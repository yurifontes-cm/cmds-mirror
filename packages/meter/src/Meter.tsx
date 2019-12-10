import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import {MeterGauge, MeterIndicator} from './Icons';
import './Meter.scss';

interface MeterProps {
    color: string;
    length: number;
}

const meterTotalLength = 65;
const meterMaxDegree = 50;

/**
 * Display the meter gauge with different state.
 */
class Meter extends PureComponent<MeterProps> {
    static propTypes = {
        /** Color of the gauge */
        color: PropTypes.string,
        /** Ranged between 0 and 100  */
        length: PropTypes.number,
    };

    static defaultProps = {
        color: '#dcbd56',
        length: 50,
    };

    render() {
        const {color, length} = this.props;

        // Need `meterTotalLength * 2` at the end as the negative stroke-dashoffset is not working with Safari so force to make it positive.
        const meterLength = (meterTotalLength * length) / 100 - meterTotalLength + meterTotalLength * 2;
        let meterDegree = 0;

        meterDegree = (length % 180) - meterMaxDegree;

        return (
            <div className="c-meter">
                <MeterGauge color={color} length={meterLength} />
                <MeterIndicator degree={meterDegree} />
            </div>
        );
    }
}

export {Meter};
