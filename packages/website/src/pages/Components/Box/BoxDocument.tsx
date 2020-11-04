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
                            Boxes are used to build collections and are only to be used when there is an action
                            associated that can be taken with the corresponding information. The content can be anything
                            you like and can be of any width.
                        </p>
                        <p>Boxes have spacing properties that allow spacing to be applied on the inside of
                           the component on all four sides, or on each side individually.</p>
                        <p>
                            Boxes always have a primary action and can be extended with supplemental actions (e.g. pin,
                            share, create a campaign). When there is no direct action that can be taken from a set of
                            information, consider other layout options. When creating a new collection, the Box
                            container is the only required element in each Box. All other elements are optional.
                        </p>
                    </Guideline>
                }
                exampleSlot={<BoxExamples />}
            />
        </div>
    );
};

export {BoxDocument};
