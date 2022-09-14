import {render, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import React from 'react';
import {Toggle} from './Toggle';

describe('Toggle', () => {


    it('should render the correct qa hook', () => {
        const {container} = render(<Toggle label="hokay" id="testymctest"
            name="bob" />);

        expect(container.querySelector('.qa-toggle-label-testymctest')).toBeTruthy();
    });

    it('should accept a label for the toggle', () => {
        const {container} = render(<Toggle label="hokay" id="yep"
            name="bob" />);

        expect(container.querySelector('.qa-toggle-label-yep').textContent).toEqual('hokay');
    });

    it('should accept the checked attribute', () => {
        const {container} = render(<Toggle checked={true}
            id="yep"
            name="bob" />);

        expect(container.querySelectorAll('input[checked]').length).toEqual(1);
    });

    it('should trigger the onChange handler', () => {
        const testFn = jest.fn();

        const {container} = render(<Toggle id="yep"
            name="bob"
            onChange={testFn} />);

        fireEvent.click(container.querySelector('.qa-input-yep'));

        expect(testFn).toHaveBeenCalled();
    });

    it('should trigger the Click handler', () => {
        const testFn = jest.fn();

        const {container} = render(<Toggle id="yep"
            name="bob"
            onClick={testFn} />);


        fireEvent.click(container.querySelector('.qa-input-yep'));

        expect(testFn).toHaveBeenCalled();
    });

    it('should not have extensible class name', () => {
        const {container} = render(<Toggle className="hi"
            id="yep"
            name="bob" />);

        expect(container.querySelectorAll('.hi').length).toEqual(0);
    });

    it('should apply disabled class', () => {
        const {container} = render(<Toggle disabled={true}
            id="yep"
            name="bob" />);

        expect(container.querySelectorAll('.cmds-toggle.is-disabled').length).toEqual(1);
    });

});
