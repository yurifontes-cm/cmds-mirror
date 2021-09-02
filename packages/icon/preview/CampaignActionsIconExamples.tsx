import React, {Component} from 'react';

import {
    CopyIcon,
    DeleteIcon,
    EditIcon,
    HideIcon,
    ListIcon,
    PreviewIcon,
    TagIcon,
    ThumbnailIcon,
} from '../src';

const sizeStyle = {marginBottom: '8px', textAlign: 'center'};
const iconContainerStyle = {display: 'flex', justifyContent: 'space-between', maxWidth: '300px'};

const copyIcon = () => (
    <div style={iconContainerStyle}>
        <div>
            <div style={sizeStyle}>8</div>
            <div>
                <CopyIcon size="tiny" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>16</div>
            <div>
                <CopyIcon size="small" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>24</div>
            <div>
                <CopyIcon size="base" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>32</div>
            <div>
                <CopyIcon size="medium" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>64</div>
            <div>
                <CopyIcon size="x-large" />
            </div>
        </div>
    </div>
);

const deleteIcon = () => (
    <div style={iconContainerStyle}>
        <div>
            <div style={sizeStyle}>8</div>
            <div>
                <DeleteIcon size="tiny" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>16</div>
            <div>
                <DeleteIcon size="small" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>24</div>
            <div>
                <DeleteIcon size="base" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>32</div>
            <div>
                <DeleteIcon size="medium" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>64</div>
            <div>
                <DeleteIcon size="x-large" />
            </div>
        </div>
    </div>
);

const previewIcon = () => (
    <div style={iconContainerStyle}>
        <div>
            <div style={sizeStyle}>8</div>
            <div>
                <PreviewIcon size="tiny" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>16</div>
            <div>
                <PreviewIcon size="small" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>24</div>
            <div>
                <PreviewIcon size="base" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>32</div>
            <div>
                <PreviewIcon size="medium" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>64</div>
            <div>
                <PreviewIcon size="x-large" />
            </div>
        </div>
    </div>
);

const thumbnailIcon = () => (
    <div style={iconContainerStyle}>
        <div>
            <div style={sizeStyle}>8</div>
            <div>
                <ThumbnailIcon size="tiny" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>16</div>
            <div>
                <ThumbnailIcon size="small" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>24</div>
            <div>
                <ThumbnailIcon size="base" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>32</div>
            <div>
                <ThumbnailIcon size="medium" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>64</div>
            <div>
                <ThumbnailIcon size="x-large" />
            </div>
        </div>
    </div>
);

const listIcon = () => (
    <div style={iconContainerStyle}>
        <div>
            <div style={sizeStyle}>8</div>
            <div>
                <ListIcon size="tiny" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>16</div>
            <div>
                <ListIcon size="small" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>24</div>
            <div>
                <ListIcon size="base" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>32</div>
            <div>
                <ListIcon size="medium" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>64</div>
            <div>
                <ListIcon size="x-large" />
            </div>
        </div>
    </div>
);

const hideIcon = () => (
    <div style={iconContainerStyle}>
        <div>
            <div style={sizeStyle}>8</div>
            <div>
                <HideIcon size="tiny" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>16</div>
            <div>
                <HideIcon size="small" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>24</div>
            <div>
                <HideIcon size="base" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>32</div>
            <div>
                <HideIcon size="medium" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>64</div>
            <div>
                <HideIcon size="x-large" />
            </div>
        </div>
    </div>
);

const tagIcon = () => (
    <div style={iconContainerStyle}>
        <div>
            <div style={sizeStyle}>8</div>
            <div>
                <TagIcon size="tiny" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>16</div>
            <div>
                <TagIcon size="small" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>24</div>
            <div>
                <TagIcon size="base" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>32</div>
            <div>
                <TagIcon size="medium" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>64</div>
            <div>
                <TagIcon size="x-large" />
            </div>
        </div>
    </div>
);

const editIcon = () => (
    <div style={iconContainerStyle}>
        <div>
            <div style={sizeStyle}>8</div>
            <div>
                <EditIcon size="tiny" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>16</div>
            <div>
                <EditIcon size="small" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>24</div>
            <div>
                <EditIcon size="base" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>32</div>
            <div>
                <EditIcon size="medium" />
            </div>
        </div>
        <div>
            <div style={sizeStyle}>64</div>
            <div>
                <EditIcon size="x-large" />
            </div>
        </div>
    </div>
);

const campaignActionsIconExamples = [
    {
        name: 'Copy Icon',
        category: 'Campaign actions',
        component: copyIcon,
    },
    {
        name: 'Delete Icon',
        category: 'Campaign actions',
        component: deleteIcon,
    },
    {
        name: 'Preview Icon',
        category: 'Campaign actions',
        component: previewIcon,
    },
    {
        name: 'Thumbnail Icon',
        category: 'Campaign view',
        component: thumbnailIcon,
    },
    {
        name: 'List Icon',
        category: 'Campaign view',
        component: listIcon,
    },
    {
        name: 'Hide Icon',
        category: 'Campaign actions',
        component: hideIcon,
    },
    {
        name: 'Tag Icon',
        category: 'Campaign actions',
        component: tagIcon,
    },
    {
        name: 'Edit Icon',
        category: 'Campaign actions',
        component: editIcon,
    },
];

export {campaignActionsIconExamples};
