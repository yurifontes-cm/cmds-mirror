import {mount, shallow} from 'enzyme';
import React from 'react';
import { CardLayout } from './index';

describe('CardLayout', () => {
    it('should work', () => {
        expect(true).toBe(true);
    })

    it('should apply cmds-l-card-layout--selectable class', () => {
        const wrapper = mount(
            <CardLayout isSelectable={true} />
        );

        expect(wrapper.find('.cmds-l-card-layout--selectable').length).toEqual(1);
    });

});
