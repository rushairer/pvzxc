// This preview uses exactly the same public drawing function as the battle,
// card portrait and drag preview; it never reads or writes a game save.
import {paintPlant} from './render.js';
import {createPlant} from './model.js';
const canvas=document.getElementById('triplePreview');
paintPlant(canvas.getContext('2d'),createPlant('triple-sun'),210,420,3,0);
document.getElementById('renderStatus').textContent='已加载 R91 原游戏绘制代码 · 75 阳光 / 20 秒';
document.documentElement.dataset.rendered='r91';
