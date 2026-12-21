// Christmas Blitz uses the same Paris dates as the Christmas playlist.
const christmasActive=()=>isChristmasAudioSeasonActive();
const BLITZ_HOUR=3600000;
let blitzGeneration=0,blitzFilter='all',blitzSearch='';
let blitzState=null,blitzAccount=null;
const BLITZ_ABILITIES=new Set(['mAll1','mForce','mCharisme','bonusOdysseeTechForceTeam','mRandom2','mWeakest2Choice','bonusPassionForceCharTeam','bonusPfiCharSpeedTeam','cancelObjects','mForce1','mCharisme1','mRandom','mWeakest1Choice','cancelAllObjects','mAll3','rerollStat','rerollOnLoss','bellRandomStats2','objectChoiceForceCharisma2','objectChoiceStat1','mCharisma2SpeedMinus1','mVitesse1','mTechnique1','mForceTechniqueHalloween1','opponentDiscardOnSupport','turnOpponentDiscardWorldCharisma','opponentDiscardRandom1','opponentDiscard1']);
const BLITZ_CARDS=CARD_DATA.filter(c=>c.type==='Catcheur'?c.rarity==='Standard'&&!c.ability:BLITZ_ABILITIES.has(c.ability));
let christmasDraft=null,christmasEditorFocus=null,christmasEditorOpener=null,christmasShopOpener=null,christmasShopDetail=null;
const christmasEscape=escapeHtml;
const christmasCandyIcon='<span class="christmas-candy-icon" aria-hidden="true"></span>';
const christmasSleeveArt='assets/noel/etoile-givree.png';

const christmasNoelCards=CARD_DATA.filter(c=>c.exclusiveEvent==='noel_2026').map(c=>({
 id:c.key,label:c.name,rarity:c.rarity==='Rare'?'rare':'legend',
 price:c.rarity==='Rare'?30:100,chance:c.rarity==='Rare'?20:10,art:renderArtSrc(c.renderArt)
}));
const christmasNoelPackPrice=50,christmasNoelSleevePrice=15;
function christmasNoelCardArt(card,{preview=false}={}){
 const src=card.art;
 const alt=preview?`Carte de Noël de ${card.label}, ${christmasNoelRarity(card)}`:'';
 const foil=card.rarity==='legend'?'<span class="christmas-card-foil" aria-hidden="true"></span>':'';
 return `<span class="christmas-noel-card-frame"><img src="${src}" alt="${alt}">${foil}</span>`;
}
const christmasNoelRarity=card=>card.rarity==='rare'?'Rare':'Légendaire';

function blitzAvailable(key){return Math.min(2,ownedCount(key));}
function blitzInitialDeck(){
 const cards=BLITZ_CARDS.flatMap(c=>Array(blitzAvailable(c.key)).fill(c));
 const cats=cards.filter(c=>c.type==='Catcheur');
 const supports=cards.filter(c=>c.type!=='Catcheur');
 return [...cats.slice(0,4),...supports,...cats.slice(4)].slice(0,10).map(c=>c.key);
}
function loadBlitz(){
 loadPlayerState();
 blitzAccount=PLAYER_STORAGE_KEY;
 const saved=playerState.christmasBlitz;
 if(!saved){
  blitzState={tokens:5,rechargeAt:Date.now(),candy:0,deck:blitzInitialDeck()};
 }else{
  blitzState={
   tokens:Math.max(0,Math.min(5,Math.trunc(Number(saved.tokens)||0))),
   rechargeAt:Number(saved.rechargeAt)||Date.now(),
   candy:Number.isSafeInteger(saved.candy)&&saved.candy>0?saved.candy:0,
   deck:Array.isArray(saved.deck)?saved.deck.filter(k=>cardByKey(k)).slice(0,10):blitzInitialDeck()
  };
 }
 blitzRecharge();
}
function blitzCurrent(){return blitzState&&blitzAccount===PLAYER_STORAGE_KEY&&playerState.loaded;}
function blitzSave(){
 if(!blitzCurrent())return;
 playerState.christmasBlitz={...blitzState,deck:[...blitzState.deck]};
 savePlayerState();
}
function blitzRecharge(now=Date.now()){
 const elapsed=Math.max(0,Math.floor((now-blitzState.rechargeAt)/BLITZ_HOUR));
 if(blitzState.tokens>=5){blitzState.rechargeAt=now;return;}
 if(elapsed){blitzState.tokens=Math.min(5,blitzState.tokens+elapsed);blitzState.rechargeAt=blitzState.tokens===5?now:blitzState.rechargeAt+elapsed*BLITZ_HOUR;}
}
function blitzDeckError(keys){
 if(keys.length!==10)return `Il faut exactement 10 cartes (${keys.length}/10).`;
 if(keys.some(key=>!BLITZ_CARDS.some(c=>c.key===key)))return 'Ce deck contient une carte interdite.';
 if(!keys.some(key=>cardByKey(key)?.type==='Catcheur'))return 'Ajoute au moins un catcheur Standard.';
 if(keys.some(key=>keys.filter(k=>k===key).length>blitzAvailable(key)))return 'Vérifie les exemplaires disponibles dans ta collection.';
 return '';
}
function blitzAiDeck(){
 return [...shuffle(BLITZ_CARDS.filter(c=>c.type==='Catcheur')).slice(0,4),...shuffle(BLITZ_CARDS.filter(c=>c.type==='Manager')).slice(0,3),...shuffle(BLITZ_CARDS.filter(c=>c.type==='Objet')).slice(0,3)].map(c=>c.key);
}
function blitzFreshSide(label,side,keys){
 const p=init(label,side,keys);p.hand=p.deck.splice(0,5);
 if(!hasCat(p.hand)){
  const cats=p.deck.map((card,index)=>({card,index})).filter(x=>x.card.type==='Catcheur');
  const choice=cats[Math.floor(Math.random()*cats.length)],index=Math.floor(Math.random()*p.hand.length);
  [p.hand[index],p.deck[choice.index]]=[p.deck[choice.index],p.hand[index]];
 }
 p.tagsRemaining=0;return p;
}
function christmasModes(){
 if(!christmasActive())return showAllstarChallenge();
 closeHomeQuickPanel();
 const picker=document.getElementById('christmasModePicker');picker.hidden=false;picker.classList.add('active');document.getElementById('christmasClassicMode').focus();
}
function christmasCloseModes(){const picker=document.getElementById('christmasModePicker');picker.hidden=true;picker.classList.remove('active');document.querySelector('#menu .home-main-actions button[onclick="christmasModes()"]')?.focus();}

