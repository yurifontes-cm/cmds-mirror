import React, {Component} from 'react';
import {render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import {act} from 'react-dom/test-utils';
import {Snackbar} from './Snackbar';

describe('Snackbar', () => {
    it('should render the correct qa hook', () => {
        const {container} = render(
            <Snackbar id="test">
                Fruit salad, yummy yummy
            </Snackbar>
        );

        expect(container.querySelectorAll('.qa-snackbar-test').length).toEqual(1);
    });

    it('should trigger button action if supplied', () => {
        const testFn = jest.fn();
        const {container} = render(
            <Snackbar
                id="test"
                action={{
                    onClick: () => testFn(),
                    buttonText: 'More',
                }}
            >
                Fruit salad, yummy yummy
            </Snackbar>
        );

        fireEvent.click(container.querySelector('.cmds-snackbar__button'));

        expect(testFn).toHaveBeenCalled();
    });
});
