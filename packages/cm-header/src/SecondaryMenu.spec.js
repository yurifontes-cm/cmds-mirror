import React from 'react';
import {SecondaryMenu} from './SecondaryMenu';
import {mount} from 'enzyme';

describe('SecondaryMenu', () => {
    it('should render correctly for direct', () => {
        const testComponent = mount(<SecondaryMenu accountType="direct" />);
    });

    it('should render correctly for agency', () => {
        const testComponent = mount(<SecondaryMenu accountType="agency" />);
    });
});
