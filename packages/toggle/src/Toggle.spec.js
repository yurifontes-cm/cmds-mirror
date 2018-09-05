import {mount, shallow} from 'enzyme';
import React from 'react';
import { Toggle } from './Toggle';

describe('Toggle', () => {
    it('should render the Toggle', () => {
        const wrapper = shallow(
            <Toggle name="bob" id="yep" inputName="journey-switch"/>
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should trigger the onChange handler', () => {

        const testFn = jest.fn();

        const wrapper = shallow(
            <Toggle name="bob" id="yep" onChange={testFn} inputName="journey-switch"/>
        );

        wrapper.find('.qa-input-yep').simulate('change', {});

        expect(testFn).toHaveBeenCalled();

    });

    it('should have extensible class name', () => {
        const wrapper = shallow(
            <Toggle className="hi" name="bob" id="yep" inputName="journey-switch"/>
        );

        expect(wrapper.find('.hi').length).toEqual(1);
    });

    it('should render a qa-hook', () => {
        const wrapper = shallow(
            <Toggle className="hi" name="bob" id="yep" inputName="journey-switch"/>
        );

        expect(wrapper.find('.qa-input-yep').length).toEqual(1);
    });

});
