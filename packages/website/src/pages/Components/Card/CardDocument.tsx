import React, {useEffect, useState} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import {CardPreview} from './CardPreview';
import {CardExamples} from './CardExamples';
import {Guideline} from '../../../components/Guideline';

const CardDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | Card';
    }, []);
    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="Card"
                previewSlot={<CardPreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p>
                            Cards are used to build collections and are only to be used when there is an action
                            associated that can be taken with the corresponding information.
                        </p>
                        <p>
                            Cards always have a primary action and can be extended with supplemental actions (e.g. pin,
                            share, create a campaign). When there is no direct action that can be taken from a set of
                            information, consider other layout options. When creating a new collection, the card
                            container is the only required element in each card. All other elements shown here are
                            optional.
                        </p>
                    </Guideline>
                }
                exampleSlot={<CardExamples />}
            />
        </div>
    );
};

export {CardDocument};
