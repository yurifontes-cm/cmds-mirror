import {render} from 'enzyme';
import React from 'react';
import {Select} from './Select';

describe('Select', () => {

    it('should render with the required qa hook based on id', () => {
        const wrapper = render(
            <Select id="testymctest" required={true}>
                <option>wat</option>
                <option>hokay</option>
                <option>yeaaay</option>
            </Select>
        );

        expect(wrapper.find('.qa-select-testymctest').length).toEqual(1);
    });
   

    it('should show required star if its required and showRequired star is true', () => {
        const wrapper = render(
            <Select id="yep" required={true} showRequiredStar={true}>
                <option>wat</option>
                <option>hokay</option>
                <option>yeaaay</option>
            </Select>
        );

        const wrapperNoRequired = render(
            <Select id="yep" required={false} showRequiredStar={true}>
                <option>wat</option>
                <option>hokay</option>
                <option>yeaaay</option>
            </Select>
        );

        expect(wrapper.find('.cmds-input-help-text--error').text()).toEqual('*');
        expect(wrapperNoRequired.find('.cmds-input-help-text--error').length).toEqual(0);
    });

    it('should accept the errorBlock attribute to set the position of the form-hint', () => {
        const wrapper = render(
            <Select id="yep" errorBlock={false} errorMessage="fark" isInvalid={true}>
                <option>wat</option>
                <option>hokay</option>
                <option>yeaaay</option>
            </Select>
        );

        expect(wrapper.find('.cmds-form-hint--no-block').length).toEqual(1);
    });

    it('should accept disabled', () => {
        const wrapper = render(
            <Select id="yep" disabled={true}>
                <option>wat</option>
                <option>hokay</option>
                <option>yeaaay</option>
            </Select>
        );

        expect(wrapper.find('select[disabled]').length).toEqual(1);
    });

    it('should display an error if it is invalid and has an error message', () => {
        const wrapper = render(
            <Select errorMessage="this is really invalid"
                id="yep"
                isInvalid={true}
            >
                <option>wat</option>
                <option>hokay</option>
            </Select>
        );

        expect(wrapper.find('.cmds-form-hint.is-invalid').text()).toEqual('this is really invalid');
    });

    it('should display a description', () => {
        const wrapper = render(
            <Select description="help meeeee"
                id="yep"
            >
                <option>wat</option>
                <option>hokay</option>
            </Select>
        );

        expect(wrapper.find('.cmds-form-hint').length).toEqual(1);
        expect(wrapper.find('.cmds-form-hint').text()).toEqual('help meeeee');

    });

    it('should work with an optGroup', () => {
        const wrapper = render(
            <Select id="yep">
                <optgroup label="Group 1">
                    <option>Option 1.1</option>
                </optgroup>
                <optgroup label="Group 2">
                    <option>Option 2.1</option>
                    <option>Option 2.2</option>
                </optgroup>
                <optgroup disabled={true}
                    label="Group 3"
                >
                    <option>Option 3.1</option>
                    <option>Option 3.2</option>
                    <option>Option 3.3</option>
                </optgroup>
            </Select>
        );

        expect(wrapper.find('optgroup').length).toBeGreaterThan(0);
    });

    it('should render a hidden label', () => {
        const wrapper = render(
            <Select hideLabel={true}
                id="yep"
            >
                <option>wat</option>
                <option>hokay</option>
            </Select>
        );

        expect(wrapper.find('.cmds-label.cmds-g-visuallyhidden').length).toEqual(1);
    });

    it('should render without the placeholder', () => {
        const wrapper = render(
            <Select hasPlaceholder={false}
                id="yep"
            >
                <option>wat</option>
                <option>hokay</option>
            </Select>
        );

        expect(wrapper.find('option[disabled]').length).toEqual(0);
    });
});
