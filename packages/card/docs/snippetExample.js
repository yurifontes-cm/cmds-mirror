const example = [{
    name: 'Card',
    snippet: `
    <Card
        id="example-card-1"
        title="Mirror, mirror on the wall, don’t say it ’cause I know I’m cute" 
        label="Mirror, mirror on the wall, don’t say it ’cause I know I’m cute" 
        subtitle="Last edited 1 day ago"
        href="https://en.wikipedia.org/wiki/Lizzo" 
        isSelectable={true}   
        thumbnailUrl="https://images.squarespace-cdn.com/content/v1/593070a42994cad2710a6439/1549373564272-VEUWNHK3ERM8XWVL3QIN/ke17ZwdGBToddI8pDm48kJB_XQ3Dc5SllUdWbukQo69Zw-zPPgdn4jUwVcJE1ZvWQUxwkmyExglNqGp0IvTJZUJFbgE-7XRK3dMEBRBhUpx6nEhjlnWL4Jp2yRUKnAHfAtKyAEGaEsOmaOT_zZoS2TtcLgPBsTCXYa-xKfKtauE/f.jpg"   
        actions={[
            {
                id: 'copy',
                name: 'Copy',
                onClick: () => {
                    console.log('you clicked copy:', '1');
                },
            },
            {
                id: 'rename',
                name: 'Rename',
                onClick: () => {
                    console.log('you clicked rename:', '2');
                },
            },
            {
                id: 'delete',
                name: 'Delete',
                onClick: () => {
                    console.log('you clicked delete:', '3');
                },
                isDestructiveAction: true,
            },
        ]}
    />`
}];

module.exports = example;