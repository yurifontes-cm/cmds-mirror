import React, {PureComponent} from 'react';
import defaultPhrases from 'react-dates/lib/defaultPhrases';
import momentPropTypes from 'react-moment-proptypes';
import DateRangePicker from 'react-dates/lib/components/DateRangePicker';
import PropTypes from 'prop-types';
import {ArrowRightIcon} from '@cmds/icon';

const i18n = {
    datepickerRangeEndDate: ({date}) => `Choose ${date} as your end date.`,
    datepickerRangeEndDatePlaceholderText: 'End date',
    datepickerRangeFocusStartDate: 'Interact with the calendar and add the start date for your filter.',
    datepickerRangeStartDate: ({date}) => `Choose ${date} as your start date.`,
    datepickerRangeStartDatePlaceholderText: 'Start date',
};

const phraseOverrides = {
    ...defaultPhrases,
    chooseAvailableEndDate: i18n.datepickerRangeEndDate,
    chooseAvailableStartDate: i18n.datepickerRangeStartDate,
    focusStartDate: i18n.datepickerRangeFocusStartDate,
};

const PrevNextCalendarNavIcon = () => (
    <ArrowRightIcon className="DayPickerNavigation__icon"
        size="16"
    />);

/**
 * A component that allows a start date and an end date to be selected by navigating through a calendar UI.
 */
class RangeDatePicker extends PureComponent {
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
        onClose: PropTypes.func,
    };

    static defaultProps = {
        displayFormat: 'D MMM YYYY',
    };

    static defaultProps;

    constructor(props) {
        super(props);

        const {initialStartDate, initialEndDate} = this.props;

        this.state = {
            endDate: initialEndDate,
            focusedInput: null,
            startDate: initialStartDate,
        };
    }

    onDatesChange = ({endDate, startDate}) => {
        this.setState({
            endDate,
            startDate,
        });
    };

    onFocusChange = focusedInput => {
        this.setState({
            focusedInput,
        });
    };

    render() {
        const {endDate, focusedInput, startDate} = this.state;
        const {
            displayFormat,
            initialStartDate,
            initialEndDate,
            isOutsideRange,
            minimumNights,
            onClose,
            // Disallow the following props…
            /* eslint-disable no-unused-vars */
            autoFocus,
            autoFocusEndDate,
            anchorDirection,
            block,
            customArrowIcon,
            customCloseIcon,
            customInputIcon,
            daySize,
            disabled,
            enableOutsideDays,
            endDatePlaceholderText,
            firstDayOfWeek,
            keepOpenOnDateSelect,
            horizontalMargin,
            isRTL,
            hideKeyboardShortcutsPanel,
            initialVisibleMonth,
            monthFormat,
            numberOfMonths,
            orientation,
            openDirection,
            noBorder,
            phrases,
            required,
            readOnly,
            inputIconPosition,
            reopenPickerOnClearDates,
            renderCalendarInfo,
            renderDay,
            renderMonth,
            screenReaderInputMessage,
            showClearDates,
            startDateId,
            startDatePlaceholderText,
            showDefaultInputIcon,
            endDateId,
            withPortal,
            verticalHeight,
            transitionDuration,
            withFullScreenPortal,
            navPrev,
            navNext,
            onPrevMonthClick,
            onNextMonthClick,
            isDayBlocked,
            isDayHighlighted,
            weekDayFormat,
            /* eslint-enable no-unused-vars */
        } = this.props;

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
