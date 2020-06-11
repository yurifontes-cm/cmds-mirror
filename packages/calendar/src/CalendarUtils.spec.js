import {createCalendarBase, getDateDifferential} from './CalendarUtils';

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
})