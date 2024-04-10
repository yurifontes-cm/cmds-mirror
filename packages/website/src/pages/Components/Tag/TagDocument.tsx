import React, {useEffect, useState} from 'react';
import {Link} from 'react-router-dom';
import {ComponentDoc} from '../ComponentDoc';
import {TagPreview} from './TagPreview';
import {TagExamples} from './TagExamples';
import {Guideline} from '../../../components/Guideline';

const TagDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | Tag';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="Tag"
                previewSlot={<TagPreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p className="cmds-docs-styled-links">
                            The Tag is generally used to identify and categorize pieces of content, such as a campaign,
                            it should be used as a categorization tool, not as a label. For that purpose, use{' '}
                            <Link to="/components/lozenge">Lozenge</Link>.
                        </p>
                    </Guideline>
                }
                exampleSlot={<TagExamples />}
            />
        </div>
    );
};

export {TagDocument};
