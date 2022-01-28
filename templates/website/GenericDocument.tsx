import React, {useEffect} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import { {{Name}}Preview} from './{{Name}}Preview';
import { {{Name}}Examples} from './{{Name}}Examples';
import {Guideline} from '../../../components/Guideline';

export const {{Name}}Document = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | {{Name}}';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="{{Name}}"
                previewSlot={<{{Name}}Preview />}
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
                exampleSlot={<{{Name}}Examples />}
            />
        </div>
    );
};
