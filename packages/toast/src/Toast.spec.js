import {mount, shallow} from 'enzyme';
import React from 'react';
import {Toast} from './Toast';

/**
 * TESTS
 * it should render correctly
 * it should show the different appearances: notification, suggestion
 * it should accept the function for toggle active
 * it should accept children
 */
describe('Toast', () => {
    it('should render the correct qa hook', () => {
        const wrapper = shallow(
            <Toast id="testymctest">
                <h3 className="cmds-toast__heading">Journey off</h3>
                <p>No new subscribers will enter the journey.</p>
                <p>Existing subscribers will continue to move through the journey steps but no emails will be sent.</p>
            </Toast>
        );

        expect(wrapper.find('.qa-toast-testymctest').length).toEqual(1);
    });

});
