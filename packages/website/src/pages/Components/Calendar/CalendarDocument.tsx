import React, {useEffect, useState} from 'react';
import {Link} from 'react-router-dom';
import {ComponentDoc} from '../ComponentDoc';
import {CalendarPreview} from './CalendarPreview';
import {CalendarExamples} from './CalendarExamples';
import {Guideline} from '../../../components/Guideline';
import {InteractionPanel} from '../InteractionPanel';

const CalendarDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | Calendar';
    }, []);
    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="Calendar"
                previewSlot={<CalendarPreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p className="cmds-docs-styled-links">
                            The Calendar acts as a base for building up components and can exist either standalone or as
                            part of an <Link to="/components/inline-dialog">InlineDialog</Link>.
                        </p>
                    </Guideline>
                }
                exampleSlot={<CalendarExamples />}
                interactionSlot={
                    <InteractionPanel>
                        <h1 className="cmds-docs-heading-size-large">Calendar interactions</h1>
                        <p className="cmds-docs-styled-links">
                            Interactions follow the{' '}
                            <a href="https://www.w3.org/TR/wai-aria-practices/examples/dialog-modal/datepicker-dialog.html">
                                WAI-ARIA Authoring practices
                            </a>{' '}
                            for Date Picker Dialog actions.
                        </p>
                        <h2>Mouse behaviour</h2>
                        <ul>
                            <li>Clicking the left and right arrow buttons will move to the previous and next months, respectively.</li>
                        </ul>
                        <p>When a single date can be selected:</p>
                        <ul>
                            <li>Clicking on a date in the Calendar will select it.</li>
                        </ul>
                        <p>When a range can be selected:</p>
                        <ul>
                            <li>Clicking on a date will select the first date in the range.</li>
                            <li>Clicking a date after the first date will select the last date in the range.</li>
                            <li>Clicking a date before the first date will select that date as the first date in the range.</li>
                            <li>If disabled dates fall between the start and end dates, the range can still be selected as per the above behaviours.</li>
                        </ul>
                        <h2>Keyboard behaviour</h2>
                        <ul>
                            <li>The <kbd>Tab</kbd> key should focus the left and right arrow buttons in the Calendar, then <strong>only</strong> the first date in the Calendar grid (even if it is disabled), then the next focusable element on the page.</li>
                            <li>When the bounding area of the Calendar or its left or right arrow buttons are focused, the <kbd>Down arrow</kbd> should focus on the first date in the Calendar grid (even if it is disabled), and the behaviours in the list below will come into effect.</li>
                        </ul>
                        <p>When a date in the Calendar grid is focused:</p>
                        <ul>
                            <li>The <kbd>Up arrow</kbd> should move focus to the same day of the previous week. If that is in the previous month, the Calendar will move to the previous month and focus the last day.</li>
                            <li>The <kbd>Down arrow</kbd> should move focus to the same day of the next week. If that is in the next month, the Calendar will move to the next month and focus the first day.</li>
                            <li>The <kbd>Right arrow</kbd> should move focus to the next day. If that is in the next month, the Calendar will also move to the next month.</li>
                            <li>The <kbd>Left arrow</kbd> should move focus to the previous day. If that is in the previous month, the Calendar will move to the previous month.</li>
                            <li>The <kbd>Enter</kbd> or the <kbd>Space</kbd> keys should select the date.</li>
                            <li>The <kbd>Tab</kbd> key should allow the user to navigate away from the Calendar grid and then focus on the next focusable element on the page.</li>
                        </ul>
                        <h2>Focus behaviour</h2>
                        <ul>
                            <li>When a single date or a range of dates are disabled, they can be focused using the keyboard but cannot be selected.</li>
                            <li>When sibling months are shown, the Calendar will move to the previous or next month when the appropriate keys are pressed. The dates from the sibling months will not be focusable.</li>
                        </ul>
                    </InteractionPanel>
                }
            />
        </div>
    );
};

export {CalendarDocument};
