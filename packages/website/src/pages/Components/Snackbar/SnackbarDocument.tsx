import React, {useEffect} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import { SnackbarPreview} from './SnackbarPreview';
import { SnackbarExamples} from './SnackbarExamples';
import {Guideline} from '../../../components/Guideline';

export const SnackbarDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | Snackbar';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="Snackbar"
                previewSlot={<SnackbarPreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p>Snackbars shouldn’t interrupt the user experience, and don’t require user input to disappear. Only one snackbar may be displayed at a time.</p>
                        <p>A snackbar can contain a single action.</p>
                    </Guideline>
                }
                exampleSlot={<SnackbarExamples />}
            />
        </div>
    );
};
