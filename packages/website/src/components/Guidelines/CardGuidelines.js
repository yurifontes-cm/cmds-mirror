import React from 'react';
import {Spacing} from '@cmds/spacing';

const CardGuidelines = (data) => {
    return (
        <Spacing childrenSize="base">
            <p>Cards are used to build collections and are only to be used when there is an action associated that can be taken with the corresponding information.</p>
            <p>Cards always have a primary action and can be extended with supplemental actions (e.g. pin, share, create a campaign).</p>
            <p>When there is no direct action that can be taken from a set of information, consider other layout options.</p>
            <p>When creating a new collection, the card container is the only required element in each card. All other elements shown here are optional.</p>
            <h3 className="doc-h2">Card anatomy</h3>
            <h4 className="doc-h3">Container</h4>
            <p>The container holds all card elements, and the size is determined by the space the elements occupy.</p>
            <h4 className="doc-h3">Thumbnail (optional)</h4>
            <p>Cards can include thumbnails to display content previews, illustrations or iconography.</p>
            <h4 className="doc-h3">Header</h4>
            <p>Can include things like the name of a campaign, an article or an action to complete.</p>
            <h4 className="doc-h3">Subhead/subtitle (optional)</h4>
            <p>Can include text elements such as number of subscribers, an article byline or a tagged location.</p>
            <h4 className="doc-h3">Supporting text (optional)</h4>
            <p>Include text like a summary or description.</p>
            <h4 className="doc-h3">Icons (optional)</h4>
            <p>Cards can include icons for supplemental actions (e.g. star, pin, share, segment).</p>
            <h4 className="doc-h3">Overflow menu (optional)</h4>
            <p>Include dangerous or infrequent actions (e.g. delete, duplicate).</p>
        </Spacing>
    );
};

export {CardGuidelines};