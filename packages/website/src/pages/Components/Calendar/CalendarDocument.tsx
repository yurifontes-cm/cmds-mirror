import React, {useEffect, useState} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import {CalendarPreview} from './CalendarPreview';
import {CalendarExamples} from './CalendarExamples';
import {Guideline} from '../../../components/Guideline';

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
                        <p>
                            The Calendar acts as a base for building up components and can exist either standalone or as
                            part of an inline dialog.
                        </p>
                    </Guideline>
                }
                exampleSlot={<CalendarExamples />}
            />
        </div>
    );
};

export {CalendarDocument};
