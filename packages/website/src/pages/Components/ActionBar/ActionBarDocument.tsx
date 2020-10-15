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
                            <p>There can only be one primary ActionBar on a page at a time.</p>
                        </React.Fragment>
                    </Guideline>
                }
                exampleSlot={<ActionBarExamples />}
            />
        </div>
    );
};

export {ActionBarDocument};
