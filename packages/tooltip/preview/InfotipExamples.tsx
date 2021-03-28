import React from 'react';
import {Tooltip} from '../src/Tooltip';

const defaultInfotip = () => (
    <div
        style={{
            backgroundColor: 'peachpuff',
            margin: '5rem 18rem',
            padding: '1rem',
        }}>
        <div style={{marginBottom: '10rem'}}>
            <p>Hover or focus the emoji below</p>
            <Tooltip
                type="infotip"
                id="sun-tip"
                position="top-center"
                tooltipTriggerSlot={
                    <div style={{width: '50px', textAlign: 'center'}}>
                        <strong style={{fontSize: '1.5rem'}}>💁🏽‍♂️</strong>
                    </div>
                }
                tooltipSlot={<span>You can select to exclude this segment in the Exclude step</span>}
            />
        </div>
        <div style={{marginBottom: '7rem'}}>Always visible</div>
        <Tooltip
            type="infotip"
            isActive={true}
            isCssControlled={false}
            id="sun-tip-visible"
            position="top-center"
            tooltipTriggerSlot={
                <div style={{width: '50px', textAlign: 'center', backgroundColor: 'lemonchiffon'}}>
                    <strong style={{fontSize: '1.5rem'}}>💁🏽‍♂️</strong>
                </div>
            }
            tooltipSlot={<span>You can select to exclude this segment in the Exclude step</span>}
        />
    </div>
);

const positions = () => (
    <div>
        <div
            style={{
                backgroundColor: 'peachpuff',
                color: 'white',
                margin: '5rem 18rem',
                padding: '1rem',
                width: '50px',
            }}>
            <Tooltip
                type="infotip"
                isActive={true}
                isCssControlled={false}
                id="sun-tip"
                isInline={false}
                position="top-center"
                tooltipTriggerSlot={<strong style={{fontSize: '1.5rem'}}>💁🏽‍♂️</strong>}
                tooltipSlot={<span>betelgeuse, sun sun sun</span>}
            />
        </div>
        <div
            style={{
                backgroundColor: 'peachpuff',
                color: 'white',
                margin: '5rem 18rem',
                padding: '1rem',
                width: '50px',
            }}>
            <Tooltip
                type="infotip"
                isActive={true}
                isCssControlled={false}
                id="sun-tip"
                isInline={false}
                position="top-left"
                tooltipTriggerSlot={<strong style={{fontSize: '1.5rem'}}>💁🏽‍♂️</strong>}
                tooltipSlot={<span>betelgeuse, sun sun sun</span>}
            />
        </div>
        <div
            style={{
                backgroundColor: 'peachpuff',
                color: 'white',
                margin: '5rem 18rem',
                padding: '1rem',
                width: '50px',
            }}>
            <Tooltip
                type="infotip"
                isActive={true}
                isCssControlled={false}
                id="sun-tip"
                isInline={false}
                position="bottom-right"
                tooltipTriggerSlot={<strong style={{fontSize: '1.5rem'}}>💁🏽‍♂️</strong>}
                tooltipSlot={<span>betelgeuse, sun sun sun</span>}
            />
        </div>
        <div
            style={{
                backgroundColor: 'peachpuff',
                margin: '5rem',
                padding: '1rem',
                width: '200px',
            }}>
            <Tooltip
                type="infotip"
                isActive={true}
                isCssControlled={false}
                id="sun-tip"
                isInline={false}
                width="140px"
                position="right-middle"
                tooltipTriggerSlot={<strong>I put my sneakers on</strong>}
                tooltipSlot={<span>one more time, just one more time</span>}
            />
        </div>
        <div
            style={{
                backgroundColor: 'peachpuff',
                margin: '5rem',
                padding: '1rem',
                width: '200px',
            }}>
            <Tooltip
                type="infotip"
                isActive={true}
                isCssControlled={false}
                id="sun-tip"
                isInline={false}
                width="140px"
                position="left-middle"
                tooltipTriggerSlot={<strong>I put my sneakers on</strong>}
                tooltipSlot={<span>one more time, just one more time</span>}
            />
        </div>
        <div
            style={{
                backgroundColor: 'peachpuff',
                margin: '5rem',
                padding: '1rem',
                width: '200px',
            }}>
            <Tooltip
                type="infotip"
                isActive={true}
                isCssControlled={false}
                id="sun-tip"
                isInline={false}
                position="bottom-center"
                tooltipTriggerSlot={<strong>👟 👟 👟</strong>}
                tooltipSlot={<span>one more time, just one more time</span>}
            />
        </div>
        <div
            style={{
                backgroundColor: 'peachpuff',
                margin: '5rem',
                padding: '1rem',
                width: '200px',
            }}>
            <Tooltip
                type="infotip"
                isActive={true}
                isCssControlled={false}
                id="sun-tip"
                isInline={false}
                position="bottom-left"
                tooltipTriggerSlot={<strong>Ramona I told you</strong>}
                tooltipSlot={<span>well, I can’t sit next to you in the cinema when you’re texting other guys 🎶</span>}
            />
        </div>
        <div
            style={{
                backgroundColor: 'peachpuff',
                margin: '5rem',
                padding: '1rem',
                marginTop: '15rem',
                width: '200px',
            }}>
            <Tooltip
                type="infotip"
                isActive={true}
                isCssControlled={false}
                id="sun-tip"
                isInline={false}
                position="top-right"
                tooltipTriggerSlot={<strong>Ramona I told you</strong>}
                tooltipSlot={<span>well, I can’t sit next to you in the cinema when you’re texting other guys 🎶</span>}
            />
        </div>
    </div>
);

const textAlign = () => (
    <div
        style={{
            backgroundColor: 'teal',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '350px',
        }}>
        <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
        <Tooltip
            id="default-tip"
            textAlign="left"
            type="infotip"
            tooltipTriggerSlot={<strong>The Maine</strong>}
            tooltipSlot={
                <span>
                    Hey I’m just a little tooltip! 👋 Nullam quis risus eget urna mollis ornare vel eu leo. Etiam porta
                    sem malesuada magna mollis euismod.
                </span>
            }
        />
    </div>
);

const infotipExamples = [
    {
        name: 'Default',
        category: 'Infotip type',
        component: defaultInfotip,
    },
    {
        name: 'Infotip positions',
        category: 'Infotip type',
        component: positions,
    },
    {
        name: 'Tooltip with text align center',
        category: 'Infotip type',
        component: textAlign,
    },
];

export {infotipExamples};
