import expect from 'expect';
import {mount, shallow} from 'enzyme';
import React from 'react';
import {Input} from './Input';

describe('Input', () => {
    it('should render correctly', () => {
        const wrapper = mount(<Input id="yep"
            label="Standard input"
                              />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render with a placeholder', () => {
        const wrapper = mount(<Input id="yep"
            label="Standard with placeholder"
            placeholder="wat"
                              />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render with a description', () => {
        const wrapper = mount(<Input description="Write in the input"
            id="wat"
            label="Standard with description"
                              />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should show an error', () => {
        const wrapper = mount(<Input errorMessage="Uh oh! Spaghettio"
            id="wat"
            isInvalid={true}
            label="Standard with error"
                              />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render disabled', () => {
        const wrapper = mount(<Input disabled={true}
            id="oops"
            label="Disabled"
                              />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render with a hidden label', () => {
        const wrapper = mount(<Input id="hide" hideLabel={true}
            label="Hide me!"
                              />);

        expect(wrapper).toMatchSnapshot();
    });
});