function christmasClassic(){christmasCloseModes();showAllstarChallenge();}
function blitzConfirmExit(){
 if(G.resolving||G.discarding||pendingChosenHandDiscard()||document.getElementById('effectChoiceOverlay').classList.contains('active'))return showSystemToast('Termine la manche en cours.');
 blitzDialog('Quitter le match ?','Le jeton utilisé sera perdu, sans récompense.',
  '<button class="small-btn" onclick="blitzCloseDialog()">Continuer</button><button class="small-btn dark" onclick="G.over=true;blitzCloseDialog();showMenu()">Quitter</button>');
}
function christmasBlitzLobby(){
 if(G?.mode==='blitz'&&!G.over&&document.getElementById('game').classList.contains('active'))return;

 christmasCloseModes();blitzCloseDialog();
 if(!christmasActive())return showMenu();
 loadBlitz();setActiveScreen('blitzLobby');playMusic('menu');
 const error=blitzDeckError(blitzState.deck);
 const hero=cardByKey(blitzState.deck.find(k=>cardByKey(k)?.type==='Catcheur'));
 const cats=blitzState.deck.filter(k=>cardByKey(k)?.type==='Catcheur').length,bonuses=blitzState.deck.filter(k=>cardByKey(k)?.type==='Manager').length;
 const el=document.getElementById('blitzLobby');el.className='screen active christmas-blitz-lobby';
 el.innerHTML=`<div class="menu-wrap"><div class="menu-card challenge-menu-card"><h1 class="logo small-logo">Christmas Blitz</h1><p class="subtitle">Le défi de Noël · Deux manches pour s’imposer</p>
 <div class="challenge-layout"><aside class="challenge-preview christmas-deck-preview"><div class="challenge-week">Ton deck Christmas Blitz</div>${hero?cardHTML(hero):'<div class="preview-empty">Compose ton deck</div>'}<div class="christmas-deck-caption">${blitzState.deck.length}/10 cartes · ${cats} catcheurs · ${bonuses} bonus · ${blitzState.deck.length-cats-bonuses} objets</div></aside>
 <div class="challenge-panel"><div class="challenge-week">Un face-à-face contre l’IA</div><div class="challenge-boss-name">À toi de jouer !</div>
 <div class="challenge-rules"><span><b>10</b>cartes au deck</span><span><b>5</b>cartes en main</span><span><b>2</b>manches gagnantes</span></div>
 <div class="christmas-event-wallet"><span><b id="christmasTokens">${blitzState.tokens}/5</b> jetons</span><span class="christmas-candy-amount">${christmasCandyIcon}<b id="christmasCandy">${blitzState.candy}</b> sucres d’orge</span></div>
 <div class="challenge-note">Pose ton catcheur, ton bonus et ton objet. La roulette départage le duel. À chaque manche, les dix cartes sont remélangées.</div>
 <div class="christmas-reward-note">Victoire : <b>15</b> sucres d’orge · Défaite : <b>5</b><br><span id="christmasRecharge">Un jeton récupéré par heure.</span></div>
 <div class="shop-actions christmas-blitz-actions"><button class="small-btn" id="blitzStart" onclick="blitzStart()" ${error||blitzState.tokens<1?'disabled':''}>Jouer</button><button class="small-btn" id="christmasEditDeck" onclick="christmasOpenEditor()">Modifier mon deck</button><button class="small-btn dark" onclick="christmasShop()">Boutique de Noël</button><button class="small-btn dark" onclick="showMenu()">Retour</button></div>
 ${error?`<p class="christmas-form-status" role="status">${error}</p>`:''}</div></div></div></div>`;
}
function blitzUpdateWallet(){
 blitzRecharge();const tokens=document.getElementById('christmasTokens'),candy=document.getElementById('christmasCandy'),start=document.getElementById('blitzStart'),next=document.getElementById('christmasRecharge');
 if(tokens)tokens.textContent=`${blitzState.tokens}/5`;if(candy)candy.textContent=blitzState.candy;
 if(start)start.disabled=Boolean(blitzDeckError(blitzState.deck))||blitzState.tokens<1;
 if(next){const seconds=Math.max(0,Math.ceil((BLITZ_HOUR-(Date.now()-blitzState.rechargeAt))/1000));next.textContent=blitzState.tokens===5?'5 jetons disponibles · Un jeton par match.':`Prochain jeton dans ${Math.floor(seconds/60)} min ${String(seconds%60).padStart(2,'0')} s.`;}
};
function renderBlitzHud(){
 if(!document.getElementById('blitzHud'))return;
 document.getElementById('game').classList.toggle('blitz-match',G.mode==='blitz');blitzWorldModifiers();
 if(G.mode==='blitz'){
  const hud=document.getElementById('blitzHud'),ring=document.querySelector('#game .ring');if(ring&&hud.parentNode!==ring)ring.append(hud);
  hud.className='challenge-match-hud christmas-score-hud';hud.hidden=!document.getElementById('game').classList.contains('active');hud.innerHTML=`<div class="challenge-hud-head"><strong>CHRISTMAS BLITZ</strong><span>Manche ${G.round}/3</span></div>${blitzScoreboard(true)}`;
 }else document.getElementById('blitzHud').hidden=true;
};
function blitzDialog(title,text,buttons){
 const root=document.getElementById('blitzResult');root.hidden=false;root.className='overlay active christmas-overlay';
 const nativeButtons=buttons.replace(/class="blitz-button secondary"/g,'class="small-btn dark"').replace(/class="blitz-button"/g,'class="small-btn"');
 root.innerHTML=`<div class="splash christmas-result-panel" role="dialog" aria-modal="true" aria-labelledby="christmasResultTitle"><div class="christmas-dialog-kicker">CHRISTMAS BLITZ</div><h2 class="pin-message" id="christmasResultTitle">${title}</h2><div class="christmas-dialog-copy">${text}</div><div class="overlay-actions active">${nativeButtons}</div></div>`;
};
function blitzCloseDialog(){
 const root=document.getElementById('blitzResult');
 if(root){root.hidden=true;root.classList.remove('active');}
 christmasShopOpener?.focus();
 christmasShopOpener=null;
 christmasShopDetail=null;
};
function christmasShop(focusCard='',status=''){
 if(!blitzCurrent()||!christmasActive())return;
 christmasShopOpener??=document.activeElement;
 christmasShopDetail=null;
 const products=christmasNoelCards.map(card=>({...card,detail:christmasNoelRarity(card)+' · '+ownedCount(card.id)+'/2',
  art:`<button id="christmasShop-${card.id}" class="christmas-shop-zoom" type="button" onclick="christmasShowShopCard('${card.id}')" aria-label="Agrandir la carte de ${card.label}">${christmasNoelCardArt(card)}</button>`
 }));
 products.push(
  {id:'pack',label:'Paquet Noël',rarity:'pack',price:christmasNoelPackPrice,art:`<div class="christmas-noel-pack" aria-hidden="true"><img src="assets/branding/allstars_logo_cropped.png" alt=""><span>NOËL</span></div>`},
  {id:'sleeve',label:'Protège-carte Noël',rarity:'sleeve',price:christmasNoelSleevePrice,art:`<img class="christmas-shop-card" src="${christmasSleeveArt}" alt="Protège-carte Étoile givrée">`}
 );
 const root=document.getElementById('blitzResult');
 root.hidden=false;
 root.className='overlay active christmas-overlay';
 root.innerHTML=`
  <section class="christmas-shop-panel" role="dialog" aria-modal="true" aria-labelledby="christmasShopTitle">
   <header class="christmas-shop-header">
    <h2 id="christmasShopTitle">Boutique de Noël</h2>
    <div class="christmas-shop-balance">
     <span>Ton solde</span>
     <strong class="christmas-candy-amount">${christmasCandyIcon}${blitzState.candy}</strong>
     <span>Sucres d’orge</span>
    </div>
    <button class="small-btn dark christmas-shop-close" type="button" onclick="blitzCloseDialog()" aria-label="Fermer la boutique">×</button>
   </header>
   <div class="christmas-shop-stock">
    ${products.map(({id,label,rarity,price,art,detail})=>`
     <article class="christmas-shop-item christmas-shop-${rarity}">
      <div class="christmas-shop-art">${art}</div>
      <div class="christmas-shop-product-name"><h3>${label}</h3>${detail?`<small>${detail}</small>`:''}</div>
      <strong class="christmas-candy-amount" aria-label="${price} sucres d’orge">${christmasCandyIcon}${price}</strong>
      <button class="small-btn" id="christmasBuy-${id}" type="button" onclick="christmasBuyNoel('${id}')" ${blitzState.candy<price||(id!=='pack'&&christmasOwned(id)>=(id==='sleeve'?1:2))?'disabled':''}>${id==='pack'?'Ouvrir':'Acheter'}</button>
     </article>`).join('')}
   </div>
   <p class="christmas-shop-note" role="status">${christmasEscape(status||'Paquet de 5 cartes · Par paquet, 20 % par Rare de Noël et 10 % par Légendaire de Noël.')}</p>
  </section>`;
 (document.getElementById(`christmasShop-${focusCard}`)||root.querySelector('.christmas-shop-close')).focus();
}

