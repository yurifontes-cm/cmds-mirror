import React, {Component, useRef} from 'react';
import {render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import {act} from 'react-dom/test-utils';
import {Snackbar} from './Snackbar';
import {SnackbarWrapper} from './SnackbarWrapper';
import {CloseCircleIcon} from '@cmds/icon';

describe('Snackbar', () => {
    it('should render text', () => {
        const {container} = render(
            <Snackbar id="test">
                Fruit salad, yummy yummy
            </Snackbar>
        );

        expect(container.querySelector('.cmds-snackbar__text')).toBeTruthy();

        expect(container.querySelector('.cmds-snackbar__text').textContent).toEqual('Fruit salad, yummy yummy');
    });

    it('should render the correct qa hook', () => {
        const {container} = render(
            <Snackbar id="test">
                Fruit salad, yummy yummy
            </Snackbar>
        );

        expect(container.querySelector('.qa-snackbar-test')).toBeTruthy();
    });

    it('should render icon if supplied', () => {
        const testFn = jest.fn();
        const {container} = render(
            <Snackbar
                id="test"
                iconSlot={<CloseCircleIcon />}
                action={{
                    onClick: () => testFn(),
                    buttonText: 'More',
                }}
            >
                Fruit salad, yummy yummy
            </Snackbar>
        );

        expect(container.querySelector('.cmds-snackbar__icon')).toBeTruthy();
        expect(container.querySelector('.cmds-icon')).toBeTruthy();
    });

    it('should render button action text if supplied', () => {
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

        expect(container.querySelector('.cmds-snackbar__button').textContent).toEqual('More');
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

    it('should accept React ref on div and allow focus behaviour', () => {
        const ButtonComponent = () => {

            const focusRef = useRef(null);

            return (
                <div>
                    <Snackbar
                        ref={focusRef}
                        id="test"
                        action={{
                            onClick: () => testFn(),
                            buttonText: 'More',
                        }}
                    >
                        Fruit salad, yummy yummy
                    </Snackbar>
                    <button
                        className="qa-focuser"
                        type="button"
                        onClick={() => {
                            const snackbar = focusRef.current;
                            if (snackbar)
                                snackbar.querySelector('button').focus();
                            }
                        }
                    >
                        Focus
                    </button>
            </div>
            )
        }

        const {container} = render(<ButtonComponent />);

        fireEvent.click(container.querySelector('.qa-focuser'));

        expect(document.activeElement).toEqual(document.querySelector('.qa-snackbar-test button'));
    });
});

describe('SnackbarWrapper', () => {
    it('should position correctly', () => {
        const {container} = render(
            <SnackbarWrapper>
                <Snackbar id="test">
                    Fruit salad, yummy yummy
                </Snackbar>
            </SnackbarWrapper>
        );

        expect(container.querySelector('.cmds-snackbar-wrapper')).toBeTruthy();
        expect(container).toMatchSnapshot();
    });
});