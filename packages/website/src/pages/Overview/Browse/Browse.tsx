import React, {useEffect, useState} from 'react';
import {Spacing} from '../../../components/Spacing';
import {PageHeading} from '../../../components/PageHeading';
import './Browse.css';
import {Search, StickySearch} from '../../../components/Search';
import {browseComponentsData} from '../../../data/browseComponentsData';
import {componentThumbnails} from './thumbnailSetups';
import {useHistory} from 'react-router-dom';
import { publicComponentFilter } from '../../../utils';

interface CMDSComponent {
    label: string;
    keywords: string[];
}

interface ComponentThumbnailWrapper {
    id: string;
    href: string;
}
const ComponentThumbnailWrapper = ({id, href}: ComponentThumbnailWrapper) => {
    return <React.Fragment>{componentThumbnails[id] && componentThumbnails[id](href)}</React.Fragment>;
};

const readQuery = () => {
    const {location} = window;
    const {href} = location;
    const {hash} = location;

    const queryString = hash.split('?')[1];

    if (!queryString) {
        return '';
    }

    return queryString;
};

const setQueryFromSearch = ({searchString = ''}) => {
    const cleanHash = window.location.hash.split('?')[0];

    window.history.replaceState({}, '', `${cleanHash}?search=${searchString}`);
};

const Browse = () => {

    const history = useHistory();

    useEffect(() => {
        document.title = 'CMDS Website | Browse components';
    }, []);

    const [searchText, setSearchText] = useState('');

    useEffect(() => {
        const queryString = readQuery();

        const searchValue = queryString.split('=')[1];

        if (searchValue !== undefined && searchValue !== '') {
            const encodedSearchValue = decodeURIComponent(searchValue);

            setSearchText(encodedSearchValue);
        }
    }, []);

    useEffect(() => {
        return history.listen((location) => {
            const queryString = readQuery();

            const searchValue = queryString.split('=')[1];

            if (searchValue !== undefined && searchValue !== '') {
                const encodedSearchValue = decodeURIComponent(searchValue);

                setSearchText(encodedSearchValue);
            }
        });
     },[history]);

    useEffect(() => {
        setQueryFromSearch({searchString: searchText});
    }, [searchText]);

    const filteredComponents = browseComponentsData.filter((componentItem) => {
        // exclude card layout for now
        return !['CardLayout', 'Modal', 'Datepicker', ...(!IS_PUBLIC ? [] : publicComponentFilter)].includes(componentItem.label);
    });

    const createContainsString = (arr: Array<any>) => (arr && arr.length > 0 ? arr.join(' ') : undefined);

    const filterComponentsBySearchString = (cmdsComponent: CMDSComponent) => {
        const {label = '', keywords} = cmdsComponent;

        const lowercaseSearchText = searchText.toLowerCase().trim();

        const hasLabelMatch = label.toLowerCase().includes(lowercaseSearchText);

        const keywordsString = createContainsString(keywords);

        return hasLabelMatch || (keywordsString && keywordsString.toLowerCase().includes(lowercaseSearchText));
    };

    const componentsSearched = filteredComponents.filter(filterComponentsBySearchString);

    return (
        <div className="cmds-docs-browse">
            <PageHeading title="Browse components" />

            <div className="cmds-docs-browse__search-with-results">
                <StickySearch>
                    <Search
                        onChange={(event: any) => {
                            setSearchText(event.currentTarget.value);
                        }}
                        value={searchText}
                        placeholder="Search components..."
                        hideLabel={true}
                        label="Search components"
                        id="browse-search"
                    />
                </StickySearch>

                <div style={{minHeight: '200vh'}}>
                    <Spacing top="48">
                        <div className="cmds-docs-browse__grid">
                            {componentsSearched.map((cmdsComponent, cIndex) => {
                                return (
                                    <div key={cIndex} style={{width: '100%'}} className="qa-component-thumb">
                                        <ComponentThumbnailWrapper
                                            href={`/components/${cmdsComponent.value}`}
                                            id={cmdsComponent.label}
                                        />
                                        <Spacing top="8">
                                            <p style={{fontSize: '14px', textAlign: 'center'}}>{cmdsComponent.label}</p>
                                        </Spacing>
                                    </div>
                                );
                            })}
                        </div>
                    </Spacing>
                </div>
            </div>
        </div>
    );
};

export {Browse};
