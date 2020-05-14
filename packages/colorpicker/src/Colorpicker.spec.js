import {render, fireEvent} from '@testing-library/react';
import React from 'react';
import { ColorPicker } from './Colorpicker';


describe('Colorpicker', () => {
    it('should render', () => {
        const {container} = render(<div><ColorPicker defaultColor="#fff" hideLabel={true} id="test-colorpicker" label="bob" onChange={() => {}} /></div>);

        expect(container.querySelector('input')).toBeTruthy();
    });


    it('should have the correct qa hook', () => {
        const {container} = render(<div><ColorPicker defaultColor="#fff" hideLabel={true} id="test-colorpicker" label="bob" onChange={() => {}} /></div>);

        expect(container.querySelector('.qa-colorpicker-test-colorpicker')).toBeTruthy();
    });
});