function christmasOwned(id){return id==='sleeve'?Number(ownsCardSleeve('noel')):ownedCount(id);}
function christmasDrawNoelPack(roll=Math.floor(Math.random()*100)){
 const cards=generateBooster('premium');
 // One interval per exclusive. The remaining 30 outcomes keep all five regular cards.
 for(const product of christmasNoelCards){
  if(roll<product.chance){
   cards[0]={...cloneCard(cardByKey(product.id)),id:Math.random().toString(36).slice(2)};
   break;
  }
  roll-=product.chance;
 }
 return shuffle(cards);
}
function christmasBuyNoel(id){
 if(!blitzCurrent()||!christmasActive()||!christmasShopOpener||!canPurchaseWithCurrentSave())return;
 if(!document.querySelector('#blitzLobby.active,#shop.active'))return;
 const product=christmasNoelCards.find(item=>item.id===id);
 const price=id==='pack'?christmasNoelPackPrice:id==='sleeve'?christmasNoelSleevePrice:product?.price;
 if(!price||blitzState.candy<price||(id!=='pack'&&christmasOwned(id)>=(id==='sleeve'?1:2)))return;
 if(id==='sleeve'){
  playerState.cosmeticInventory??={};
  playerState.cosmeticInventory.sleeves??={};
  playerState.cosmeticInventory.sleeves.noel={acquiredAt:Date.now(),source:'noel_2026'};
  blitzState.candy-=price;
  blitzSave();blitzUpdateWallet();
  return christmasShop('','Étoile givrée est disponible dans tes options.');
 }
 const cards=id==='pack'?christmasDrawNoelPack():[cloneCard(cardByKey(id))];
 const newKeys=addCardsToCollection(cards);
 blitzState.candy-=price;
 blitzSave();blitzUpdateWallet();blitzCloseDialog();
 openBooster(cards,product?.label||'Paquet Noël',newKeys,()=>{
  if(document.querySelector('#blitzLobby.active,#shop.active'))christmasShop();
 });
}
function christmasShowShopCard(id){
 const card=christmasNoelCards.find(item=>item.id===id);
 if(!card||!christmasShopOpener)return;
 christmasShopDetail=id;
 const root=document.getElementById('blitzResult');
 root.innerHTML=`
  <section class="christmas-shop-panel christmas-shop-card-preview" role="dialog" aria-modal="true" aria-labelledby="christmasShopTitle">
   <header class="christmas-shop-header">
    <h2 id="christmasShopTitle">${card.label}</h2>
    <button class="small-btn dark christmas-shop-close" type="button" onclick="christmasShop('${id}')" aria-label="Retour à la boutique">×</button>
   </header>
   ${christmasNoelCardArt(card,{preview:true})}
  </section>`;
 root.querySelector('.christmas-shop-close').focus();
}
function christmasDraftError(){return blitzDeckError(christmasDraft||[]);}
function christmasOpenEditor(){
 christmasEditorOpener=document.activeElement;christmasDraft=[...blitzState.deck];blitzFilter='all';blitzSearch='';christmasEditorFocus=christmasDraft[0]||BLITZ_CARDS.find(c=>ownedCount(c.key))?.key;
 const overlay=document.getElementById('christmasDeckEditor');overlay.hidden=false;overlay.classList.add('active');christmasRenderEditor();document.getElementById('christmasEditorSearch').focus();
}
function christmasRenderEditor(){
 const root=document.getElementById('christmasDeckEditor');if(!christmasDraft)return;
 const poolScroll=document.getElementById('christmasCardPool')?.scrollTop||0,selectedScroll=document.getElementById('christmasSelectedGrid')?.scrollTop||0;
 const focused=cardByKey(christmasEditorFocus),error=christmasDraftError();
 root.innerHTML=`<div class="menu-card christmas-editor-card" role="dialog" aria-modal="true" aria-labelledby="christmasEditorTitle"><div class="christmas-editor-heading"><div><h2 class="logo small-logo" id="christmasEditorTitle">Deck Christmas Blitz</h2><p class="subtitle">10 cartes · 2 exemplaires maximum · Catcheurs Standard sans effet</p></div><button class="small-btn dark christmas-close" onclick="christmasCloseEditor()" aria-label="Fermer l’éditeur">×</button></div>
 <div class="christmas-editor-layout"><aside class="collection-preview christmas-editor-preview"><div id="christmasEditorPreview">${focused?cardHTML(focused):''}</div><p id="christmasEditorEffect">${christmasEffectText(focused)}</p></aside>
 <div class="deck-build-panel christmas-editor-selected"><div class="deck-build-top"><h3>Mon deck <b id="christmasDraftCount">${christmasDraft.length}/10</b></h3><p class="deck-rules">Clique une carte pour la retirer.</p></div><div class="deck-selected-grid" id="christmasSelectedGrid">${christmasDraft.map((key,i)=>`<button class="christmas-selected-card" onmouseenter="christmasPreview('${key}')" onfocus="christmasPreview('${key}')" onclick="christmasDraftRemove(${i})" aria-label="Retirer ${escapeAttr(cardByKey(key).name)}">${cardHTML(cardByKey(key))}<span>Retirer</span></button>`).join('')}</div></div>
 <div class="deck-inventory-panel christmas-editor-pool"><div class="deck-filter-row"><input id="christmasEditorSearch" type="search" placeholder="Rechercher une carte…" value="${escapeAttr(blitzSearch)}" oninput="blitzSearch=this.value;christmasRenderPool()"><div class="deck-filter-groups"><div class="deck-filter-group"><button class="deck-filter-chip ${blitzFilter==='all'?'active':''}" onclick="christmasSetFilter('all')">Toutes</button><button class="deck-filter-chip ${blitzFilter==='Catcheur'?'active':''}" onclick="christmasSetFilter('Catcheur')">Catcheurs</button><button class="deck-filter-chip ${blitzFilter==='Manager'?'active':''}" onclick="christmasSetFilter('Manager')">Bonus</button><button class="deck-filter-chip ${blitzFilter==='Objet'?'active':''}" onclick="christmasSetFilter('Objet')">Objets</button></div></div></div><div class="deck-card-pool" id="christmasCardPool"></div></div></div>
 <div class="christmas-editor-footer"><p class="christmas-form-status" id="christmasEditorStatus" role="status">${error||'Deck prêt pour Christmas Blitz.'}</p><div class="shop-actions"><button class="small-btn dark" onclick="christmasCloseEditor()">Annuler</button><button class="small-btn" id="christmasSaveDeck" onclick="christmasSaveDeck()" ${error?'disabled':''}>Enregistrer et fermer</button></div></div></div>`;
 christmasRenderPool();document.getElementById('christmasCardPool').scrollTop=poolScroll;document.getElementById('christmasSelectedGrid').scrollTop=selectedScroll;
}
function christmasEffectText(c){return c?escapeHtml(c.ability==='turnOpponentDiscardWorldCharisma'?'Avec Kyle Hoxton, Drix ou Saitovic : −1 Charisme adverse.':c.effect||'Catcheur Standard sans effet.'):'';}
function christmasRenderPool(){
 const cards=BLITZ_CARDS.filter(c=>ownedCount(c.key)>0&&(blitzFilter==='all'||c.type===blitzFilter)&&`${c.name} ${c.effect||''}`.toLocaleLowerCase('fr').includes(blitzSearch.toLocaleLowerCase('fr')));
 document.getElementById('christmasCardPool').innerHTML=cards.map(c=>{const n=christmasDraft.filter(k=>k===c.key).length;return `<button class="deck-card-row ${c.rarity.toLowerCase()} christmas-pool-card" data-card-key="${c.key}" onmouseenter="christmasPreview('${c.key}')" onfocus="christmasPreview('${c.key}')" onclick="christmasDraftAdd('${c.key}')" aria-label="Voir ou ajouter ${escapeAttr(c.name)}"><img src="${renderArtSrc(c.renderArt)}" alt=""><span><strong>${escapeHtml(c.name)}</strong><small>${c.type==='Manager'?'Bonus':c.type} · ${c.rarity}</small></span><b>${n}/${blitzAvailable(c.key)}</b><em>+</em></button>`}).join('')||'<p class="preview-empty">Aucune carte trouvée</p>';
}
function christmasPreview(key){christmasEditorFocus=key;const c=cardByKey(key);document.getElementById('christmasEditorPreview').innerHTML=cardHTML(c);document.getElementById('christmasEditorEffect').textContent=c.ability==='turnOpponentDiscardWorldCharisma'?'Avec Kyle Hoxton, Drix ou Saitovic : −1 Charisme adverse.':c.effect||'Catcheur Standard sans effet.';}
function christmasDraftAdd(key){if(!christmasDraft||!BLITZ_CARDS.some(c=>c.key===key))return;christmasPreview(key);if(christmasDraft.length>=10){document.getElementById('christmasEditorStatus').textContent='Retire une carte de ton deck avant d’en ajouter une autre.';return;}if(christmasDraft.filter(k=>k===key).length>=blitzAvailable(key)){document.getElementById('christmasEditorStatus').textContent='Tous tes exemplaires sont déjà utilisés.';return;}christmasDraft.push(key);christmasEditorFocus=key;christmasRenderEditor();}
function christmasDraftRemove(index){christmasEditorFocus=christmasDraft[index];christmasDraft.splice(index,1);christmasRenderEditor();}
function christmasSetFilter(filter){blitzFilter=filter;christmasRenderEditor();}
function christmasSaveDeck(){if(!christmasActive()||!blitzCurrent()||!canPurchaseWithCurrentSave())return;const error=christmasDraftError();if(error)return;blitzState.deck=[...christmasDraft];blitzSave();christmasCloseEditor();christmasBlitzLobby();document.getElementById('christmasEditDeck')?.focus();}
function christmasCloseEditor(){
 const overlay=document.getElementById('christmasDeckEditor');if(!overlay)return;
 christmasDraft=null;overlay.hidden=true;overlay.classList.remove('active');christmasEditorOpener?.focus?.();
}
function blitzScoreboard(compact=false){
 const s=G.blitz.score;
 return `<div class="blitz-scoreboard ${compact?'blitz-compact':''}" aria-label="Score : vous ${s.player}, joueur IA ${s.ai}"><div class="blitz-score-side blitz-score-you"><span>VOUS</span><strong>${s.player}</strong></div><div class="blitz-score-separator">—</div><div class="blitz-score-side blitz-score-ai"><span>JOUEUR IA</span><strong>${s.ai}</strong></div></div>`;
}
function blitzStart(){
 if(!christmasActive())return christmasBlitzLobby();
 if(!blitzCurrent()||!canPurchaseWithCurrentSave())return;
 if(!document.querySelector('#blitzLobby.active')&&!(G?.mode==='blitz'&&G.over&&G.blitz.settled))return;
 blitzRecharge();const error=blitzDeckError(blitzState.deck);if(error)return showSystemToast(error);if(blitzState.tokens<1)return showSystemToast('Plus de jetons. Un jeton se recharge chaque heure.');
 if(blitzState.tokens===5)blitzState.rechargeAt=Date.now();
 blitzState.tokens--;
 blitzSave();
 blitzCloseDialog();
 hideOptions();hidePin();hideRpsOverlay();fadeMusic("match",700);
 const first=Math.random()<.5?'player':'ai';blitzGeneration++;
 G={mode:'blitz',round:0,over:false,resolving:false,stat:null,player:null,ai:null,matchOptions:{aiDifficulty:7},effectMarks:{},blitz:{id:blitzGeneration,account:blitzAccount,score:{player:0,ai:0},first,playerKeys:[...blitzState.deck],aiKeys:blitzAiDeck(),rounds:[],settled:false}};
 document.getElementById('blitzHud').hidden=false;document.getElementById('log').innerHTML='';
 setActiveScreen('game');blitzStartRound();
}
function blitzWorldModifiers(){
 if(G?.mode!=='blitz')return;
 for(const owner of[G.player,G.ai]){
  const opp=owner.side==='player'?G.ai:G.player;
  const wanted=owner.man?.ability==='turnOpponentDiscardWorldCharisma'&&['Kyle Hoxton','Drix','Saitovic'].includes(owner.cat?.card.name)&&opp.cat?1:0;
  if(opp.cat)opp.cat.mods.Charisme-=wanted-(owner.blitzWorldApplied||0);
  owner.blitzWorldApplied=wanted;
 }
}
function blitzStartRound(){
 if(!G?.blitz||G.over||G.round!==G.blitz.rounds.length||G.blitz.account!==PLAYER_STORAGE_KEY)return;const round=G.round+1,blitz=G.blitz;
 G={mode:'blitz',round,over:false,resolving:false,stat:null,player:blitzFreshSide('Joueur','player',blitz.playerKeys),ai:blitzFreshSide('Adversaire','ai',blitz.aiKeys),blitz,matchOptions:{aiDifficulty:7},discarding:null,tagging:null,wheelRerollEvent:null,turnsTaken:0,effectMarks:{}};
 G.currentTurn=round%2===1?blitz.first:(blitz.first==='player'?'ai':'player');G.roundStarter=G.currentTurn;G.matchPhase=G.currentTurn;
 log(`<b>Manche ${round} : les dix cartes de chaque deck sont remélangées. Nouvelle main de cinq.</b>`);render();showRound();playSound('cloche');announceTurn();
 if(G.currentTurn==='ai'){const match=G;setTimeout(()=>{if(match===G)blitzAiTurn();},1000);}
};
function blitzAiTurn(){
 const id=G?.blitz?.id,round=G?.round;if(!id||G.over||G.currentTurn!=='ai')return;
 const steps=['Catcheur','Manager','Objet'];let index=0;
 const run=()=>{
  if(G?.blitz?.id!==id||G.round!==round||G.over||G.currentTurn!=='ai')return;
  if(pendingChosenHandDiscard()||document.getElementById('effectChoiceOverlay').classList.contains('active')){setTimeout(run,120);return;}
  if(index>=steps.length){endTurn();return;}aiPlayOne(steps[index++]);render();setTimeout(run,500);
 };run();
};
function blitzResolveBattle(){
 if(!G||G.over)return;G.resolving=true;G.currentTurn=null;G.matchPhase='roulette';render();
 if(!G.player.cat||!G.ai.cat){
  if(G.player.cat)return blitzSettleRound('player','Aucun catcheur adverse posé.');
  if(G.ai.cat)return blitzSettleRound('ai','Aucun catcheur posé.');
  return blitzSettleRound(Math.random()<.5?'player':'ai','Aucun catcheur posé : tirage au sort.');
 }showWheel(()=>duel());
};
function blitzDuel(){
 if(G?.mode!=='blitz'||G.over||G.blitz.rounds.some(r=>r.round===G.round))return;
 blitzWorldModifiers();const stat=G.stat,ps=score(G.player.cat,stat),as=score(G.ai.cat,stat);
 log(`<b>${stat}</b> : ${G.player.cat.card.name} (${ps}) / ${G.ai.cat.card.name} (${as}).`);
 if(ps===as){
  G.blitzTieStats=new Set([...(G.blitzTieStats||[]),stat]);
  const remaining=STATS.filter(s=>!G.blitzTieStats.has(s));
  if(remaining.length){const match=G,next=remaining[Math.floor(Math.random()*remaining.length)];log(`Égalité : nouvelle roulette sur une autre statistique (${next}).`);return setTimeout(()=>G===match&&!G.over&&showWheelCore(()=>duel(),{forcedStat:next,allowReroll:false}),300);}
  return blitzSettleRound(Math.random()<.5?'player':'ai','Égalité sur les quatre statistiques : tirage au sort.');
 }
 const winner=ps>as?'player':'ai',loser=winner==='player'?G.ai:G.player;
 if(rerollLostDuelWithObject(loser)||rerollLostDuelWithObject(winner==='player'?G.player:G.ai,true))return;
 blitzSettleRound(winner,`${stat} : ${ps} — ${as}.`);
};
function blitzSettleRound(winner,detail){
 const b=G.blitz;if(!blitzCurrent()||b.account!==PLAYER_STORAGE_KEY||G.over)return;
 if(b.rounds.some(r=>r.round===G.round))return;
 b.rounds.push({round:G.round,winner,detail});b.score[winner]++;G.currentTurn=null;G.resolving=true;render();
 const won=b.score.player>=2,lost=b.score.ai>=2,finished=won||lost;
 if(finished){
  G.over=true;
  if(!b.settled){
   b.settled=true;
   blitzState.candy+=won?15:5;
   blitzSave();
  }
 }
 const title=finished?(won?'Victoire !':'Défaite'):winner==='player'?'Manche gagnée !':'Manche perdue';
 const reward=finished?`<br>+${won?15:5} sucres d’orge · Solde : ${blitzState.candy}.`:'<br>Les dix cartes de chaque deck vont être remélangées.';
 blitzDialog(title,`${blitzScoreboard()}${detail}${reward}`,finished?`<button class="blitz-button" onclick="blitzStart()" ${blitzState.tokens&&christmasActive()?"":"disabled"}>Nouveau match</button><button class="blitz-button secondary" onclick="christmasBlitzLobby()">Deck et menu</button>`:`<button class="blitz-button" id="blitzNextRound" onclick="blitzCloseDialog();blitzStartRound()">Manche suivante</button>`);
}

