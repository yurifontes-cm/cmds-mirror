import {mount, shallow} from 'enzyme';
import React from 'react';
import { CheckboxGroup } from './CheckboxGroup';
import { Checkbox } from './Checkbox';

describe('CheckboxGroup', () => {
    it('should render', () => {
        const wrapper = mount(
            <CheckboxGroup id="test-1-tip">
                <Checkbox id="child1" label="food" defaultChecked={true} />
                <Checkbox id="child2" label="drinks" defaultChecked={true} />
                <Checkbox id="child3" label="dessert" />
                <Checkbox id="child4" label="food" defaultChecked={true} />
                <Checkbox id="child5" label="drinks" defaultChecked={true} />
                <Checkbox id="child6" label="dessert" />
            </CheckboxGroup>
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should render `ul` with items when CheckboxGroup is used', () => {
        const wrapper = mount(
            <CheckboxGroup
                id="parent"
                label="food selection"
            >
                <Checkbox id="child1" label="food" />
                <Checkbox id="child2" label="drinks" />
                <Checkbox id="child3" label="dessert" defaultChecked={true} />
            </CheckboxGroup>
        );

        expect(wrapper.find('.cmds-checkbox-group-list').length).toEqual(1);
    });
});
