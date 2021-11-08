import {typographySearchTerms} from './Foundation/Typography/typographySearchTerms';
import {writingSearchTerms} from './Writing/writingSearchTerms';
import {layoutSearchTerms} from './Foundation/Layout/layoutSearchTerms';

// add any page search terms that need to be here
const pageSearchTerms = [
    ...typographySearchTerms,
    ...writingSearchTerms,
    ...layoutSearchTerms,
]

export {pageSearchTerms};