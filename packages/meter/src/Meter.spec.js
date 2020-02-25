import {mount, shallow} from 'enzyme';
import React from 'react';
import {Meter} from './index';
import {MeterGauge, MeterIndicator} from './Icons';

describe('Meter', () => {
    it('shows meter gauge component', () => {
        const wrapped = shallow(<Meter />);

        expect(wrapped.find(MeterGauge).length).toEqual(1);
    });

    it('shows meter gauge class', () => {
        const wrapped = shallow(<MeterGauge />);

        expect(wrapped.find('.cmds-meter-gauge').length).toEqual(1);
    });

    it('shows meter indicator component', () => {
        const wrapped = shallow(<Meter />);

        expect(wrapped.find(MeterIndicator).length).toEqual(1);
    });

    it('shows meter indicator class', () => {
        const wrapped = shallow(<MeterIndicator />);

        expect(wrapped.find('.cmds-meter-indicator').length).toEqual(1);
    });
});
