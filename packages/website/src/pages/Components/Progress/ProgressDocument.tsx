import React, {useEffect, useState} from 'react';
import {Link} from 'react-router-dom';
import {ComponentDoc} from '../ComponentDoc';
import {ProgressPreview} from './ProgressPreview';
import {ProgressExamples} from './ProgressExamples';
import {Guideline} from '../../../components/Guideline';

const ProgressDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | Progress';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="Progress"
                previewSlot={<ProgressPreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p>
                            The Progress component can be used to display the loading progress of an action such as an
                            upload. It can also be used to show the user’s progress in a flow.
                        </p>

                        <p className="cmds-docs-styled-links">For loading states for small areas of text-based UI, use <Link to="/components/skeleton-loader">SkeletonLoader</Link> instead.</p>

                        <p className="cmds-docs-styled-links">For full-page loading states, use <Link to="/components/spinner">Spinner</Link> instead.</p>
                    </Guideline>
                }
                exampleSlot={<ProgressExamples />}
            />
        </div>
    );
};

export {ProgressDocument};
