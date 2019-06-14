import React from 'react';
import {MemberMenu} from './MemberMenu';
import {mount} from 'enzyme';

describe('SecondaryMenu', () => {
    it('should render correctly for direct', () => {
        const testComponent = mount(<MemberMenu permissions={{isAdmin: true}} accountType="Direct" />);
    });

    it('should render correctly for agency', () => {
        const testComponent = mount(<MemberMenu permissions={{isAdmin: true}} accountType="Agency" />);
    });
});
