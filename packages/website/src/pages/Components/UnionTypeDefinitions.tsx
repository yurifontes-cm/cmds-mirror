import React from 'react';
import {Spacing} from '../../components/Spacing';

const UnionTypeDefinitions = ({title = 'Available values:', data, defaultValue, dictionary}) => {
    const isLiteralType = data.length > 0 && Boolean(Object.values(data)[0]['name'] === 'literal');

    return (
        <Spacing top="16">
            {isLiteralType ? (
                <React.Fragment>
                    <p>Available values:</p>
                    <ul className="cmds-docs-properties-list">
                    {data.map((item, index) => {
                        const isDefaultValue = defaultValue === item.value;
                        const hasValue = Boolean(item.value);
                        return (
                            <li key={`prop-${index}`} className="cmds-docs-properties-list__item">
                                <code>{hasValue ? item.value : item.name}</code> {isDefaultValue && <span>(default)</span>}
                            </li>
                        );
                    })}
                    </ul>
                </React.Fragment>
            ) : (
            data.map((item, index) => {
                const isArrayType = item.name === 'Array';

                const isInDictionary = Boolean(dictionary[item.name]);

                const displayDictionaryProps = () => {
                    for (const prop in dictionary[item.name]) {
                        const dictionaryItem = dictionary[item.name];
                        return Object.keys(dictionaryItem).map((prop, index) => {
                            const dictionaryItemProp = dictionaryItem[prop];

                            return (
                                <li key={`prop-${index}`} className="cmds-docs-properties-list__item">
                                    <code>{prop}</code> ({dictionaryItemProp.tsType.name}){dictionaryItemProp.description && `: ${dictionaryItemProp.description}`}
                                </li>
                            );
                        });
                    }
                }

                const displayElementsProps = () => {
                    for (const elementItem in item.elements) {
                        return Object.keys(item.elements).map((prop, index) => {
                            const itemElementProp = item.elements[prop];
                            const componentTypeName = itemElementProp.name;

                            const isDictionaryAvailable = Boolean(dictionary[componentTypeName]);

                            if (isDictionaryAvailable) {
                                const typeDictionary = dictionary[componentTypeName];

                                return (
                                    <Spacing top="16">
                                        <p>{componentTypeName} structure:</p>
                                        <ul className="cmds-docs-properties-list">
                                            {Object.keys(typeDictionary).map((typeItem, index) => {
                                                const {tsType, description} = typeDictionary[typeItem];

                                                return (
                                                    <li key={`prop-type-${index}`} className="cmds-docs-properties-list__item">
                                                        <code>{typeItem}</code> ({tsType.name || tsType.type}){description && `: ${description}`}
                                                    </li>
                                                );
                                            })}
                                        </ul>
                                    </Spacing>
                                );
                            }
                        });
                    }
                }

                if (isInDictionary) {
                    return (
                        <Spacing top="16">
                            <p>{item.name} structure:</p>
                            <ul className="cmds-docs-properties-list">
                                {displayDictionaryProps()}
                            </ul>
                        </Spacing>
                    );
                }

                if (isArrayType) {
                    return displayElementsProps();
                }
            }))}
        </Spacing>
    );
}

export {UnionTypeDefinitions};