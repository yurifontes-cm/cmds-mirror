import {overviewSearchTerms} from './Overview/overviewSearchTerms';
import {typographySearchTerms} from './Foundation/Typography/typographySearchTerms';
import {globalComponentsSearchTerms} from './Foundation/GlobalComponents/globalComponentsSearchTerms';
import {writingSearchTerms} from './Writing/writingSearchTerms';
import {colorSearchTerms} from './Foundation/Color/colorSearchTerms';

const privateSearchTerms = [
    {
        searchType: 'pages',
        name: 'Helpers',
        id: 'helpers',
        keywords: ['helpers'],
        displayText: 'Helpers',
        identifier: '/foundation/helpers',
    },
]
// add any page search terms that need to be here
const pageSearchTerms = [...overviewSearchTerms, ...typographySearchTerms, ...globalComponentsSearchTerms, ...writingSearchTerms, ...colorSearchTerms, 
...(IS_PUBLIC ? [] : privateSearchTerms),
{
    searchType: 'pages',
    name: 'Theming',
    id: 'theming',
    keywords: ['theme', 'theming', '--cmds-g'],
    displayText: 'Theming',
    identifier: '/foundation/theming',
},
{
    searchType: 'pages',
    name: 'Browse components',
    id: 'browse',
    keywords: ['browse', 'browse components', 'components', 'visual'],
    displayText: 'Browse components',
    identifier: '/overview/browse?search=',
},
{
    searchType: 'pages',
    name: 'Component markup',
    id: 'component-markup',
    keywords: ['global', 'components', 'legacy', 'html', 'markup'],
    displayText: 'Component markup',
    identifier: '/foundation/global-components',
},
{
    searchType: 'pages',
    name: 'CSS Library',
    id: 'csslibrary',
    keywords: ['css library'],
    displayText: 'CSS Library',
    identifier: '/foundation/css-library',
}];

export {pageSearchTerms};
