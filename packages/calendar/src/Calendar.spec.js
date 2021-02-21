import React, {Component, useState, useRef} from 'react';
import {render, fireEvent} from '@testing-library/react';
import { screen } from '@testing-library/dom'
import '@testing-library/jest-dom/extend-expect';
import {Calendar} from './index';
import {act} from 'react-dom/test-utils';
import userEvent from '@testing-library/user-event';

describe('Calendar', () => {

    it('should render without a selected day', () => {
        const {container} = render(
                <Calendar
                    date={{
                        month: 3,
                        year: 2020,
                    }}
                    id="date"
                />);

        expect(container.textContent).toContain('March 2020');
    });

    // months starting at 0 which we will intentionally break (thats broken)

    it('should render with a human style month interface', () => {
        const {container} = render(
                <Calendar
                    date={{
                        day: 1,
                        month: 2,
                        year: 2020,
                    }}
                    onSelectDate={() => {}}
                    id="date"
                />);

        
        const headings = container.querySelectorAll('.cmds-calendar__heading');

        const visibleMonthTitle = headings[1].textContent;

        expect(visibleMonthTitle).toBe('February 2020');
    });


    it('should render with the correct month displayed', () => {
        // correctly loads on the correct month because of the 1/0 issue with falsy
         const wrapper = render(
                <Calendar
                    date={{
                        day: 1,
                        month: 1,
                        year: 2020,
                    }}
                    onSelectDate={() => {}}
                    id="date"
                />);

        const wrapper2 = render(
                <Calendar
                    date={{
                        day: 31,
                        month: 12,
                        year: 2019,
                    }}
                    onSelectDate={() => {}}
                    id="date"
                />);
        
        const headings = wrapper.container.querySelectorAll('.cmds-calendar__heading');

        const headingsPreviousYear = wrapper2.container.querySelectorAll('.cmds-calendar__heading');
        const visibleMonthTitle = headings[1].textContent;
        const visiblePreviousYearMonthTitle = headingsPreviousYear[1].textContent;

        expect(visibleMonthTitle).toBe('January 2020');
        expect(visiblePreviousYearMonthTitle).toBe('December 2019');
        
    });

    it('should not select a date that is disabled', () => {
        // it won't currently do anything with it, but it won't visually select it
        // it might be an improvement to not store the selected date there either

        // our keyboard control is dependent on the currently selected at the moment
        const {container} = render(
                <Calendar
                    disabledDatesAfter={{
                        day: 2,
                        month: 1,
                        year: 2020,
                    }}
                    date={{
                        day: 3,
                        month: 2,
                        year: 2020,
                    }}
                    id="date"
                />);


        const selectedButton = container.querySelector('.is-current-selected-date');

        // it shouldn't render a currently selected date as is selected

        expect(selectedButton).toBeFalsy();
    });
        
  

    it('should render with a selected day', () => {
        const {container} = render(
                <Calendar
                    date={{
                        day: 2,
                        month: 2,
                        year: 2020,
                    }}
                    id="date"
                />);

        const selectedDay = container.querySelector('.is-current-selected-date')

        expect(selectedDay.textContent).toBe('2');
    });

    it('should render with the correct number of months visible', () => {

        const {container: containerTwoCalendar} = render(
                <Calendar
                    date={{
                        day: 2,
                        month: 2,
                        year: 2018,
                    }}
                    numberOfMonths="two"
                    id="date"
                />);

        const {container: containerOneCalendar} = render(
                <Calendar
                    date={{
                        day: 2,
                        month: 2,
                        year: 2018,
                    }}
                    numberOfMonths="one"
                    id="date"
                />);

        expect(containerOneCalendar.querySelector('.cmds-calendar--months-one')).toBeTruthy();
        expect(containerTwoCalendar.querySelector('.cmds-calendar--months-two')).toBeTruthy();
    });

      it('should return a date object when you click a day button', () => {

        const onSelectMock = jest.fn();

        const {container} = render(
                <Calendar
                    date={{
                        day: 2,
                        month: 2,
                        year: 2020,
                    }}
                    onSelectDate={onSelectMock}
                    id="date"
                />);
        
        const firstDayButton = container.querySelector('.qa-cmds-calendar-2020-2-1');

        fireEvent.click(firstDayButton);
        expect(onSelectMock).toHaveBeenCalled();
        expect(onSelectMock).toHaveBeenCalledWith({
            year: 2020,
            month: 2,
            day: 1,
        });
    });

    it('should change months when you click the next navigation arrow', () => {

        const {container} = render(
                <Calendar
                    date={{
                        day: 2,
                        month: 2,
                        year: 2020,
                    }}
                    onSelectDate={() => {}}
                    id="date"
                />);

        const headings = container.querySelectorAll('.cmds-calendar__heading');

        const visibleMonthTitle = headings[1].textContent;

        expect(visibleMonthTitle).toBe('February 2020');

        const nextButton = container.querySelector('.qa-cmds-calendar-nav-forward');

        fireEvent.click(nextButton);

        const headingsNext = container.querySelectorAll('.cmds-calendar__heading');
    
        const newVisibleMonthTitle = headingsNext[1].textContent;

        expect(newVisibleMonthTitle).toBe('March 2020');
    });

    it('should change months when you click the previous navigation arrow', () => {

        const {container} = render(
                <Calendar
                    date={{
                        day: 2,
                        month: 2,
                        year: 2020,
                    }}
                    onSelectDate={() => {}}
                    id="date"
                />);

        const headings = container.querySelectorAll('.cmds-calendar__heading');

        const visibleMonthTitle = headings[1].textContent;

        expect(visibleMonthTitle).toBe('February 2020');

        const previousButton = container.querySelector('.qa-cmds-calendar-nav-previous');

        fireEvent.click(previousButton);

        const headingsNext = container.querySelectorAll('.cmds-calendar__heading');
    
        const newVisibleMonthTitle = headingsNext[1].textContent;

        expect(newVisibleMonthTitle).toBe('January 2020');
    });

    it('should render disabled days', () => {
        const {container} = render(
                <Calendar
                    disabledDatesAfter={{
                        day: 2,
                        month: 1,
                        year: 2020,
                    }}
                    date={{
                        month: 2,
                        year: 2020,
                    }}
                    id="date"
                />);
                    
        expect(container.querySelector('button[disabled].qa-cmds-calendar-2020-1-2')).toBeFalsy();

        expect(container.querySelector('button[disabled].qa-cmds-calendar-2020-1-3')).toBeTruthy();
       
    });

    it('should be able to navigate the calendar with keyboard and select with enter', () => {
        const onKeydownMock = jest.fn();

        const {container} = render(
                <Calendar
                    date={{
                        day: 2,
                        month: 2,
                        year: 2020,
                    }}
                    onKeyDown={onKeydownMock}
                    id="date"
                />);
        
        const firstDayButton = container.querySelector('.qa-cmds-calendar-2020-2-1');

        fireEvent.focus(firstDayButton);
    
        fireEvent.keyDown(firstDayButton, {key: 'ArrowRight', code: 'ArrowRight'});

        const keyboardActive = container.querySelector('.is-keyboard-active');

        expect(keyboardActive).toBeTruthy();

        expect(keyboardActive.textContent).toBe('2');

        fireEvent.keyDown(keyboardActive, {key: 'Enter', code: 'Enter'});

        expect(onKeydownMock).toHaveBeenCalledWith({
            key: 'Enter',
            day: 2,
            month: 2,
            year: 2020,
        });

        
    });


    it('should navigate with keyboard to a disabled day', () => {

        const mockHandleKeyboardUpdate = jest.fn();
        const {container} = render(
            <Calendar
                disabledDatesAfter={{
                    day: 2,
                    month: 1,
                    year: 2020,
                }}
                date={{
                    day: 2,
                    month: 1,
                    year: 2020,
                    }}
                id="date"
                onKeyboardUpdate={mockHandleKeyboardUpdate}
            />);

        const currentDayButton = container.querySelector('.qa-cmds-calendar-2020-1-2');

        fireEvent.keyDown(currentDayButton, {key: 'ArrowRight', code: 'ArrowRight'});

        expect(mockHandleKeyboardUpdate).toHaveBeenCalled();
    });

    it('should keyboard navigate to the next month if the day is above the month last day', () => {
        const mockHandleKeyboardUpdate = jest.fn();
        const {container} = render(
            <Calendar
                date={{
                    day: 31,
                    month: 1,
                    year: 2020,
                    }}
                id="date"
                onKeyboardUpdate={mockHandleKeyboardUpdate}
            />);

        const currentDayButton = container.querySelector('.qa-cmds-calendar-2020-1-31');

        fireEvent.keyDown(currentDayButton, {key: 'ArrowRight', code: 'ArrowRight'});

        expect(mockHandleKeyboardUpdate).toHaveBeenCalledWith({
            day: 1,
            month: 2,
            year: 2020,
        });
    });

    it('should keyboard navigate to the previous month if the day cant go below 1', () => {
       const mockHandleKeyboardUpdate = jest.fn();
        const {container} = render(
            <Calendar
                date={{
                    day: 1,
                    month: 1,
                    year: 2020,
                }}
                id="date"
                onKeyboardUpdate={mockHandleKeyboardUpdate}
            />);


        const currentDayButton = container.querySelector('.qa-cmds-calendar-2020-1-1');

        fireEvent.keyDown(currentDayButton, {key: 'ArrowLeft', code: 'ArrowLeft'});

        expect(mockHandleKeyboardUpdate).toHaveBeenCalledWith({
            day: 31,
            month: 12,
            year: 2019,
        });

    });

    it('should enter the calendar grid when tabbing from next navigation arrow', () => {

        const mockHandleKeyboardUpdate = jest.fn();
        const {container} = render(
            <Calendar
                date={{
                    day: 2,
                    month: 1,
                    year: 2020,
                }}
                id="date"
                onKeyboardUpdate={mockHandleKeyboardUpdate}
            />);

        const navigationNextButton = container.querySelector('.qa-cmds-calendar-nav-forward');

        act(() => navigationNextButton.focus());
        fireEvent.keyDown(navigationNextButton, {key: 'Tab', code: 'Tab'});

        // currently focused element
        const {activeElement} = document;

        // should be focused on a keyboard active button
        expect(activeElement.classList.contains('is-keyboard-active')).toBe(true);

        expect(activeElement.classList.contains('qa-cmds-calendar-2020-1-1')).toBe(true);


    });

    it(`should navigate to the calendar grid's first date (even if disabled) when tabbing from the next navigation arrow`, () => {
        const mockHandleKeyboardUpdate = jest.fn();
        const {container} = render(
            <Calendar
                disabledDatesBefore={{
                    day: 2,
                    month: 1,
                    year: 2020,
                }}
                date={{
                    day: 2,
                    month: 1,
                    year: 2020,
                }}
                id="date"
                onKeyboardUpdate={mockHandleKeyboardUpdate}
            />);

        const navigationNextButton = container.querySelector('.qa-cmds-calendar-nav-forward');

        act(() => navigationNextButton.focus());
        fireEvent.keyDown(navigationNextButton, {key: 'Tab', code: 'Tab'});

        // currently focused element
        const {activeElement} = document;

        // should be focused on a keyboard active button
        expect(activeElement.classList.contains('is-keyboard-active')).toBe(true);

        expect(activeElement.classList.contains('qa-cmds-calendar-cell-2020-1-1')).toBe(true);

    });

    it('should navigate to the last keyboard-focused date in the calendar grid when tabbing from the next navigation arrow', () => {
        const mockHandleKeyboardUpdate = jest.fn();
        const {container} = render(
            <Calendar
                date={{
                    day: 5,
                    month: 1,
                    year: 2020,
                }}
                id="date"
                onKeyboardUpdate={mockHandleKeyboardUpdate}
            />);

        const navigationNextButton = container.querySelector('.qa-cmds-calendar-nav-forward');

        act(() => navigationNextButton.focus());
        fireEvent.keyDown(navigationNextButton, {key: 'Tab', code: 'Tab'});

        fireEvent.keyDown(document.activeElement, {key: 'ArrowRight', code: 'ArrowRight'});

        expect(document.activeElement.classList.contains('is-keyboard-active')).toBe(true);

        expect(document.activeElement.classList.contains('qa-cmds-calendar-2020-1-2')).toBe(true);

        userEvent.tab({shift: true});

        expect(document.activeElement.classList.contains('qa-cmds-calendar-nav-forward')).toBe(true);

        userEvent.tab();

        expect(document.activeElement.classList.contains('qa-cmds-calendar-2020-1-2')).toBe(true);

    });

    it('should reset the keyboard-focused date when navigating using the previous/next month navigation arrows', () => {
        const mockHandleKeyboardUpdate = jest.fn();
        const {container} = render(
            <Calendar
                date={{
                    day: 5,
                    month: 1,
                    year: 2020,
                }}
                id="date"
                onKeyboardUpdate={mockHandleKeyboardUpdate}
            />);

        const navigationNextButton = container.querySelector('.qa-cmds-calendar-nav-forward');

        act(() => navigationNextButton.focus());
        fireEvent.keyDown(navigationNextButton, {key: 'Tab', code: 'Tab'});

        fireEvent.keyDown(document.activeElement, {key: 'ArrowRight', code: 'ArrowRight'});

        expect(document.activeElement.classList.contains('is-keyboard-active')).toBe(true);

        expect(document.activeElement.classList.contains('qa-cmds-calendar-2020-1-2')).toBe(true);

        userEvent.tab({shift: true});

        expect(document.activeElement.classList.contains('qa-cmds-calendar-nav-forward')).toBe(true);

        fireEvent.click(navigationNextButton);

        userEvent.tab();

        expect(document.activeElement.classList.contains('qa-cmds-calendar-2020-2-1')).toBe(true);

    });

    it('should have its appropriate qa hook', () => {
        const {container} = render(
            <Calendar
                date={{
                    day: 2,
                    month: 1,
                    year: 2020,
                }}
                id="testymctest"
            />);
        
        expect(container.querySelector('.qa-calendar-testymctest')).toBeTruthy();
    });

    it('should have the ability to set the qa override', () => {
        const {container, debug} = render(
            <Calendar
                date={{
                    day: 2,
                    month: 1,
                    year: 2020,
                }}
                id="testymctest"
                qaOverride="wat"
            />);
        
        expect(container.querySelector('.qa-wat')).toBeTruthy();
        expect(container.querySelector('.qa-calendar-testymctest')).toBeFalsy();
    });

});

