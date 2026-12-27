// The first field is pack capacity, not the number of boxes in the bag.
// A pack occupies space until its owner unpacks it into their own kit.
const packs582={
 twin582:['Cut Rate Twin',5,'Disposable razors · 6 uses',6,'#7bcac5','For face or body. Both legs use two charges. Shave gel is optional.'],
 flex582:['Swerve Flex',13,'Pivot razor · 8 uses',8,'#e4999c','The wide head and glide strip cover both legs in one use. No gel needed.'],
 clip582:['Buzzford Mini',29,'Cordless clippers · reusable',1,'#ffb670','Trim arms, legs, facial hair or new head hair. Works dry and leaves short stubble.'],
 gel582:['Cloud Nine',6,'Unscented shave gel · 8 uses',8,'#a0bfee','Use with the Twin for extra comfort, especially with dense or fast regrowth.'],
 personal:['Everyday',5,'Regular pads · 5 daily sets',5,'#83cbb9','Everyday carry for light and moderate days. Also available at Mercy.'],
 relay582:['Relay Sport',9,'Sport tampons · 4 daily sets',4,'#8cb8ef','A compact set for active days. Extra comfort after training or swimming.'],
 night582:['Blue Hour',8,'Long pads · 4 daily sets',4,'#c2b2ed','Extra coverage on heavy days or when preparing for bed.']
};
for(const [key,[name,cost,,count]] of Object.entries(packs582))if(key!=='personal')supplyPacks['aid_'+key]=[name,cost,key,count];
