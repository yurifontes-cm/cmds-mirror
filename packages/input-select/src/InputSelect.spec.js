import {mount, shallow} from 'enzyme';
import React from 'react';
import {InputSelect} from './InputSelect';
import {Button} from '@cmds/button';

describe('InputSelect', () => {
    it('render correctly', () => {
        const testComponent = mount(
            <InputSelect defaultValue=""
                id="test"
                label="Hello, is it me you're looking for?"
            >
                <option>minutes</option>
                <option>
                    hours
                </option>
                <option>days</option>
                <option>months</option>
            </InputSelect>
        );

        expect(testComponent).toMatchSnapshot();
    });

    it('render with placeholder', () => {
        const testComponent = mount(
            <InputSelect defaultValue=""
                id="test"
                noop="yep"
                label="Hello, is it me you're looking for?"
                placeholderText="You should write something"
            >
                <option>minutes</option>
                <option>
                    hours
                </option>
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
                label="Standard with error"
            >
                <option>is this</option>
                <option>real life</option>
                <option>is this just</option>
                <option>fantasy</option>
                <option>caught in a landslide</option>
            </InputSelect>
        );

        expect(testComponent).toMatchSnapshot();
    });

    it('render disabled', () => {
        const testComponent = mount(
            <InputSelect defaultValue=""
                disabled={true}
                id="test"
                label="Disabled"
                selectPlaceHolderText="Please..."
            >
                <option>is this</option>
                <option>real life</option>
                <option>is this just</option>
                <option>fantasy</option>
                <option>caught in a landslide</option>
            </InputSelect>
        );

        expect(testComponent).toMatchSnapshot();
    });

    it('render with button', () => {
        const testComponent = mount(
            <div className="cmds-grid cmds-grid--fluid">
                <InputSelect
                    label="With button"
                    selectPlaceHolderText="Please..."
                    defaultValue=""
                    id="test2"
                >
                    <option>is this</option>
                    <option>real life</option>
                    <option>is this just</option>
                    <option>fantasy</option>
                    <option>caught in a landslide</option>
                </InputSelect>
                <Button>Search</Button>
            </div>
        );

        expect(testComponent).toMatchSnapshot();
    });

    it('should render the selected value on the select box', () => {
        const testComponent = mount(
            <InputSelect defaultValue=""
                disabled={true}
                id="test"
                label="Disabled"
                selectPlaceHolderText="Please..."
                selectValue="1"
            >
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
                selectPlaceHolderText="Please..."
            >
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
            <InputSelect defaultValue=""
                className="yay"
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
    })
});
