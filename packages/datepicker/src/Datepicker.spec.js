import React, {Component} from 'react';
import {render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import {Datepicker} from './Datepicker';

/**
 *
 * Datepicker tests needed
 * Disable dates - can't for now
 * onDateChange interaction - can't for now
 */


describe('Datepicker', () => {
    it('should render with an input', () => {
        const {container} = render(
            <div>
                <Datepicker
                    date={{year: '2018', month: '12', day: '5'}}
                    label="Select Date"
                    id="date"
                    onDateChange={() => {}}
                />
            </div>
        );

        expect(container.querySelector('input')).toBeTruthy();
    });

    it('should fire the open/close callbacks', () => {

        const mockOpenCallback = jest.fn();
        const mockCloseCallback = jest.fn();

        const {container} = render(
            <div>
                <Datepicker
                    date={{year: '2018', month: '12', day: '5'}}
                    label="Select Date"
                    id="date"
                    onDateChange={() => {}}
                    onOpen={mockOpenCallback}
                    onClose={mockCloseCallback}
                />
            </div>
        );

        const dateInput = container.querySelector('input');

        fireEvent.keyDown(dateInput, {key: 'ArrowDown', code: 'ArrowDown'})

        expect(mockOpenCallback).toHaveBeenCalled();

        fireEvent.keyDown(dateInput, {key: 'Escape', code: 'Escape'})

        expect(mockCloseCallback).toHaveBeenCalled();

    });

    it('should render with error', () => {
         const {container, debug} = render(
            <div>
                <Datepicker
                    isDateError={true}
                    date={{year: '2018', month: '12', day: '5'}}
                    label="Select Date"
                    id="date"
                    onDateChange={() => {}}
                />
            </div>
        );

        expect(container.querySelector('.qa-form-hint-date-hint')).toBeTruthy();


    })

    it('should render with a blank date', () => {
        const {container, debug} = render(
            <div>
                <Datepicker
                    isDateBlank={true}
                    date={{year: '2018', month: '12', day: '5'}}
                    label="Select Date"
                    id="date"
                    onDateChange={() => {}}
                />
            </div>
        );

        expect(container.querySelector('input').value).toEqual("");
    });


    it('should accept a partial ISO date being typed into it (2017)', () => {
        const {container, debug} = render(
            <div>
                <Datepicker
                    date={{year: '2018', month: '12', day: '5'}}
                    label="Select Date"
                    id="date"
                    onDateChange={() => {}}
                />
            </div>
        );


        const dateInput = container.querySelector('input');

        expect(dateInput).toBeTruthy();

        fireEvent.change(dateInput, {target: {value: '2017'} });
        expect(dateInput.value).toContain('2017');
        
    });

    it('should render the clearable icon', () => {
         const {container, debug} = render(
            <div>
                <Datepicker
                    isClearable={true}
                    date={{year: '2018', month: '12', day: '5'}}
                    label="Select Date"
                    id="date"
                    onDateChange={() => {}}
                />
            </div>
        );

        const clearButton = container.querySelector('.qa-button-clear');

        const dateInput = container.querySelector('input');

        expect(dateInput).toBeTruthy();
        expect(clearButton).toBeTruthy();
       

    });


    it('should render the expected qa hook', () => {
        const {container} = render(
            <div>
                <Datepicker
                    date={{year: '2018', month: '12', day: '5'}}
                    label="Select Date"
                    id="date"
                    onDateChange={() => {}}
                    qaOverride="testy"
                />
            </div>
        );

        expect(container.querySelector('.qa-datepicker-testy')).toBeTruthy();
    });

    it('should open the popup when interacted with the input', () => {
        const {container, debug} = render(
            <div>
                <Datepicker
                    date={{year: '2018', month: '12', day: '5'}}
                    label="Select Date"
                    id="dateymcdate"
                    onDateChange={() => {}}
                />
            </div>);

        const dateInput = container.querySelector('input');

        fireEvent.keyDown(dateInput, {key: 'ArrowDown', code: 'ArrowDown'})

        expect(container.querySelector('.qa-cmds-datepicker-calendar-view-dateymcdate')).toBeTruthy();
    });

    it('adds no-label class', () => {
        const {container} = render(
            <div>
                <Datepicker
                    date={{year: '2018', month: '12', day: '5'}}
                    label="Select Date"
                    hideLabel={true}
                    id="date"
                    onDateChange={() => {}}
                />
            </div>
        );

        expect(container.querySelector('.has-no-label')).toBeTruthy();
    });
});
