import React, {useEffect, useState} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import {DatepickerPreview} from './DatepickerPreview';
import {DatepickerExamples} from './DatepickerExamples';
import {Guideline} from '../../../components/Guideline';

const DatepickerDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | Datepicker';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="Datepicker"
                previewSlot={<DatepickerPreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p>
                            The datepicker provides an input that has a dialog with a calendar inside of it. It allows
                            you to type a date, or select the date within the calendar. For more advanced usages, use
                            Calendar.
                        </p>
                    </Guideline>
                }
                exampleSlot={<DatepickerExamples />}
            />
        </div>
    );
};

export {DatepickerDocument};
