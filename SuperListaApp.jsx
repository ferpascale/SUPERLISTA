import { useState, useMemo, useRef } from "react";

const CATEGORY_ORDER = ['Frutas','Verduras','Panadería','Carnicería','Lácteos','Almacén','Congelados','Bebidas','Perfumería','Hogar'];
const CATEGORY_EMOJIS = {'Frutas':'🍎','Verduras':'🥦','Panadería':'🥖','Carnicería':'🥩','Lácteos':'🍶','Almacén':'🛒','Congelados':'❄️','Bebidas':'🥤','Perfumería':'🧼','Hogar':'🏠'};

const PRODUCT_EMOJIS_MAP = {
  'Arándanos':'🫐','Banana':'🍌','Cereza':'🍒','Ciruela':'🟣','Coco':'🥥','Durazno':'🍑','Kiwi':'🥝','Lima':'🟢','Limón':'🍋','Mandarina':'🍊','Mango':'🥭','Manzana':'🍎','Naranja':'🍊','Papaya':'🥭','Pera':'🍐','Piña':'🍍','Pomelo':'🍊','Sandía':'🍉','Uva Blanca':'🍏','Uva Negra':'🍇','Almendras':'🌰','Avellanas':'🌰','Maní':'🥜','Nueces':'🧠','Pasas de uva':'🍇','Dátiles':'🌴',
  'Acelga':'🥬','Ajo':'🧄','Albahaca':'🌿','Apio':'🥬','Batata':'🍠','Berenjena':'🍆','Brócoli':'🥦','Calabaza':'🎃','Cebolla Blanca':'🧅','Cebolla morada':'🧅','Champignones':'🍄','Choclo':'🌽','Espinaca':'🍃','Jengibre':'🫚','Lechuga Criolla':'🥬','Lechuga Mantecosa':'🥬','Papa blanca':'🥔','Perejil':'🌿','Pimiento Rojo':'🫑','Pimiento Verde':'🫑','Remolacha':'🟣','Rúcula':'🥗','Tomate Redondo':'🍅','Tomate Cherry':'🍅','Zanahoria':'🥕','Zapallito Redondo':'🥒','Zapallo Anco':'🎃',
  'Pan Blanco':'🍞','Pan Integral':'🍞','Baguette':'🥖','Pan para hamburguesa':'🍔','Prepizza':'🍕','Tortillas':'🫓','Facturas':'🥐','Medialunas':'🥐','Bizcochos':'🍪','Cookies':'🍪','Empanadas':'🥟','Pizza fresca':'🍕','Pollo al spiedo':'🍗',
  'Asado':'🥩','Vacío':'🥩','Matambre':'🥩','Carne picada':'🥩','Bife de chorizo':'🥩','Lomo':'🥩','Peceto':'🥩','Nalga':'🥩','Osobuco':'🥩','Bondiola':'🥩','Pollo entero':'🍗','Suprema':'🥩','Muslo':'🍗','Milanesas':'🥩','Chorizo de Cerdo':'🌭','Morcilla':'🩸','Filet de merluza':'🐟','Salmón':'🐟','Langostinos':'🦐','Carbón':'🪵',
  'Leche Entera':'🥛','Leche Descremada':'🥛','Yogur Bebible':'🥛','Yogur Natural':'🍧','Manteca':'🧈','Crema de leche':'🥛','Huevos':'🥚','Queso Cremoso':'🧀','Queso Tybo':'🧀','Queso Gouda':'🧀','Queso Mozzarella':'🧀','Queso Rallado':'🧀','Queso Untable':'🧀','Jamón Cocido':'🍖','Jamón Crudo':'🍖','Salame':'🪵','Panceta':'🥓','Salchichas':'🌭','Ravioles':'🍝','Ñoquis':'🍝','Sorrentinos':'🍝','Tapas para empanadas':'🥟',
  'Aceite de Girasol':'🌻','Aceite de Oliva':'🫒','Vinagre':'🍶','Mayonesa':'🍯','Mostaza':'🌭','Ketchup':'🍅','Arroz Blanco':'🍚','Arroz Integral':'🌾','Spaghetti':'🍝','Mostachol':'🍝','Harina 000':'🌾','Harina 0000':'🌾','Harina Leudante':'🌾','Azúcar':'🧂','Sal':'🧂','Puré de tomate':'🥫','Caldos':'🍲','Atún':'🐟','Arvejas':'🫛','Lentejas':'🫘','Garbanzos':'🫘','Polenta':'🌽','Yerba mate':'🧉','Café Instantáneo':'☕','Café Molido':'☕','Té':'🍵','Mate cocido':'🍵','Mermelada':'🍓','Dulce de leche':'🍯','Galletitas dulces':'🍪','Galletitas saladas':'🥨','Papas fritas':'🍟','Maní':'🥜','Edulcorante':'🍬','Alimento Perro':'🐶','Alimento Gato':'🐱','Chocolate':'🍫','Alfajores':'🍭','Snacks':'🍿','Condimentos varios':'🌿','Levadura':'🥯','Polvo hornear':'🍰',
  'Hamburguesas de Carne':'🍔','Hamburguesas de Soja':'🍔','Hamburguesas de Pollo':'🍔','Medallón de Quinoa':'🥗','Nuggets de pollo':'🍗','Papas bastón':'🍟','Papas noisette':'🍟','Pizza congelada':'🍕','Espinaca congelada':'🥬','Choclo congelado':'🌽','Helado de vainilla':'🍦','Helado de chocolate':'🍫','Helado de frutilla':'🍓','Bocaditos helados':'🍦',
  'Agua sin gas':'🔹','Agua con gas':'🫧','Agua saborizada':'🍋','Soda':'🥤','Gaseosa Cola':'🥤','Gaseosa Lima':'🥤','Gaseosa Naranja':'🥤','Jugo Listo':'🧃','Jugo en Polvo':'🧃','Bebida energizante':'⚡','Cerveza Rubia':'🍺','Cerveza Negra':'🍻','Cerveza IPA':'🍺','Vino Tinto':'🍷','Vino Blanco':'🥂','Vino Malbec':'🍷','Fernet':'🥃','Gin':'🍸','Vodka':'🧊','Whisky':'🥃','Champagne':'🍾','Sidra':'🍏','Kombucha':'🫙',
  'Shampoo':'🧴','Acondicionador':'🧴','Jabón en Barra':'🧼','Jabón Líquido':'🧼','Gel de ducha':'🚿','Pasta dental':'🪥','Cepillo de dientes':'🪥','Hilo dental':'🦷','Enjuague bucal':'🫧','Desodorante Aerosol':'💨','Desodorante Roll-on':'🧴','Crema corporal':'🧴','Crema facial':'🧴','Protector solar FPS 50':'☀️','Repelente':'🦟','Algodón':'☁️','Hisopos':'☁️','Pañales talle M':'👶','Pañales talle G':'👶','Toallitas húmedas':'🧻','Toallitas femeninas':'🌸','Tampones':'🩸','Alcohol en gel':'🧴','Perfume':'🧴','Tintura':'🎨',
  'Detergente':'🧼','Jabón en polvo':'🧺','Suavizante de ropa':'🌸','Lavandina':'🧪','Limpiador multiuso':'🧹','Papel higiénico':'🧻','Papel de cocina':'🧻','Servilletas':'🧻','Bolsas de basura':'🗑️','Film plástico':'📦','Papel aluminio':'💿','Velas':'🕯️','Esponja de cocina':'🧽','Guantes de goma':'🧤','Lavavajillas':'🧼','Pilas AA/AAA':'🔋','Lamparitas':'💡','Tabletas mosquitos':'🦟','Fósforos':'🕯️','Encendedor':'🔥',
};

