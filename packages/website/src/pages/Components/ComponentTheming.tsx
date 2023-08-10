import React from 'react';
import {ComponentPanel} from '../../components/ComponentPanel';
import {Table, Tr, Th, Td} from '../../components/Table';
import {CopyButton} from '../../components/CopyButton';
import {FontSizeVariableDisplay} from '../../components/FontSizeVariableDisplay';

enum ThemingCategory {
    Local = 'local',
    Global = 'global',
}

enum DisplayProperty {
    Color = 'color',
    Background = 'background',
    BoxShadow = 'box-shadow',
    FontSize = 'font-size',
}

interface ThemingProperty {
    description: string;
    id: string;
    value: string;
    category: ThemingCategory;
    displayProperty: DisplayProperty;
}

interface ThemingCategoryHeadings {
    global: {
        heading: string;
        value: string;
    };
    local: {
        heading: string;
        value: string;
    };
    default: {
        heading: string;
        value: string;
    }
}

interface ThemingSpecsProps {
    themingSpecs: ThemingProperty[];
}

const ThemingSpecs = ({themingSpecs}: ThemingSpecsProps) => {

    const categoryHeadings: ThemingCategoryHeadings = {
        global: {
            heading: 'Globally set values',
            value: 'Property name',
        },
        local: {
            heading: 'Locally set values',
            value: 'Property name',
        },
        default: {
            heading: 'Value',
            value: 'Property name',
        },
    };

    const themingByCategory = themingSpecs
        .reduce((acc, curr) => {
            const {description, category, id, value, displayProperty} = curr;

            const variable = {id, value, displayProperty, description};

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
                                        <Th scope="col" width="35%">
                                            {categoryHeading.heading}
                                        </Th>
                                        <Th scope="col" width="55%">
                                            {categoryHeading.value}
                                        </Th>
                                        <Th scope="col" width="10%">
                                           &nbsp;
                                        </Th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {themingByCategory[categoryName].map((variableItem) => {
                                        const {id, value, displayProperty, description} = variableItem;

                                        return (
                                            <Tr key={id}>
                                                <Th scope="row">
                                                    <div>
                                                        <CopyButton style={{textAlign: 'left'}}>
                                                            <code>{description}</code>
                                                        </CopyButton>
                                                    </div>
                                                </Th>
                                                <Td verticalAlign="middle">
                                                    <React.Fragment>
                                                        {(displayProperty === DisplayProperty.Background || displayProperty === DisplayProperty.Color) && (
                                                            <div className="cmds-g-layout-grouping cmds-g-layout-grouping--small">
                                                                <div>
                                                                    <CopyButton>{value}</CopyButton>
                                                                </div>
                                                            </div>
                                                        )}
                                                        {displayProperty === DisplayProperty.BoxShadow && (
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
                                                        {displayProperty === DisplayProperty.FontSize && (
                                                            <div style={{display: 'flex', alignItems: 'center'}}>
                                                                <div>
                                                                    <FontSizeVariableDisplay />
                                                                </div>
                                                                <div style={{paddingLeft: '8px'}}>
                                                                    <CopyButton>{value}</CopyButton>
                                                                </div>
                                                            </div>
                                                        )}
                                                        {displayProperty !== DisplayProperty.Background &&
                                                            displayProperty !== DisplayProperty.Color &&
                                                            displayProperty !== DisplayProperty.BoxShadow &&
                                                            displayProperty !== DisplayProperty.FontSize && (
                                                                <React.Fragment>
                                                                    <CopyButton>{value}</CopyButton>
                                                                </React.Fragment>
                                                            )}
                                                    </React.Fragment>
                                                </Td>
                                                <Td verticalAlign='middle'>
                                                    <React.Fragment>
                                                            {(displayProperty === DisplayProperty.Background || displayProperty === DisplayProperty.Color) && (
                                                                <div className="cmds-g-layout-grouping cmds-g-layout-grouping--small">
                                                                    <div>
                                                                        <div
                                                                            className="cmds-docs-variables-table-swatch"
                                                                            style={{backgroundColor: `var(${value})`}}></div>
                                                                    </div>
                                                                </div>
                                                            )}
                                                            {displayProperty === DisplayProperty.BoxShadow && (
                                                                <div>
                                                                    <div>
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
                                                                    <div>
                                                                        <CopyButton
                                                                            style={{textAlign: 'left'}}>
                                                                            {value}
                                                                        </CopyButton>
                                                                    </div>
                                                                </div>
                                                            )}
                                                            {displayProperty === DisplayProperty.FontSize && (
                                                                <div style={{display: 'flex', alignItems: 'center'}}>
                                                                    <div>
                                                                        <FontSizeVariableDisplay />
                                                                    </div>
                                                                    <div style={{paddingLeft: '8px'}}>
                                                                        <CopyButton>{value}</CopyButton>
                                                                    </div>
                                                                </div>
                                                            )}
                                                            {displayProperty !== DisplayProperty.Background &&
                                                                displayProperty !== DisplayProperty.Color &&
                                                                displayProperty !== DisplayProperty.BoxShadow &&
                                                                displayProperty !== DisplayProperty.FontSize && (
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
