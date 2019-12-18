import React from 'react';
import {Typeahead} from '@cmds/typeahead';
import {Spacing} from '@cmds/spacing';

/**
 * Version 1: they make a selection, we navigate - Done
 * Version 2: map keywords from package.json to compnoent name, 
 * if it's possible with our typeahead, 
 * we filter based on keywords rather than name
 * In version 2 we should also put foundation and utilities
 * Version 3: We replace the typeahead with an input and show matches 
 */

const BrowseComponents = ({docs}) => {

    // filter out child components, re map objects to label/value
    const filteredComponents = docs.filter(doc => !doc.isChildComponent).map(item => {
        const {displayName, folderName} = item;

        return {
            label: displayName,
            value: folderName,
        }
    });

    return (
        <div className="c-content">
            <Spacing bottomSize="base">
                <h1 className="doc-h1">Browse components</h1>
            </Spacing>
            <div>
                <Typeahead
                    id="Long"
                    label="Long typeahead"
                    hideLabel={true}
                    onChange={(selected) => {
                        const {value} = selected;
    
                        // navigate too the folder name
                        window.location.assign(`/#/${value}`);
                    }}
                    data={filteredComponents}
                    placeholder="Search components..."
                />
            </div>
        </div>
    );
}

export {BrowseComponents};
