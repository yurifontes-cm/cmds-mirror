import React, {Component} from 'react';
import {render, screen, fireEvent} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom/extend-expect';
import {act} from 'react-dom/test-utils';
import {Tag} from './index';

describe('Tag', () => {
    it('should render', () => {
        const {container} = render(
            <Tag id="Wat" ariaLabel="Wat">
                Wat
            </Tag>
        );

        expect(container).toBeTruthy();
    });

    it('should be able to be dismissed', () => {
        const mockFn = jest.fn();
        const {container} = render(
            <Tag ariaLabel="Newsletter" id="newsletter" isDismissible={true} onDismiss={mockFn}>
                Newsletter
            </Tag>
        );

        const TagRemove = container.querySelector('button');

        userEvent.click(TagRemove);
        expect(mockFn).toHaveBeenCalled();

    });


    it('should be able to be disabled', () => {
        const mockFn = jest.fn();
        const {container} = render(
            <Tag isDisabled={true} ariaLabel="Newsletter" id="newsletter" isDismissible={true} onDismiss={mockFn}>
                Newsletter
            </Tag>
        );

        const TagRemove = container.querySelector('button');

        userEvent.click(TagRemove);
        expect(mockFn).not.toHaveBeenCalled();
    });

    
});
