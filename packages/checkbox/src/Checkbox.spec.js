import {mount} from 'enzyme';
import React from 'react';
import {Checkbox} from './Checkbox';

describe('Checkbox', () => {
    it('should render', () => {
        const wrapper = mount(<Checkbox id="book-copy"
            label="Please send me a copy of the book" />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render `label` attribute', () => {
        const wrapper = mount(<Checkbox id="book-copy"
            label="Please send me a copy of the book" />);

        expect(wrapper.find('.cmds-checkbox-label').text()).toEqual('Please send me a copy of the book');
    });

    it('should render `disabled` attribute when `disabled` is `true`', () => {
        const wrapper = mount(<Checkbox disabled={true}
            id="disabled"
            label="Disabled checkbox" />);

        expect(wrapper.find('input[disabled]').length).toEqual(1);
    });

    it('should only show the required star if required and showRequiredStar is set to true', () => {
        const allConditions = mount(<Checkbox id="itsrequired"
            label="Requiredstar checkbox"
            required={true}
            showRequiredStar={true} />);

        const someConditions = mount(<Checkbox id="itsrequired"
            label="Requiredstar checkbox"
            required={false}
            showRequiredStar={true} />);

        expect(allConditions.find('.cmds-checkbox__required-star').text()).toEqual(' *');
        expect(someConditions.find('.cmds-checkbox__required-star').length).toEqual(0);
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
        expect(wrapper.find('.cmds-checkbox-help-text--error').text()).toEqual('Sorry, but that is not a valid move in Chess');
    });

    it('should render `cmds-checkbox-help-text` when `description` is provided', () => {
        const wrapper = mount(
            <Checkbox description="A hauntingly beautiful flavour that will melt in your mouth"
                id="description"
                label="Chocolate" />
        );

        expect(wrapper.find('.cmds-checkbox-help-text').length).toEqual(1);
    });
});
