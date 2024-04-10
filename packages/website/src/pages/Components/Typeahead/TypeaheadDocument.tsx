import React, {useEffect, useState} from 'react';
import {Link} from 'react-router-dom';
import {ComponentDoc} from '../ComponentDoc';
import {TypeaheadPreview} from './TypeaheadPreview';
import {TypeaheadExamples} from './TypeaheadExamples';
import {Guideline} from '../../../components/Guideline';

const TypeaheadDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | Typeahead';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="Typeahead"
                previewSlot={<TypeaheadPreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p>
                            Typeahead allows a list of options to be filtered when the user begins entering text into an
                            input. This can be used to filter and browse content on a page.
                        </p>

                        <p className="cmds-docs-styled-links">
                            This component is a basic wrapper around <a href="https://react-select.com/">React select</a>, providing styling and saving
                            configuration where applicable.
                        </p>

                        <p className="cmds-docs-styled-links">For scenarios involving forms and submitting data, <Link to="/components/select/">Select</Link> should be used instead.</p>
                    </Guideline>
                }
                exampleSlot={<TypeaheadExamples />}
            />
        </div>
    );
};

export {TypeaheadDocument};
