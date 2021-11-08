import {typographySearchTerms} from './Foundation/Typography/typographySearchTerms';
import {writingSearchTerms} from './Writing/writingSearchTerms';
import {layoutSearchTerms} from './Foundation/Layout/layoutSearchTerms';
import {colorSearchTerms} from './Foundation/Color/colorSearchTerms';

// add any page search terms that need to be here
const pageSearchTerms = [
    ...typographySearchTerms,
    ...writingSearchTerms,
    ...layoutSearchTerms,
    ...colorSearchTerms,
]

export {pageSearchTerms};