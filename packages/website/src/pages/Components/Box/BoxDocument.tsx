import React, {useEffect} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import {BoxPreview} from './BoxPreview';
import {BoxExamples} from './BoxExamples';
import {Guideline} from '../../../components/Guideline';

const BoxDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | Box';
    }, []);
    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="Box"
                previewSlot={<BoxPreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p>
                            Boxes are used to house content and visually separate related items in a group, e.g. a settings page.
                            Boxes should generally have at least one action that can be taken.
                        </p>
                        <p>Boxes have spacing properties that allow spacing to be applied on the inside of
                           the component on all four sides, or on each side individually.</p>
                        <p>The enclosed type is designed to be used for nested boxes, and should only be used in nested cases.</p>
                    </Guideline>
                }
                exampleSlot={<BoxExamples />}
            />
        </div>
    );
};

export {BoxDocument};
