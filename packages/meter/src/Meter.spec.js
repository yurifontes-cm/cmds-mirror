import {render, fireEvent} from '@testing-library/react';
import React from 'react';
import {Meter} from './index';
import {MeterGauge, MeterIndicator} from './Icons';

describe('Meter', () => {
    it('shows meter gauge component', () => {
        const {container} = render(<Meter />);

        expect(container.querySelector('.cmds-meter-gauge')).toBeTruthy();
    });

    it('shows meter gauge class', () => {
        const {container} = render(<MeterGauge />);

        expect(container.querySelector('.cmds-meter-gauge')).toBeTruthy();
    });


    it('shows meter indicator class', () => {
        const {container} = render(<MeterIndicator />);

        expect(container.querySelector('.cmds-meter-indicator')).toBeTruthy();
    });
});
