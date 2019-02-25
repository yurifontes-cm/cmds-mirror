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
});