const DB = [
  ...['Arándanos','Banana','Cereza','Ciruela','Coco','Durazno','Kiwi','Lima','Limón','Mandarina','Mango','Manzana','Naranja','Papaya','Pera','Piña','Pomelo','Sandía','Uva Blanca','Uva Negra','Almendras','Avellanas','Maní','Nueces','Pasas de uva','Dátiles'].map(n=>({name:n,cat:'Frutas'})),
  ...['Acelga','Ajo','Albahaca','Apio','Batata','Berenjena','Brócoli','Calabaza','Cebolla Blanca','Cebolla morada','Champignones','Choclo','Espinaca','Jengibre','Lechuga Criolla','Lechuga Mantecosa','Papa blanca','Perejil','Pimiento Rojo','Pimiento Verde','Remolacha','Rúcula','Tomate Redondo','Tomate Cherry','Zanahoria','Zapallito Redondo','Zapallo Anco'].map(n=>({name:n,cat:'Verduras'})),
  ...['Pan Blanco','Pan Integral','Baguette','Pan para hamburguesa','Prepizza','Tortillas','Facturas','Medialunas','Bizcochos','Cookies','Empanadas','Pizza fresca','Pollo al spiedo'].map(n=>({name:n,cat:'Panadería'})),
  ...['Asado','Vacío','Matambre','Carne picada','Bife de chorizo','Lomo','Peceto','Nalga','Osobuco','Bondiola','Pollo entero','Suprema','Muslo','Milanesas','Chorizo de Cerdo','Morcilla','Filet de merluza','Salmón','Langostinos','Carbón'].map(n=>({name:n,cat:'Carnicería'})),
  ...['Leche Entera','Leche Descremada','Yogur Bebible','Yogur Natural','Manteca','Crema de leche','Huevos','Queso Cremoso','Queso Tybo','Queso Gouda','Queso Mozzarella','Queso Rallado','Queso Untable','Jamón Cocido','Jamón Crudo','Salame','Panceta','Salchichas','Ravioles','Ñoquis','Sorrentinos','Tapas para empanadas'].map(n=>({name:n,cat:'Lácteos'})),
  ...['Aceite de Girasol','Aceite de Oliva','Vinagre','Mayonesa','Mostaza','Ketchup','Arroz Blanco','Arroz Integral','Spaghetti','Mostachol','Harina 000','Harina 0000','Harina Leudante','Azúcar','Sal','Puré de tomate','Caldos','Atún','Arvejas','Lentejas','Garbanzos','Polenta','Yerba mate','Café Instantáneo','Café Molido','Té','Mate cocido','Mermelada','Dulce de leche','Galletitas dulces','Galletitas saladas','Papas fritas','Maní','Edulcorante','Alimento Perro','Alimento Gato','Chocolate','Alfajores','Snacks','Condimentos varios','Levadura','Polvo hornear'].map(n=>({name:n,cat:'Almacén'})),
  ...['Hamburguesas de Carne','Hamburguesas de Soja','Hamburguesas de Pollo','Medallón de Quinoa','Nuggets de pollo','Papas bastón','Papas noisette','Pizza congelada','Espinaca congelada','Choclo congelado','Helado de vainilla','Helado de chocolate','Helado de frutilla','Bocaditos helados'].map(n=>({name:n,cat:'Congelados'})),
  ...['Agua sin gas','Agua con gas','Agua saborizada','Soda','Gaseosa Cola','Gaseosa Lima','Gaseosa Naranja','Jugo Listo','Jugo en Polvo','Bebida energizante','Cerveza Rubia','Cerveza Negra','Cerveza IPA','Vino Tinto','Vino Blanco','Vino Malbec','Fernet','Gin','Vodka','Whisky','Champagne','Sidra','Kombucha'].map(n=>({name:n,cat:'Bebidas'})),
  ...['Shampoo','Acondicionador','Jabón en Barra','Jabón Líquido','Gel de ducha','Pasta dental','Cepillo de dientes','Hilo dental','Enjuague bucal','Desodorante Aerosol','Desodorante Roll-on','Crema corporal','Crema facial','Protector solar FPS 50','Repelente','Algodón','Hisopos','Pañales talle M','Pañales talle G','Toallitas húmedas','Toallitas femeninas','Tampones','Alcohol en gel','Perfume','Tintura'].map(n=>({name:n,cat:'Perfumería'})),
  ...['Detergente','Jabón en polvo','Suavizante de ropa','Lavandina','Limpiador multiuso','Papel higiénico','Papel de cocina','Servilletas','Bolsas de basura','Film plástico','Papel aluminio','Velas','Esponja de cocina','Guantes de goma','Lavavajillas','Pilas AA/AAA','Lamparitas','Tabletas mosquitos','Fósforos','Encendedor'].map(n=>({name:n,cat:'Hogar'})),
];

