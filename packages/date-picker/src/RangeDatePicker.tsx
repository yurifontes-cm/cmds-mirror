import React, {PureComponent} from 'react';
import defaultPhrases from 'react-dates/lib/defaultPhrases';
import momentPropTypes from 'react-moment-proptypes';
import DateRangePicker from 'react-dates/lib/components/DateRangePicker';
import PropTypes from 'prop-types';
import {ArrowRightIcon} from '@cmds/icon';

type DateObject = {
    date: string;
};

const i18n = {
    datepickerRangeEndDate: ({date}: DateObject) => `Choose ${date} as your end date.`,
    datepickerRangeEndDatePlaceholderText: 'End date',
    datepickerRangeFocusStartDate: 'Interact with the calendar and add the start date for your filter.',
    datepickerRangeStartDate: ({date}: DateObject) => `Choose ${date} as your start date.`,
    datepickerRangeStartDatePlaceholderText: 'Start date'
};

const phraseOverrides = {
    ...defaultPhrases,
    chooseAvailableEndDate: i18n.datepickerRangeEndDate,
    chooseAvailableStartDate: i18n.datepickerRangeStartDate,
    focusStartDate: i18n.datepickerRangeFocusStartDate
};

const PrevNextCalendarNavIcon = (): JSX.Element => <ArrowRightIcon className="DayPickerNavigation__icon" size="16" />;

interface Props {
    displayFormat: string | Function;
    initialEndDate: object;
    initialStartDate: object;
    minimumNights?: number;
    isOutsideRange?: Function;
    onClose?: () => void;
}

type State = {
    endDate: object | null;
    focusedInput: React.ReactNode;
    startDate: object | null;
};

interface DateChangeEvent {
    endDate: object;
    startDate: object;
}

/**
 * A Datepicker allows a user to select a single date and time, or range of dates and times.
 */
class RangeDatePicker extends PureComponent<Props, State> {
    static propTypes = {
        /**
         * The format of the start and end date's inputs, the value must match the tokens found
         * [here](http://momentjs.com/docs/#/parsing/string-format).
         */
        displayFormat: PropTypes.oneOfType([PropTypes.string, PropTypes.func]),
        /**
         * The initial start date, the value must be a valid [Moment.js](http://momentjs.com/) construct. Use this when you need to set a
         * default range.
         */
        initialEndDate: momentPropTypes.momentObj,
        /**
         * The initial end date, the value must be a valid [Moment.js](http://momentjs.com/)
         * construct. Use this when you need to set a default
         * range.
         */
        initialStartDate: momentPropTypes.momentObj,
        /**
         * Function to determine what days should be allowed.
         */
        isOutsideRange: PropTypes.func,
        /**
         * Minimum number of nights.
         */
        minimumNights: PropTypes.number,
        /**
         * On close callback
         */
        onClose: PropTypes.func
    };

    static defaultProps = {
        displayFormat: 'D MMM YYYY',
        initialStartDate: null,
        initialEndDate: null,
    };

    constructor(props: Props) {
        super(props);

        const {initialStartDate, initialEndDate} = this.props;

        this.state = {
            endDate: initialEndDate,
            focusedInput: null,
            startDate: initialStartDate
        };
    }

    onDatesChange = ({endDate, startDate}: DateChangeEvent) => {
        this.setState({
            endDate,
            startDate
        });
    };

    onFocusChange = (focusedInput: any) => {
        this.setState({
            focusedInput
        });
    };

    render() {
        const {endDate, focusedInput, startDate} = this.state;
        const {displayFormat, initialStartDate, initialEndDate, isOutsideRange, minimumNights, onClose} = this.props;

        return (
            <DateRangePicker
                customArrowIcon={null}
                displayFormat={displayFormat}
                endDate={endDate}
                endDatePlaceholderText={i18n.datepickerRangeEndDatePlaceholderText}
                focusedInput={focusedInput}
                hideKeyboardShortcutsPanel={true}
                initialEndDate={initialEndDate}
                initialStartDate={initialStartDate}
                isOutsideRange={isOutsideRange}
                minimumNights={minimumNights || 0}
                navNext={<PrevNextCalendarNavIcon />}
                navPrev={<PrevNextCalendarNavIcon />}
                onClose={onClose}
                onDatesChange={this.onDatesChange}
                onFocusChange={this.onFocusChange}
                phrases={phraseOverrides}
                readOnly={true}
                startDate={startDate}
                startDatePlaceholderText={i18n.datepickerRangeStartDatePlaceholderText}
            />
        );
    }
}

export {RangeDatePicker};
