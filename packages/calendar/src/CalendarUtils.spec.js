import {createCalendarBase, isDisabledDate, isDateDisabled, isISOStringValid, convertDateObjectToISOString, convertISOStringToDateObject} from './CalendarUtils';



describe('isDateDisabled', () => {
    it('should return false if the disabled date comparisons are undefined', () => {
        const dateInput = {
            year: 2023,
            month: 2,
            day: 3,
        }

        expect(isDateDisabled(dateInput, {})).toBe(false);
    });

    it('should return true if its a day before a disabled date', () => {
        const dateInput = {
            year: 2023,
            month: 2,
            day: 3,
        }

        expect(isDateDisabled(dateInput, {
            disabledDatesBefore: {
                year: 2023,
                month: 3,
                day: 3,
            },
        })).toBe(true);
    });

    it('should return true if its a day after a disabled date', () => {
        const dateInput = {
            year: 2023,
            month: 2,
            day: 3,
        }

        expect(isDateDisabled(dateInput, {
            disabledDatesAfter: {
                year: 2023,
                month: 1,
                day: 3,
            },
        })).toBe(true);
    });
});


describe('convertISOStringToDateObject', () => {

    it('should take an iso string and convert it to a date object', () => {
        expect(convertISOStringToDateObject('2023-03-04')).toEqual({
            year: 2023,
            month: 3,
            day: 4,
        });
    });

    it('should handle spaces before and after', () => {
        expect(convertISOStringToDateObject('2023-03-03 ')).toEqual({
            year: 2023,
            month: 3,
            day: 3,
        });

        expect(convertISOStringToDateObject(' 2023-03-03 ')).toEqual({
            year: 2023,
            month: 3,
            day: 3,
        });

        expect(convertISOStringToDateObject(' 2023-03-03')).toEqual({
            year: 2023,
            month: 3,
            day: 3,
        });
    })

    it('should handle a phony date by returning undefined', () => {
        expect(convertISOStringToDateObject('2023-03-33')).toEqual({
            year: undefined,
            month: undefined,
            day: undefined,
        });
    });
});

describe('convertDateObjectToISOString', () => {
    it('should take a date object string and convert it to a date object', () => {
        expect(convertDateObjectToISOString({
            year: 2023,
            month: 3,
            day: 4,
        })).toEqual('2023-03-04');
    });
});

describe('isISOStringValid', () => {

    it('should return false for an incomplete string', () => {
        expect(isISOStringValid('2023')).toBe(false);
        expect(isISOStringValid('2023-01')).toBe(false);
        expect(isISOStringValid('20')).toBe(false);
    })

    it('should return false for undefined or empty string', () => {
        expect(isISOStringValid('')).toBe(false);
        expect(isISOStringValid(undefined)).toBe(false);
    });

    it('should return false if an empty space is on either side', () => {
        expect(isISOStringValid('2023-03-03 ')).toBe(false);
        expect(isISOStringValid(' 2023-03-03 ')).toBe(false);
        expect(isISOStringValid(' 2023-03-03')).toBe(false);
    });

    it('should return false if the format is incorrect', () => {
        expect(isISOStringValid('2023-3-3')).toBe(false);
    })

    it('should return true for a valid iso string 2023-03-03', () => {
        expect(isISOStringValid('2023-03-03')).toBe(true);
    });

    it('should return false for 2023-02-33', () => {
        expect(isISOStringValid('2023-03-33')).toBe(false);
    });

    it('should return true for an for a leap day', () => {
        expect(isISOStringValid('2024-02-29')).toBe(true);
    });

    it('should return false for an incorrect leap day', () => {
        expect(isISOStringValid('2023-02-29')).toBe(false);
    })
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