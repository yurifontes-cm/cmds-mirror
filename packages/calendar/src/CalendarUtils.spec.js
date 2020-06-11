import {createCalendarBase, getDateDifferential, isDisabledDate} from './CalendarUtils';

describe('createCalendarBase', () => {
    it('should create a basic calendar', () => {
        const createCalendar = createCalendarBase({weekNumbers: true});

        expect(createCalendar({month: 1, year: 2020})).toMatchSnapshot();
    })
});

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