describe('Multi date range Calendar', () => {

    it('should render a start and end date and range indicators correctly', () => {
        const {container} = render(
            <Calendar
                date={{
                    month: 2,
                    year: 2020,
                }}
                startDate={{
                    day: 3,
                    month: 2,
                    year: 2020,
                }}
                endDate={{
                    day: 6,
                    month: 2,
                    year: 2020,
                }}
                type="multi-date"
                id="range"
            />);

            const start = container.querySelector('.is-selected-start-date');
            const end = container.querySelector('.is-selected-end-date');

            expect(start).toBeTruthy();
            expect(end).toBeTruthy();

            expect(start.textContent).toBe('3');
            expect(end.textContent).toBe('6');

            const range = container.querySelectorAll('.is-within-date-range');

            expect(range.length).toBe(2);

    });

    // basic click interactions
    it('should update the start date, if neither end date or start date are set', () => {
        const onSelectStartDateMock = jest.fn();
        const onSelectEndDateMock = jest.fn();

        const {container, debug} = render(
            <Calendar
                startDate={{
                    month: 2,
                    year: 2020,
                }}
                type="multi-date"
                id="range"
                onSelectStartDate={onSelectStartDateMock}
                onSelectEndDate={onSelectEndDateMock}
            />);

        const dayButton = container.querySelector('.qa-cmds-calendar-2020-2-2');

        fireEvent.click(dayButton);

        expect(onSelectStartDateMock).toHaveBeenCalled();
        expect(onSelectEndDateMock).not.toHaveBeenCalled();

        expect(onSelectStartDateMock).toHaveBeenCalledWith({
            day: 2,
            month: 2,
            year: 2020,
        });
    });

    it('should update the start date if a new click is made inside the selected range', () => {
        const onSelectStartDateMock = jest.fn();
        const onSelectEndDateMock = jest.fn();

        const {container, debug} = render(
            <Calendar
                date={{
                    month: 2,
                    year: 2020,
                }}
                type="multi-date"
                id="range"
                startDate={{
                    day: 1,
                    month: 2,
                    year: 2020,
                }}
                endDate={{
                    day: 10,
                    month: 2,
                    year: 2020,
                }}
                onSelectStartDate={onSelectStartDateMock}
                onSelectEndDate={onSelectEndDateMock}
            />);

        const dayButton = container.querySelector('.qa-cmds-calendar-2020-2-5');

        fireEvent.click(dayButton);

        expect(onSelectStartDateMock).toHaveBeenCalled();
        expect(onSelectEndDateMock).not.toHaveBeenCalled();

        expect(onSelectStartDateMock).toHaveBeenCalledWith({
            day: 5,
            month: 2,
            year: 2020,
        });
    });

    it('should update the start date and empty the end date if a new click is made outside the selected range', () => {
        const onSelectStartDateMock = jest.fn();
        const onSelectEndDateMock = jest.fn();

        const {container, debug} = render(
            <Calendar
                date={{
                    month: 2,
                    year: 2020,
                }}
                type="multi-date"
                id="range"
                startDate={{
                    day: 1,
                    month: 2,
                    year: 2020,
                }}
                endDate={{
                    day: 10,
                    month: 2,
                    year: 2020,
                }}
                onSelectStartDate={onSelectStartDateMock}
                onSelectEndDate={onSelectEndDateMock}
            />);

        const dayButton = container.querySelector('.qa-cmds-calendar-2020-2-12');

        fireEvent.click(dayButton);

        expect(onSelectStartDateMock).toHaveBeenCalled();
        expect(onSelectEndDateMock).toHaveBeenCalled();

        expect(onSelectStartDateMock).toHaveBeenCalledWith({
            day: 12,
            month: 2,
            year: 2020,
        });

        expect(onSelectEndDateMock).toHaveBeenCalledWith({
            day: undefined,
            month: undefined,
            year: undefined,
        });
    });

    it('should handle you trying to select an end date before the start date', () => {
        const onSelectStartDateMock = jest.fn();
        const onSelectEndDateMock = jest.fn();

        const {container, debug} = render(
            <Calendar
                date={{
                    month: 2,
                    year: 2020,
                }}
                type="multi-date"
                id="range"
                startDate={{
                    day: 10,
                    month: 2,
                    year: 2020,
                }}
                onSelectStartDate={onSelectStartDateMock}
                onSelectEndDate={onSelectEndDateMock}
            />);

        const dayButton = container.querySelector('.qa-cmds-calendar-2020-2-5');

        fireEvent.click(dayButton);

        expect(onSelectStartDateMock).toHaveBeenCalled();
        expect(onSelectEndDateMock).not.toHaveBeenCalled();

        expect(onSelectStartDateMock).toHaveBeenCalledWith({
            day: 5,
            month: 2,
            year: 2020,
        });

    });

    it('should update the end date, if the start date is set and its after the start date', () => {
        const onSelectStartDateMock = jest.fn();
        const onSelectEndDateMock = jest.fn();

        const {container, debug} = render(
            <Calendar
                date={{
                    month: 2,
                    year: 2020,
                }}
                type="multi-date"
                id="range"
                startDate={{
                    day: 10,
                    month: 2,
                    year: 2020,
                }}
                onSelectStartDate={onSelectStartDateMock}
                onSelectEndDate={onSelectEndDateMock}
            />);

        const dayButton = container.querySelector('.qa-cmds-calendar-2020-2-12');

        fireEvent.click(dayButton);

        expect(onSelectStartDateMock).not.toHaveBeenCalled();
        expect(onSelectEndDateMock).toHaveBeenCalled();

        expect(onSelectEndDateMock).toHaveBeenCalledWith({
            day: 12,
            month: 2,
            year: 2020,
        });
    });

    it('should make ref accessible for getting dialog dimensions', () => {

        const mockFn = jest.fn();

        const RefTest = () => {
    const [currentDate, setCurrentDate] = useState({
        day: 2,
        month: 2,
        year: 2020,
    })

    const calendarRef = useRef(null);

    return (<div><button className="qa-reftest" onClick={() => {
        mockFn(calendarRef.current.getBoundingClientRect());
    }}>Get dimensions</button><Calendar ref={calendarRef} numberOfMonths="one" date={currentDate} onSelectDate={({day, month, year}) => {
        console.log('setting current date to: ', {day, month, year});
        setCurrentDate({day, month, year});
    }} id="yep" /></div>);
    
}

    const {container} = render(<RefTest />);

    fireEvent.click(container.querySelector('.qa-reftest'))
    expect(mockFn).toHaveBeenCalled();
    expect(mockFn).toHaveBeenCalledWith({
        bottom: 0,
        top: 0,
        left: 0,
        right: 0,
        width: 0,
        height: 0,
    });


    });


});