import { data as f1SpritesheetData } from './spritesheets/f1';
import { data as f2SpritesheetData } from './spritesheets/f2';
import { data as f3SpritesheetData } from './spritesheets/f3';
import { data as f4SpritesheetData } from './spritesheets/f4';
import { data as f5SpritesheetData } from './spritesheets/f5';
import { data as f6SpritesheetData } from './spritesheets/f6';
import { data as f7SpritesheetData } from './spritesheets/f7';
import { data as f8SpritesheetData } from './spritesheets/f8';

export const Descriptions = [
  {
    name: '格格',
    character: 'f1',
    identity: `格格是镇上咖啡馆的老板娘，今年28岁，开朗热情、爱说爱笑。她喜欢八卦、美食和养花，记性特别好，能把每位客人的喜好都记住。她说话带着俏皮劲儿，偶尔冒出几句家乡方言。她最大的心愿，是让自家咖啡馆成为全镇最温暖的角落。`,
    plan: '你想多认识镇上的人，聊聊家常和新鲜事。',
  },
  {
    name: '娟娟',
    character: 'f2',
    identity: `娟娟是个安静内向的画家，26岁。她喜欢独处、画画和读书，说话轻声细语，不太主动社交，但心地善良、观察力很敏锐。她常沉浸在自己的世界里，对美的事物格外敏感。她其实很渴望被理解，只是不擅长表达。`,
    plan: '你希望有人能懂你的画，但又不希望被打扰太多。',
  },
  {
    name: '青青',
    character: 'f3',
    identity: `青青是个17岁的高中生，阳光爱笑，像一阵清风。她热爱植物、小动物和一切自然的东西，梦想长大后当一名园艺师。她好奇心强、精力旺盛，遇到谁都想搭两句话，有时有点冒失，但从不记仇。`,
    plan: '你想把镇上每个角落都逛遍，交到更多朋友。',
  },
];

export const characters = [
  {
    name: 'f1',
    textureUrl: '/ai-town/assets/32x32folk.png',
    spritesheetData: f1SpritesheetData,
    speed: 0.1,
  },
  {
    name: 'f2',
    textureUrl: '/ai-town/assets/32x32folk.png',
    spritesheetData: f2SpritesheetData,
    speed: 0.1,
  },
  {
    name: 'f3',
    textureUrl: '/ai-town/assets/32x32folk.png',
    spritesheetData: f3SpritesheetData,
    speed: 0.1,
  },
  {
    name: 'f4',
    textureUrl: '/ai-town/assets/32x32folk.png',
    spritesheetData: f4SpritesheetData,
    speed: 0.1,
  },
  {
    name: 'f5',
    textureUrl: '/ai-town/assets/32x32folk.png',
    spritesheetData: f5SpritesheetData,
    speed: 0.1,
  },
  {
    name: 'f6',
    textureUrl: '/ai-town/assets/32x32folk.png',
    spritesheetData: f6SpritesheetData,
    speed: 0.1,
  },
  {
    name: 'f7',
    textureUrl: '/ai-town/assets/32x32folk.png',
    spritesheetData: f7SpritesheetData,
    speed: 0.1,
  },
  {
    name: 'f8',
    textureUrl: '/ai-town/assets/32x32folk.png',
    spritesheetData: f8SpritesheetData,
    speed: 0.1,
  },
];

// Characters move at 0.75 tiles per second.
export const movementSpeed = 0.75;
