import {mount, shallow} from 'enzyme';
import React from 'react';
import { RadioPanel } from './RadioPanel';

/**
 * TESTS
 * it should render the different appearance options
 * compact/none
 * it should have an extensible class
 * it should accept checked
 * it should render the description
 * it should accept the groupName
 * it should accept the heading
 * it should accept the id
 */
describe('RadioPanel', () => {
    it('should render', () => {
        const wrapper = mount(
            <RadioPanel
                description="This is a description"
                groupName="story"
                heading="Heading here"
                id="choice"
            />
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should render', () => {
        const wrapper = mount(
            <RadioPanel
                appearance="compact"
                description="This is a description"
                groupName="story"
                heading="Heading here"
                id="choice"
            />
        );

        expect(wrapper).toMatchSnapshot();
    });
});
