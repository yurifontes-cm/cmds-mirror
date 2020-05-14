
import React from 'react';
import { SkeletonLoader } from './SkeletonLoader';
import { SkeletonLoaderRow } from './SkeletonLoaderRow';
import { SkeletonLoaderItem } from './SkeletonLoaderItem';
import {render, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';

/**
 * TESTS
 * it should render correctly
 * it should accept children
 */
describe('SkeletonLoader', () => {
    it('applies pixel width to item', () => {
        const {container} = render(
            <SkeletonLoader>
                <SkeletonLoaderItem width="60px" />
            </SkeletonLoader>
        );


            const rowItem = container.querySelector('.cmds-skeleton-loader__row-item');

            expect(rowItem).toHaveStyle(`width: 60px`);
    });

    it('applies percentage width to item', () => {
        const {container} = render(
            <SkeletonLoader>
                <SkeletonLoaderItem width="40%" />
            </SkeletonLoader>
        );

        const rowItem = container.querySelector('.cmds-skeleton-loader__row-item');

        expect(rowItem).toHaveStyle(`width: 40%`);

    });
});
