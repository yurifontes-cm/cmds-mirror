import {AvatarMenu} from './AvatarMenu';
import React from 'react';
import {shallow} from 'enzyme';

describe('Avatar', () => {
    it('should display the name and avatar based on email', () => {
        const testComponent = shallow(<AvatarMenu name="Chris" email="chrisw@campaignmonitor.com" />);

        expect(testComponent).toMatchSnapshot();
    });
});
