import React, {useEffect, useState} from 'react';
import {
    Icon,
    AddIcon,
    ArrowDownIcon,
    BackIcon,
    CalendarIcon,
    CloseCircleIcon,
    CloseDropdownIcon,
    // CaretIcon,
    CautionIcon,
    CheckIcon,
    CloseIcon,
    CogIcon,
    CopyIcon,
    DownloadIcon,
    DeleteIcon,
    EditIcon,
    ExternalLinkIcon,
    FilterIcon,
    HideIcon,
    HorizontalArrowIcon,
    InfoIcon,
    ListIcon,
    OpenDropdownIcon,
    OverflowIcon,
    PreviewIcon,
    RemoveIcon,
    ResetIcon,
    SearchIcon,
    StarIcon,
    StarFilledIcon,
    StepsIcon,
    TagIcon,
    ThumbnailIcon,
    TickIcon,
    UserIcon,
    UserCheckIcon,
    UserCrossIcon,
    ArrowRightCircleIcon,
    ClockIcon,
    EmailIcon,
    GlobeIcon,
    HomeIcon,
    LineTickIcon,
    LoaderIcon,
    FileTextIcon,
    MobileIcon,
    RotateIcon,
    SegmentIcon,
    SendIcon,
    VisibleIcon,
    WarningIcon,
    CMLogoIcon,
    LightbulbIcon,
    TableIcon,
    DatabaseIcon,
    ThumbsUpIcon,
    ThumbsDownIcon,
} from '@cmds/icon';
import './IconPreview.css';

const SIZE = 'medium';

