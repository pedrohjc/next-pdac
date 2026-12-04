// Calendário de missões. É a fonte única do topo, do painel de partidas, do formulário e do rodapé.
// Para incluir, mudar ou tirar uma feira, edite só esta lista. Feiras que já terminaram somem sozinhas do site.
//   inicio/fim: datas no formato AAAA-MM-DD. Quando o organizador só anunciou o mês, use mes: 'AAAA-MM' no lugar.
//   painel: nome curto (até 16 letras) para o painel de partidas.
//   destaque: entra no rodízio do topo. A primeira da lista com destaque: true é sempre a primeira a aparecer.
//   sobre: uma ou duas frases sobre a feira, mostradas quando a pessoa toca nela no painel de partidas.
window.NEXT_MISSOES = [
  {id:'pdac', nome:'PDAC', painel:'PDAC', setor:'min', inicio:'2027-03-07', fim:'2027-03-10',
   cidade:{pt:'Toronto', en:'Toronto'}, pais:{pt:'Canadá', en:'Canada'}, local:'Metro Toronto Convention Centre', geo:[43.65, -79.38], destaque:true,
   sobre:{pt:'A maior convenção de exploração mineral do mundo. Reúne mineradoras, investidores, governos e fornecedores de mais de cem países.',
          en:'The world’s largest mineral exploration convention, bringing together miners, investors, governments and suppliers from over a hundred countries.'}},
  {id:'fmf', nome:'Future Minerals Forum', painel:'FUTURE MINERALS', setor:'min', inicio:'2027-01-12', fim:'2027-01-14',
   cidade:{pt:'Riade', en:'Riyadh'}, pais:{pt:'Arábia Saudita', en:'Saudi Arabia'}, geo:[24.71, 46.68], destaque:true,
   sobre:{pt:'Fórum sobre minerais e cadeias de suprimento promovido pela Arábia Saudita, com ministros, mineradoras e investidores da África e da Ásia.',
          en:'A Saudi-hosted forum on minerals and supply chains, with ministers, miners and investors from Africa and Asia.'}},
  {id:'minexchange', nome:'MINEXCHANGE SME', painel:'MINEXCHANGE', setor:'min', inicio:'2027-02-28', fim:'2027-03-03',
   cidade:{pt:'Denver', en:'Denver'}, pais:{pt:'EUA', en:'USA'}, geo:[39.74, -104.99], destaque:true,
   sobre:{pt:'Conferência e exposição anual da SME, a sociedade norte-americana de mineração, com sessões técnicas e fornecedores de toda a cadeia.',
          en:'The annual conference and exhibition of SME, the North American mining society, with technical sessions and suppliers across the value chain.'}},
  {id:'gulfood', nome:'Gulfood', painel:'GULFOOD', setor:'ali', inicio:'2027-03-15', fim:'2027-03-19',
   cidade:{pt:'Dubai', en:'Dubai'}, pais:{pt:'Emirados Árabes', en:'UAE'}, geo:[25.20, 55.27], destaque:true,
   sobre:{pt:'Uma das maiores feiras de alimentos e bebidas do mundo e porta de entrada para compradores do Oriente Médio, da África e da Ásia.',
          en:'One of the world’s largest food and beverage shows and a gateway to buyers from the Middle East, Africa and Asia.'}},
  {id:'sial-canada', nome:'SIAL Canada', painel:'SIAL CANADA', setor:'ali', inicio:'2027-04-27', fim:'2027-04-29',
   cidade:{pt:'Toronto', en:'Toronto'}, pais:{pt:'Canadá', en:'Canada'}, geo:[43.65, -79.38], destaque:true,
   sobre:{pt:'A feira da rede SIAL para o mercado norte-americano, com compradores de varejo, food service e importação.',
          en:'The SIAL network’s show for the North American market, with retail, food service and import buyers.'}},
  {id:'cim', nome:'CIM CONNECT', painel:'CIM CONNECT', setor:'min', inicio:'2027-05-02', fim:'2027-05-05',
   cidade:{pt:'Montréal', en:'Montréal'}, pais:{pt:'Canadá', en:'Canada'}, geo:[45.50, -73.57], destaque:true,
   sobre:{pt:'Convenção e exposição do instituto canadense de mineração e metalurgia (CIM), com mineradoras e fornecedores do Canadá e do exterior.',
          en:'The convention and exhibition of the Canadian Institute of Mining, Metallurgy and Petroleum, with miners and suppliers from Canada and abroad.'}},
  {id:'sial-shanghai', nome:'SIAL Shanghai', painel:'SIAL SHANGHAI', setor:'ali', inicio:'2027-05-18', fim:'2027-05-20',
   cidade:{pt:'Xangai', en:'Shanghai'}, pais:{pt:'China', en:'China'}, geo:[31.23, 121.47], destaque:true,
   sobre:{pt:'A edição chinesa da rede SIAL e uma das maiores feiras de alimentos e bebidas da Ásia.',
          en:'The Chinese edition of the SIAL network and one of Asia’s largest food and beverage shows.'}},
  {id:'ift', nome:'IFT FIRST', painel:'IFT FIRST', setor:'ing', inicio:'2027-07-11', fim:'2027-07-14',
   cidade:{pt:'Chicago', en:'Chicago'}, pais:{pt:'EUA', en:'USA'}, geo:[41.88, -87.63],
   sobre:{pt:'O evento anual do Institute of Food Technologists, referência em ingredientes, ciência e tecnologia de alimentos.',
          en:'The Institute of Food Technologists’ annual event, a reference for ingredients and food science and technology.'}},
  {id:'fancy-food', nome:'Summer Fancy Food Show', painel:'FANCY FOOD SHOW', setor:'ali', inicio:'2027-07-25', fim:'2027-07-27',
   cidade:{pt:'Nova York', en:'New York'}, pais:{pt:'EUA', en:'USA'}, geo:[40.71, -74.01],
   sobre:{pt:'A principal feira de alimentos especiais da América do Norte, organizada pela Specialty Food Association.',
          en:'North America’s leading specialty food show, run by the Specialty Food Association.'}},
  {id:'sial-guangzhou', nome:'SIAL Guangzhou', painel:'SIAL GUANGZHOU', setor:'ali', inicio:'2027-09-06', fim:'2027-09-08',
   cidade:{pt:'Guangzhou', en:'Guangzhou'}, pais:{pt:'China', en:'China'}, geo:[23.13, 113.26],
   sobre:{pt:'A edição da rede SIAL no sul da China, voltada a importadores e distribuidores de alimentos da região.',
          en:'The SIAL network’s edition in southern China, aimed at the region’s food importers and distributors.'}},
  {id:'china-mining', nome:'China Mining Conference & Exhibition', painel:'CHINA MINING', setor:'min', mes:'2027-09',
   cidade:{pt:'Tianjin', en:'Tianjin'}, pais:{pt:'China', en:'China'}, geo:[39.34, 117.36],
   sobre:{pt:'Congresso e exposição de mineração da China, com governo, mineradoras e fabricantes de equipamentos chineses.',
          en:'China’s mining congress and exhibition, with government, mining companies and Chinese equipment makers.'}},
  {id:'imarc', nome:'IMARC', painel:'IMARC', setor:'min', inicio:'2027-10-12', fim:'2027-10-14',
   cidade:{pt:'Sydney', en:'Sydney'}, pais:{pt:'Austrália', en:'Australia'}, geo:[-33.87, 151.21],
   sobre:{pt:'O principal encontro de mineração da Austrália, com mineradoras, investidores e governos da região Ásia-Pacífico.',
          en:'Australia’s leading mining event, with miners, investors and governments from across Asia-Pacific.'}},
  {id:'china-coal', nome:'China Coal & Mining Expo', painel:'COAL & MINING', setor:'min', mes:'2027-10',
   cidade:{pt:'Pequim', en:'Beijing'}, pais:{pt:'China', en:'China'}, geo:[39.90, 116.41],
   sobre:{pt:'Feira de equipamentos e tecnologia para carvão e mineração, com fabricantes de toda a China.',
          en:'A show for coal and mining equipment and technology, with manufacturers from across China.'}},
  {id:'mining-show', nome:'The Mining Show', painel:'THE MINING SHOW', setor:'min', inicio:'2027-11-16', fim:'2027-11-17',
   cidade:{pt:'Dubai', en:'Dubai'}, pais:{pt:'Emirados Árabes', en:'UAE'}, geo:[25.20, 55.27],
   sobre:{pt:'Encontro de mineração do Oriente Médio, com mineradoras, governos e fornecedores da região do Golfo.',
          en:'The Middle East’s mining meeting, with miners, governments and suppliers from the Gulf region.'}},
  {id:'gfw', nome:'Global Food Week', painel:'GLOBAL FOOD WEEK', setor:'ali', inicio:'2027-11-16', fim:'2027-11-18',
   cidade:{pt:'Abu Dhabi', en:'Abu Dhabi'}, pais:{pt:'Emirados Árabes', en:'UAE'}, geo:[24.45, 54.38],
   sobre:{pt:'Semana de alimentos de Abu Dhabi, com foco em comércio, segurança alimentar e inovação no setor.',
          en:'Abu Dhabi’s food week, focused on trade, food security and innovation.'}},
  {id:'minexpo', nome:'MINExpo INTERNATIONAL', painel:'MINEXPO', setor:'min', inicio:'2028-09-26', fim:'2028-09-28',
   cidade:{pt:'Las Vegas', en:'Las Vegas'}, pais:{pt:'EUA', en:'USA'}, geo:[36.17, -115.14],
   sobre:{pt:'Uma das maiores exposições de equipamentos de mineração do mundo, realizada a cada quatro anos.',
          en:'One of the world’s largest mining equipment exhibitions, held every four years.'}}
];

