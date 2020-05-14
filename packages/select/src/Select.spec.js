import {render, fireEvent} from '@testing-library/react';
import React from 'react';
import {Select} from './Select';

describe('Select', () => {

    it('should render with the required qa hook based on id', () => {
        const {container} = render(
            <Select id="testymctest" required={true}>
                <option>wat</option>
                <option>hokay</option>
                <option>yeaaay</option>
            </Select>
        );

        expect(container.querySelector('.qa-select-testymctest')).toBeTruthy();
    });
   

    it('should show required star if its required and showRequired star is true', () => {
        const {container} = render(
            <Select id="yep" required={true} showRequiredStar={true}>
                <option>wat</option>
                <option>hokay</option>
                <option>yeaaay</option>
            </Select>
        );

        const {container: wrapperNoRequired} = render(
            <Select id="yep" required={false} showRequiredStar={true}>
                <option>wat</option>
                <option>hokay</option>
                <option>yeaaay</option>
            </Select>
        );

        expect(container.querySelector('.cmds-input-help-text--error').textContent).toEqual('*');
        expect(wrapperNoRequired.querySelector('.cmds-input-help-text--error')).toBeFalsy();
    });

    it('should accept the errorBlock attribute to set the position of the form-hint', () => {
        const {container} = render(
            <Select id="yep" errorBlock={false} errorMessage="fark" isInvalid={true}>
                <option>wat</option>
                <option>hokay</option>
                <option>yeaaay</option>
            </Select>
        );

        expect(container.querySelector('.cmds-form-hint--no-block')).toBeTruthy();
    });

    it('should accept disabled', () => {
        const {container} = render(
            <Select id="yep" disabled={true}>
                <option>wat</option>
                <option>hokay</option>
                <option>yeaaay</option>
            </Select>
        );

        expect(container.querySelector('select[disabled]')).toBeTruthy();
    });

    it('should display an error if it is invalid and has an error message', () => {
        const {container} = render(
            <Select errorMessage="this is really invalid"
                id="yep"
                isInvalid={true}
            >
                <option>wat</option>
                <option>hokay</option>
            </Select>
        );

        expect(container.querySelector('.cmds-form-hint.is-invalid').textContent).toEqual('this is really invalid');
    });

    it('should display a description', () => {
        const {container} = render(
            <Select description="help meeeee"
                id="yep"
            >
                <option>wat</option>
                <option>hokay</option>
            </Select>
        );

        expect(container.querySelector('.cmds-form-hint')).toBeTruthy();
        expect(container.querySelector('.cmds-form-hint').textContent).toEqual('help meeeee');

    });

    it('should work with an optGroup', () => {
        const {container} = render(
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

        expect(container.querySelectorAll('optgroup').length).toBeGreaterThan(0);
    });

    it('should render a hidden label', () => {
        const {container} = render(
            <Select hideLabel={true}
                id="yep"
            >
                <option>wat</option>
                <option>hokay</option>
            </Select>
        );

        expect(container.querySelector('.cmds-label.cmds-g-visuallyhidden')).toBeTruthy();
    });

    it('should render without the placeholder', () => {
        const {container} = render(
            <Select hasPlaceholder={false}
                id="yep"
            >
                <option>wat</option>
                <option>hokay</option>
            </Select>
        );

        expect(container.querySelector('option[disabled]')).toBeFalsy();
    });
});
