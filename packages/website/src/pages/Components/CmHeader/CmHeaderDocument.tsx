import React, {useEffect, useState} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import {CmHeaderPreview} from './CmHeaderPreview';
import {CmHeaderExamples} from './CmHeaderExamples';
import {Guideline} from '../../../components/Guideline';

const CmHeaderDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | CmHeader';
    }, []);
    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="CmHeader"
                previewSlot={<CmHeaderPreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p>
                            The CmHeader is the core navigation of the Campaign Monitor product, and is only used where
                            we do not use our &lsquo;Focus Task&rsquo; layout.
                        </p>
                    </Guideline>
                }
                exampleSlot={<CmHeaderExamples />}
            />
        </div>
    );
};

export {CmHeaderDocument};
