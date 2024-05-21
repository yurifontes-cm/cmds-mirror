import React, {useEffect, useState} from 'react';
import {Link} from 'react-router-dom';
import {ComponentDoc} from '../ComponentDoc';
import {TogglePreview} from './TogglePreview';
import {ToggleExamples} from './ToggleExamples';
import {Guideline} from '../../../components/Guideline';

const ToggleDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | Toggle';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="Toggle"
                previewSlot={<TogglePreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p className="cmds-docs-styled-links">
                            The Toggle is a control that switches instantaneously between two states. It should be
                            clearly and succinctly labelled, and can form part of an interface that provides more
                            context for its purpose. For options that are part of a form flow and are associated with
                            submitted data, use <Link to="/components/radio">Radio</Link>, <Link to="/components/checkbox">Checkbox</Link>,
                            or <Link to="/components/choice">Choice</Link>.
                        </p>
                    </Guideline>
                }
                exampleSlot={<ToggleExamples />}
            />
        </div>
    );
};

export {ToggleDocument};
