import {overviewSearchTerms} from './Overview/overviewSearchTerms';
import {typographySearchTerms} from './Foundation/Typography/typographySearchTerms';
import {globalComponentsSearchTerms} from './Foundation/GlobalComponents/globalComponentsSearchTerms';
import {writingSearchTerms} from './Writing/writingSearchTerms';
import {colorSearchTerms} from './Foundation/Color/colorSearchTerms';

// add any page search terms that need to be here
const pageSearchTerms = [...overviewSearchTerms, ...typographySearchTerms, ...globalComponentsSearchTerms, ...writingSearchTerms, ...colorSearchTerms,   {
    searchType: 'pages',
    name: 'Helpers',
    id: 'helpers',
    keywords: ['helpers'],
    displayText: 'Helpers',
    identifier: '/foundation/helpers',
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
