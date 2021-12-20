import React, {useEffect, useState} from 'react';
import {Spacing} from '@cmds/spacing';
import {ComponentPanel} from '../../components/ComponentPanel';
import {Table, Tr, Th, Td} from '../../components/Table';
import {CopyButton} from '../../components/CopyButton';

interface DesignSpecs {
    componentSpecs: any;
}
const DesignSpecs = ({componentSpecs}: DesignSpecs) => {
    const customPropStyles = getComputedStyle(document.documentElement);

    const getSpecByCategory = (categoryName: string) => {
        return componentSpecs.filter((spec: any) => {
            return spec.category === categoryName;
        });
    };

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

            const parsedValue = customPropStyles.getPropertyValue(`--${id.slice(1)}`);

            // const parsedValue = getInterpolatedValue(value);

            const variable = {id, value: parsedValue, displayProperty};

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
                                                            <div className="cmds-g-layout-grouping cmds-g-layout-grouping--small">
                                                                <div>
                                                                    <div
                                                                        className="cmds-docs-variables-table-swatch"
                                                                        style={{backgroundColor: value}}></div>
                                                                </div>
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
                                                                        onClick={() => {}}
                                                                        style={{textAlign: 'left'}}>
                                                                        {value}
                                                                    </CopyButton>
                                                                </div>
                                                            </div>
                                                        )}
                                                        {displayProperty === 'font-size' && (
                                                            <div
                                                                className=""
                                                                style={{display: 'flex', alignItems: 'center'}}>
                                                                <div className="">
                                                                    <div
                                                                        style={{
                                                                            background: '#000',
                                                                            color: '#fff',
                                                                            border: '1px solid rgba(0, 0, 0, 0.2)',
                                                                            borderRadius: '3px',
                                                                            height: '2rem',
                                                                            width: '2rem',
                                                                            display: 'flex',
                                                                            alignItems: 'center',
                                                                            justifyContent: 'center',
                                                                        }}>
                                                                        Aa
                                                                    </div>
                                                                </div>
                                                                <div style={{paddingLeft: '8px'}}>
                                                                    <CopyButton onClick={() => {}}>{value}</CopyButton>
                                                                </div>
                                                            </div>
                                                        )}
                                                        {displayProperty !== 'background' &&
                                                            displayProperty !== 'color' &&
                                                            displayProperty !== 'box-shadow' &&
                                                            displayProperty !== 'font-size' && (
                                                                <React.Fragment>
                                                                    <CopyButton onClick={() => {}}>{value}</CopyButton>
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
