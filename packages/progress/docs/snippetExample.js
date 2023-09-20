const example = [{
    name: 'Progress',
    snippet: `
    <Progress
        ariaLabel="Steps completed"
        appearance="line"
        color="green"
        type="steps"
        percentSlot="3/6"
        percent={50} // display of the bar
        stepMax={100}
        descriptionSlot="You have completed actions"
        actionSlot={<Button appearance="link-secondary">Cancel</Button>}
    />`
}];

module.exports = example;