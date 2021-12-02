import React from 'react';
import {PropSpec} from './PropSpec';
import {CopyButton} from '../../components/CopyButton';
import {MarkdownParser} from './MarkdownParser';
import {DefaultValue} from './DefaultValue';
import {Spacing} from '@cmds/spacing';
import {ObjectValues} from './ObjectValues';
import {AvailableValues} from './AvailableValues';

interface TableRowDisplayProps {
    componentData: {[key: string]: any};
    componentTypeDefinitions: any;
}

const TableRowDisplay = ({componentData, componentTypeDefinitions}: TableRowDisplayProps) => {
    return <React.Fragment>{Object.keys(componentData).map((key, index) => {
        const {description, defaultValue, required, type, tsType} = componentData[key];

        const declaredType = tsType || type;
        const hasDeclaredTsType = Boolean(tsType);

        const hasPropTypeOptions = !hasDeclaredTsType && type && type.name === 'enum';

        const hasSingleTypedOptions = hasDeclaredTsType && tsType.name === 'literal';

        const hasMultipleTypedOptions =
            tsType &&
            tsType.elements &&
            tsType.elements.length > 0 &&
            Object.values(tsType.elements)[0]['name'] === 'literal';

        const hasPropTypesWithShape = type && type.name === 'shape';

        const showDefaultValue = defaultValue && !hasPropTypeOptions && !hasMultipleTypedOptions;

        const typeSignature = hasDeclaredTsType && tsType.name;

        const hasTypescriptDesc = Boolean(hasDeclaredTsType && description);

        return (
            <PropSpec
                dictionary={componentTypeDefinitions}
                tsType={declaredType}
                name={
                    <React.Fragment>
                        <CopyButton style={{color: 'currentColor'}}>
                            <span>{`${key}`}</span>
                        </CopyButton>
                        {required && <span className="cmds-docs-properties-highlight">required</span>}
                    </React.Fragment>
                }
                type={declaredType && declaredType.name}
                defaultValue={defaultValue && defaultValue.value}
                description={
                    <div>
                        {(hasDeclaredTsType && tsType.name === 'signature') && (
                            <Spacing below="tiny">
                                <code>
                                    {tsType.raw}
                                </code>
                            </Spacing>
                        )}
                        <Spacing between="small">
                            {description &&
                                <MarkdownParser
                                    className="cmds-docs-properties-description cmds-docs-styled-links"
                                    data={description}
                                />
                            }
                            {showDefaultValue &&
                                <DefaultValue value={defaultValue.value} />
                            }
                            {hasSingleTypedOptions && (
                                <React.Fragment>
                                    <p>Available values:</p>
                                    <ul className="cmds-docs-properties-list">
                                        <li className="cmds-docs-properties-list__item">
                                            <code>{tsType.value}</code>
                                        </li>
                                    </ul>
                                </React.Fragment>
                            )}
                        </Spacing>

                        {hasPropTypesWithShape && <ObjectValues data={type.value} />}
                        {hasPropTypeOptions && <AvailableValues defaultValue={defaultValue} data={type.value} />}
                        {!hasTypescriptDesc && hasMultipleTypedOptions && <AvailableValues defaultValue={defaultValue} data={tsType.elements} />}
                    </div>
                }
            />
        );
    })}</React.Fragment>
};

export {TableRowDisplay};