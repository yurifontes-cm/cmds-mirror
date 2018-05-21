import {mount, shallow} from 'enzyme';
import React from 'react';
import {Toast} from './Toast';

describe('Toast', () => {
    it('should render correctly', () => {
        const wrapper = shallow(
            <Toast>
                <h3 className="cmds-toast__heading">Journey off</h3>
                <p>No new subscribers will enter the journey.</p>
                <p>Existing subscribers will continue to move through the journey steps but no emails will be sent.</p>
            </Toast>
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should render when appearance prop is specified', () => {
        const wrapper = shallow(
            <Toast appearance="suggestion">
                <h3 className="cmds-toast__heading">Sign up forms</h3>
                <p>Make it easy for <a href="#">people to join your list</a> from your site, Facebook, or your iPad.</p>
            </Toast>
        );

        expect(wrapper).toMatchSnapshot();
    });
});