const IconPreview = () => {
    return (
        <div className="cmds-docs-icon-preview">
            <div className="cmds-docs-icon-preview__icon">
                <AddIcon size={SIZE} isInlineBlock={true} />
                <p>Add</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <ArrowDownIcon size={SIZE} isInlineBlock={true} />
                <p>ArrowDown</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <HorizontalArrowIcon size={SIZE} isInlineBlock={true} />
                <p>HorizontalArrow</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <ArrowRightCircleIcon size={SIZE} isInlineBlock={true} />
                <p>ArrowRightCircle</p>
            </div>

            {/* Row 2 */}

            <div className="cmds-docs-icon-preview__icon">
                <CalendarIcon size={SIZE} isInlineBlock={true} />
                <p>Calendar</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <CautionIcon size={SIZE} isInlineBlock={true} />
                <p>Caution</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <CheckIcon size={SIZE} isInlineBlock={true} />
                <p>Check</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <CloseCircleIcon size={SIZE} isInlineBlock={true} />
                <p>CloseCircle</p>
            </div>

            {/* Row 3 */}

            <div className="cmds-docs-icon-preview__icon">
                <CloseDropdownIcon size={SIZE} isInlineBlock={true} />
                <p>CloseDropdown</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <CMLogoIcon size={SIZE} isInlineBlock={true} />
                <p>CMLogo</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <ClockIcon size={SIZE} isInlineBlock={true} />
                <p>Clock</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <CloseIcon size={SIZE} isInlineBlock={true} />
                <p>Close</p>
            </div>

            {/* Row 4 */}

            <div className="cmds-docs-icon-preview__icon">
                <CogIcon size={SIZE} isInlineBlock={true} />
                <p>Cog</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <CopyIcon size={SIZE} isInlineBlock={true} />
                <p>Copy</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <DeleteIcon size={SIZE} isInlineBlock={true} />
                <p>Delete</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <DownloadIcon size={SIZE} isInlineBlock={true} />
                <p>Download</p>
            </div>

            {/* Row 5 */}

            <div className="cmds-docs-icon-preview__icon">
                <EditIcon size={SIZE} isInlineBlock={true} />
                <p>Edit</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <EmailIcon size={SIZE} isInlineBlock={true} />
                <p>Email</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <ExternalLinkIcon size={SIZE} isInlineBlock={true} />
                <p>ExternalLink</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <FileTextIcon size={SIZE} isInlineBlock={true} />
                <p>FileText</p>
            </div>

            {/* Row 6 */}

            <div className="cmds-docs-icon-preview__icon">
                <FilterIcon size={SIZE} isInlineBlock={true} />
                <p>Filter</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <GlobeIcon size={SIZE} isInlineBlock={true} />
                <p>Globe</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <HideIcon size={SIZE} isInlineBlock={true} />
                <p>Hide</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <HomeIcon size={SIZE} isInlineBlock={true} />
                <p>Home</p>
            </div>

            {/* Row 7 */}

            <div className="cmds-docs-icon-preview__icon">
                <InfoIcon size={SIZE} isInlineBlock={true} />
                <p>Info</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <LightbulbIcon size={SIZE} isInlineBlock={true} />
                <p>Lightbulb</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <ListIcon size={SIZE} isInlineBlock={true} />
                <p>List</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <LineTickIcon size={SIZE} isInlineBlock={true} />
                <p>LineTick</p>
            </div>

            {/* Row 8 */}

            <div className="cmds-docs-icon-preview__icon">
                <LoaderIcon size={SIZE} isInlineBlock={true} />
                <p>Loader</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <MobileIcon size={SIZE} isInlineBlock={true} />
                <p>Mobile</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <OpenDropdownIcon size={SIZE} isInlineBlock={true} />
                <p>OpenDropdown</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <OverflowIcon size={SIZE} isInlineBlock={true} />
                <p>Overflow</p>
            </div>

            {/* Row 9 */}

            <div className="cmds-docs-icon-preview__icon">
                <PreviewIcon size={SIZE} isInlineBlock={true} />
                <p>Preview</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <RemoveIcon size={SIZE} isInlineBlock={true} />
                <p>Remove</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <ResetIcon size={SIZE} isInlineBlock={true} />
                <p>Reset</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <RotateIcon size={SIZE} isInlineBlock={true} />
                <p>Rotate</p>
            </div>

            {/* Row 10 */}

            <div className="cmds-docs-icon-preview__icon">
                <SearchIcon size={SIZE} isInlineBlock={true} />
                <p>Search</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <SegmentIcon size={SIZE} isInlineBlock={true} />
                <p>Segment</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <SendIcon size={SIZE} isInlineBlock={true} />
                <p>Send</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <StarIcon size={SIZE} isInlineBlock={true} />
                <p>Star</p>
            </div>

            {/* Row 11 */}

            <div className="cmds-docs-icon-preview__icon">
                <StarFilledIcon size={SIZE} isInlineBlock={true} />
                <p>StarFilled</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <TagIcon size={SIZE} isInlineBlock={true} />
                <p>Tag</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <ThumbnailIcon size={SIZE} isInlineBlock={true} />
                <p>Thumbnail</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <TickIcon size={SIZE} isInlineBlock={true} isActive={true} />
                <p>Tick</p>
            </div>

            {/* Row 12 */}

            <div className="cmds-docs-icon-preview__icon">
                <UserIcon size={SIZE} isInlineBlock={true} />
                <p>User</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <UserCheckIcon size={SIZE} isInlineBlock={true} />
                <p>UserCheck</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <UserCrossIcon size={SIZE} isInlineBlock={true} />
                <p>UserCross</p>
            </div>
            <div className="cmds-docs-icon-preview__icon">
                <VisibleIcon size={SIZE} isInlineBlock={true} />
                <p>Visible</p>
            </div>

            {/* Row 13 */}

            <div className="cmds-docs-icon-preview__icon">
                <WarningIcon size={SIZE} isInlineBlock={true} />
                <p>Warning</p>
            </div>

            <div className="cmds-docs-icon-preview__icon">
                <ThumbsUpIcon size={SIZE} isInlineBlock={true} />
                <p>Thumbs Up</p>
            </div>

            <div className="cmds-docs-icon-preview__icon">
                <ThumbsDownIcon size={SIZE} isInlineBlock={true} />
                <p>Thumbs Down</p>
            </div>

            <div className="cmds-docs-icon-preview__icon">
                <DatabaseIcon size={SIZE} isInlineBlock={true} />
                <p>Database</p>
            </div>

            <div className="cmds-docs-icon-preview__icon">
                <TableIcon size={SIZE} isInlineBlock={true} />
                <p>Table</p>
            </div>
        </div>
    );
};

export {IconPreview};
