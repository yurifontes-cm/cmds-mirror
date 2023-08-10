import React, {useEffect, useState} from 'react';
import {ComponentPanel} from '../../components/ComponentPanel';
import {Table, Tr, Th, Td} from '../../components/Table';
import {CopyButton} from '../../components/CopyButton';
import {FontSizeVariableDisplay} from '../../components/FontSizeVariableDisplay';

interface ThemingSpecs {
    themingSpecs: any;
}
const ThemingSpecs = ({themingSpecs}: ThemingSpecs) => {
    const customPropStyles = getComputedStyle(document.documentElement);

    const getSpecByCategory = (categoryName: string) => {
        return themingSpecs.filter((spec: any) => {
            return spec.category === categoryName;
        });
    };

    const categoryHeadings: {[key: string]: {heading: string; value: string}} = {
        color: {
            heading: 'Color',
            value: 'Property name',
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

    const themingByCategory = themingSpecs
        .filter((item: any) => {
            const {category, hidden} = item;

            // there's an undefined in there

            return !hidden && category !== 'none';
        })
        .reduce((acc: any, curr: any) => {
            const {usingGlobalTheme, description, category, id, value, displayProperty} = curr;

            /**
             * {
        description: 'Text color', // What it is
        usesGlobalTheme: true, // if its global or not
        id: 'cmds-textarea-text-color', // used only for unique key
        value: '--cmds-g-form-text-color', // the actual value to map to
        category: categories.color, // for categorization
        displayProperty: 'background',// for swatch
    },
             */


            const variable = {id, value, displayProperty, description, usingGlobalTheme};

            const existingCategory = acc[category];

            return {
                ...acc,
                [category]: [...(existingCategory || []), variable],
            };
        }, {});

    return (
        <ComponentPanel>
            <h2 className="cmds-docs-heading-size-large">Theming</h2>
            {Object.keys(themingByCategory).map((categoryName, catIndex) => {
                const categoryHeading = categoryHeadings[categoryName.toLowerCase()] || categoryHeadings.default;

                return (
                    <div key={catIndex}>
                        <div className="c-props-table" style={{marginBottom: '2rem'}}>
                            <Table>
                                <thead>
                                    <tr>
                                        <Th scope="col" width="30%">
                                            {categoryHeading.heading}
                                        </Th>
                                        <Th scope="col" width="50%">
                                            {categoryHeading.value}
                                        </Th>
                                        <Th scope="col" width="20%">
                                            Preview
                                        </Th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {themingByCategory[categoryName].map((variableItem: any, vId: number) => {
                                        const {id, value, displayProperty, description} = variableItem;

                                        return (
                                            <Tr key={vId}>
                                                <Th scope="row">
                                                    <div>
                                                        <CopyButton style={{textAlign: 'left'}}>
                                                            <code>{description}</code>
                                                        </CopyButton>
                                                    </div>
                                                </Th>
                                                <Td verticalAlign="middle">
                                                    <React.Fragment>
                                                        {(displayProperty === 'background' || displayProperty === 'color') && (
                                                            <div className="cmds-g-layout-grouping cmds-g-layout-grouping--small">
                                                                <div>
                                                                    <CopyButton>{value}</CopyButton>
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
                                                                                boxShadow: value,
                                                                            }}
                                                                        />
                                                                    </div>
                                                                </div>
                                                                <div className="">
                                                                    <CopyButton
                                                                        style={{textAlign: 'left'}}>
                                                                        {value}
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
                                                                    <CopyButton>{value}</CopyButton>
                                                                </div>
                                                            </div>
                                                        )}
                                                        {displayProperty !== 'background' &&
                                                            displayProperty !== 'color' &&
                                                            displayProperty !== 'box-shadow' &&
                                                            displayProperty !== 'font-size' && (
                                                                <React.Fragment>
                                                                    <CopyButton>{value}</CopyButton>
                                                                </React.Fragment>
                                                            )}
                                                    </React.Fragment>
                                                </Td>
                                                <Td verticalAlign='middle'>
                                                <React.Fragment>
                                                        {(displayProperty === 'background' || displayProperty === 'color') && (
                                                            <div className="cmds-g-layout-grouping cmds-g-layout-grouping--small">
                                                                <div>
                                                                    <div
                                                                        className="cmds-docs-variables-table-swatch"
                                                                        style={{backgroundColor: `var(${value})`}}></div>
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
                                                                                boxShadow: value,
                                                                            }}
                                                                        />
                                                                    </div>
                                                                </div>
                                                                <div className="">
                                                                    <CopyButton
                                                                        style={{textAlign: 'left'}}>
                                                                        {value}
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
                                                                    <CopyButton>{value}</CopyButton>
                                                                </div>
                                                            </div>
                                                        )}
                                                        {displayProperty !== 'background' &&
                                                            displayProperty !== 'color' &&
                                                            displayProperty !== 'box-shadow' &&
                                                            displayProperty !== 'font-size' && (
                                                                <React.Fragment>
                                                                    <CopyButton>{value}</CopyButton>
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

export {ThemingSpecs};
