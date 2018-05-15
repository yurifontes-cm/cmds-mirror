import {mount, shallow} from 'enzyme';
import React from 'react';
import {Input} from './Input';
import {Button} from '../../Button';

describe('Input', () => {
    it('should render correctly', () => {
        const wrapper = shallow(<Input id="yep"
            label="Standard input"
        />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render focussed', () => {
        const wrapper = shallow(<Input id="yep"
            isFocused={true}
            label="Standard with placeholder"
            placeholder="wat"
        />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render with a placeholder', () => {
        const wrapper = shallow(<Input id="yep"
            label="Standard with placeholder"
            placeholder="wat"
        />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render with a description', () => {
        const wrapper = shallow(<Input description="Write in the input"
            id="wat"
            label="Standard with description"
        />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should show an error', () => {
        const wrapper = shallow(<Input errorMessage="Uh oh! Spaghettio"
            id="wat"
            isInvalid={true}
            label="Standard with error"
        />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render disabled', () => {
        const wrapper = shallow(<Input disabled={true}
            id="oops"
            label="Disabled"
        />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render with a required attribute and star', () => {
        const wrapper = shallow(<Input
            id="required"
            label="Required"
            required={true}
            showRequiredStar={true}
        />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render with a hidden label', () => {
        const wrapper = shallow(<Input hideLabel={true}
            id="hide"
            label="Hide me!"
        />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render with a button', () => {
        const wrapper = mount(<React.Fragment>
            <Input
                id="input-required"
                label="Your alias"
                required={true}
                showRequiredStar={true}
            />
            <Button>Search</Button>
        </React.Fragment>);

        expect(wrapper).toMatchSnapshot();
    });
});
