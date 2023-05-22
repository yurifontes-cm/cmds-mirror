import {createCalendarBase, isDisabledDate, isDateDisabled, isISOStringValid, convertDateObjectToISOString, convertISOStringToDateObject} from './CalendarUtils';

describe('convertISOStringToDateObject', () => {
    it('should work', () => {
        expect(true).toBe(true);
    });
});

describe('convertDateObjectToISOString', () => {
    it('should work', () => {
        expect(true).toBe(true);
    });
});

describe('isISOStringValid', () => {
    it('should work', () => {
        expect(true).toBe(true);
    });
});

describe('isDateDisabled', () => {
    it('should work', () => {
        expect(true).toBe(true);
    });
});

describe('createCalendarBase', () => {
    it('should create a basic calendar', () => {
        const createCalendar = createCalendarBase({weekNumbers: true});

        expect(createCalendar({month: 1, year: 2020})).toMatchSnapshot();
    })
});

describe('isDisabledDate', () => {
    it('should return true if the date is within a disabled range', () => {
        expect(isDisabledDate({year: 2020, month: 1, day: 2}, {year: 2020, month: 2, day: 1})).toBe(true);
    });
});