function mountChristmasDecor(){

 const home=document.querySelector('#menu .home-stage');
 const frameSnow=document.createElement('div');frameSnow.className='festive-frame-snow';frameSnow.setAttribute('aria-hidden','true');home.append(frameSnow);
 const marquee=document.createElement('div');marquee.className='candy-marquee';marquee.setAttribute('aria-hidden','true');
 const lampColors=['#ff3c4f','#ffd34f','#5ae38b','#fff2cd'];
 marquee.innerHTML=Array.from({length:32},(_,i)=>`<i style="--lamp-index:${i};--lamp-x:${i/31*100}%;--lamp-color:${lampColors[i%4]};--lamp-delay:-${(i%4*1.6+Math.floor(i/4)*.2).toFixed(1)}s"></i>`).join('');home.append(marquee);
 for(const side of ['left','right']){
  const globe=document.createElement('div');globe.className=`candy-gift ${side}`;globe.setAttribute('aria-hidden','true');
  globe.innerHTML='<img src="assets/noel/cadeau-noel-illustre.png" alt="">';home.append(globe);
  const hanging=document.createElement('img');hanging.className=`festive-hanging ${side}`;hanging.src='assets/noel/boule-noel-illustree.png';hanging.alt='';hanging.setAttribute('aria-hidden','true');home.append(hanging);
 }
 const baubles=document.createElement('div');baubles.className='christmas-bauble-flashes';baubles.setAttribute('aria-hidden','true');
 baubles.innerHTML=[[17,28],[72,22],[38,68],[88,58],[25,52],[60,36],[79,74]].map(([x,y],i)=>`<img src="assets/noel/bonbon-menthe.png" alt="" style="left:${x}%;top:${y}%;--bauble-delay:-${i*1.6}s;--bauble-duration:${9.5+i%3}s;--bauble-size:${26+i%3*5}px">`).join('');home.append(baubles);
 const snow=document.createElement('div');snow.className='christmas-snow';snow.setAttribute('aria-hidden','true');snow.innerHTML=Array.from({length:18},(_,i)=>`<i style="--x:${(i*67+13)%100}%;--duration:${12+i%7*2}s;--delay:-${i*1.7}s;--size:${i%3+2}px"></i>`).join('');document.body.append(snow);

}
let lastChristmasStatus=null;
function refreshChristmas(){
 const active=christmasActive();
 if(active&&blitzCurrent()&&document.getElementById('blitzLobby').classList.contains('active'))blitzUpdateWallet();
 if(lastChristmasStatus===active)return;
 lastChristmasStatus=active;
 document.getElementById('christmasShopShortcut').hidden=!active;
 document.querySelectorAll('[data-playlist="noel"]').forEach(el=>el.parentElement.hidden=!christmasReleased());
 if(active!==document.body.classList.contains('christmas-active')){
  document.body.classList.toggle('christmas-active',active);
  document.body.classList.toggle('candy-active',active);
  if(window.audioManager&&!audioManager.christmasPreferenceSet){
   const playlists=audioManager.settings.playlists;
   if(!active&&!playlists.wrestlers&&!playlists.halloween)playlists.wrestlers=true;
   playlists.noel=active;
   audioManager.wrestlerQueue=[];
   renderMusicPlaylists();
  }
  if(active){
   mountChristmasDecor();
   if(document.getElementById('collection').classList.contains('active'))renderCollection();
  }
  else{
   document.querySelectorAll('.christmas-bauble-flashes,.christmas-snow,.festive-frame-snow,.candy-marquee,.candy-gift,.festive-hanging').forEach(el=>el.remove());
   if(christmasShopOpener)blitzCloseDialog();
   if(!document.getElementById('christmasModePicker').hidden)christmasCloseModes();
   if(document.getElementById('blitzLobby').classList.contains('active')){
    christmasCloseEditor();blitzCloseDialog();showMenu();
   }
  }
 }
}
document.addEventListener('DOMContentLoaded',()=>{
 document.getElementById('challenge').insertAdjacentHTML('afterend','<section id="blitzLobby" class="screen"></section>');
 document.body.insertAdjacentHTML('beforeend','<div id="blitzResult" hidden></div><div id="blitzHud" hidden></div>');
 const picker=document.createElement('div');picker.id='christmasModePicker';picker.className='overlay christmas-overlay';picker.hidden=true;
 picker.innerHTML='<div class="menu-card christmas-mode-popup" role="dialog" aria-modal="true" aria-labelledby="christmasModeTitle"><button class="small-btn dark christmas-mode-close" onclick="christmasCloseModes()" aria-label="Fermer">×</button><h2 id="christmasModeTitle">Défi ALLSTAR</h2><div class="christmas-mode-options"><button class="small-btn" id="christmasClassicMode" onclick="christmasClassic()">Classique</button><button class="small-btn" id="christmasBlitzMode" onclick="christmasBlitzLobby()">Christmas Blitz</button></div></div>';
 picker.addEventListener('click',event=>{if(event.target===picker)christmasCloseModes();});document.body.append(picker);
 const overlay=document.createElement('div');overlay.id='christmasDeckEditor';overlay.className='overlay christmas-overlay';overlay.hidden=true;overlay.addEventListener('click',event=>{if(event.target===overlay)christmasCloseEditor();});document.body.append(overlay);
 document.addEventListener('keydown',event=>{
  if(christmasShopOpener){
   if(event.key==='Escape'){
    event.preventDefault();
    if(christmasShopDetail)christmasShop(christmasShopDetail);else blitzCloseDialog();
   }
   if(event.key==='Tab'){
    const buttons=document.querySelectorAll('#blitzResult button');
    const first=buttons[0],last=buttons[buttons.length-1];
    if(event.shiftKey&&document.activeElement===first){event.preventDefault();last?.focus();}
    else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first?.focus();}
   }
   return;
  }
  if(!picker.hidden){
   if(event.key==='Escape'){event.preventDefault();christmasCloseModes();return;}
   if(event.key==='Tab'){const items=[...picker.querySelectorAll('button')],first=items[0],last=items.at(-1);if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}}return;
  }
  if(!christmasDraft)return;
  if(event.key==='Escape'){event.preventDefault();christmasCloseEditor();return;}
  if(event.key==='Tab'){const items=[...overlay.querySelectorAll('button:not([disabled]),input,select')].filter(el=>el.getClientRects().length);if(!items.length)return;const first=items[0],last=items.at(-1);if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}}
 });

 refreshChristmas();
 setInterval(refreshChristmas,1000);
 document.addEventListener('visibilitychange',refreshChristmas);
});
