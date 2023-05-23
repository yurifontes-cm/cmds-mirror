import React, {Component, useState, useRef} from 'react';
import {render, fireEvent, prettyDOM} from '@testing-library/react';
import {screen} from '@testing-library/dom';
import '@testing-library/jest-dom/extend-expect';
import {CalendarPicker} from './index';
import {act} from 'react-dom/test-utils';
import userEvent from '@testing-library/user-event';

describe('CalendarPicker', () => {
    it('should render a specific date', () => {

            const {container} = render(
                <CalendarPicker
                    date="2023-03-03"
                    id="calendar-date"
                />
            );

            expect(container.querySelector('input').value).toContain('2023-03-03');
    });

    it('should not render a clear button if it is empty', () => {
            const {container} = render(
                <CalendarPicker
                    date={''}
                    id="calendar-date"
                />
            );

            expect(container.querySelector('.qa-cmds-calendar-clear-button')).not.toBeInTheDocument();

    });

    it('should open when you click the input', () => {

        const mockOpener = jest.fn();
        const {container} = render(
            <CalendarPicker
                date="2023-03-03"
                id="calendar-date"
                onOpenPicker={() => {
                    mockOpener();
                }}
            />
        );

        const theInput = container.querySelector('input');

        fireEvent.click(theInput);

        expect(mockOpener).toHaveBeenCalled();
    });

});