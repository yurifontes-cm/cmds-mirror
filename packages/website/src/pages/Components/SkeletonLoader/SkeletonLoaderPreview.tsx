import React, {useEffect, useState} from 'react';
import {SkeletonLoader, SkeletonLoaderRow, SkeletonLoaderItem} from '@cmds/skeleton-loader';

const SkeletonLoaderPreview = () => (
    <SkeletonLoader>
        <SkeletonLoaderRow>
            <SkeletonLoaderItem width="50%" />
            <SkeletonLoaderItem width="20%" />
        </SkeletonLoaderRow>
        <SkeletonLoaderRow>
            <SkeletonLoaderItem width="25%" />
            <SkeletonLoaderItem width="25%" />
            <SkeletonLoaderItem width="25%" />
            <SkeletonLoaderItem width="25%" />
        </SkeletonLoaderRow>
        <SkeletonLoaderRow>
            <SkeletonLoaderItem width="30%" />
            <SkeletonLoaderItem width="30%" />
            <SkeletonLoaderItem width="20%" />
            <SkeletonLoaderItem width="20%" />
        </SkeletonLoaderRow>
    </SkeletonLoader>
);

export {SkeletonLoaderPreview};
