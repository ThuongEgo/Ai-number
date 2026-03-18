import axios from "axios";
import * as cheerio from "cheerio";

async function test() {
  const res = await axios.get('https://xoso.me/kqxs-power-6-55-ket-qua-xo-so-power-6-55-vietlott-ngay-hom-nay/2.html');
  const $ = cheerio.load(res.data);
  
  $('.power655.mega645').each((i, el) => {
    console.log('--- Draw ---');
    console.log($(el).find('h2').text().trim());
  });
}
test();
