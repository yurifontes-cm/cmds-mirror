import {mount, shallow} from 'enzyme';
import React from 'react';
import {InputSelect} from './InputSelect';
import {Button} from '../../Button';

describe('InputSelect', () => {
    it('render correctly', () => {
        const testComponent = mount(
            <InputSelect defaultValue=""
                id="test"
                label="Hello, is it me you're looking for?"
            >
                <option>minutes</option>
                <option selected={true}
                    value="hours"
                >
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
                label="Hello, is it me you're looking for?"
                placeholderText="You should write something"
            >
                <option>minutes</option>
                <option selected={true}
                    value="hours"
                >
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
});