const RECETAS = [
  {id:1,nombre:"Milanesas con Puré",ing:["carne","papa","huevo"],just:"El clásico que nunca falla.",pasos:["Pasar la carne por huevo batido con ajo y perejil.","Empanizar y cocinar en horno fuerte 15 min por lado.","Hervir papas y hacer un puré cremoso con manteca."],tiempo:"30 min"},
  {id:2,nombre:"Pastel de Papa",ing:["carne picada","papa","cebolla","queso"],just:"Ideal para usar la carne picada.",pasos:["Saltear cebolla y carne picada 15 min.","Armar en fuente: carne, puré y queso.","Gratinar 10 min hasta burbujear."],tiempo:"45 min"},
  {id:3,nombre:"Arroz con Pollo",ing:["pollo","arroz","cebolla","tomate"],just:"Rendidor y rico.",pasos:["Dorar pollo en aceite caliente.","Saltear cebolla y tomate, volver el pollo.","Agregar arroz y caldo; 20 min tapado."],tiempo:"40 min"},
  {id:4,nombre:"Fideos con Bolognesa",ing:["spaghetti","carne picada","tomate","cebolla"],just:"El clásico de toda la vida.",pasos:["Rehogar cebolla y carne hasta dorar.","Agregar tomate y orégano; 20 min.","Hervir pasta y servir con salsa."],tiempo:"35 min"},
  {id:5,nombre:"Omelette de Jamón y Queso",ing:["huevo","jamón","queso"],just:"Listo en 10 minutos.",pasos:["Batir huevos con sal y pimienta.","Cocinar con manteca a fuego medio.","Agregar jamón y queso, doblar."],tiempo:"10 min"},
  {id:6,nombre:"Pollo al Horno con Papas",ing:["pollo","papa","ajo","limón"],just:"Clásico del domingo.",pasos:["Marinar pollo con ajo y limón.","Papas en gajos con aceite y sal.","Hornear 200°C por 60 min."],tiempo:"90 min"},
  {id:7,nombre:"Pizza Casera",ing:["harina","mozzarella"],just:"Más fácil de lo que pensás.",pasos:["Hacer masa con harina, levadura y agua.","Estirar y cubrir con salsa.","Agregar mozzarella y hornear."],tiempo:"90 min"},
  {id:8,nombre:"Sopa de Verduras",ing:["zanahoria","papa","zapallo","cebolla"],just:"Nutritiva para días de frío.",pasos:["Saltear cebolla y verduras en cubos.","Cubrir con caldo y cocinar 25 min.","Procesar parcialmente."],tiempo:"35 min"},
  {id:9,nombre:"Panqueques con Dulce de Leche",ing:["harina","leche","huevo","dulce de leche"],just:"Postre para todos.",pasos:["Batir harina, leche y huevos.","Cocinar 1 min por lado.","Rellenar con dulce de leche."],tiempo:"30 min"},
  {id:10,nombre:"Tortilla de Papas",ing:["papa","huevo","cebolla"],just:"El clásico español.",pasos:["Freír papas con cebolla.","Mezclar con huevos batidos.","Cocinar 5 min por lado."],tiempo:"35 min"},
  {id:99,nombre:"¡Hoy toca Delivery! 🍕",ing:[],just:"A veces la mejor receta es no cocinar.",pasos:["Abrir la app de delivery.","Pedir lo que más les guste.","Esperar relajado."],tiempo:"0 min"},
];

let _c=0;
const uid=()=>`${Date.now()}-${_c++}`;
function emoji(name){return PRODUCT_EMOJIS_MAP[name]||(Object.entries(PRODUCT_EMOJIS_MAP).find(([k])=>name.toLowerCase().includes(k.toLowerCase()))||[,'🛒'])[1];}
function findCat(name){const lo=name.toLowerCase();const db=DB.find(p=>lo===p.name.toLowerCase());if(db)return db.cat;if(/aceite|arroz|harina|azúcar|sal|yerba|café|té|mermelada/.test(lo))return'Almacén';if(/manzana|naranja|banana|melón/.test(lo))return'Frutas';if(/papa|cebolla|tomate|lechuga|zanahoria/.test(lo))return'Verduras';if(/carne|pollo|bife|milanesa|chorizo/.test(lo))return'Carnicería';return'Hogar';}
function matchRecipe(ings){let b=-1,s=99;RECETAS.forEach(r=>{if(r.id===99)return;const sc=r.ing.filter(i=>ings.some(u=>u.includes(i)||i.includes(u))).length;if(sc>b){b=sc;s=r.id;}});return s;}

function Logo({dark}){
  return(
    <div style={{display:'flex',alignItems:'center',gap:10}}>
      <div style={{width:46,height:46,borderRadius:14,background:'linear-gradient(135deg,#dc2626,#ef4444)',display:'flex',alignItems:'center',justifyContent:'center',boxShadow:'0 4px 14px rgba(220,38,38,0.4)',flexShrink:0}}>
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
          <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M3 6h18M16 10a4 4 0 01-8 0" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M9 14l2 2 4-4" stroke="#86efac" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      <div style={{lineHeight:1.1}}>
        <div style={{fontSize:21,fontWeight:900,fontStyle:'italic',color:dark?'#f1f5f9':'#dc2626',letterSpacing:-0.5,textTransform:'uppercase'}}>SuperLista</div>
        <div style={{fontSize:9,fontWeight:700,color:'#94a3b8',letterSpacing:2.5,textTransform:'uppercase'}}>Lista de compras</div>
      </div>
    </div>
  );
}

