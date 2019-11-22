import {mount, shallow, render} from 'enzyme';
import React from 'react';
import { ColorPicker } from './Colorpicker';


describe('Colorpicker', () => {
    it('should render', () => {
        const wrapper = render(<div><ColorPicker defaultColor="#fff" hideLabel={true} id="test-colorpicker" label="bob" onChange={() => {}} /></div>);

        expect(wrapper.find('input').length).toBeGreaterThan(0);
    });


    it('should have the correct qa hook', () => {
        const wrapper = render(<div><ColorPicker defaultColor="#fff" hideLabel={true} id="test-colorpicker" label="bob" onChange={() => {}} /></div>);

        expect(wrapper.find('.qa-colorpicker-test-colorpicker').length).toEqual(1);
    });
});
