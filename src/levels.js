// 关卡编号是存档和联机协议的一部分。黄室保留原来的随机任务和规则。
export const LEVELS = [
  {
    id: 0, name: '无尽黄室', code: 'LEVEL 0',
    lines: ['你不小心「切出」了现实。', '这里只有潮湿的地毯、发黄的墙纸，以及日光灯永不停歇的嗡鸣。', '还有某种东西，在走廊尽头听着你的脚步。'],
    twist: '门外的水泥地上，有两行新鲜的轮胎印。',
  },
  {
    id: 1, name: '废弃停车场', code: 'LEVEL 1', scheme: 'generator',
    lines: ['地下三层。所有的车都没上锁。', '三台备用发电机分散在 A、B、C 区。', '警灯变红时，别在车道上逗留。'],
    twist: '门外没有坡道。水从台阶上一级一级流下来。',
    zones: ['西侧车位', '地下车道', '东侧车位'], prefix: 'P',
    rule: { id: 'enrage', name: '红灯巡场', desc: '红灯亮起时它跑得更快、看得更远。离开长直车道，拐进支路。', interval: [34, 44], active: 10, warn: 5,
      messages: ['警报即将响起，赶快离开直道。', '红灯巡场 · 它能看得更远了，尽快转弯。', '警灯熄灭，车道暂时安全。'] },
    lamp: 0xe2f4ff, tint: [0.82,0.95,1.07], sky: 0xd0e1ff, fog: 0x101920, density: 0.033,
    props: ['boxes','papers','wetfloor','bucket'],
  },
  {
    id: 2, name: '无尽泳池', code: 'LEVEL 2', scheme: 'valves',
    lines: ['水面刚好没过脚踝。', '关掉三处阀门，排空闸门后的积水。', '涨潮时慢慢走。水声会传得很远。'],
    twist: '水退了。瓷砖下面传来一阵金属敲击声。',
    zones: ['浅水区', '深水区', '回流池'], prefix: 'POOL',
    rule: { id: 'echo', name: '涨潮', desc: '涨潮时水声传得更远，冲刺消耗双倍体力。按 C 蹲伏涉水。', interval: [26, 36], active: 11, warn: 5,
      messages: ['排水口开始冒泡，水位即将上涨。', '涨潮 · 冲刺消耗双倍体力，按 C 放轻脚步。', '水位回落，可以恢复奔跑了。'] },
    lamp: 0xc3faff, tint: [0.77,1,1.23], sky: 0xb6faff, fog: 0x205660, density: 0.051,
    props: ['wetfloor','bucket','wetfloor'],
  },
  {
    id: 3, name: '黑暗管道区', code: 'LEVEL 3', scheme: 'fuses',
    lines: ['管道在你头顶一根接一根地震动。', '找回三枚保险丝，恢复出口供电。', '泄压时照明会中断。留一点电给回程。'],
    twist: '录影结束。磁带的另一面，录着你第一次推开门的声音。',
    zones: ['进气室', '调压室', '检修室'], prefix: 'SECT',
    rule: { id: 'blackout', name: '泄压断电', desc: '泄压时走廊熄灯，手电耗电增至三倍。按 F 节省电量。', interval: [23, 34], active: 10, warn: 5,
      messages: ['压力即将到达上限，记住最近的岔口。', '泄压断电 · 手电耗电增至三倍，按 F 开关。', '压力恢复，手电耗电回归正常。'] },
    lamp: 0xffb588, tint: [1,0.83,0.69], sky: 0xb9bbba, fog: 0x1a1010, density: 0.062,
    props: ['shelf','boxes','bucket','papers'],
  },
];

export function getLevel(id) {
  return Number.isInteger(id) && LEVELS[id] || LEVELS[0];
}
