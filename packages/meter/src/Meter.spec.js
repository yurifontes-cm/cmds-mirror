import {mount, shallow} from 'enzyme';
import React from 'react';
import {Meter} from './index';
import {MeterGauge, MeterIndicator} from './Icons';

describe('Meter', () => {
    it('shows meter gauge', () => {
        const wrapped = shallow(<Meter />);

        expect(wrapped.find(MeterGauge).length).toEqual(1);
    });

    it('shows meter indicator', () => {
        const wrapped = shallow(<Meter />);

        expect(wrapped.find(MeterIndicator).length).toEqual(1);
    });
});
