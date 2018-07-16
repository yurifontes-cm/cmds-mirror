import {mount, shallow} from 'enzyme';
import React from 'react';
import { RadioPanel } from './RadioPanel';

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
