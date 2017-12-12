import expect from 'expect';
import {mount, shallow} from 'enzyme';
import React from 'react';
import {RangeDatePicker} from './RangeDatePicker';
import moment from 'moment';

describe('RangeDatePicker', () => {
    it('should work', () => {
        const wrapper = shallow(<RangeDatePicker />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should allow past dates', () => {
        const wrapper = shallow(<RangeDatePicker displayFormat="DD MM YY"
            isOutsideRange={() => false}
            onClose={() => {}}
                                />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should allow you to block certain days', () => {
        const blockFridays = day => moment.weekdays(day.weekday()) === 'Friday';

        <RangeDatePicker isOutsideRange={blockFridays} />;
    });
});
