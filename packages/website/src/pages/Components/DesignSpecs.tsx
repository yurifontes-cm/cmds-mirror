import React, {useEffect, useState} from 'react';
import {ComponentPanel} from '../../components/ComponentPanel';
import {Table, Tr, Th, Td} from '../../components/Table';
import {CopyButton} from '../../components/CopyButton';
import {FontSizeVariableDisplay} from '../../components/FontSizeVariableDisplay';
import {hexToRgb} from '@cm-utils/hex-to-rgb';

interface DesignSpecs {
    componentSpecs: any;
}

const getCustomProperty = (value: string) => {
    const customPropStyles = getComputedStyle(document.documentElement);

    /**
     * case 1 $somefuckingproperty
     * case 2 rem($someproperty);
     * case 3 something $somethingelse
     * case 4 0 0 0 2px $cmds-g-color-white, 0 0 0 4px $cmds-g-color-blue-400'
     * case 5 rgba($cmdsvalue, 0.5);
     */

    const valueWithCustomProp = `${value}`.replaceAll('$', '--').trim();

    const isRgba = valueWithCustomProp.startsWith('rgba');

    const includesRgba = valueWithCustomProp.includes('rgba');

    const isRem = valueWithCustomProp.startsWith('rem');

    const includesRem = valueWithCustomProp.includes('rem(');

    /*
        If it finds rgba, we do a regex for `--<whatshere>,` this will return an array
        of values, the second value is the thing we want `rgba(--somevalue, 0.5); so we actually get --somevalue
        we then do the a look up of that from the global custom prop styles and ge ta hex code
        then we plug that hex code into the `hexToRgb` function, and write it to a string
    */
    if (isRgba || includesRgba) {
        const newValue = valueWithCustomProp.replace(/--.+,/gm, (match) => {
            const lookup = match.slice(0, -1);
            const hexCode = customPropStyles.getPropertyValue(lookup);

            const rgb = hexToRgb(hexCode);

            return `${rgb.red}, ${rgb.green}, ${rgb.blue},`;
        });

        return {
            value: newValue,
        };

    }

    // if we find the value includes `rem() we take the contents, and then pass it into value
    if (includesRem) {

        const cleanMatch = valueWithCustomProp.match(/rem\((.+)\)/);

        const [_, contents] = cleanMatch;

        // const newValue = contents.replace(/--.+,/gm, (match) => {

        //     const lookup = match.slice(0, -1);

        //     const pxValue = customPropStyles.getPropertyValue(lookup);

        //     return pxValue;
        // });

        return {
            // value: matcher[1],
            value: contents,
        }

    }



    /**
     * case 1 is now: --somefuckingproperty
     * case 2 is now: rem(--somefuckingproperty)
     * case 3 is now box-shadow --cmds-g-transition-instant ease
     */

    // [somefuckingproperty]
    // [rem()]
    // [box-shadow, '--cmds, 'ease'];
    /*
        in the, primarily, box-shadow case we get multiple values split by both spaces and commas.
        To handle this we do some string splitting, and create a if branches to handle the different cases.
    */
    const multiValueParse = valueWithCustomProp.split(' ').map((valueProperty, index, arr) => {

        const endsWithComma = valueProperty.endsWith(',');

        const startsWithDashes = valueProperty.startsWith('--');

        if (!startsWithDashes) {
            return valueProperty;
        }

        if (endsWithComma) {
            const temporaryLookupValue = valueProperty.slice(0, -1);
            const cssPropertyValue = customPropStyles.getPropertyValue(temporaryLookupValue);

            return `${cssPropertyValue},`;
        }

        const customPropValue = customPropStyles.getPropertyValue(valueProperty);

        return customPropValue || valueProperty;
    }).join(' ');

    return {
        value: multiValueParse,
    }
}
const DesignSpecs = ({componentSpecs}: DesignSpecs) => {

    const categoryHeadings: {[key: string]: {heading: string; value: string}} = {
        color: {
            heading: 'Color',
            value: 'Hex code',
        },
        spacing: {
            heading: 'Spacing',
            value: 'Pixel value',
        },
        size: {
            heading: 'Size',
            value: 'Pixel value',
        },
        border: {
            heading: 'Border',
            value: 'Value',
        },
        typography: {
            heading: 'Typography',
            value: 'Font information',
        },
        shadow: {
            heading: 'Shadow',
            value: 'Value',
        },
        motion: {
            heading: 'Motion',
            value: 'Value',
        },
        default: {
            heading: 'Variable',
            value: 'Value',
        },
    };

    const variablesByCategory = componentSpecs
        .filter((item: any) => {
            const {category, hidden} = item;

            // there's an undefined in there

            return !hidden && category !== 'none';
        })
        .reduce((acc: any, curr: any) => {
            const {category, id, value, displayProperty} = curr;

            const variable = {id, value, displayProperty};

            const existingCategory = acc[category];

            return {
                ...acc,
                [category]: [...(existingCategory || []), variable],
            };
        }, {});


    return (
        <ComponentPanel>
            <h2 className="cmds-docs-heading-size-large">Design specs</h2>
            {Object.keys(variablesByCategory).map((categoryName, catIndex) => {
                const categoryHeading = categoryHeadings[categoryName.toLowerCase()] || categoryHeadings.default;

                return (
                    <div key={catIndex}>
                        <div className="c-props-table" style={{marginBottom: '2rem'}}>
                            <Table>
                                <thead>
                                    <tr>
                                        <Th scope="col" width="65%">
                                            {categoryHeading.heading}
                                        </Th>
                                        <Th scope="col" width="35%">
                                            {categoryHeading.value}
                                        </Th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {variablesByCategory[categoryName].map((variableItem: any, vId: number) => {
                                        const {id, value, displayProperty} = variableItem;

                                        const customPropDetails = getCustomProperty(value);

                                        return (
                                            <Tr key={vId}>
                                                <Th scope="row">
                                                    <div>
                                                        <CopyButton style={{textAlign: 'left'}}>
                                                            <code>{id}</code>
                                                        </CopyButton>
                                                    </div>
                                                </Th>
                                                <Td verticalAlign="middle">
                                                    <React.Fragment>
                                                        {(displayProperty === 'background' || displayProperty === 'color') && (
                                                            <div className="cmds-g-layout-grouping cmds-g-layout-grouping--small" style={{textAlign: 'left'}}>
                                                                <div>
                                                                    <div
                                                                        className="cmds-docs-variables-table-swatch"
                                                                        style={{backgroundColor: customPropDetails.value}}></div>
                                                                </div>
                                                                <div>
                                                                    <CopyButton>{customPropDetails.value}</CopyButton>
                                                                </div>
                                                            </div>
                                                        )}
                                                        {displayProperty === 'box-shadow' && (
                                                            <div className="">
                                                                <div className="">
                                                                    <div
                                                                        style={{
                                                                            display: 'flex',
                                                                            alignItems: 'center',
                                                                            justifyContent: 'center',
                                                                            width: '55px',
                                                                            height: '25px',
                                                                            background: 'transparent',
                                                                        }}>
                                                                        <div
                                                                            style={{
                                                                                width: '50px',
                                                                                height: '20px',
                                                                                background: '#fff',
                                                                                boxShadow: customPropDetails.value,
                                                                            }}
                                                                        />
                                                                    </div>
                                                                </div>
                                                                <div style={{textAlign: 'left'}} className="">
                                                                    <CopyButton
                                                                        style={{textAlign: 'left'}}>
                                                                        {customPropDetails.value || value}
                                                                    </CopyButton>
                                                                </div>
                                                            </div>
                                                        )}
                                                        {displayProperty === 'font-size' && (
                                                            <div style={{display: 'flex', alignItems: 'center'}}>
                                                                <div>
                                                                    <FontSizeVariableDisplay />
                                                                </div>
                                                                <div style={{paddingLeft: '8px'}}>
                                                                    <CopyButton>{customPropDetails.value || value}</CopyButton>
                                                                </div>
                                                            </div>
                                                        )}
                                                        {displayProperty !== 'background' &&
                                                            displayProperty !== 'color' &&
                                                            displayProperty !== 'box-shadow' &&
                                                            displayProperty !== 'font-size' && (
                                                                <React.Fragment>
                                                                    <CopyButton style={{textAlign: 'left'}}>{customPropDetails.value || value}</CopyButton>
                                                                </React.Fragment>
                                                            )}
                                                    </React.Fragment>
                                                </Td>
                                            </Tr>
                                        );
                                    })}
                                </tbody>
                            </Table>
                        </div>
                    </div>
                );
            })}
        </ComponentPanel>
    );
};

export {DesignSpecs};
