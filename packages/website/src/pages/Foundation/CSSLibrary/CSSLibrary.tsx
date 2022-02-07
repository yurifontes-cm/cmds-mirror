import React, {useEffect, useState} from 'react';
import './CSSLibrary.css';
import {PageHeading} from '../../../components/PageHeading';
import {useLocation, Link} from 'react-router-dom';
import {ClassCategory} from './ClassCategory';
import {Search, StickySearch} from '../../../components/Search';
import {HotKeys, GlobalHotKeys, configure} from 'react-hotkeys';
import {pluralize} from '@cm-utils/pluralize';
import {cssLibData} from './CssData';
import {useHistory} from 'react-router-dom';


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

// take an array and join it into a large string
const createContainsString = (arr: string[]) => (arr && arr.length > 0 ? arr.join(' ') : undefined);

const CSSLibrary = ({routeProps}) => {
    const history = useHistory();

    useEffect(() => {
        document.title = 'CMDS Website | CSS Library';
    }, []);

    const [inputValue, setInputValue] = useState('');

    const [outputValue, setOutputValue] = useState([]);

    const normalizeString = (str: string) => str.toLowerCase().trim();

    // basically just ripped this off work we did on variables
    const searchValues = (searchString: string) => {
        // i put in a string, and its the value
        // or I put in a value and its the id.

        if (searchString === '') {
            return cssLibData;
        }

        const valuesMatching = cssLibData.filter((el) => {
            const {name, id, items, keywords} = el;

            // join all the names into a big ass string
            const names = items.reduce((acc, curr) => {
                return `${acc} ${curr.name}`;
            }, '');

            const keywordGroup = createContainsString(keywords);

            const normalizedSearchString = normalizeString(searchString);

            return (
                normalizeString(name).includes(normalizedSearchString) ||
                normalizeString(names).includes(normalizedSearchString) ||
                normalizeString(keywordGroup).includes(normalizedSearchString)
            );
        });

        const allMatching = valuesMatching;

        return allMatching;
    };

    useEffect(() => {
        setOutputValue(cssLibData as any);

        const queryString = readQuery();

        const searchValue = queryString.split('=')[1];

        if (searchValue !== undefined && searchValue !== '') {
            const encodedSearchValue = decodeURIComponent(searchValue);

            // needs to be decoded
            setInputValue(encodedSearchValue);
            const valuesFound = searchValues(encodedSearchValue);

            setOutputValue(valuesFound as any);
        }
    }, []);

    useEffect(() => {
        return history.listen((location) => {
            const queryString = readQuery();

            const searchValue = queryString.split('=')[1];

            if (searchValue !== undefined && searchValue !== '') {
                const encodedSearchValue = decodeURIComponent(searchValue);

                // needs to be decoded
                setInputValue(encodedSearchValue);
                const valuesFound = searchValues(encodedSearchValue);

                setOutputValue(valuesFound as any);
            }
        });
     },[history]);

    useEffect(() => {
        setQueryFromSearch({searchString: inputValue});
    }, [inputValue]);

    const keyMap = {
        CANCEL: 'escape',
    };

    const handlers = {
        CANCEL: () => {
            setOutputValue(cssLibData as any);
            setInputValue('');
        },
    };

    const outputLength = outputValue.length;

    return (
        <div>
            <PageHeading
                title="CSS Library"
                introduction="CSS classes for layout, typography, visibility and positioning to help maintain consistency and save time."
            />
            <StickySearch>
                <HotKeys keyMap={keyMap} handlers={handlers}>
                    <Search
                        onChange={(event) => {
                            const {currentTarget} = event;

                            const {value} = currentTarget;

                            setInputValue(value);

                            const valuesFound = searchValues(value);

                            setOutputValue(valuesFound as any);
                        }}
                        value={inputValue}
                        placeholder="Search classes..."
                        hideLabel={true}
                        label="Search classes"
                        id="class-search"
                    />
                </HotKeys>
                <div className="cmds-docs-variables-search-result">
                    {outputLength} class {pluralize('group', outputLength)} found.
                </div>
            </StickySearch>
            {outputLength > 0 ? (
                <React.Fragment>
                    {outputValue.map((libCategory, index) => {
                        return <ClassCategory key={`key-${index}`} {...libCategory} />;
                    })}
                </React.Fragment>
            ) : null}
        </div>
    );
};

export {CSSLibrary};
