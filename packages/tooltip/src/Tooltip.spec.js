import {mount, render} from 'enzyme';
import React from 'react';
import {Tooltip} from './Tooltip';

describe('Tooltip', () => {
    it('should have the correct qa hook', () => {
        const wrapper = mount(
            <Tooltip id="test-1-tip">
                <p>Target</p>
                <div>Hey I’m just a little tooltip! 👋</div>
            </Tooltip>
        );

        expect(wrapper.find('.qa-tooltip-test-1-tip').length).toEqual(1);
    });
});
