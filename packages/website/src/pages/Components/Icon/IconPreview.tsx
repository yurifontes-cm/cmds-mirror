import React, {useEffect, useState} from 'react';
import {
    Icon,
    AddIcon,
    ArrowDownIcon,
    CloseCircleIcon,
    CaretIcon,
    CautionIcon,
    CheckIcon,
    CloseIcon,
    DownloadIcon,
    HorizontalArrowIcon,
    InfoIcon,
    ListIcon,
    OverflowIcon,
    RemoveIcon,
    ResetIcon,
    SearchIcon,
    StarIcon,
    StepsIcon,
    ThumbnailIcon,
    TickIcon,
} from '@cmds/icon';
import './IconPreview.css';

const SIZE = 'medium';

const IconPreview = () => {
    return (
        <div className="cmds-docs-icon-preview">
            <div className="cmds-docs-icon-preview__icon">
                <AddIcon size={SIZE} />
                <p>Add</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <ArrowDownIcon size={SIZE} />
                <p>ArrowDown</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <CloseCircleIcon size={SIZE} />
                <p>CloseCircle</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <CaretIcon size={SIZE} />
                <p>Caret</p>
            </div>

            {/* Row 2 */}
            <div className="cmds-docs-icon-preview__icon">
                <CautionIcon size={SIZE} />
                <p>Caution</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <CheckIcon size={SIZE} />
                <p>Check</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <CloseIcon size={SIZE} />
                <p>Close</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <DownloadIcon size={SIZE} />
                <p>Download</p>
            </div>

            {/* Row 3 */}
            <div className="cmds-docs-icon-preview__icon">
                <HorizontalArrowIcon size={SIZE} />
                <p>HorizontalArrow</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <InfoIcon size={SIZE} />
                <p>Info</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <ListIcon size={SIZE} />
                <p>List</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <OverflowIcon size={SIZE} />
                <p>Overflow</p>
            </div>

            {/** StepsIcon, ThumbnailIcon, TickIcon */}
            {/* Row 4 */}
            <div className="cmds-docs-icon-preview__icon">
                <RemoveIcon size={SIZE} />
                <p>Remove</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <ResetIcon size={SIZE} />
                <p>Reset</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <SearchIcon size={SIZE} />
                <p>Search</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <StarIcon size={SIZE} />
                <p>Star</p>
            </div>

            {/* Row 5 */}
            {/* <div className="cmds-docs-icon-preview__icon">
                <div style={{display: 'flex', justifyContent: 'center'}}>
                <StepsIcon step={1} />
                </div>
                <p>StepsIcon</p>
            </div> */}

            <div className="cmds-docs-icon-preview__icon">
                <ThumbnailIcon size={SIZE} />
                <p>ThumbnailIcon</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <TickIcon size={SIZE} isActive={true} />
                <p>TickIcon</p>
            </div>
        </div>
    );
};

export {IconPreview};
