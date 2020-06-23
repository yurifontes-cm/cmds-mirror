import React, {Component} from 'react';
import {Card, CardThumbnailIcon} from '../src/index';
import {StarIcon, CloseIcon, DownloadIcon} from '@cmds/icon';
import {Tooltip} from '@cmds/tooltip';
import {CardLayout} from '@cmds/card-layout';


const PreviewIcon = () => (
    <svg
        viewBox="0 0 512 512"
        width="32"
        height="32"
        xmlns="http://www.w3.org/2000/svg">
        <path
            d="M256.499 111.5c67.079 0 126.389 36.874 164.331 67.806 21.506 17.533 38.308 34.816 48.617 46.228 20.421 22.604 21.034 26.307 21.052 30.57v.779c-.018 4.113-.63 8.253-21.037 30.912-10.24 11.371-26.993 28.62-48.648 46.218C382.93 364.801 323.672 401.5 256.5 401.5c-67.079 0-126.389-36.874-164.331-67.806-21.504-17.533-38.308-34.815-48.617-46.227-20.426-22.61-21.034-26.31-21.052-30.571v-.65c.007-4.157.42-8.145 21.035-31.039 10.24-11.372 26.994-28.62 48.649-46.22 37.883-30.788 97.141-67.487 164.314-67.487zm.373 31.434c-55.926 0-106.699 30.716-139.443 56.484-28.644 22.54-49.167 45.393-58.557 56.874 21.71 26.132 101.912 113.774 198 113.774 55.925 0 106.698-30.716 139.443-56.484 28.643-22.54 49.167-45.391 58.557-56.872-21.709-26.135-101.906-113.776-198-113.776zM256.5 182.5c19.443 0 37.147 7.548 50.366 19.853a42.488 42.488 0 011.96 1.821 40.657 40.657 0 011.824 1.964c12.303 13.22 19.85 30.922 19.85 50.363 0 40.803-33.197 73.999-74 73.999s-74-33.196-74-74c0-40.803 33.197-74 74-74z"
            fill="currentColor"
            fillRule="evenodd"
        />
    </svg>
);

const ABTestIcon = () => (
    <div className="c-ab-test-icon">
        <span className="cmds-g-visuallyhidden">A/B test campaign</span>
        <div aria-hidden="true" className="c-ab-test-icon__inner">
            <span />
            <span />
        </div>
    </div>
);

const genericCardActions = (id: number) => [
    {
        id: 'duplicate',
        name: 'Duplicate',
        onClick: () => {
            console.log('you clicked duplicate: ', id);
        },
    },
    {
        id: 'design-spam-test',
        name: 'Run a design and spam test',
        onClick: () => {
            console.log('you clicked run a design and spam test:', id);
        },
    },
    {
        id: 'delete-campaign',
        name: 'Delete',
        onClick: () => {
            console.log('you clicked delete:', id);
        },
        isDestructiveAction: true,
    },
]


const CardTitleIcon = () => (
    <Card
        id="first"
        title="Welcome to 2020’s work from home club"
        titleIcon={<ABTestIcon />}
        subtitle="Last edited 21 Oct 2019"
        actions={genericCardActions(1)}
        thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.backpacker.com%2F.image%2Ft_share%2FMTU2Mzk0NDU5ODQ2NjgxOTAz%2F23158166954_7643010070_k.jpg&f=1&nofb=1"
        href="https://cmds.campmon.com/"
    />
);

const CardMultipleTitleIcon = () => (
    <Card
        id="first"
        title="Welcome to this year’s work from home club hello hi"
        aboveTitleSlot={
            <div style={{position: 'absolute', zIndex: 1}}>
                <Tooltip
                    id="title-icon"
                    position="right-middle"
                >
                    <div style={{height: '2rem', width: '2rem'}}></div>
                    <div>Campaign is hidden from client view and website archive.</div>
                </Tooltip>
            </div>
        }
        titleIcon={
            <div className="cmds-g-layout-vertical-center">
                <span style={{marginRight: '0.5rem'}}>
                    <PreviewIcon />
                </span>
                <ABTestIcon />
            </div>
        }
        subtitle="Last edited 26 March 2020"
        actions={genericCardActions(1)}
        thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse2.mm.bing.net%2Fth%3Fid%3DOIP.I48WznYshZWNPbnELXmp-QHaE8%26pid%3DApi&f=1"
        href="https://cmds.campmon.com/"
    />
);


export const titleIconExamples = [
    {
        name: 'Single title icon',
        category: 'Title icon',
        component: CardTitleIcon,
    },
    {
        name: 'Multiple title icons',
        category: 'Title icon',
        component: CardMultipleTitleIcon,
    },
];