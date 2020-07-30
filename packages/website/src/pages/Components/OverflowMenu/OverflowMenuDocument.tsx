import React, {useEffect, useState} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import {OverflowMenuPreview} from './OverflowMenuPreview';
import {OverflowMenuExamples} from './OverflowMenuExamples';
import {Guideline} from '../../../components/Guideline';

const OverflowMenuDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | OverflowMenu';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="OverflowMenu"
                previewSlot={<OverflowMenuPreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p>
                            An Overflow menu contains additional actions available to the user, and are usually
                            infrequent or dangerous actions such as “duplicate” or “delete”. An Overflow menu shouldn’t
                            be used for navigation.
                        </p>

                        <p>
                            When an Overflow menu item contains an icon, all other items in the same menu must also have
                            an icon.
                        </p>
                    </Guideline>
                }
                exampleSlot={<OverflowMenuExamples />}
            />
        </div>
    );
};

export {OverflowMenuDocument};
