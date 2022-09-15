import React, {useEffect} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import { RadioPreview} from './RadioPreview';
import { RadioExamples} from './RadioExamples';
import {Guideline} from '../../../components/Guideline';

export const RadioDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | Radio';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="Radio"
                previewSlot={<RadioPreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p>
                            There are four types of banners:
                            <ul>
                                <li>
                                    <strong>Information</strong>: general information for the user
                                </li>
                                <li>
                                    <strong>Success</strong>: confirmation that something has happened successfully
                                </li>
                                <li>
                                    <strong>Caution</strong>: something needs attention/action
                                </li>
                                <li>
                                    <strong>Error</strong>: something has gone wrong and needs attention
                                </li>
                            </ul>
                        </p>
                    </Guideline>
                }
                exampleSlot={<RadioExamples />}
            />
        </div>
    );
};
