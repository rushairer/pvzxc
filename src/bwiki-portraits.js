// Original BWIKI portraits for plants that previously fell through to the
// generic vector fallback. Separate atlas: the protected base plant atlas is
// never touched, and already dedicated/redrawn plants keep their own routes.
export const BWIKI_PORTRAIT_IDS=Object.freeze([
 'three-special','cherry-three','melon-nut','melon-three','super-cherry',
 'solar-spike','charred-three','doom-chomper','doom-cherry','blaze-pea',
 'ice-blade-snow-lotus','frozen-pear','passion-double-cannon','small-pine-stove','blaze-repeater',
 'solar-jalapeno','blaze-torch','solar-fume','pea-scared','solar-scared',
 'hypno-scared','doom-scared','star-scared','garlic-nut','garlic-pumpkin',
 'solar-pumpkin','melon-fume','melon-hypno','melon-doom','v10-ice-fume',
 'brave-shroom','spikerock-upgrade','melon-spike','melon-blover','melon-marigold',
 'sun-lilypad','cactus-nut',
 // R2-71: fifty more original portraits replacing the low-detail baked vector fallback.
 'seashroom','plantern','gloom','cattail','lightning-onion','torch-mine',
 'torch-fume','hypno-torch','polar-torch','ember-torch','three-torch','spike-torch',
 'garlic-torch','doom-three','doom-jalapeno','doom-plantern','doom-cactus','doom-blover',
 'doom-garlic','doom-marigold','solar-hypno','solar-ice','silver-sun','garlic-repeater',
 'garlic-split','garlic-gatling','garlic-fume','hypno-garlic','garlic-three','garlic-blover',
 'garlic-star','silver-garlic','v6-wall-fume','v6-wall-hypno','v6-wall-tangle','v6-wall-blover',
 'v6-wall-pumpkin','v6-wall-cabbage','v6-wall-marigold','v6-wall-seashroom','v6-wall-plantern','v6-wall-lilypad',
 'v6-chomper-fume','v6-chomper-hypno','v6-chomper-ice-shroom','v6-potato-hypno','v6-potato-ice-shroom','v6-potato-threepeater',
 'v6-potato-tangle','super-torch',
 // R2-72: twenty-six more original portraits, again only for the vector fallback.
 'pumpkin-doom','cattail-snowpea','v10-ice-hypno','v10-ice-jalapeno','v10-ice-spike','v10-ice-plantern','v10-ice-cactus','v10-ice-blover',
 'v10-ice-marigold','v10-three-wall','v10-three-fume','v10-three-plantern','v10-three-cabbage','v10-fume-spike','v10-fume-cactus','v10-fume-blover',
 'v10-fume-star','v10-fume-marigold','water-seedling','water-big-mushroom','three-kelp','super-kelp','spike-kelp','land-tangle-spike',
 'torch-kelp','tangle-mine',
 // R2-73: the seven Super Gatling family plants requested for this round.
 'three-super-gatling','potato-super-gatling','nut-super-gatling','ice-super-gatling',
 'cherry-super-gatling','hypno-super-gatling','fume-super-gatling'
]);
export const BWIKI_PORTRAIT_SOURCES=Object.freeze({
 'three-special':{name:'特种三线射手',page:'https://wiki.biligame.com/pvzrh/特种三线射手',asset:'https://patchwiki.biligame.com/images/pvzrh/4/43/1u21eomxmb2fd3cs8rwgapmjj3plmum.png'},
 'cherry-three':{name:'樱桃三线射手',page:'https://wiki.biligame.com/pvzrh/樱桃三线射手',asset:'https://patchwiki.biligame.com/images/pvzrh/e/e1/tq2r1zn0soqrwdf9fzsfw6iallusdxa.png'},
 'melon-nut':{name:'西瓜坚果',page:'https://wiki.biligame.com/pvzrh/西瓜坚果',asset:'https://patchwiki.biligame.com/images/pvzrh/7/71/kllbf2o7eidjgscosxhgj3r4seo6sou.png'},
 'melon-three':{name:'三线西瓜炮手',page:'https://wiki.biligame.com/pvzrh/三线西瓜炮手',asset:'https://patchwiki.biligame.com/images/pvzrh/f/f0/de6g0aqyl1lyi0zb5pp1zdg62ki4x1e.png'},
 'super-cherry':{name:'超级樱桃射手',page:'https://wiki.biligame.com/pvzrh/超级樱桃射手',asset:'https://patchwiki.biligame.com/images/pvzrh/7/70/ntfizddvr6sm1ierob5tag9lqp748uq.png'},
 'solar-spike':{name:'阳光地刺',page:'https://wiki.biligame.com/pvzrh/阳光地刺',asset:'https://patchwiki.biligame.com/images/pvzrh/8/8e/hrw7ideey3jjvz4yzzolxxjk5zk2zho.png'},
 'charred-three':{name:'焦黑三线射手',page:'https://wiki.biligame.com/pvzrh/焦黑三线射手',asset:'https://patchwiki.biligame.com/images/pvzrh/7/78/huh5wp6u37qi6s4desoeru8pmq26wmu.png'},
 'doom-chomper':{name:'毁灭大嘴花',page:'https://wiki.biligame.com/pvzrh/毁灭大嘴花',asset:'https://patchwiki.biligame.com/images/pvzrh/6/67/od38jvtp085iwb5h3fj23lg0zlscrjz.png'},
 'doom-cherry':{name:'毁灭樱桃',page:'https://wiki.biligame.com/pvzrh/毁灭樱桃',asset:'https://patchwiki.biligame.com/images/pvzrh/a/a5/18we53017c30uru2v6kj746jwu9bdym.png'},
 'blaze-pea':{name:'火辣豌豆射手',page:'https://wiki.biligame.com/pvzrh/火辣豌豆射手',asset:'https://patchwiki.biligame.com/images/pvzrh/c/cd/k8zfttiawt0ar7c31qm7zzxiup6iclc.png'},
 'ice-blade-snow-lotus':{name:'冰刃雪莲',page:'https://wiki.biligame.com/pvzrh/冰刃雪莲',asset:'https://patchwiki.biligame.com/images/pvzrh/9/99/3hy36atq5nn65g6nbqvcpkbq0jsqskf.png'},
 'frozen-pear':{name:'冻梨',page:'https://wiki.biligame.com/pvzrh/冻梨',asset:'https://patchwiki.biligame.com/images/pvzrh/1/1e/5ia0doqv6imvf90uv02x5i4v3dep754.png'},
 'passion-double-cannon':{name:'百香双响炮',page:'https://wiki.biligame.com/pvzrh/百香双响炮',asset:'https://patchwiki.biligame.com/images/pvzrh/d/d6/nf0lcotb2lvflsaylg76d5t2pkyrejg.png'},
 'small-pine-stove':{name:'小松炉',page:'https://wiki.biligame.com/pvzrh/小松炉',asset:'https://patchwiki.biligame.com/images/pvzrh/e/eb/n18bhhjc9omohb3n53tdbthqkbeyn7z.png'},
 'blaze-repeater':{name:'火辣双发射手',page:'https://wiki.biligame.com/pvzrh/火辣双发射手',asset:'https://patchwiki.biligame.com/images/pvzrh/f/f1/juzl18zdy5aocuxd9weptbg7jbr4d1s.png'},
 'solar-jalapeno':{name:'阳光辣椒',page:'https://wiki.biligame.com/pvzrh/阳光辣椒',asset:'https://patchwiki.biligame.com/images/pvzrh/3/39/otq5ixsm10u5bz73ecccj6d1xmue7b6.png'},
 'blaze-torch':{name:'火爆树桩',page:'https://wiki.biligame.com/pvzrh/火爆树桩',asset:'https://patchwiki.biligame.com/images/pvzrh/5/5b/b7hvl1fhyp62cgoxbtucu0b0qcfc7m6.png'},
 'solar-fume':{name:'阳光大蘑菇',page:'https://wiki.biligame.com/pvzrh/阳光大蘑菇',asset:'https://patchwiki.biligame.com/images/pvzrh/2/20/2444torkgp8fohd8uta0o5yir0stean.png'},
 'pea-scared':{name:'豌豆胆小菇',page:'https://wiki.biligame.com/pvzrh/豌豆胆小菇',asset:'https://patchwiki.biligame.com/images/pvzrh/9/96/3bt2b7t51v885p23rzjq803y8hinell.png'},
 'solar-scared':{name:'阳光胆小菇',page:'https://wiki.biligame.com/pvzrh/阳光胆小菇',asset:'https://patchwiki.biligame.com/images/pvzrh/3/39/9q3lxu5wwi8kpcbiozma1epmu2xuscz.png'},
 'hypno-scared':{name:'魅惑胆小菇',page:'https://wiki.biligame.com/pvzrh/魅惑胆小菇',asset:'https://patchwiki.biligame.com/images/pvzrh/2/28/mwehihc58a078p3zxe7x1m6hfctr1ek.png'},
 'doom-scared':{name:'毁灭胆小菇',page:'https://wiki.biligame.com/pvzrh/毁灭胆小菇',asset:'https://patchwiki.biligame.com/images/pvzrh/5/54/ee7hdnxhwgq7uuv6n8n105ncuj78303.png'},
 'star-scared':{name:'杨桃胆小菇',page:'https://wiki.biligame.com/pvzrh/杨桃胆小菇',asset:'https://patchwiki.biligame.com/images/pvzrh/5/57/00ijxglgyyf0uudzccgl4xxhnel6lm1.png'},
 'garlic-nut':{name:'大蒜坚果',page:'https://wiki.biligame.com/pvzrh/大蒜坚果',asset:'https://patchwiki.biligame.com/images/pvzrh/7/77/1iplqcyk3hpwoeezy0j9xmwpbcugw2u.png'},
 'garlic-pumpkin':{name:'大蒜南瓜',page:'https://wiki.biligame.com/pvzrh/大蒜南瓜',asset:'https://patchwiki.biligame.com/images/pvzrh/4/49/2fxckjyp2k0vkgih0awcz7ynio0bqk7.png'},
 'solar-pumpkin':{name:'阳光南瓜',page:'https://wiki.biligame.com/pvzrh/阳光南瓜',asset:'https://patchwiki.biligame.com/images/pvzrh/1/19/axxdzm738ysat8jt6m1crbmzpomyl4a.png'},
 'melon-fume':{name:'西瓜弹弹菇',page:'https://wiki.biligame.com/pvzrh/西瓜弹弹菇',asset:'https://patchwiki.biligame.com/images/pvzrh/3/33/00gb87lirn2iqo26hh2roc22xijrmwa.png'},
 'melon-hypno':{name:'魅惑西瓜投手',page:'https://wiki.biligame.com/pvzrh/魅惑西瓜投手',asset:'https://patchwiki.biligame.com/images/pvzrh/9/96/1qfhmmwfv8x8j9rgdgttmp8gix5mn3o.png'},
 'melon-doom':{name:'毁灭西瓜投手',page:'https://wiki.biligame.com/pvzrh/毁灭西瓜投手',asset:'https://patchwiki.biligame.com/images/pvzrh/d/d9/be7hb0hdyvpih8nh1ydzl4cxotc3ehj.png'},
 'v10-ice-fume':{name:'寒冰大喷菇',page:'https://wiki.biligame.com/pvzrh/寒冰大喷菇',asset:'https://patchwiki.biligame.com/images/pvzrh/c/cc/3i63n37gz3xdw7i8h6tm2dkq468uens.png'},
 'brave-shroom':{name:'胆大菇',page:'https://wiki.biligame.com/pvzrh/胆大菇',asset:'https://patchwiki.biligame.com/images/pvzrh/7/76/6kq5r3inzgx86t8fd1yk5umtrqf5tl3.png'},
 'spikerock-upgrade':{name:'地刺王',page:'https://wiki.biligame.com/pvzrh/地刺王',asset:'https://patchwiki.biligame.com/images/pvzrh/3/36/lju85evg2p0pw14jwr2ye658fmn06fb.png'},
 'melon-spike':{name:'西瓜地刺',page:'https://wiki.biligame.com/pvzrh/西瓜地刺',asset:'https://patchwiki.biligame.com/images/pvzrh/b/b3/5e33fgvbuk1dpkidey0e091hgxu4x6f.png'},
 'melon-blover':{name:'西瓜浮艇',page:'https://wiki.biligame.com/pvzrh/西瓜浮艇',asset:'https://patchwiki.biligame.com/images/pvzrh/a/a6/dykjd5w151mr33gopvpa8ykynjsws94.png'},
 'melon-marigold':{name:'银西瓜投手',page:'https://wiki.biligame.com/pvzrh/银西瓜投手',asset:'https://patchwiki.biligame.com/images/pvzrh/4/41/jkza5rw5catptgnqwk0xju914k84re6.png'},
 'sun-lilypad':{name:'阳光睡莲',page:'https://wiki.biligame.com/pvzrh/阳光睡莲',asset:'https://patchwiki.biligame.com/images/pvzrh/7/73/3zvhb2pxl18hchaaqbtf417m7xeblox.png'},
 'cactus-nut':{name:'仙人掌坚果',page:'https://wiki.biligame.com/pvzrh/仙人掌坚果',asset:'https://patchwiki.biligame.com/images/pvzrh/7/7f/be05kv351uz7ip4jwic3xr0dkgwbu5i.png'},
 'seashroom':{name:'海蘑菇',page:'https://wiki.biligame.com/pvzrh/%E6%B5%B7%E8%98%91%E8%8F%87',asset:'https://patchwiki.biligame.com/images/pvzrh/f/f8/phzzwh4ugsbyvk1ye6y0ad09xf7g0tt.png'},
 'plantern':{name:'路灯花',page:'https://wiki.biligame.com/pvzrh/%E8%B7%AF%E7%81%AF%E8%8A%B1',asset:'https://patchwiki.biligame.com/images/pvzrh/2/20/8z35ozvtqhwy4yfd3vyspg0uvgk8x0c.png'},
 'gloom':{name:'忧郁菇',page:'https://wiki.biligame.com/pvzrh/%E5%BF%A7%E9%83%81%E8%8F%87',asset:'https://patchwiki.biligame.com/images/pvzrh/d/d8/j8wldc5mkoir6bgahxf7hj1ed40fxfc.png'},
 'cattail':{name:'猫尾草',page:'https://wiki.biligame.com/pvzrh/%E7%8C%AB%E5%B0%BE%E8%8D%89',asset:'https://patchwiki.biligame.com/images/pvzrh/2/2c/7w1xa28mlrhgt259ed7xxozi2dhd1pv.png'},
 'lightning-onion':{name:'闪电洋葱',page:'https://wiki.biligame.com/pvzrh/%E9%97%AA%E7%94%B5%E6%B4%8B%E8%91%B1',asset:'https://patchwiki.biligame.com/images/pvzrh/1/19/8rfftlm7yq5jidu48x9t1f03lbq1ype.png'},
 'torch-mine':{name:'火炬土豆雷',page:'https://wiki.biligame.com/pvzrh/%E7%81%AB%E7%82%AC%E5%9C%9F%E8%B1%86%E9%9B%B7',asset:'https://patchwiki.biligame.com/images/pvzrh/1/13/4me631si8u3c0gqerqfjdz8q6bclyva.png'},
 'torch-fume':{name:'火炬大喷菇',page:'https://wiki.biligame.com/pvzrh/%E7%81%AB%E7%82%AC%E5%A4%A7%E5%96%B7%E8%8F%87',asset:'https://patchwiki.biligame.com/images/pvzrh/1/13/kpqej2yji18zwugpcxw573e9umsgjgb.png'},
 'hypno-torch':{name:'魅惑火炬树桩',page:'https://wiki.biligame.com/pvzrh/%E9%AD%85%E6%83%91%E7%81%AB%E7%82%AC%E6%A0%91%E6%A1%A9',asset:'https://patchwiki.biligame.com/images/pvzrh/a/a5/fwk20hlunl0c4042vcx77unvsuyn25r.png'},
 'polar-torch':{name:'极寒树桩',page:'https://wiki.biligame.com/pvzrh/%E6%9E%81%E5%AF%92%E6%A0%91%E6%A1%A9',asset:'https://patchwiki.biligame.com/images/pvzrh/3/3a/9kmvjz8l80a4sp1wxti5t0c9noisvlm.png'},
 'ember-torch':{name:'余烬树桩',page:'https://wiki.biligame.com/pvzrh/%E4%BD%99%E7%83%AC%E6%A0%91%E6%A1%A9',asset:'https://patchwiki.biligame.com/images/pvzrh/6/6a/b41egpzo7dkbkwopuqjh3a0ew6sbbzk.png'},
 'three-torch':{name:'三线火炬树桩',page:'https://wiki.biligame.com/pvzrh/%E4%B8%89%E7%BA%BF%E7%81%AB%E7%82%AC%E6%A0%91%E6%A1%A9',asset:'https://patchwiki.biligame.com/images/pvzrh/0/06/ia7fd45ojhaw5p5tjlnr9face8dvspd.png'},
 'spike-torch':{name:'火炬地刺',page:'https://wiki.biligame.com/pvzrh/%E7%81%AB%E7%82%AC%E5%9C%B0%E5%88%BA',asset:'https://patchwiki.biligame.com/images/pvzrh/9/9e/3o700hfmon5vbmsfcmttkq7r9aldg1n.png'},
 'garlic-torch':{name:'蒜毒树桩',page:'https://wiki.biligame.com/pvzrh/%E8%92%9C%E6%AF%92%E6%A0%91%E6%A1%A9',asset:'https://patchwiki.biligame.com/images/pvzrh/5/5f/62nlsqgdlrhrv04yiuqju5nu6f8xapa.png'},
 'doom-three':{name:'毁灭三线射手',page:'https://wiki.biligame.com/pvzrh/%E6%AF%81%E7%81%AD%E4%B8%89%E7%BA%BF%E5%B0%84%E6%89%8B',asset:'https://patchwiki.biligame.com/images/pvzrh/0/02/6uv7smrepyfnl4wmqsewwr7ewrvtm1p.png'},
 'doom-jalapeno':{name:'毁灭辣椒',page:'https://wiki.biligame.com/pvzrh/%E6%AF%81%E7%81%AD%E8%BE%A3%E6%A4%92',asset:'https://patchwiki.biligame.com/images/pvzrh/2/2a/ezmtklng4rz8jh7q5pny2fh54hvc5m8.png'},
 'doom-plantern':{name:'毁灭路灯花',page:'https://wiki.biligame.com/pvzrh/%E6%AF%81%E7%81%AD%E8%B7%AF%E7%81%AF%E8%8A%B1',asset:'https://patchwiki.biligame.com/images/pvzrh/9/9a/ohrjuvpzum7m9ijqupjtpsy4bf1khsc.png'},
 'doom-cactus':{name:'毁灭仙人掌',page:'https://wiki.biligame.com/pvzrh/%E6%AF%81%E7%81%AD%E4%BB%99%E4%BA%BA%E6%8E%8C',asset:'https://patchwiki.biligame.com/images/pvzrh/a/a5/pnkp7m2potllrcml9ug64yutuclhq5v.png'},
 'doom-blover':{name:'毁灭三叶草',page:'https://wiki.biligame.com/pvzrh/%E6%AF%81%E7%81%AD%E4%B8%89%E5%8F%B6%E8%8D%89',asset:'https://patchwiki.biligame.com/images/pvzrh/2/24/fjqjadgliv0xcf8axy78du5fnasbxq0.png'},
 'doom-garlic':{name:'毁灭大蒜',page:'https://wiki.biligame.com/pvzrh/%E6%AF%81%E7%81%AD%E5%A4%A7%E8%92%9C',asset:'https://patchwiki.biligame.com/images/pvzrh/7/70/95kd2dkewi2lpl3uthpn8z17boaa6kz.png'},
 'doom-marigold':{name:'银毁灭菇',page:'https://wiki.biligame.com/pvzrh/%E9%93%B6%E6%AF%81%E7%81%AD%E8%8F%87',asset:'https://patchwiki.biligame.com/images/pvzrh/3/3f/1jjmmt0pov68jwb6mdnq938a2u7macg.png'},
 'solar-hypno':{name:'阳光魅惑菇',page:'https://wiki.biligame.com/pvzrh/%E9%98%B3%E5%85%89%E9%AD%85%E6%83%91%E8%8F%87',asset:'https://patchwiki.biligame.com/images/pvzrh/4/44/a83za9ikrlix69ztr3yzfaqlrnu535n.png'},
 'solar-ice':{name:'阳光寒冰菇',page:'https://wiki.biligame.com/pvzrh/%E9%98%B3%E5%85%89%E5%AF%92%E5%86%B0%E8%8F%87',asset:'https://patchwiki.biligame.com/images/pvzrh/0/0d/k1zndjvbz5g6dbic4usyucb0exitjzw.png'},
 'silver-sun':{name:'银向日葵',page:'https://wiki.biligame.com/pvzrh/%E9%93%B6%E5%90%91%E6%97%A5%E8%91%B5',asset:'https://patchwiki.biligame.com/images/pvzrh/4/4c/tncf5xkj5hwo9jojz20ibqaxf3mqydn.png'},
 'garlic-repeater':{name:'蒜毒双发射手',page:'https://wiki.biligame.com/pvzrh/%E8%92%9C%E6%AF%92%E5%8F%8C%E5%8F%91%E5%B0%84%E6%89%8B',asset:'https://patchwiki.biligame.com/images/pvzrh/3/32/g8ghpabq363t0etez4773r4j415us51.png'},
 'garlic-split':{name:'蒜毒裂荚射手',page:'https://wiki.biligame.com/pvzrh/%E8%92%9C%E6%AF%92%E8%A3%82%E8%8D%9A%E5%B0%84%E6%89%8B',asset:'https://patchwiki.biligame.com/images/pvzrh/7/7f/mq8s0l8r6nbmmfigzrdyycli9d7l0rd.png'},
 'garlic-gatling':{name:'蒜毒机枪射手',page:'https://wiki.biligame.com/pvzrh/%E8%92%9C%E6%AF%92%E6%9C%BA%E6%9E%AA%E5%B0%84%E6%89%8B',asset:'https://patchwiki.biligame.com/images/pvzrh/7/7a/s07t2qpvqq0g68eoxapwrt2mkj05r34.png'},
 'garlic-fume':{name:'大蒜喷菇',page:'https://wiki.biligame.com/pvzrh/%E5%A4%A7%E8%92%9C%E5%96%B7%E8%8F%87',asset:'https://patchwiki.biligame.com/images/pvzrh/8/8e/foho5gy8f90mvf59x1cvi8rp7x8an5w.png'},
 'hypno-garlic':{name:'魅惑大蒜',page:'https://wiki.biligame.com/pvzrh/%E9%AD%85%E6%83%91%E5%A4%A7%E8%92%9C',asset:'https://patchwiki.biligame.com/images/pvzrh/9/90/4v06s607oxemldhsw7o9bzkxp1meazc.png'},
 'garlic-three':{name:'蒜毒三线射手',page:'https://wiki.biligame.com/pvzrh/%E8%92%9C%E6%AF%92%E4%B8%89%E7%BA%BF%E5%B0%84%E6%89%8B',asset:'https://patchwiki.biligame.com/images/pvzrh/f/fc/jqm4cx3a3ituzsiscgq96yc9pq2pouw.png'},
 'garlic-blover':{name:'蒜三叶草',page:'https://wiki.biligame.com/pvzrh/%E8%92%9C%E4%B8%89%E5%8F%B6%E8%8D%89',asset:'https://patchwiki.biligame.com/images/pvzrh/e/e7/b28tuwfzsii4ajwnmt84b3sq43ktjr4.png'},
 'garlic-star':{name:'大蒜杨桃',page:'https://wiki.biligame.com/pvzrh/%E5%A4%A7%E8%92%9C%E6%9D%A8%E6%A1%83',asset:'https://patchwiki.biligame.com/images/pvzrh/7/7b/6gotkl7fu2rdt6d3l4c8bjcbtsb6ea8.png'},
 'silver-garlic':{name:'银蒜',page:'https://wiki.biligame.com/pvzrh/%E9%93%B6%E8%92%9C',asset:'https://patchwiki.biligame.com/images/pvzrh/1/16/hgg8p8diqhowuc6w87qobiyru6fnz2a.png'},
 'v6-wall-fume':{name:'坚果大蘑菇',page:'https://wiki.biligame.com/pvzrh/%E5%9D%9A%E6%9E%9C%E5%A4%A7%E8%98%91%E8%8F%87',asset:'https://patchwiki.biligame.com/images/pvzrh/b/b6/a6auplx0hma71umpoigf0exzuout5k0.png'},
 'v6-wall-hypno':{name:'魅惑坚果',page:'https://wiki.biligame.com/pvzrh/%E9%AD%85%E6%83%91%E5%9D%9A%E6%9E%9C',asset:'https://patchwiki.biligame.com/images/pvzrh/f/f6/9g1dcbhu683pgj5ofbxholt912dfgc7.png'},
 'v6-wall-tangle':{name:'水草坚果',page:'https://wiki.biligame.com/pvzrh/%E6%B0%B4%E8%8D%89%E5%9D%9A%E6%9E%9C',asset:'https://patchwiki.biligame.com/images/pvzrh/4/44/ku4qy66ukxglf2pd7m5ihn9wct5o73s.png'},
 'v6-wall-blover':{name:'三叶坚果',page:'https://wiki.biligame.com/pvzrh/%E4%B8%89%E5%8F%B6%E5%9D%9A%E6%9E%9C',asset:'https://patchwiki.biligame.com/images/pvzrh/7/71/nfnoieafynvj5j2dqpbi1rfns3p5m7g.png'},
 'v6-wall-pumpkin':{name:'坚果南瓜',page:'https://wiki.biligame.com/pvzrh/%E5%9D%9A%E6%9E%9C%E5%8D%97%E7%93%9C',asset:'https://patchwiki.biligame.com/images/pvzrh/d/d7/0rpk222tfjmg8k4im700075rzz2rql1.png'},
 'v6-wall-cabbage':{name:'卷心菜坚果',page:'https://wiki.biligame.com/pvzrh/%E5%8D%B7%E5%BF%83%E8%8F%9C%E5%9D%9A%E6%9E%9C',asset:'https://patchwiki.biligame.com/images/pvzrh/c/cc/2ummnras7n2xx84ao4gczfgcmy2k0ng.png'},
 'v6-wall-marigold':{name:'银坚果',page:'https://wiki.biligame.com/pvzrh/%E9%93%B6%E5%9D%9A%E6%9E%9C',asset:'https://patchwiki.biligame.com/images/pvzrh/4/40/13ro5e7uvivcqsxxse0gypfhstx70n8.png'},
 'v6-wall-seashroom':{name:'海蘑菇坚果',page:'https://wiki.biligame.com/pvzrh/%E6%B5%B7%E8%98%91%E8%8F%87%E5%9D%9A%E6%9E%9C',asset:'https://patchwiki.biligame.com/images/pvzrh/2/27/er6ig1siicynxq9yzui1j9en12x0kkz.png'},
 'v6-wall-plantern':{name:'流明坚果',page:'https://wiki.biligame.com/pvzrh/%E6%B5%81%E6%98%8E%E5%9D%9A%E6%9E%9C',asset:'https://patchwiki.biligame.com/images/pvzrh/2/24/dsaptd2ovob1rphjv7y6hpt2mkg605a.png'},
 'v6-wall-lilypad':{name:'坚果睡莲',page:'https://wiki.biligame.com/pvzrh/%E5%9D%9A%E6%9E%9C%E7%9D%A1%E8%8E%B2',asset:'https://patchwiki.biligame.com/images/pvzrh/7/72/5hwixt38fn3etwrt5tql9td4se632nc.png'},
 'v6-chomper-fume':{name:'大嘴喷菇',page:'https://wiki.biligame.com/pvzrh/%E5%A4%A7%E5%98%B4%E5%96%B7%E8%8F%87',asset:'https://patchwiki.biligame.com/images/pvzrh/c/cc/o1afmgox87ci69bd4whjvokdc3zczxd.png'},
 'v6-chomper-hypno':{name:'魅惑大嘴花',page:'https://wiki.biligame.com/pvzrh/%E9%AD%85%E6%83%91%E5%A4%A7%E5%98%B4%E8%8A%B1',asset:'https://patchwiki.biligame.com/images/pvzrh/a/ab/m2i3to9sfy5xnfs3gwfyk2pwffa6vkt.png'},
 'v6-chomper-ice-shroom':{name:'寒冰大嘴花',page:'https://wiki.biligame.com/pvzrh/%E5%AF%92%E5%86%B0%E5%A4%A7%E5%98%B4%E8%8A%B1',asset:'https://patchwiki.biligame.com/images/pvzrh/d/d8/putgsnmpgmd2e7dh0mm7owbu8c8veef.png'},
 'v6-potato-hypno':{name:'魅惑土豆雷',page:'https://wiki.biligame.com/pvzrh/%E9%AD%85%E6%83%91%E5%9C%9F%E8%B1%86%E9%9B%B7',asset:'https://patchwiki.biligame.com/images/pvzrh/7/71/5e3tjzq4849sobw30mpjpgcz22nzx3d.png'},
 'v6-potato-ice-shroom':{name:'寒冰土豆雷',page:'https://wiki.biligame.com/pvzrh/%E5%AF%92%E5%86%B0%E5%9C%9F%E8%B1%86%E9%9B%B7',asset:'https://patchwiki.biligame.com/images/pvzrh/d/de/dr6ujct5vvfe5bykj9osk4mqvx3pkmf.png'},
 'v6-potato-threepeater':{name:'三线土豆雷',page:'https://wiki.biligame.com/pvzrh/%E4%B8%89%E7%BA%BF%E5%9C%9F%E8%B1%86%E9%9B%B7',asset:'https://patchwiki.biligame.com/images/pvzrh/4/42/q8c5f81oqt1qck07iystmh89yjbdgbr.png'},
 'v6-potato-tangle':{name:'缠绕地雷',page:'https://wiki.biligame.com/pvzrh/%E7%BC%A0%E7%BB%95%E5%9C%B0%E9%9B%B7',asset:'https://patchwiki.biligame.com/images/pvzrh/b/b1/liyw90e8fv51u5edjdx4gctdchg2n6g.png'},
 'super-torch':{name:'超级火炬树桩',page:'https://wiki.biligame.com/pvzrh/%E8%B6%85%E7%BA%A7%E7%81%AB%E7%82%AC%E6%A0%91%E6%A1%A9',asset:'https://patchwiki.biligame.com/images/pvzrh/9/90/dc97q93rp1o58vfsfhlgo8a4ya1tckt.png'},
 'pumpkin-doom':{name:'毁灭南瓜',page:'https://wiki.biligame.com/pvzrh/%E6%AF%81%E7%81%AD%E5%8D%97%E7%93%9C',asset:'https://patchwiki.biligame.com/images/pvzrh/9/91/tb3au0x53rcgmvjmftmgszyt5oxscvl.png'},
 'cattail-snowpea':{name:'寒冰猫尾草',page:'https://wiki.biligame.com/pvzrh/%E5%AF%92%E5%86%B0%E7%8C%AB%E5%B0%BE%E8%8D%89',asset:'https://patchwiki.biligame.com/images/pvzrh/2/29/ez62icnza9qvxqchep5dxymf5vaw0ic.png'},
 'v10-ice-hypno':{name:'寒冰魅惑菇',page:'https://wiki.biligame.com/pvzrh/%E5%AF%92%E5%86%B0%E9%AD%85%E6%83%91%E8%8F%87',asset:'https://patchwiki.biligame.com/images/pvzrh/d/d7/961bvjh6rmtedle2xog7vjlnlkatoo3.png'},
 'v10-ice-jalapeno':{name:'黑曜石辣椒菇',page:'https://wiki.biligame.com/pvzrh/%E9%BB%91%E6%9B%9C%E7%9F%B3%E8%BE%A3%E6%A4%92%E8%8F%87',asset:'https://patchwiki.biligame.com/images/pvzrh/f/fd/81qxyrerwpgon8tnu9e2tls1iqswsjc.png'},
 'v10-ice-spike':{name:'寒冰地刺',page:'https://wiki.biligame.com/pvzrh/%E5%AF%92%E5%86%B0%E5%9C%B0%E5%88%BA',asset:'https://patchwiki.biligame.com/images/pvzrh/7/71/fok86psb4c0opw9l4m34nhwr99ks04p.png'},
 'v10-ice-plantern':{name:'寒冰路灯花',page:'https://wiki.biligame.com/pvzrh/%E5%AF%92%E5%86%B0%E8%B7%AF%E7%81%AF%E8%8A%B1',asset:'https://patchwiki.biligame.com/images/pvzrh/f/fa/px9xw8gt7jgjo9whdsqfz6p2j15a7ws.png'},
 'v10-ice-cactus':{name:'寒冰仙人掌',page:'https://wiki.biligame.com/pvzrh/%E5%AF%92%E5%86%B0%E4%BB%99%E4%BA%BA%E6%8E%8C',asset:'https://patchwiki.biligame.com/images/pvzrh/4/4b/pjst3fi7v904lj1tde4lig13qmccbyc.png'},
 'v10-ice-blover':{name:'寒冰三叶草',page:'https://wiki.biligame.com/pvzrh/%E5%AF%92%E5%86%B0%E4%B8%89%E5%8F%B6%E8%8D%89',asset:'https://patchwiki.biligame.com/images/pvzrh/e/e0/pxod0h5sozy2fioc36rploqzuttlokn.png'},
 'v10-ice-marigold':{name:'银寒冰菇',page:'https://wiki.biligame.com/pvzrh/%E9%93%B6%E5%AF%92%E5%86%B0%E8%8F%87',asset:'https://patchwiki.biligame.com/images/pvzrh/7/7f/1c2a7sk0ufsr3w70nyoe6f3yt8n3e6z.png'},
 'v10-three-wall':{name:'“高”坚果射手',page:'https://wiki.biligame.com/pvzrh/%E2%80%9C%E9%AB%98%E2%80%9D%E5%9D%9A%E6%9E%9C%E5%B0%84%E6%89%8B',asset:'https://patchwiki.biligame.com/images/pvzrh/5/5e/629eatulownm9mqizrtkpqxhx3kze72.png'},
 'v10-three-fume':{name:'三线大喷菇',page:'https://wiki.biligame.com/pvzrh/%E4%B8%89%E7%BA%BF%E5%A4%A7%E5%96%B7%E8%8F%87',asset:'https://patchwiki.biligame.com/images/pvzrh/c/cc/b906dgmqsexw2najs01ecyrjgbfq104.png'},
 'v10-three-plantern':{name:'三线路灯花',page:'https://wiki.biligame.com/pvzrh/%E4%B8%89%E7%BA%BF%E8%B7%AF%E7%81%AF%E8%8A%B1',asset:'https://patchwiki.biligame.com/images/pvzrh/9/9e/t9pm7ng0a9eo9fvch1qufu73jrjqbnz.png'},
 'v10-three-cabbage':{name:'三线卷心菜炮手',page:'https://wiki.biligame.com/pvzrh/%E4%B8%89%E7%BA%BF%E5%8D%B7%E5%BF%83%E8%8F%9C%E7%82%AE%E6%89%8B',asset:'https://patchwiki.biligame.com/images/pvzrh/8/87/r1dxtumlst6olw47teo959pvuazkd6g.png'},
 'v10-fume-spike':{name:'地刺大喷菇',page:'https://wiki.biligame.com/pvzrh/%E5%9C%B0%E5%88%BA%E5%A4%A7%E5%96%B7%E8%8F%87',asset:'https://patchwiki.biligame.com/images/pvzrh/9/90/ivt2rhb0p69ugskfz51o20jev0ouwx5.png'},
 'v10-fume-cactus':{name:'仙人掌大喷菇',page:'https://wiki.biligame.com/pvzrh/%E4%BB%99%E4%BA%BA%E6%8E%8C%E5%A4%A7%E5%96%B7%E8%8F%87',asset:'https://patchwiki.biligame.com/images/pvzrh/0/08/80b0ao7q61xem2m7i8elm985osrr4ag.png'},
 'v10-fume-blover':{name:'浮空大喷菇',page:'https://wiki.biligame.com/pvzrh/%E6%B5%AE%E7%A9%BA%E5%A4%A7%E5%96%B7%E8%8F%87',asset:'https://patchwiki.biligame.com/images/pvzrh/5/56/69sorxoyyyyj97ulmi86uo8lwsx5uv4.png'},
 'v10-fume-star':{name:'杨桃大蘑菇',page:'https://wiki.biligame.com/pvzrh/%E6%9D%A8%E6%A1%83%E5%A4%A7%E8%98%91%E8%8F%87',asset:'https://patchwiki.biligame.com/images/pvzrh/e/e8/gda28neu28u8zdr0pwonzd6utvlzuai.png'},
 'v10-fume-marigold':{name:'金盏大蘑菇',page:'https://wiki.biligame.com/pvzrh/%E9%87%91%E7%9B%8F%E5%A4%A7%E8%98%91%E8%8F%87',asset:'https://patchwiki.biligame.com/images/pvzrh/0/06/fge4j4db75yl09f01qgfzuv60yjujf8.png'},
 'water-seedling':{name:'水草苗',page:'https://wiki.biligame.com/pvzrh/%E6%B0%B4%E8%8D%89%E8%8B%97',asset:'https://patchwiki.biligame.com/images/pvzrh/d/d3/3ck9pvucdmixvfreohhc29nt6tfdiip.png'},
 'water-big-mushroom':{name:'水草大蘑菇',page:'https://wiki.biligame.com/pvzrh/%E6%B0%B4%E8%8D%89%E5%A4%A7%E8%98%91%E8%8F%87',asset:'https://patchwiki.biligame.com/images/pvzrh/1/14/3xyigx5jdcm7hgen8diobjtyh33b18a.png'},
 'three-kelp':{name:'三线水草射手',page:'https://wiki.biligame.com/pvzrh/%E4%B8%89%E7%BA%BF%E6%B0%B4%E8%8D%89%E5%B0%84%E6%89%8B',asset:'https://patchwiki.biligame.com/images/pvzrh/b/bd/j13lualmnqcg87pxtley05yrvdurz00.png'},
 'super-kelp':{name:'超级水草',page:'https://wiki.biligame.com/pvzrh/%E8%B6%85%E7%BA%A7%E6%B0%B4%E8%8D%89',asset:'https://patchwiki.biligame.com/images/pvzrh/c/c8/sa81eifun2tffvx6bhvlqc3k7ssi22z.png'},
 'spike-kelp':{name:'缠绕水刺',page:'https://wiki.biligame.com/pvzrh/%E7%BC%A0%E7%BB%95%E6%B0%B4%E5%88%BA',asset:'https://patchwiki.biligame.com/images/pvzrh/8/80/il7us44fq4x474hqmlazqfaoayjtvcr.png'},
 'land-tangle-spike':{name:'缠绕地刺',page:'https://wiki.biligame.com/pvzrh/%E7%BC%A0%E7%BB%95%E5%9C%B0%E5%88%BA',asset:'https://patchwiki.biligame.com/images/pvzrh/7/7d/p9k6d3xdemkdalr7iw7e968sst0suay.png'},
 'torch-kelp':{name:'火炬水草',page:'https://wiki.biligame.com/pvzrh/%E7%81%AB%E7%82%AC%E6%B0%B4%E8%8D%89',asset:'https://patchwiki.biligame.com/images/pvzrh/1/1a/qha6lorrf9lla6c7qvar9b6r2uhpe8w.png'},
 'tangle-mine':{name:'缠绕水雷',page:'https://wiki.biligame.com/pvzrh/%E7%BC%A0%E7%BB%95%E6%B0%B4%E9%9B%B7',asset:'https://patchwiki.biligame.com/images/pvzrh/d/db/i3hcpxrynah843foiyg0e83p2rco6sk.png'},
 'three-super-gatling':{name:'三线超级机枪射手',page:'https://wiki.biligame.com/pvzrh/%E4%B8%89%E7%BA%BF%E8%B6%85%E7%BA%A7%E6%9C%BA%E6%9E%AA%E5%B0%84%E6%89%8B',asset:'https://patchwiki.biligame.com/images/pvzrh/5/5e/gjrlrz53z7fp6z8o3zeynzl274v847h.png'},
 'potato-super-gatling':{name:'土豆超级机枪射手',page:'https://wiki.biligame.com/pvzrh/%E5%9C%9F%E8%B1%86%E8%B6%85%E7%BA%A7%E6%9C%BA%E6%9E%AA%E5%B0%84%E6%89%8B',asset:'https://patchwiki.biligame.com/images/pvzrh/0/0b/aeccqjo259bt93tb4280nvjvala9td7.png'},
 'nut-super-gatling':{name:'坚果超级机枪射手',page:'https://wiki.biligame.com/pvzrh/%E5%9D%9A%E6%9E%9C%E8%B6%85%E7%BA%A7%E6%9C%BA%E6%9E%AA%E5%B0%84%E6%89%8B',asset:'https://patchwiki.biligame.com/images/pvzrh/f/f2/oa9bophcsl9hdxb7emrd1md3d3iy3ow.png'},
 'ice-super-gatling':{name:'寒冰超级机枪射手',page:'https://wiki.biligame.com/pvzrh/%E5%AF%92%E5%86%B0%E8%B6%85%E7%BA%A7%E6%9C%BA%E6%9E%AA%E5%B0%84%E6%89%8B',asset:'https://patchwiki.biligame.com/images/pvzrh/9/9a/nvcvj9w7wfn4x1zk2osommdjhybetcd.png'},
 'cherry-super-gatling':{name:'樱桃超级机枪射手',page:'https://wiki.biligame.com/pvzrh/%E6%A8%B1%E6%A1%83%E8%B6%85%E7%BA%A7%E6%9C%BA%E6%9E%AA%E5%B0%84%E6%89%8B',asset:'https://patchwiki.biligame.com/images/pvzrh/9/9a/2scxwz35xjuxow2vdv5pkxaghyyrrua.png'},
 'hypno-super-gatling':{name:'魅惑超级机枪射手',page:'https://wiki.biligame.com/pvzrh/%E9%AD%85%E6%83%91%E8%B6%85%E7%BA%A7%E6%9C%BA%E6%9E%AA%E5%B0%84%E6%89%8B',asset:'https://patchwiki.biligame.com/images/pvzrh/1/12/ctoqwyc90cc39r4pj7n0ecn7xc54s0m.png'},
 'fume-super-gatling':{name:'超级机枪大喷菇',page:'https://wiki.biligame.com/pvzrh/%E8%B6%85%E7%BA%A7%E6%9C%BA%E6%9E%AA%E5%A4%A7%E5%96%B7%E8%8F%87',asset:'https://patchwiki.biligame.com/images/pvzrh/c/c6/knc3xs6g8d6866b7dz7sgiskew8x8bj.png'}
});
const index=new Map(BWIKI_PORTRAIT_IDS.map((id,i)=>[id,i]));
const tile=256,columns=4;
// Measured from the trimmed, centered tiles in assets/fusion-portraits.webp.
const CONTENT_BOUNDS=Object.freeze([
 [0,5,256,245],[11,0,233,256],[23,0,210,256],[0,0,255,256],
 [0,15,256,226],[0,50,256,155],[12,0,232,256],[6,0,244,256],
 [0,6,256,244],[0,7,256,241],
 [0,28,256,199],[18,0,220,256],[0,2,256,251],[0,14,256,227],
 [0,3,256,249],[41,0,174,256],[8,0,239,256],[1,0,252,256],
 [29,0,197,256],[37,0,181,256],[37,0,181,255],[41,0,173,256],
 [16,0,224,256],[35,0,185,256],[0,42,256,171],[0,47,256,161],
 [24,0,208,256],[0,10,256,236],[0,11,256,234],[0,4,256,247],
 [22,0,211,256],[0,62,256,132],[0,50,256,156],[0,28,256,200],
 [0,11,256,233],[0,34,256,187],[23,0,209,256],
 [4,0,248,256],[10,0,236,256],[0,9,256,238],[0,14,256,228],
 [67,0,121,256],[0,35,256,185],[0,9,256,238],[15,0,226,256],
 [15,0,226,256],[8,0,239,256],[5,0,246,256],[0,50,256,155],
 [12,0,232,256],[12,0,232,256],[38,0,179,256],[24,0,208,256],
 [3,0,250,256],[0,0,256,255],[10,0,236,256],[0,6,256,244],
 [35,0,186,256],[0,9,256,238],[10,0,236,256],[0,3,256,249],
 [0,34,256,187],[0,0,256,255],[23,0,210,256],[5,0,246,256],
 [12,0,232,256],[0,0,255,256],[0,4,256,247],[6,0,243,256],
 [10,0,235,256],[18,0,220,256],[4,0,247,256],[0,20,256,215],
 [0,45,256,165],[18,0,220,256],[22,0,212,256],[19,0,218,256],
 [26,0,204,256],[0,34,256,187],[0,3,256,250],[0,5,256,245],
 [14,0,228,256],[0,30,256,195],[0,39,256,178],[0,18,256,220],
 [0,40,256,176],[0,2,256,252],
 [0,55,256,145], [1,0,254,256], [0,23,256,210], [26,0,204,256],
 [0,78,256,99], [17,0,222,256], [8,0,239,256], [0,0,256,255],
 [0,10,256,236], [60,0,135,256], [0,17,256,222], [3,0,249,256],
 [0,19,256,218], [0,48,256,160], [12,0,232,256], [0,36,256,183],
 [0,10,256,236], [3,0,249,256], [0,17,256,221], [0,3,256,249],
 [0,3,256,250], [9,0,237,256], [0,72,256,111], [0,72,256,111],
 [0,17,256,222], [0,25,256,206],
 [0,5,256,246], [0,9,256,237], [0,5,256,246], [0,19,256,217],
 [0,7,256,241], [0,8,256,239], [0,22,256,211]
]);
const WIDE=new Set(['solar-spike','ice-blade-snow-lotus','small-pine-stove','garlic-pumpkin','solar-pumpkin',
 'spikerock-upgrade','melon-spike','melon-blover','sun-lilypad',
 'torch-mine','spike-torch','garlic-split','v6-wall-pumpkin','v6-wall-lilypad','v6-potato-ice-shroom','v6-potato-tangle',
 'pumpkin-doom','v10-ice-spike','v10-fume-spike','v10-fume-blover','spike-kelp','land-tangle-spike']);
