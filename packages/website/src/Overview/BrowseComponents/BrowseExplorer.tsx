import React, {useState, useEffect} from 'react';
import {Spacing} from '@cmds/spacing';
import {browseComponentsData} from '../../browseComponentsData';
import {browseComponentsByCategory} from '../../browseComponentsByCategory';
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

const ComponentThumbnailWrapper = ({id, href}) => {
    return <React.Fragment>{componentThumbnails[id] && componentThumbnails[id](href)}</React.Fragment>;
};

const createContainsString = (arr) => (arr && arr.length > 0 ? arr.join(' ') : undefined);

const BrowseExplorer = () => {
    useEffect(() => {
        document.title = `Browse components | CMDS Website`;
    }, []);

    const [searchText, setSearchText] = useState('');

    // filter out child components, re map objects to label/value
    const filteredComponents = browseComponentsData;

    const componentsGroupedByCategory = browseComponentsByCategory;

    const filterComponentsBySearchString = (cmdsComponent) => {
        const {label = '', keywords} = cmdsComponent;

        const lowercaseSearchText = searchText.toLowerCase().trim();

        const hasLabelMatch = label.toLowerCase().includes(lowercaseSearchText);

        const keywordsString = createContainsString(keywords);

        return hasLabelMatch || (keywordsString && keywordsString.toLowerCase().includes(lowercaseSearchText));
    };

    const componentsSearched = filteredComponents.filter(filterComponentsBySearchString);

    const categoriesWithContent = componentsSearched.map((item) => item.category);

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
            <Spacing bottom="small">
                <div className="cmds-g-layout-grouping cmds-g-layout-grouping--tiny" style={{alignItems: 'center'}}>
                    <h1 className="doc-h1">Browse components</h1>

                    <Spacing top="small">
                        <Lozenge>Beta</Lozenge>
                    </Spacing>
                </div>
            </Spacing>
            <div
                style={{
                    position: 'sticky',
                    top: '-130px',
                    left: 0,
                    zIndex: '5',
                    background: 'rgb(250, 250, 250)',
                    'border-bottom': '1px solid #ddd',
                }}>
                <Spacing bottom="large" top="x-large">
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
                <Spacing vertical="large">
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
                                        <Spacing bottom="base">
                                            <h2 style={{fontSize: '24px'}}>{categoryNameMap[categoryName].label}</h2>
                                            <p>{categoryNameMap[categoryName].description}</p>
                                        </Spacing>
                                    </div>
                                    <Spacing bottom="large">
                                        <div
                                            style={{
                                                display: 'grid',
                                                gridTemplateColumns: '1fr 1fr 1fr 1fr',
                                                gridGap: '1rem',
                                            }}>
                                            {filteredComponents
                                                .filter((cmdsComponent) => cmdsComponent.category === categoryName)
                                                .filter(filterComponentsBySearchString)
                                                .map((cmdsComponent, cIndex) => {
                                                    return (
                                                        <div
                                                            key={cIndex}
                                                            style={{width: '100%'}}
                                                            className="qa-component-thumb">
                                                            <ComponentThumbnailWrapper
                                                                href={cmdsComponent.value}
                                                                id={cmdsComponent.label}
                                                            />
                                                            <Spacing top="tiny">
                                                                <p style={{fontSize: '14px'}}>{cmdsComponent.label}</p>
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
};

export {BrowseExplorer};
