import {render, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import React from 'react';
import {Toast} from './Toast';
import {Toaster} from './Toaster';

/**
 * TESTS
 * it should render correctly
 * it should show the different appearances: notification, suggestion
 * it should accept the function for toggle active
 * it should accept children
 */
describe('Toast', () => {
    it('should render the correct qa hook', () => {
        const {container} = render(
            <Toast heading="Journey off" id="testymctest">
                <p>No new subscribers will enter the journey.</p>
                <p>Existing subscribers will continue to move through the journey steps but no emails will be sent.</p>
            </Toast>
        );

        expect(container.querySelectorAll('.qa-toast-testymctest').length).toEqual(1);
    });

    it('should render the correct qa hook on the close button', () => {
        const {container} = render(
            <Toast
                heading="Journey off"
                id="burnttoast"
                onClose={() => {
                    console.log('aye');
                }}>
                <p>No new subscribers will enter the journey.</p>
                <p>Existing subscribers will continue to move through the journey steps but no emails will be sent.</p>
            </Toast>
        );

        expect(container.querySelectorAll('.qa-toast-close-burnttoast').length).toEqual(1);
    });

    it('should render the heading', () => {
        const {container} = render(
            <Toast heading="Journey off" id="burnttoast">
                <p>No new subscribers will enter the journey.</p>
                <p>Existing subscribers will continue to move through the journey steps but no emails will be sent.</p>
            </Toast>
        );

        expect(container.querySelector('.cmds-toast__heading')).toBeTruthy();
    });
});

describe('Toaster', () => {
    it('should render the correct position', () => {
        const {container} = render(
            <div
                style={{
                    position: 'relative',
                    width: '100%',
                    height: '100%',
                    zIndex: '1',
                    backgroundColor: 'rgba(236, 236, 237, 0.8)',
                }}>
                <Toaster position="bottom-right">
                    <Toast
                        id="duplicate-welcome"
                        appearance="error"
                        onClose={() => {
                            console.log('Toast closed');
                        }}>
                        <p>
                            Can’t duplicate ‘Welcome template’ right now. <a href="#">Refresh</a>
                        </p>
                    </Toast>
                    <Toast
                        id="duplicate-you-give-love-a-bad-name"
                        appearance="error"
                        onClose={() => {
                            console.log('Toast closed');
                        }}>
                        <p>
                            Can’t duplicate ‘You Give Love A Bad Name’ right now. <a href="#">Refresh</a>
                        </p>
                    </Toast>
                    <Toast
                        id="duplicate-covered-in-chrome"
                        appearance="error"
                        onClose={() => {
                            console.log('Toast closed');
                        }}>
                        <p>
                            Can’t duplicate ‘Covered in Chrome’ right now. <a href="#">Refresh</a>
                        </p>
                    </Toast>
                </Toaster>
            </div>
        );

        expect(container.querySelectorAll('.cmds-toaster--bottom-right').length).toEqual(1);
    });
});
