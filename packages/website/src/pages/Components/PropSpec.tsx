import React from 'react';
import {TypeDefinitions} from './TypeDefinitions';
import {UnionTypeDefinitions} from './UnionTypeDefinitions';
import {Table, Tr, Th, Td} from '../../components/Table';

interface PropSpec {
    name: string | React.ReactNode;
    defaultValue: string;
    type: string;
    description: React.ReactNode;
    dictionary: any;
    tsType: any;
}

const nameMap = {
    'ReactReactNode': 'React.ReactNode',
    'ReactReactElement': 'React.ReactElement',
}

const getMappedName = (name) => {

    const parsedName = nameMap[name] || name;

    return parsedName;
}

const getElementType = (tsType, type) => {

    const {name, elements} = tsType || {};
    const isArrayType = name === 'Array';

    const elementType = isArrayType ? `${getMappedName(elements[0].name)}[]` : getMappedName(type);

    return elementType;
}


export const PropSpec = ({name, defaultValue, type, tsType, description, dictionary = {}}: PropSpec) => {
    const isInDictionary = Boolean(dictionary && dictionary[type]);
    const {elements = [], name: typeName} = tsType || {};

    const isArrayType = typeName === 'Array';

    const isUnionType = typeName === 'union';

    const unionContainsArrayType = isUnionType && elements.filter((item) => item.name === Object.keys(dictionary)[0]).length > 0;

    const propType = getElementType(tsType, type);
    const hasLiteralTypes = elements.filter((item) => item.name === 'literal').length > 0;

    const getElementsNames = elements.map((element, index) => {

        const parsedElementName = getElementType(element, element.name);

        const pipeSeparatedName = index > 0 ? `| ${parsedElementName}` : parsedElementName;

        return <p>{pipeSeparatedName}</p>;
    });

    return (
        <Tr>
            <Td>
                <code>{name}</code>
            </Td>
            <Td>
                {isUnionType && !hasLiteralTypes
                    ? <div>{getElementsNames}</div>
                    : propType}</Td>
            <Td>
                {description}
                {isInDictionary && <TypeDefinitions data={dictionary} />}
                {(isArrayType || unionContainsArrayType) &&
                    <TypeDefinitions
                        title={`${Object.keys(dictionary)[0]} structure:`}
                        data={dictionary}
                    />
                }
                {(isUnionType || hasLiteralTypes) && <UnionTypeDefinitions defaultValue={defaultValue} dictionary={dictionary} data={elements} />}
            </Td>
        </Tr>
    );
};