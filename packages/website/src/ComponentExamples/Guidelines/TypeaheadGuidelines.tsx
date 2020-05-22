import React from 'react';
import {Spacing} from '@cmds/spacing';

const TypeaheadGuidelines = (data) => {
    return (
        <Spacing between="base">
            <p>
                Typeahead allows a list of options to be filtered when the user begins entering text into an input. This
                can be used to filter and browse content on a page.
            </p>
            <p>
                This component is a basic wrapper around <a href="http://www.react-select.com">React select</a>{' '}
                providing styling and saving configuration where applicable.
            </p>
            <p>
                For scenarios involving forms and submitting data, <a href="/#/select/">Select</a> should be used
                instead.
            </p>
        </Spacing>
    );
};

export {TypeaheadGuidelines};
