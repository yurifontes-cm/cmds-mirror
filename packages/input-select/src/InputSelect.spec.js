import {mount, shallow} from 'enzyme';
import React from 'react';
import {InputSelect} from './InputSelect';
import {Button} from '@cmds/button';

describe('InputSelect', () => {
    it('render correctly', () => {
        const testComponent = mount(
            <InputSelect defaultValue=""
                id="test"
                label="Hello, is it me you're looking for?">
                <option>minutes</option>
                <option>hours</option>
                <option>days</option>
                <option>months</option>
            </InputSelect>
        );

        expect(testComponent.find('.cmds-input-select').length).toEqual(1);
    });

    it('render with placeholder', () => {
        const testComponent = mount(
            <InputSelect
                defaultValue=""
                id="test"
                label="Hello, is it me you're looking for?"
                noop="yep"
                placeholderText="You should write something"
            >
                <option>minutes</option>
                <option>hours</option>
                <option>days</option>
                <option>months</option>
            </InputSelect>
        );

        expect(testComponent).toMatchSnapshot();
    });

    it('render errors', () => {
        const testComponent = mount(
            <InputSelect errorMessage="Uh oh! Spaghettio"
                id="test"
                isInvalid={true}
                label="Standard with error">
                <option>is this</option>
                <option>real life</option>
                <option>is this just</option>
                <option>fantasy</option>
                <option>caught in a landslide</option>
            </InputSelect>
        );

        // todo: use qa-hook

        expect(testComponent.find('#test-input-select-helper').text()).toEqual('Uh oh! Spaghettio');
    });

    it('render disabled', () => {
        const testComponent = mount(
            <InputSelect defaultValue=""
                disabled={true}
                id="test"
                label="Disabled"
                selectPlaceHolderText="Please...">
                <option>is this</option>
                <option>real life</option>
                <option>is this just</option>
                <option>fantasy</option>
                <option>caught in a landslide</option>
            </InputSelect>
        );

        expect(testComponent.find('.cmds-input').props().disabled).toEqual(true);
        expect(testComponent.find('select').props().disabled).toEqual(true);
    });

    it('should render the selected value on the select box', () => {
        const testComponent = mount(
            <InputSelect defaultValue=""
                disabled={true}
                id="test"
                label="Disabled"
                selectPlaceHolderText="Please..."
                selectValue="1">
                <option value="0">is this</option>
                <option value="1">real life</option>
                <option value="2">is this just</option>
                <option value="3">fantasy</option>
                <option value="4">caught in a landslide</option>
            </InputSelect>
        );

        const selectbox = testComponent.find('select');
        const input = testComponent.find('input');

        expect(selectbox.props().value).toEqual('1');
        expect(input.props().value).toEqual(undefined);
    });

    it('should render the inputValue on the input', () => {
        const testComponent = mount(
            <InputSelect defaultValue=""
                disabled={true}
                id="test"
                inputValue="bob"
                label="Disabled"
                selectPlaceHolderText="Please...">
                <option value="0">is this</option>
                <option value="1">real life</option>
                <option value="2">is this just</option>
                <option value="3">fantasy</option>
                <option value="4">caught in a landslide</option>
            </InputSelect>
        );

        const selectbox = testComponent.find('select');
        const input = testComponent.find('input');

        expect(selectbox.props().value).toEqual(undefined);
        expect(input.props().value).toEqual('bob');
    });

    it('should have extendable class names', () => {
        const testComponent = shallow(
            <InputSelect
                className="yay"
                defaultValue=""
                disabled={true}
                id="test"
                inputValue="bob"
                label="Disabled"
                selectPlaceHolderText="Please..."
            >
                <option value="0">is this</option>
                <option value="1">real life</option>
                <option value="2">is this just</option>
                <option value="3">fantasy</option>
                <option value="4">caught in a landslide</option>
            </InputSelect>
        );

        expect(testComponent.find('.yay').length).toEqual(1);
    });
});
