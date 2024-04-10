import React, {useEffect, useState} from 'react';
import {Link} from 'react-router-dom';
import {ComponentDoc} from '../ComponentDoc';
import {LozengePreview} from './LozengePreview';
import {LozengeExamples} from './LozengeExamples';
import {Guideline} from '../../../components/Guideline';

const LozengeDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | Lozenge';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="Lozenge"
                previewSlot={<LozengePreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p className="cmds-docs-styled-links">
                            A Lozenge should only be used as a singular label or indicator, most often alongside text.
                            For multiple uses of a label, consider the <Link to="/components/tag/">Tag</Link> component.
                        </p>
                    </Guideline>
                }
                exampleSlot={<LozengeExamples />}
            />
        </div>
    );
};

export {LozengeDocument};