function Card({item,onToggle,onRemove,onFav,onUpd,dark}){
  const b=dark?'#1a1f2e':'#f1f5f9';
  return(
    <div style={{background:dark?'#0a0d14':'white',border:`1.5px solid ${b}`,borderRadius:26,padding:'16px 18px',display:'flex',flexDirection:'column',gap:12,opacity:item.done?0.42:1,transform:item.done?'scale(0.97)':'scale(1)',transition:'all .2s'}}>
      <div style={{display:'flex',alignItems:'center',gap:14}}>
        <button onClick={onToggle} style={{width:54,height:54,borderRadius:15,flexShrink:0,cursor:'pointer',border:item.done?'none':'2px solid rgba(220,38,38,0.13)',background:item.done?'#22c55e':'rgba(220,38,38,0.04)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:22,boxShadow:item.done?'0 4px 12px rgba(34,197,94,0.28)':'none'}}>
          {item.done?<span style={{color:'white',fontSize:20,fontWeight:900}}>✓</span>:<span style={{fontSize:19,opacity:0.2}}>🛒</span>}
        </button>
        <div style={{flex:1,minWidth:0,cursor:'pointer'}} onClick={onToggle}>
          <div style={{display:'flex',alignItems:'center',gap:9}}>
            <span style={{fontSize:28,flexShrink:0}}>{item.emoji}</span>
            <span style={{fontSize:19,fontWeight:800,color:item.done?'#94a3b8':(dark?'#f1f5f9':'#1e293b'),textDecoration:item.done?'line-through':'none',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{item.name}</span>
          </div>
        </div>
        <div style={{display:'flex',gap:3}}>
          <button onClick={onFav} style={{width:38,height:38,borderRadius:99,border:'none',cursor:'pointer',background:item.fav?'rgba(244,63,94,0.1)':'transparent',fontSize:19}}>{item.fav?'❤️':'🤍'}</button>
          <button onClick={onRemove} style={{width:38,height:38,borderRadius:99,border:'none',cursor:'pointer',background:'transparent',color:dark?'#334155':'#cbd5e1',fontSize:22,fontWeight:900,lineHeight:1}}>×</button>
        </div>
      </div>
      {!item.done&&(
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',paddingTop:10,borderTop:`1px solid ${dark?'rgba(255,255,255,0.05)':'#f1f5f9'}`}}>
          <div style={{display:'flex',alignItems:'center',borderRadius:16,border:`1px solid ${b}`,background:dark?'#05070a':'#f8fafc',padding:3}}>
            <button onClick={()=>onUpd({qty:Math.max(1,item.qty-1)})} style={{width:42,height:42,borderRadius:11,border:'none',cursor:'pointer',background:'transparent',color:'#dc2626',fontSize:21,fontWeight:900}}>−</button>
            <div style={{minWidth:68,textAlign:'center',display:'flex',alignItems:'center',justifyContent:'center',gap:5}}>
              <span style={{fontSize:19,fontWeight:900,color:dark?'#e2e8f0':'#1e293b'}}>{item.qty}</span>
              <button onClick={()=>onUpd({unit:item.unit==='u'?'kg':'u'})} style={{fontSize:10,fontWeight:900,textTransform:'uppercase',padding:'3px 6px',borderRadius:6,border:`1px solid ${dark?'rgba(220,38,38,0.3)':'#fecaca'}`,background:dark?'rgba(220,38,38,0.1)':'#fee2e2',color:dark?'#f87171':'#dc2626',cursor:'pointer'}}>{item.unit}</button>
            </div>
            <button onClick={()=>onUpd({qty:item.qty+1})} style={{width:42,height:42,borderRadius:11,border:'none',cursor:'pointer',background:'transparent',color:'#dc2626',fontSize:21,fontWeight:900}}>+</button>
          </div>
          <div style={{display:'flex',gap:5}}>
            {[2,3,5].map(v=>(
              <button key={v} onClick={()=>onUpd({qty:v})} style={{width:42,height:42,borderRadius:10,border:`1.5px solid ${item.qty===v?'#dc2626':(dark?'#1e293b':'#e2e8f0')}`,background:item.qty===v?'#dc2626':(dark?'#0f172a':'white'),color:item.qty===v?'white':(dark?'#475569':'#94a3b8'),fontSize:14,fontWeight:900,cursor:'pointer',boxShadow:item.qty===v?'0 3px 8px rgba(220,38,38,0.28)':'none'}}>{v}</button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function App(){
  const [items,setItems]=useState([]);
  const [favs,setFavs]=useState([]);
  const [saved,setSaved]=useState([]);
  const [input,setInput]=useState('');
  const [selCat,setSelCat]=useState(null);
  const [sugg,setSugg]=useState([]);
  const [toast,setToast]=useState(null);
  const [dark,setDark]=useState(false);
  const [saveModal,setSaveModal]=useState(false);
  const [listName,setListName]=useState('');
  const [chef,setChef]=useState(false);
  const [recipe,setRecipe]=useState(null);
  const [loading,setLoading]=useState(false);
  const [recSearch,setRecSearch]=useState('');
  const [view,setView]=useState('menu');
  const [clearModal,setClearModal]=useState(false);
  const ref=useRef(null);

  const bg=dark?'#05070a':'#fff';
  const tx=dark?'#f1f5f9':'#1e293b';
  const bd=dark?'#1a1f2e':'#f1f5f9';
  const cd=dark?'#0a0d14':'#f8fafc';

  const notify=m=>{setToast(m);setTimeout(()=>setToast(null),2200);};

  const handleInput=e=>{const v=e.target.value;setInput(v);setSugg(v?DB.filter(p=>p.name.toLowerCase().includes(v.toLowerCase())).slice(0,7):[]);};

  const add=(name,cat,focus=true)=>{
    if(!name.trim())return;
    if(items.some(i=>i.name.toLowerCase()===name.trim().toLowerCase()&&!i.done)){setInput('');setSugg([]);return;}
    const c=cat||findCat(name);
    const isW=['Frutas','Verduras','Carnicería'].includes(c);
    setItems(p=>[{id:uid(),name:name.trim(),cat:c,emoji:emoji(name),fav:favs.some(f=>f.name.toLowerCase()===name.toLowerCase()),done:false,qty:1,unit:isW?'kg':'u'},...p]);
    setInput('');setSugg([]);
    if(focus)setTimeout(()=>ref.current?.focus(),50);
  };

  const upd=(id,u)=>setItems(p=>p.map(i=>i.id===id?{...i,...u}:i));
  const toggle=id=>setItems(p=>p.map(i=>i.id===id?{...i,done:!i.done}:i));
  const remove=id=>setItems(p=>p.filter(i=>i.id!==id));
  const toggleFav=item=>{
    const is=favs.some(f=>f.name.toLowerCase()===item.name.toLowerCase());
    setFavs(p=>is?p.filter(f=>f.name.toLowerCase()!==item.name.toLowerCase()):[...p,{name:item.name,cat:item.cat,emoji:item.emoji}]);
    setItems(p=>p.map(i=>i.name.toLowerCase()===item.name.toLowerCase()?{...i,fav:!is}:i));
  };

  const share=()=>{
    const a=items.filter(i=>!i.done);
    if(!a.length){notify('⚠️ La lista está vacía');return;}
    let t='🛒 *MI LISTA DE COMPRAS*\n\n';
    a.forEach(i=>{t+=`${i.emoji} ${i.name}  ×${i.qty}${i.unit}\n`;});
    window.open(`https://wa.me/?text=${encodeURIComponent(t)}`,'_blank');
  };

  const genRecipe=mode=>{
    setLoading(true);setRecipe(null);
    setTimeout(()=>{
      let r;
      if(mode==='inspire')r=RECETAS[Math.floor(Math.random()*RECETAS.length)];
      else{const ings=items.filter(i=>!i.done).map(i=>i.name.toLowerCase());r=RECETAS.find(x=>x.id===(ings.length?matchRecipe(ings):99))||RECETAS[RECETAS.length-1];}
      setRecipe(r);setView('result');setLoading(false);
    },700);
  };

  const grouped=useMemo(()=>{const g={};items.filter(i=>!i.done).forEach(item=>{if(!g[item.cat])g[item.cat]=[];g[item.cat].push(item);});return g;},[items]);
  const quick=useMemo(()=>{if(!selCat)return[];const n=new Set(items.filter(i=>!i.done).map(i=>i.name.toLowerCase()));return DB.filter(p=>p.cat===selCat&&!n.has(p.name.toLowerCase())).slice(0,20);},[selCat,items]);
  const done=items.filter(i=>i.done);

  const saveList=()=>{if(!listName.trim())return;setSaved(p=>[{id:uid(),name:listName.trim(),items:items.filter(i=>!i.done).map(i=>({name:i.name,cat:i.cat,emoji:i.emoji}))}, ...p]);setListName('');setSaveModal(false);notify('📋 Lista guardada!');};

  return(
    <div style={{background:bg,color:tx,minHeight:'100vh',maxWidth:430,margin:'0 auto',fontFamily:'system-ui,-apple-system,sans-serif',paddingBottom:100,transition:'background .3s'}}>

      {/* MODAL GUARDAR */}
      {saveModal&&(
        <div style={{position:'fixed',inset:0,zIndex:200,background:'rgba(0,0,0,0.6)',backdropFilter:'blur(4px)',display:'flex',alignItems:'center',justifyContent:'center',padding:20}}>
          <div style={{width:'100%',maxWidth:310,background:dark?'#0f172a':'white',borderRadius:26,padding:26}}>
            <p style={{fontSize:19,fontWeight:900,marginBottom:16,color:tx}}>Nombre de la lista</p>
            <input autoFocus value={listName} onChange={e=>setListName(e.target.value)} onKeyDown={e=>e.key==='Enter'&&saveList()} placeholder="Ej: SUPER, ASADO..."
              style={{width:'100%',padding:'14px 18px',borderRadius:16,fontSize:17,border:`2px solid ${bd}`,outline:'none',background:cd,color:tx,marginBottom:16,boxSizing:'border-box'}}/>
            <div style={{display:'flex',gap:9}}>
              <button onClick={()=>setSaveModal(false)} style={{flex:1,padding:14,borderRadius:14,border:'none',cursor:'pointer',background:dark?'#1e293b':'#f1f5f9',color:'#64748b',fontWeight:800,fontSize:15}}>Cancelar</button>
              <button onClick={saveList} style={{flex:1,padding:14,borderRadius:14,border:'none',cursor:'pointer',background:'#dc2626',color:'white',fontWeight:900,fontSize:15,boxShadow:'0 4px 14px rgba(220,38,38,0.3)'}}>Guardar</button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL BORRAR */}
      {clearModal&&(
        <div style={{position:'fixed',inset:0,zIndex:200,background:'rgba(0,0,0,0.6)',backdropFilter:'blur(4px)',display:'flex',alignItems:'center',justifyContent:'center',padding:20}}>
          <div style={{width:'100%',maxWidth:310,background:dark?'#0f172a':'white',borderRadius:26,padding:30,textAlign:'center'}}>
            <div style={{fontSize:48,marginBottom:8}}>🧹</div>
            <p style={{fontSize:19,fontWeight:900,color:tx,marginBottom:6}}>¿Limpiar la lista?</p>
            <p style={{fontSize:14,color:'#94a3b8',marginBottom:22}}>Solo se borran los productos.<br/><b>Las listas guardadas no se tocan.</b></p>
            <div style={{display:'flex',gap:9}}>
              <button onClick={()=>setClearModal(false)} style={{flex:1,padding:14,borderRadius:14,border:'none',cursor:'pointer',background:dark?'#1e293b':'#f1f5f9',color:'#64748b',fontWeight:800,fontSize:15}}>Cancelar</button>
              <button onClick={()=>{setItems([]);setClearModal(false);notify('🧹 Lista limpia');}} style={{flex:1,padding:14,borderRadius:14,border:'none',cursor:'pointer',background:'#dc2626',color:'white',fontWeight:900,fontSize:15}}>Borrar</button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL CHEF */}
      {chef&&(
        <div style={{position:'fixed',inset:0,zIndex:200,background:'rgba(0,0,0,0.65)',backdropFilter:'blur(6px)',display:'flex',alignItems:'center',justifyContent:'center',padding:16}}>
          <div style={{width:'100%',maxWidth:370,background:dark?'#0f172a':'white',borderRadius:34,padding:'68px 26px 26px',maxHeight:'92vh',overflowY:'auto',position:'relative',boxShadow:'0 30px 60px rgba(0,0,0,0.4)'}}>
            <div style={{position:'absolute',top:14,left:14,right:14,display:'flex',justifyContent:'space-between',alignItems:'center'}}>
              {(recipe||view!=='menu')&&<button onClick={()=>{setRecipe(null);setView('menu');}} style={{padding:'5px 12px',borderRadius:99,border:`1px solid ${bd}`,background:dark?'#1e293b':'white',color:dark?'#94a3b8':'#64748b',fontSize:11,fontWeight:900,cursor:'pointer',textTransform:'uppercase'}}>← Menú</button>}
              <div style={{flex:1}}/>
              <button onClick={()=>{setChef(false);setRecipe(null);setView('menu');}} style={{width:34,height:34,borderRadius:99,border:'none',background:'transparent',color:'#94a3b8',cursor:'pointer',fontSize:22}}>✕</button>
            </div>
            <div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:8,marginBottom:22}}>
              <div style={{width:82,height:82,borderRadius:99,border:'3px solid #dc2626',background:'white',display:'flex',alignItems:'center',justifyContent:'center',fontSize:46,boxShadow:'0 6px 20px rgba(220,38,38,0.2)'}}>👨‍🍳</div>
              <h3 style={{fontSize:18,fontWeight:900,color:'#dc2626',textTransform:'uppercase',fontStyle:'italic',margin:0}}>CHEF ARGENTINO</h3>
            </div>
            {view==='menu'&&!loading&&(
              <div style={{display:'flex',flexDirection:'column',gap:11}}>
                <p style={{textAlign:'center',color:'#94a3b8',fontStyle:'italic',fontSize:13,margin:'0 0 6px'}}>"¿Qué cocinamos hoy, che?"</p>
                <button onClick={()=>genRecipe('inspire')} style={{padding:'20px 18px',borderRadius:22,border:`2px solid ${dark?'rgba(220,38,38,0.2)':'#fee2e2'}`,background:dark?'rgba(220,38,38,0.07)':'#fff5f5',cursor:'pointer',display:'flex',flexDirection:'column',alignItems:'center',gap:5}}>
                  <span style={{fontSize:26}}>✨</span><span style={{fontSize:16,fontWeight:900,color:'#dc2626',textTransform:'uppercase'}}>¡INSPÍRAME!</span>
                  <span style={{fontSize:12,color:'#94a3b8'}}>Una sorpresa del recetario</span>
                </button>
                <button onClick={()=>genRecipe('list')} style={{padding:'15px 18px',borderRadius:22,border:`2px solid ${bd}`,background:cd,cursor:'pointer',display:'flex',flexDirection:'column',alignItems:'center',gap:5}}>
                  <span style={{fontSize:20}}>🛒</span><span style={{fontSize:14,fontWeight:900,textTransform:'uppercase',color:tx}}>CON MI LISTA</span>
                  <span style={{fontSize:12,color:'#94a3b8'}}>Receta según lo que tenés</span>
                </button>
                <button onClick={()=>setView('browse')} style={{padding:'13px 18px',borderRadius:22,border:`2px solid ${bd}`,background:'transparent',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',gap:8}}>
                  <span style={{fontSize:16}}>📖</span><span style={{fontSize:12,fontWeight:900,color:dark?'#64748b':'#94a3b8',textTransform:'uppercase'}}>Ver todas las recetas</span>
                </button>
              </div>
            )}
            {loading&&(
              <div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:14,padding:'36px 0'}}>
                <div style={{width:44,height:44,border:'4px solid #dc2626',borderTopColor:'transparent',borderRadius:99,animation:'spin 1s linear infinite'}}/>
                <p style={{color:'#dc2626',fontWeight:900,textTransform:'uppercase',fontSize:12}}>ELIGIENDO...</p>
                <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
              </div>
            )}
            {view==='result'&&recipe&&!loading&&(
              <div style={{display:'flex',flexDirection:'column',gap:13}}>
                <div style={{background:dark?'rgba(220,38,38,0.08)':'#fff5f5',border:`2px solid ${dark?'rgba(220,38,38,0.15)':'#fecaca'}`,borderRadius:18,padding:16}}>
                  <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:7}}>
                    <p style={{fontSize:16,fontWeight:900,color:'#dc2626',textTransform:'uppercase',fontStyle:'italic',margin:0,flex:1,paddingRight:8}}>{recipe.nombre}</p>
                    <span style={{background:'#dc2626',color:'white',fontSize:11,fontWeight:900,padding:'3px 9px',borderRadius:7,flexShrink:0}}>⏱ {recipe.tiempo}</span>
                  </div>
                  <p style={{fontSize:13,color:dark?'#94a3b8':'#64748b',fontStyle:'italic',margin:0}}>"{recipe.just}"</p>
                </div>
                <p style={{fontSize:10,fontWeight:900,color:'#94a3b8',textTransform:'uppercase',letterSpacing:2,margin:'3px 0 0'}}>PASO A PASO:</p>
                {recipe.pasos.map((p,i)=>(
                  <div key={i} style={{display:'flex',gap:11,padding:'11px 13px',borderRadius:14,background:cd,border:`1px solid ${bd}`}}>
                    <div style={{width:21,height:21,background:'#dc2626',borderRadius:7,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,marginTop:1}}><span style={{color:'white',fontSize:10,fontWeight:900}}>✓</span></div>
                    <p style={{fontSize:13,color:tx,margin:0,lineHeight:1.55,fontWeight:600}}>{p}</p>
                  </div>
                ))}
                <button onClick={()=>{setChef(false);setRecipe(null);setView('menu');}} style={{padding:15,borderRadius:18,border:'none',cursor:'pointer',background:'#1e293b',color:'white',fontWeight:900,fontSize:13,textTransform:'uppercase',letterSpacing:2,marginTop:3}}>¡PROVECHO! 🍽️</button>
              </div>
            )}
            {view==='browse'&&!loading&&(
              <div style={{display:'flex',flexDirection:'column',gap:11}}>
                <input value={recSearch} onChange={e=>setRecSearch(e.target.value)} placeholder="Buscar receta..."
                  style={{padding:'12px 16px',borderRadius:16,fontSize:14,border:`2px solid ${bd}`,outline:'none',background:cd,color:tx,width:'100%',boxSizing:'border-box'}}/>
                <div style={{display:'flex',flexDirection:'column',gap:7,maxHeight:350,overflowY:'auto'}}>
                  {RECETAS.filter(r=>!recSearch||r.nombre.toLowerCase().includes(recSearch.toLowerCase())).map(r=>(
                    <button key={r.id} onClick={()=>{setRecipe(r);setView('result');}} style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'13px 15px',borderRadius:16,border:`1.5px solid ${bd}`,background:cd,cursor:'pointer',textAlign:'left'}}>
                      <p style={{fontSize:14,fontWeight:900,color:tx,margin:0}}>{r.nombre}</p>
                      <span style={{fontSize:11,color:'#dc2626',fontWeight:900,flexShrink:0,marginLeft:8}}>⏱ {r.tiempo}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* HEADER */}
      <header style={{padding:'28px 18px 14px',position:'sticky',top:0,background:bg,zIndex:50,borderBottom:`1px solid ${bd}`}}>
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:16}}>
          <Logo dark={dark}/>
          <div style={{display:'flex',gap:6}}>
            <button onClick={()=>setChef(true)} style={{width:38,height:38,borderRadius:12,border:'none',cursor:'pointer',background:'#dc2626',color:'white',fontSize:17,display:'flex',alignItems:'center',justifyContent:'center',boxShadow:'0 4px 12px rgba(220,38,38,0.35)'}}>🍳</button>
            <button onClick={()=>setDark(d=>!d)} style={{width:38,height:38,borderRadius:12,border:`1.5px solid ${bd}`,cursor:'pointer',background:cd,fontSize:16,display:'flex',alignItems:'center',justifyContent:'center'}}>{dark?'☀️':'🌙'}</button>
            <button onClick={()=>{if(items.filter(i=>!i.done).length===0){notify('Agregá productos primero 🛒');return;}setSaveModal(true);}} style={{width:38,height:38,borderRadius:12,border:`1.5px solid ${bd}`,cursor:'pointer',background:cd,fontSize:16,display:'flex',alignItems:'center',justifyContent:'center'}}>💾</button>
            <button onClick={()=>{if(items.length===0){notify('La lista ya está vacía');return;}setClearModal(true);}} style={{width:38,height:38,borderRadius:12,border:`1.5px solid ${bd}`,cursor:'pointer',background:cd,fontSize:16,display:'flex',alignItems:'center',justifyContent:'center'}}>🗑️</button>
          </div>
        </div>

        {toast&&<div style={{background:dark?'rgba(220,38,38,0.08)':'#fff5f5',border:`1px solid ${dark?'rgba(220,38,38,0.15)':'#fecaca'}`,borderRadius:14,padding:'9px 16px',marginBottom:13,textAlign:'center',fontSize:14,fontWeight:800,color:'#dc2626'}}>{toast}</div>}

        <div style={{display:'flex',gap:9,marginBottom:14,position:'relative'}}>
          <div style={{flex:1,position:'relative'}}>
            <input ref={ref} value={input} onChange={handleInput} onKeyDown={e=>e.key==='Enter'&&add(input)} placeholder="¿Qué falta?"
              style={{width:'100%',padding:'16px 20px',borderRadius:22,fontSize:18,fontWeight:600,border:`2px solid ${bd}`,outline:'none',background:cd,color:tx,boxSizing:'border-box'}}/>
            {sugg.length>0&&(
              <div style={{position:'absolute',top:'calc(100% + 7px)',left:0,right:0,background:dark?'#0f172a':'white',border:`1.5px solid ${bd}`,borderRadius:20,overflow:'hidden',zIndex:60,boxShadow:'0 16px 48px rgba(0,0,0,0.16)'}}>
                {input&&(
                  <button onClick={()=>add(input)} style={{width:'100%',padding:'16px 18px',textAlign:'left',border:'none',borderBottom:`1px solid ${bd}`,background:dark?'rgba(220,38,38,0.07)':'#fff5f5',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'space-between',color:tx}}>
                    <span style={{fontSize:18,fontWeight:700}}>➕ Agregar "{input}"</span>
                    <span style={{background:'#dc2626',color:'white',fontSize:11,fontWeight:900,padding:'3px 9px',borderRadius:99,flexShrink:0}}>NUEVO</span>
                  </button>
                )}
                {sugg.map((p,i)=>(
                  <button key={i} onClick={()=>add(p.name,p.cat)} style={{width:'100%',padding:'15px 18px',textAlign:'left',border:'none',borderBottom:i<sugg.length-1?`1px solid ${bd}`:'none',background:'transparent',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'space-between',color:tx}}>
                    <span style={{fontSize:18,fontWeight:700,display:'flex',alignItems:'center',gap:11}}>
                      <span style={{fontSize:27}}>{emoji(p.name)}</span>{p.name}
                    </span>
                    <span style={{fontSize:11,background:cd,padding:'3px 9px',borderRadius:99,color:'#94a3b8',fontWeight:800,flexShrink:0}}>{p.cat}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
          <button onClick={()=>add(input)} style={{width:55,height:55,borderRadius:18,border:'none',cursor:'pointer',background:'#dc2626',color:'white',fontSize:26,boxShadow:'0 6px 18px rgba(220,38,38,0.38)',flexShrink:0,display:'flex',alignItems:'center',justifyContent:'center',fontWeight:900}}>+</button>
        </div>

        {/* Grid categorías */}
        <div style={{display:'grid',gridTemplateColumns:'repeat(5,1fr)',gap:6,marginBottom:10}}>
          {CATEGORY_ORDER.map(cat=>(
            <button key={cat} onClick={()=>setSelCat(selCat===cat?null:cat)} style={{display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',padding:'8px 4px',borderRadius:14,height:62,gap:4,cursor:'pointer',border:`2px solid ${selCat===cat?'#dc2626':bd}`,background:selCat===cat?(dark?'rgba(220,38,38,0.1)':'#fff5f5'):cd,transition:'all .15s',transform:selCat===cat?'scale(1.06)':'scale(1)'}}>
              <span style={{fontSize:20}}>{CATEGORY_EMOJIS[cat]}</span>
              <span style={{fontSize:8,fontWeight:900,textTransform:'uppercase',textAlign:'center',lineHeight:1.1,color:selCat===cat?'#dc2626':(dark?'#64748b':'#94a3b8')}}>{cat}</span>
            </button>
          ))}
        </div>

        {selCat&&quick.length>0&&(
          <div style={{display:'flex',gap:7,overflowX:'auto',paddingBottom:3}}>
            {quick.map((p,i)=>(
              <button key={i} onClick={()=>add(p.name,p.cat,false)} style={{whiteSpace:'nowrap',padding:'8px 14px',borderRadius:99,background:'#dc2626',color:'white',border:'none',cursor:'pointer',fontSize:12,fontWeight:900,textTransform:'uppercase',flexShrink:0}}>
                {emoji(p.name)} {p.name}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* LISTAS GUARDADAS */}
      {saved.length>0&&(
        <div style={{padding:'10px 18px 4px'}}>
          <div style={{background:cd,border:`1.5px solid ${bd}`,borderRadius:22,padding:'12px 14px'}}>
            <p style={{fontSize:10,fontWeight:900,textTransform:'uppercase',letterSpacing:2,color:'#94a3b8',margin:'0 0 9px 3px'}}>📁 MIS LISTAS GUARDADAS</p>
            <div style={{display:'flex',gap:7,overflowX:'auto'}}>
              {saved.map(l=>(
                <div key={l.id} style={{position:'relative',flexShrink:0}}>
                  <button onClick={()=>{l.items.forEach(i=>add(i.name,i.cat,false));notify(`✅ Cargada: ${l.name}`);}} style={{padding:'8px 14px',borderRadius:99,border:`1.5px solid ${bd}`,background:dark?'#1e293b':'white',color:tx,fontSize:12,fontWeight:900,cursor:'pointer',textTransform:'uppercase'}}>
                    {l.name}
                  </button>
                  <button onClick={()=>setSaved(p=>p.filter(x=>x.id!==l.id))} style={{position:'absolute',top:-5,right:-5,width:18,height:18,borderRadius:99,background:'#ef4444',color:'white',border:'2px solid white',fontSize:11,fontWeight:900,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center'}}>×</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* FAVORITOS */}
      {favs.length>0&&(
        <div style={{padding:'8px 18px 4px'}}>
          <div style={{background:cd,border:`1.5px solid ${bd}`,borderRadius:22,padding:'12px 14px'}}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:9}}>
              <p style={{fontSize:10,fontWeight:900,textTransform:'uppercase',letterSpacing:2,color:'#94a3b8',margin:0}}>⭐ FAVORITOS</p>
              <button onClick={()=>favs.forEach(f=>add(f.name,f.cat,false))} style={{fontSize:10,fontWeight:900,textTransform:'uppercase',padding:'4px 11px',borderRadius:99,border:'1px solid #fecaca',background:'#fff5f5',color:'#dc2626',cursor:'pointer'}}>Añadir todos</button>
            </div>
            <div style={{display:'flex',gap:7,overflowX:'auto'}}>
              {favs.map((f,i)=>(
                <button key={i} onClick={()=>add(f.name,f.cat,false)} style={{whiteSpace:'nowrap',padding:'8px 13px',borderRadius:99,border:`1.5px solid ${bd}`,background:dark?'#1e293b':'white',color:tx,fontSize:13,fontWeight:700,cursor:'pointer',display:'flex',alignItems:'center',gap:6}}>
                  {f.emoji} {f.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* LISTA */}
      <main style={{padding:'18px 18px 0'}}>
        {items.length===0&&(
          <div style={{display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',padding:'70px 0',gap:18}}>
            <div style={{width:86,height:86,borderRadius:99,background:cd,border:`2px solid ${bd}`,display:'flex',alignItems:'center',justifyContent:'center',fontSize:40}}>🧺</div>
            <p style={{fontSize:21,fontWeight:900,fontStyle:'italic',color:dark?'#334155':'#94a3b8',margin:0}}>Lista vacía</p>
            <p style={{fontSize:14,color:'#94a3b8',margin:0}}>Escribí algo arriba para empezar</p>
          </div>
        )}

        {CATEGORY_ORDER.map(cat=>{
          const list=grouped[cat];if(!list?.length)return null;
          return(
            <div key={cat} style={{marginBottom:28}}>
              <div style={{display:'flex',alignItems:'center',gap:9,marginBottom:12}}>
                <div style={{width:4,height:16,background:'#dc2626',borderRadius:99}}/>
                <span style={{fontSize:11,fontWeight:900,textTransform:'uppercase',letterSpacing:3,color:'#94a3b8'}}>{CATEGORY_EMOJIS[cat]} {cat}</span>
              </div>
              <div style={{display:'flex',flexDirection:'column',gap:10}}>
                {list.map(item=><Card key={item.id} item={item} dark={dark} onToggle={()=>toggle(item.id)} onRemove={()=>remove(item.id)} onFav={()=>toggleFav(item)} onUpd={u=>upd(item.id,u)}/>)}
              </div>
            </div>
          );
        })}

        {/* CARRITO */}
        {done.length>0&&(
          <div style={{marginTop:6,paddingTop:6}}>
            <div style={{display:'flex',alignItems:'center',gap:11,marginBottom:14}}>
              <div style={{flex:1,height:1,background:dark?'#1e293b':'#f1f5f9'}}/>
              <div style={{display:'flex',alignItems:'center',gap:7,padding:'6px 16px',borderRadius:99,border:`1.5px solid ${dark?'rgba(34,197,94,0.2)':'#bbf7d0'}`,background:dark?'rgba(34,197,94,0.05)':'#f0fdf4'}}>
                <span style={{fontSize:14}}>✅</span>
                <span style={{fontSize:11,fontWeight:900,textTransform:'uppercase',letterSpacing:2,color:dark?'#4ade80':'#16a34a'}}>EN EL CARRITO ({done.length})</span>
              </div>
              <div style={{flex:1,height:1,background:dark?'#1e293b':'#f1f5f9'}}/>
            </div>
            <div style={{display:'flex',flexDirection:'column',gap:7,marginBottom:12}}>
              {done.map(item=>(
                <div key={item.id} style={{display:'flex',alignItems:'center',gap:11,padding:'12px 15px',borderRadius:20,border:`1.5px solid ${dark?'rgba(34,197,94,0.1)':'#dcfce7'}`,background:dark?'rgba(34,197,94,0.04)':'rgba(240,253,244,0.85)',opacity:0.8}}>
                  <button onClick={()=>toggle(item.id)} style={{width:36,height:36,borderRadius:11,border:'none',cursor:'pointer',background:'#22c55e',color:'white',fontSize:17,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,boxShadow:'0 3px 8px rgba(34,197,94,0.28)'}}>✓</button>
                  <span style={{fontSize:21}}>{item.emoji}</span>
                  <span style={{flex:1,fontSize:15,fontWeight:700,color:dark?'#334155':'#94a3b8',textDecoration:'line-through',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{item.name}</span>
                  <span style={{fontSize:12,fontWeight:900,color:dark?'#1e293b':'#cbd5e1',flexShrink:0}}>{item.qty}{item.unit}</span>
                  <button onClick={()=>remove(item.id)} style={{width:28,height:28,borderRadius:99,border:'none',background:'transparent',color:dark?'#334155':'#cbd5e1',cursor:'pointer',fontSize:19,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>×</button>
                </div>
              ))}
            </div>
            <button onClick={()=>setItems(p=>p.filter(i=>!i.done))} style={{width:'100%',padding:13,borderRadius:18,border:`2px solid ${dark?'#1e293b':'#f1f5f9'}`,background:'transparent',color:dark?'#334155':'#cbd5e1',cursor:'pointer',fontWeight:900,fontSize:12,textTransform:'uppercase',letterSpacing:2,display:'flex',alignItems:'center',justifyContent:'center',gap:7}}>
              🗑️ Vaciar carrito
            </button>
          </div>
        )}
      </main>

      {/* WHATSAPP */}
      <div style={{position:'fixed',bottom:28,right:18,zIndex:50}}>
        <button onClick={share} style={{width:58,height:58,borderRadius:99,border:'3px solid white',background:'#25d366',color:'white',fontSize:26,cursor:'pointer',boxShadow:'0 6px 22px rgba(37,211,102,0.42)',display:'flex',alignItems:'center',justifyContent:'center'}}>📱</button>
      </div>
    </div>
  );
}