window.NEXT_SETORES = {
  min:{pt:'Mineração', en:'Mining'},
  ali:{pt:'Alimentos', en:'Food'},
  ing:{pt:'Ingredientes', en:'Ingredients'}
};

// ---------- utilitários de data (usados pelo site) ----------
window.NextMissoes = (() => {
  const lang = () => document.documentElement.lang.startsWith('en') ? 'en' : 'pt';
  const loc = () => lang() === 'en' ? 'en-US' : 'pt-BR';
  const dia = s => new Date(s + 'T12:00:00');
  // início (meio-dia local) para a contagem; mês aproximado conta a partir do dia 1
  const inicio = m => dia(m.inicio || m.mes + '-01');
  const fim = m => m.fim ? dia(m.fim) : new Date(+m.mes.slice(0, 4), +m.mes.slice(5, 7), 0, 23);
  const proximas = (agora = new Date()) => window.NEXT_MISSOES
    .filter(m => fim(m) >= new Date(agora.getFullYear(), agora.getMonth(), agora.getDate()))
    .sort((a, b) => inicio(a) - inicio(b));
  const txt = (m, k) => m[k][lang()];
  const setor = m => window.NEXT_SETORES[m.setor][lang()];
  const mesNome = (d, f) => d.toLocaleDateString(loc(), {month: f});

  // "7 a 10 de março de 2027" · "March 7–10, 2027" · "Setembro de 2027"
  function datas(m, {ano = true} = {}){
    const en = lang() === 'en';
    if (m.mes){
      const s = dia(m.mes + '-01').toLocaleDateString(loc(), {month:'long', year:'numeric'});
      return s.charAt(0).toUpperCase() + s.slice(1);
    }
    const a = dia(m.inicio), b = dia(m.fim), y = ano ? (en ? `, ${b.getFullYear()}` : ` de ${b.getFullYear()}`) : '';
    if (a.getMonth() === b.getMonth())
      return en ? `${mesNome(a, 'long')} ${a.getDate()}–${b.getDate()}${y}` : `${a.getDate()} a ${b.getDate()} de ${mesNome(a, 'long')}${y}`;
    return en ? `${mesNome(a, 'long')} ${a.getDate()} – ${mesNome(b, 'long')} ${b.getDate()}${y}`
              : `${a.getDate()} de ${mesNome(a, 'long')} a ${b.getDate()} de ${mesNome(b, 'long')}${y}`;
  }
  // "07 MAR 27" para o painel de partidas; mês aproximado vira "-- SET 27"
  function curta(m){
    const d = inicio(m), mes = mesNome(d, 'short').replace('.', '').slice(0, 3).toUpperCase();
    return `${m.mes ? '--' : String(d.getDate()).padStart(2, '0')} ${mes} ${String(d.getFullYear()).slice(2)}`;
  }
  return {lang, inicio, fim, proximas, txt, setor, datas, curta};
})();
