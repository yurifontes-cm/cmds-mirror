import {Avatar} from './Avatar';
import React from 'react';
import {mount} from 'enzyme';

describe('Avatar', () => {
    it('should display the name and avatar based on email', () => {
        const testComponent = mount(<Avatar name="Chris" email="chrisw@campaignmonitor.com" />);
        expect(testComponent).toMatchSnapshot();
    });
});
