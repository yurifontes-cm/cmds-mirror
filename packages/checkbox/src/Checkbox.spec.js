import expect from 'expect';
import {mount, shallow} from 'enzyme';
import React from 'react';
import {Checkbox} from './Checkbox';

describe('Checkbox', () => {
    it('should render', () => {
        const wrapper = mount(
            <Checkbox
                id="book-copy"
                label="Please send me a copy of the book"
            />
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should render `label` attribute', () => {
        const wrapper = mount(
            <Checkbox
                id="book-copy"
                label="Please send me a copy of the book"
            />
        );

        const {label} = wrapper.props();

        expect({label}).toMatchSnapshot();
    });

    it('should render `disabled` attribute when `disabled` is `true`', () => {
        const wrapper = mount(
            <Checkbox
                disabled={true}
                id="disabled"
                label="Disabled checkbox"
            />
        );

        const {disabled} = wrapper.props();

        expect({disabled}).toMatchSnapshot();
    });

    it('should render `cmds-checkbox-help-text--error` when `isInvalid` is `true`', () => {
        const wrapper = mount(
            <Checkbox
                errorMessage="Sorry, but that is not a valid move in Chess"
                id="invalid"
                isInvalid={true}
                label="You cannot do that"
            />
        );

        expect(wrapper.find('.cmds-checkbox-help-text--error').length).toEqual(1);
    });

    it('should render `cmds-checkbox-help-text` when `description` is provided', () => {
        const wrapper = mount(
            <Checkbox description="A hauntingly beautiful flavour that will melt in your mouth"
                id="description"
                label="Chocolate"
            />
        );

        expect(wrapper.find('.cmds-checkbox-help-text').length).toEqual(1);
    });
});

