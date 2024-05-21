import React, {useEffect, useState} from 'react';
import {Link} from 'react-router-dom';
import {ComponentDoc} from '../ComponentDoc';
import {SkeletonLoaderPreview} from './SkeletonLoaderPreview';
import {SkeletonLoaderExamples} from './SkeletonLoaderExamples';
import {Guideline} from '../../../components/Guideline';

const SkeletonLoaderDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | SkeletonLoader';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="SkeletonLoader"
                previewSlot={<SkeletonLoaderPreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p>
                            The SkeletonLoader component as the loading state of text-based UI. As it is a placeholder
                            and will only be seen for a very brief period of time, it should have enough rows to roughly
                            represent the loaded UI, but it does not need to have each row exactly the same widths as
                            the UI that will load in its place.
                        </p>
                        <p className="cmds-docs-styled-links">For full-page loading states, use <Link to="/components/spinner">Spinner</Link> instead.</p>

                        <p className="cmds-docs-styled-links">For displaying progress of an action or flow, use <Link to="/components/progress">Progress</Link> instead.</p>
                    </Guideline>
                }
                exampleSlot={<SkeletonLoaderExamples />}
            />
        </div>
    );
};

export {SkeletonLoaderDocument};
