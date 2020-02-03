import React, {useState, useEffect} from 'react';
import {Spacing} from '@cmds/spacing';

import {SearchIcon} from '@cmds/icon';
import {HotKeys, GlobalHotKeys, configure} from 'react-hotkeys';
import {Lozenge} from '@cmds/lozenge';

import {componentThumbnails} from './componentThumbnails';

import {Input} from '@cmds/input';

import './browse-explorer.scss';

import {categoryNameMap} from './categoryNameMap';


configure({
    ignoreTags: [],
});
/**
 * Todo:
 * 1. Add component previews for easy components
 * 2. Export contents of hard to get to components (modal/colorpicker/overflowmenu)
 * 3. Refine component previews
 */


// {componentThumbnails[cmdsComponent.label]}



const ComponentThumbnailWrapper = ({id, href}) => {
    return <React.Fragment>{componentThumbnails[id] && componentThumbnails[id](href)}</React.Fragment>;
};

const groupBy = (key: string) => (arr) => {
    return arr.reduce((acc, curr) => {

        const keyVal = curr[key];

        const existsInObject = Boolean(acc[keyVal]);


        const result = {
            ...acc,
            [keyVal]: existsInObject ? [...acc[keyVal], curr] : [curr],

        }

        return result;
    }, {});
}

const createContainsString = (arr) => (arr && arr.length > 0 ? arr.join(' ') : undefined);

const BrowseExplorer = ({docs}) => {

    const [searchText, setSearchText] = useState('');

    // filter out child components, re map objects to label/value
    const filteredComponents = docs.filter(doc => !doc.isChildComponent).map(item => {
        const {displayName, folderName, category, keywords} = item;

        return {
            keywords,
            category,
            label: displayName,
            value: folderName,
        }
    });

    const groupByCategory = groupBy('category');

    const componentsGroupedByCategory = groupByCategory(filteredComponents);

    const componentsSearched = filteredComponents.filter(cmdsComponent => {
        const {label, keywords} = cmdsComponent;

        const lowercaseSearchTest = searchText.toLowerCase();

        const hasLabelMatch = label.toLowerCase().includes(lowercaseSearchTest);

        const keywordsString = createContainsString(keywords)

        return (
            hasLabelMatch || keywordsString && keywordsString.toLowerCase().includes(lowercaseSearchTest)
        );

    });

    const categoriesWithContent = componentsSearched.map(item => item.category);

    const keyMap = {
        CANCEL: 'escape',
    };

    const handlers = {
        CANCEL: () => {
            setSearchText('');
        },
    };


    return (
        <div className="c-content">
            <Spacing bottomSize="small">
                <div className="cmds-g-layout-grouping cmds-g-layout-grouping--tiny" style={{'align-items': 'center'}}>
                    <h1 className="doc-h1">Browse components</h1>

                    <Spacing topSize="small">
                        <Lozenge>Beta</Lozenge>
                    </Spacing>
                        
                </div>
            </Spacing>
            <div
                style={{
                    position: 'sticky',
                    top: '-130px',
                    left: 0,
                    'z-index': '5',
                    background: 'rgb(250, 250, 250)',
                    'border-bottom': '1px solid #ddd',
                }}>
                <Spacing bottomSize="large" topSize="x-large">
                    <HotKeys keyMap={keyMap} handlers={handlers}>
                        <Input
                            id="browse"
                            label="Browse components"
                            placeholder="Search components..."
                            icon={<SearchIcon size="16" />}
                            hideLabel={true}
                            value={searchText}
                            onChange={(event) => {
                                const {currentTarget} = event;
                                const {value} = currentTarget;

                                setSearchText(value);
                            }}
                        />
                    </HotKeys>
                </Spacing>
            </div>
            <div>
                <Spacing insideVerticalSize="large">
                    {Object.keys(componentsGroupedByCategory)
                        .sort((a, b) => {
                            const orderA = categoryNameMap[a].order;
                            const orderB = categoryNameMap[b].order;
                            return orderA > orderB ? 1 : -1;
                        })
                        .filter((item) => {
                            return categoriesWithContent.includes(item);
                        })
                        .map((categoryName) => {
                            return (
                                <React.Fragment>
                                    <div style={{width: '100%'}}>
                                        <Spacing bottomSize="base">
                                            <h2 style={{'font-size': '24px'}}>{categoryNameMap[categoryName].label}</h2>
                                            <p>{categoryNameMap[categoryName].description}</p>
                                        </Spacing>
                                    </div>
                                    <Spacing bottomSize="large">
                                        <div
                                            style={{
                                                display: 'grid',
                                                'grid-template-columns': '1fr 1fr 1fr 1fr',
                                                'grid-gap': '1rem',
                                            }}>
                                            {filteredComponents
                                                .filter((cmdsComponent) => cmdsComponent.category === categoryName)
                                                .filter((cmdsComponent) => {
                                                    const {label, keywords} = cmdsComponent;

                                                    const lowercaseSearchTest = searchText.toLowerCase();

                                                    const hasLabelMatch = label
                                                        .toLowerCase()
                                                        .includes(lowercaseSearchTest);

                                                    return (
                                                        hasLabelMatch ||
                                                        keywords.some((keyword) => {
                                                            const lowercaseKeyword = keyword.toLowerCase();

                                                            return lowercaseKeyword.includes(lowercaseSearchTest);
                                                        })
                                                    );
                                                })
                                                .map((cmdsComponent) => {
                                                    return (
                                                        <div style={{width: '100%'}}>
                                                            <ComponentThumbnailWrapper
                                                                href={cmdsComponent.value}
                                                                id={cmdsComponent.label}
                                                            />
                                                            <Spacing topSize="tiny">
                                                                <p style={{'font-size': '14px'}}>
                                                                    {cmdsComponent.label}
                                                                </p>
                                                            </Spacing>
                                                        </div>
                                                    );
                                                })}
                                        </div>
                                    </Spacing>
                                </React.Fragment>
                            );
                        })}
                </Spacing>
            </div>
        </div>
    );
}

export {BrowseExplorer};
