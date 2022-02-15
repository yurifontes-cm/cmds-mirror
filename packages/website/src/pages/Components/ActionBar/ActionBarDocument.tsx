import React, {useEffect} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import {ActionBarPreview} from './ActionBarPreview';
import {ActionBarExamples} from './ActionBarExamples';
import {Guideline} from '../../../components/Guideline';

const ActionBarDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | ActionBar';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="ActionBar"
                previewSlot={<ActionBarPreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <React.Fragment>
                            <p>There can only be one primary ActionBar on a page at a time. The ActionBarButton
                            component should be used for buttons inside of the ActionBar.</p>
                        </React.Fragment>
                    </Guideline>
                }
                exampleSlot={<ActionBarExamples />}
                techSpecDescription={
                    {
                        'action-bar-button':
                            <p>A button that is styled for use inside of the ActionBar description
                            or action slots.</p>,
                    }
                }
            />
        </div>
    );
};

export {ActionBarDocument};
