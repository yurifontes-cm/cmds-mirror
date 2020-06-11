import {createCalendarBase} from './CalendarUtils';

describe('createCalendarBase', () => {
    it('should create a basic calendar', () => {
        const createCalendar = createCalendarBase({weekNumbers: true});

        expect(createCalendar({month: 1, year: 2020})).toMatchSnapshot();
    })
});