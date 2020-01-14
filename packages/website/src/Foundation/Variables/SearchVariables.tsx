import React, {useState, useEffect} from 'react';
import {variableColours} from './variableColours';
import {variableAnimationEasing} from './variableAnimationEasing';
import {variableAnimationTiming} from './variableAnimationTiming';
import {variableFont} from './variableFont';
import {variableFontSize} from './variableFontsize';
import {variableFontWeight} from './variableFontWeight';
import {variableLayering} from './variableLayering';
import {variableLegacyFontSize} from './variableLegacyFontSize';
import {variableLegacyFontWeight} from './variableLegacyFontWeight';
import {variableOpacity} from './variableOpacity';
import {variableSpacing} from './variableSpacing';

import {Typeahead} from '@cmds/typeahead';
import {Input} from '@cmds/input';

const SearchVariables = () => {

    const allValues = [
        variableColours, 
        variableAnimationEasing,
        variableAnimationTiming,
        variableFont,
        variableFontSize,
        variableFontWeight,
        variableLayering,
        variableLegacyFontSize,
        variableLegacyFontWeight,
        variableSpacing,
        variableOpacity
    ].flat();

    const normalizeString = str => str.toLowerCase().trim();

    const searchValues = (searchString) => {
        // i put in a string, and its the value
        // or I put in a value and its the id.

        if (searchString === '') {
            return [];
        }

        const valuesMatching = allValues.filter((el) => {

            const {value, id} = el;


            return normalizeString(value).includes(normalizeString(searchString)) || normalizeString(id).includes(normalizeString(searchString));
        });

        // const idsMatching = allValues.filter((el) => {
        //     return el.value.toLowerCase().includes(searchString.toLowerCase());
        // });

        const allMatching = valuesMatching;

        return allMatching;


    }

    // a list of label and value

    const [inputValue, setInputValue] = useState('');

    const [outputValue, setOutputValue] = useState([]);


    return (
        <div className="c-content">
             <Input label="Search variables" type="text" id="variableSearch" value={inputValue} onChange={(event) => {
                 const {currentTarget} = event;
                 const {value} = currentTarget;
            
                 setInputValue(value);
                 
                 const valuesFound = searchValues(value);

                 setOutputValue(valuesFound);
             }} />

             <div>
                 <h2>Output</h2>
                 {outputValue.length > 0 && (
                     <React.Fragment>
                         {outputValue.map(output => (
                             <div>
                                 <span><strong>{output.id}</strong></span>
                                 {' '}<span>{output.value}</span>
                             </div>
                         ))}
                     </React.Fragment>
                 )}
             </div>
        </div>
    )
}

export {SearchVariables};