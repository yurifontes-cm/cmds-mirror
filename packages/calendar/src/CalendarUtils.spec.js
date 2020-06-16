import {createCalendarBase, getDateDifferential, isDisabledDate, isDateWithinRange} from './CalendarUtils';

describe('createCalendarBase', () => {
    it('should create a basic calendar', () => {
        const createCalendar = createCalendarBase({weekNumbers: true});

        expect(createCalendar({month: 1, year: 2020})).toMatchSnapshot();
    })
});

describe('isDateWithinRange', () => {
    it('should return false if any date objects are undefined', () => {
        const testRange = isDateWithinRange({date: undefined, comparisonStartDate: undefined, comparisonEndDate: undefined});
        const testRange2 = isDateWithinRange({date: {
            day: 1,
            month: 1,
            year: 2020,
        }, comparisonStartDate: undefined, comparisonEndDate: undefined});
       
        expect(testRange).toBe(false);
        expect(testRange2).toBe(false);
    });

    it('should return false if any of the days or months of any date object are undefined', () => {
         const testRange = isDateWithinRange({date: {
            day: 1,
            month: 1,
            year: 2020,
        }, comparisonStartDate: {
            day: 1,
            month: 1,
            year: 2020,
        }, comparisonEndDate: {
            day: 1,
            month: 1,
            year: undefined,
        }});

        expect(testRange).toBe(false);
    });


    it('should return true if the date is between the two comparison dates', () => {
        const testRange = isDateWithinRange({date: {
            day: 5,
            month: 2,
            year: 2020,
        }, comparisonStartDate: {
            day: 2,
            month: 2,
            year: 2020,
        }, comparisonEndDate: {
            day: 8,
            month: 2,
            year: 2020,
        }});

        expect(testRange).toBe(true);
    });

    it('should return false if it is on the same date as one of the comparison dates', () => {
        const testRange = isDateWithinRange({date: {
            day: 2,
            month: 2,
            year: 2020,
        }, comparisonStartDate: {
            day: 2,
            month: 2,
            year: 2020,
        }, comparisonEndDate: {
            day: 8,
            month: 2,
            year: 2020,
        }});

        expect(testRange).toBe(false);
    });


})

describe('getDateDifferential', () => {
    it('should return 0 if the dates are equal', () => {
        expect(getDateDifferential({currentDate: {day: 1, month: 1, year: 2020}, comparisonDate: {day: 1, month: 1, year: 2020}})).toBe(0);
    });

    it('should return -1 if the current date date is earlier than the comparison date', () => {
        expect(getDateDifferential({currentDate: {day: 1, month: 1, year: 2020}, comparisonDate: {day: 2, month: 1, year: 2020}})).toBe(-1);
    })

    it('should return 1 if the current date is later than the comparison date', () => {
        expect(getDateDifferential({currentDate: {day: 2, month: 1, year: 2020}, comparisonDate: {day: 1, month: 1, year: 2020}})).toBe(1);
    })
});

describe('isDisabledDate', () => {
    it('should return true if the date is within a disabled range', () => {
        expect(isDisabledDate({year: 2020, month: 1, day: 2}, {year: 2020, month: 2, day: 1})).toBe(true);
    });
});