const TALL=new Set(['melon-nut','cherry-three','charred-three','doom-chomper','doom-cherry',
 'frozen-pear','solar-jalapeno','pea-scared','solar-scared','hypno-scared','doom-scared',
 'star-scared','garlic-nut','melon-fume','brave-shroom','cactus-nut',
 'lightning-onion', 'doom-jalapeno', 'doom-plantern', 'solar-hypno', 'garlic-fume', 'v6-wall-marigold', 'v6-wall-plantern',
 'v10-ice-jalapeno','v10-three-wall']);
// These tiles are retained for provenance, but their plants already have a
// higher-priority dedicated artwork hook in render.js. Never override HD art.
const DEDICATED_OVERRIDES=new Set([
 'three-special','cherry-three','melon-nut','melon-three','super-cherry',
 'solar-spike','charred-three','doom-chomper','doom-cherry','blaze-pea',
 'ice-blade-snow-lotus','blaze-repeater','solar-jalapeno','blaze-torch','solar-fume',
 'pea-scared','solar-scared','hypno-scared','doom-scared','star-scared',
 'garlic-nut','garlic-pumpkin','solar-pumpkin','melon-fume','melon-hypno',
 'melon-doom','v10-ice-fume'
]);
export const BWIKI_ACTIVE_IDS=Object.freeze(BWIKI_PORTRAIT_IDS.filter(id=>!DEDICATED_OVERRIDES.has(id)));
const ACTIVE=new Set(BWIKI_ACTIVE_IDS);
let loaded=false,failed=false;
const atlas=typeof Image==='undefined'?null:new Image();
if(atlas){
 atlas.decoding='async';
 atlas.onload=()=>{loaded=atlas.naturalWidth===1024&&atlas.naturalHeight===7680;failed=!loaded;};
 atlas.onerror=()=>{failed=true;loaded=false;};
 atlas.src=new URL('../assets/fusion-portraits.webp',import.meta.url).href;
}
export const isBwikiPortraitReady=()=>loaded&&!failed;
export const bwikiPortraitStatus=()=>({loaded:isBwikiPortraitReady(),failed,tiles:BWIKI_PORTRAIT_IDS.length,active:BWIKI_ACTIVE_IDS.length,width:1024,height:7680});
export const isBwikiPortrait=id=>ACTIVE.has(id);
export const BWIKI_VISUAL_ROUTE='R2-69 原版立绘';
export const bwikiArtStatus=id=>ACTIVE.has(id)?'原版立绘':DEDICATED_OVERRIDES.has(id)?'专属优先':'未登记';
export function bwikiPortraitRect(id){
 const i=index.get(id);if(i===undefined)return null;
 const [x,y,w,h]=CONTENT_BOUNDS[i];
 return [(i%columns)*tile+x,Math.floor(i/columns)*tile+y,w,h];
}
function sizeFor(id){
 if(WIDE.has(id))return {width:144,height:87};
 if(TALL.has(id))return {width:104,height:126};
 return {width:112,height:116};
}
const clamp01=v=>Math.max(0,Math.min(1,Number.isFinite(v)?v:0));
export function drawBwikiPortrait(c,p={},time=0,reducedMotion=false){
 const id=p?.id,rect=bwikiPortraitRect(id);
 if(!rect||!isBwikiPortraitReady()||typeof c.drawImage!=='function')return false;
 const {width,height}=sizeFor(id),scale=Math.min(width/rect[2],height/rect[3]);
 const w=rect[2]*scale,h=rect[3]*scale;
 const t=Number.isFinite(p.age)?p.age:time,phase=index.get(id)*.71;
 const idle=reducedMotion?0:Math.sin(t*2.2+phase)*1.5;
 const attack=clamp01((p.attackFx||0)/.24),hurt=clamp01((p.hurtFx||0)/.26);
 const angle=(reducedMotion?0:idle*.016)-attack*.018+(hurt?Math.sin(t*38)*.02*hurt:0);
 const sx=1+(reducedMotion?0:idle*.008)+attack*.02;
 const sy=1-(reducedMotion?0:idle*.006)-attack*.014;
 if(!['save','restore','translate','rotate','scale'].every(k=>typeof c[k]==='function')){
  c.drawImage(atlas,...rect,-w/2,3-h,w,h);return true;
 }
 c.save();
 c.translate(idle*.6,3-h+idle*.35-hurt*1.5);
 c.rotate(angle);c.scale(sx,sy);
 c.drawImage(atlas,...rect,-w/2,0,w,h);
 c.restore();
 return true;
}
