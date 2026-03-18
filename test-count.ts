import axios from 'axios';
import * as cheerio from 'cheerio';

async function test() {
  const res = await axios.get('https://www.minhngoc.net.vn/ket-qua-xo-so/dien-toan-vietlott/mega-6x45.html');
  const $ = cheerio.load(res.data);
  const links = $('a').map((i, el) => $(el).attr('href')).get();
  console.log(links.filter(l => l && l.includes('mega-6x45')));
}
test();
