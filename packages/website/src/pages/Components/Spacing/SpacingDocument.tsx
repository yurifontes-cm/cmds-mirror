import React, {useEffect, useState} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import {SpacingPreview} from './SpacingPreview';
import {SpacingExamples} from './SpacingExamples';
import {Guideline} from '../../../components/Guideline';
import './SpacingDocument.css';

const SpacingDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | Spacing';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="Spacing"
                previewSlot={<SpacingPreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p>
                            Spacing is used to wrap content and apply spacing inside or outside of that content. It can
                            also be used to apply outside spacing to its children. All size properties come with the
                            same set of values.
                        </p>
                        <p>
                            In the case of conflicting properties, the most specific property always wins. e.g{' '}
                            <code>top</code> beats <code>vertical</code> which beats <code>inside</code>.
                        </p>
                        <ul>
                            <li>
                                <code>tiny</code> (8px)
                            </li>
                            <li>
                                <code>small</code> (16px)
                            </li>
                            <li>
                                <code>base</code> (24px)
                            </li>
                            <li>
                                <code>medium</code> (32px)
                            </li>
                            <li>
                                <code>large</code> (48px)
                            </li>
                            <li>
                                <code>x-large</code> (64px)
                            </li>
                            <li>
                                <code>xx-large</code> (96px)
                            </li>
                            <li>
                                <code>none</code>
                            </li>
                        </ul>
                    </Guideline>
                }
                exampleSlot={<SpacingExamples />}
            />
        </div>
    );
};

export {SpacingDocument};
