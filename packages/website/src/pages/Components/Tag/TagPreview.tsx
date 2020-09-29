import React, {useEffect, useState} from 'react';
import {Tag, TagGroup} from '@cmds/tag';

const TagPreview = () => (
    <React.Fragment>
        <TagGroup>
            <Tag
                ariaLabel="Preview tags"
                id="preview-tag1"
                isDismissible={true}
                onDismiss={() => {
                    console.log('dismiss!');
                }}>
                Newsletter
            </Tag>
            <Tag ariaLabel="Preview tags second" id="preview-tag2">
                My favourite things
            </Tag>
            <Tag ariaLabel="Preview tags third" id="preview-tag2">
                Partae
            </Tag>
        </TagGroup>
    </React.Fragment>
);

export {TagPreview};
