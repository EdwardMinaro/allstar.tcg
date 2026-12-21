const assert=require("node:assert/strict");
const path=require("node:path"),fs=require("node:fs");
const {pathToFileURL}=require("node:url");
const puppeteer=require(process.env.ALLSTAR_TEST_PUPPETEER||"puppeteer-core");
const directory=process.env.ALLSTAR_SCREENSHOTS;
if(directory)fs.mkdirSync(directory,{recursive:true});
(async()=>{
 const browser=await puppeteer.launch({executablePath:process.env.ALLSTAR_TEST_BROWSER,pipe:true,headless:true,args:["--allow-file-access-from-files"]});
 try{
 for(const mobile of [false,true]){
  const context=await browser.createBrowserContext();
  const page=await context.newPage();
  const errors=[];
  page.on("pageerror",e=>{errors.push(e.message);console.error(e.message)});
  await page.setRequestInterception(true);
  page.on("request",r=>/^https?:/.test(r.url())?r.abort():r.continue());
  await page.setViewport(mobile?{width:844,height:390,isMobile:true,hasTouch:true}:{width:1440,height:840});
  await page.evaluateOnNewDocument(()=>{
   window.testClock=Date.parse("2026-12-21T19:59:59+01:00");
   Date.now=()=>window.testClock;
  });
  const dir=process.env.ALLSTAR_MOBILE_BUILD;
  const file=mobile?(dir?path.resolve(dir,'index.html'):'mobile.html'):'index.html';
  await page.goto(pathToFileURL(path.resolve(file)).href);
  const frame=mobile?await(await page.$("iframe")).contentFrame():page.mainFrame();
  const run=fn=>frame.evaluate(fn);
  const capture=async name=>{
   if(!directory)return;
   await run(()=>Promise.all([...document.images].filter(el=>el.offsetWidth).map(el=>el.decode().catch(()=>{}))));
   await page.screenshot({path:path.join(directory,(mobile?"tel-":"pc-")+name+".png")});
  };
  await run(()=>{
   document.getElementById('mobileEntryPlay')?.click();
   activateSaveScope();resetRuntimeProgress();loadPlayerState();loadDeckState();
   startupWelcomeRewards.length=0;setActiveScreen('menu');
  });
  assert.equal(await run(()=>christmasActive()),false);
  assert.equal(await run(()=>document.getElementById('christmasShopShortcut').hidden),true);
  assert.equal(await run(()=>{renderCollection();return document.querySelectorAll('#collectionGrid .christmas-card-foil').length}),0);
  await run(()=>{christmasModes()});
  await frame.waitForSelector('#challenge.active');
  await run(()=>{setActiveScreen('menu')});
  await run(()=>{testClock+=1000;refreshChristmas()});
  assert.equal(await run(()=>document.querySelectorAll('.candy-marquee i').length),32);
  assert.equal(await run(()=>audioManager.settings.playlists.noel),true);
  assert.equal(await run(()=>BLITZ_CARDS.length),81);
  await capture('menu');
  await run(()=>document.querySelector('button[onclick="christmasModes()"]').click());
  await capture('modes');
  await run(()=>document.getElementById('christmasClassicMode').click());
  await frame.waitForSelector('#challenge.active');
  await run(()=>{setActiveScreen('menu');christmasModes()});
  await run(()=>document.querySelector('#christmasBlitzMode').click());
  console.log(mobile?'mobile':'PC',await run(()=>[document.querySelector('.screen.active').id,BLITZ_CARDS.length,blitzState.deck.length,blitzDeckError(blitzState.deck)]));
  await capture("lobby");
  await run(()=>christmasOpenEditor());
  await capture('deck');
  await run(()=>{christmasDraft.reverse();christmasSaveDeck();christmasShop()});
  assert.equal(await run(()=>JSON.stringify(blitzState.deck)===JSON.stringify(serializedPlayerState().christmasBlitz.deck)),true);
  await capture('boutique');
  assert.equal(await run(()=>document.querySelectorAll('#blitzResult .christmas-card-foil').length),3);
  assert.equal(await run(()=>[...document.querySelectorAll('#blitzResult img')].every(img=>img.naturalWidth>0)),true);
  assert.deepEqual(await run(()=>{
   const counts=[0,0,0,0,0,0];
   for(let roll=0;roll<100;roll++){
    const cards=christmasDrawNoelPack(roll);
    if(cards.length!==5||cards.filter(c=>c.exclusiveEvent).length>1)throw Error('Paquet incorrect');
    const card=cards.find(c=>c.exclusiveEvent);
    counts[1+christmasNoelCards.findIndex(x=>x.id===card?.key)]++;
    const p=blitzFreshSide("Joueur","player",blitzState.deck);
    if(!hasCat(p.hand)||p.hand.length!==5||p.deck.length!==5)throw Error("Main incorrecte");
   }
   return counts;
  }),[30,20,20,10,10,10]);
  await run(()=>{
   christmasShowShopCard(christmasNoelCards[2].id);
   if(!document.querySelector('#blitzResult .christmas-card-foil').getAnimations().length)throw Error('Hologramme inactif');
   blitzCloseDialog();blitzStart();
   // This test runs the real placement, AI and wheel with faster animation delays.
   const timeout=window.setTimeout.bind(window);
   window.setTimeout=(fn,delay,...args)=>timeout(fn,Math.max(1,delay/12),...args);
  });
  await capture('match');
  assert.equal(await run(()=>G.mode==='blitz'&&blitzState.tokens===4),true);
  for(let n=1;n<=3;n++){
   await frame.waitForFunction(()=>G.currentTurn==='player'||pendingChosenHandDiscard()||!document.querySelector('#blitzResult').hidden,{timeout:10000});
   await frame.waitForFunction(()=>{
    if(!document.querySelector('#blitzResult').hidden)return true;
    const prompt=document.querySelector('#effectChoiceOverlay.active button:not([disabled])');
    if(prompt){prompt.click();return false;}
    if(G.currentTurn==='player'&&!G.resolving&&!pendingChosenHandDiscard()){
     const idx=G.player.hand.findIndex(c=>c.type==='Catcheur');
     if(idx>=0&&!G.player.cat)playPlayer(idx);
     resolveRound();
    }
    return false;
   },{timeout:15000});
   assert.equal(await run(()=>G.blitz.rounds.length),n);
   if(await run(()=>G.over))break;
   await run(()=>document.getElementById('blitzNextRound').click());
  }
  await capture('score');
  const result=await run(()=>[G.blitz.score.player,G.blitz.score.ai,blitzState.candy]);
  console.log('Score et gain',result);
  assert.equal(Math.max(result[0],result[1]),2);
  assert.equal(result[2],result[0]===2?15:5);
  assert.deepEqual(await run(()=>{
   blitzSettleRound('player','');
   if(blitzState.candy!==(G.blitz.score.player===2?15:5))throw Error('double attribution');
   christmasBlitzLobby();
   const balance=blitzState.candy;
   blitzStart();
   // Verify the opposite reward even when both simulated matches end the same way.
   const other=balance===15?'ai':'player';
   blitzSettleRound(other,'');blitzCloseDialog();blitzStartRound();blitzSettleRound(other,'');
   if(blitzState.candy!==20)throw Error('solde après défaite et victoire');
   christmasBlitzLobby();
   testClock+=3599999;blitzRecharge();if(blitzState.tokens!==3)throw Error('jeton prématuré');
   testClock++;blitzRecharge();if(blitzState.tokens!==4)throw Error('jeton absent');
   testClock+=6*3600000;blitzRecharge();if(blitzState.tokens!==5)throw Error('plafond');
   blitzState.candy=195;christmasShop();christmasBuyNoel('sleeve');christmasBuyNoel('sleeve');
   const [rare,,legend]=christmasNoelCards;
   for(const id of [rare.id,legend.id,'pack']){
    christmasShop();christmasBuyNoel(id);
    document.getElementById('boosterOverlay').classList.remove('active');
   }
   const deck=JSON.stringify(blitzState.deck);
   resetRuntimeProgress();loadBlitz();
   return [blitzState.tokens,blitzState.candy,ownsCardSleeve('noel'),ownedCount(rare.id)>0,ownedCount(legend.id)>0,deck===JSON.stringify(blitzState.deck)];
  }),[5,0,true,true,true,true]);
  await run(()=>{
   const card=ability=>({...cloneCard(CARD_DATA.find(c=>c.ability===ability)),id:ability});
   const reset=()=>{
    G={player:init('Joueur','player',[]),ai:init('IA','ai',[]),round:1,mode:'free',stat:'Vitesse',effectMarks:{}};
   };
   const play=(owner,ability)=>{
    owner.hand=[card(ability)];playCard(owner,owner===G.ai?G.player:G.ai,owner.hand[0],0);
   };
   reset();play(G.player,'noelBlackSamDie');play(G.player,'noelYannProtection');play(G.player,'objectDieBonusOrDraw');
   play(G.ai,'entryEnemyForceMinus2');play(G.ai,'cancelObjectsManagers');
   if(!G.player.man||!G.player.obj||G.player.cat.mods.Force!==0)throw Error('Protection');
   const random=Math.random;Math.random=()=>.4;roundDieStatContender();Math.random=random;
   if(G.player.cat.effectDie.result!==4||score(G.player.cat,'Force')!==10||score(G.player.cat,'Charisme')!==9)throw Error('Dé + masque');
   G.round++;if(score(G.player.cat,'Force')!==8)throw Error('Durée du dé');
   reset();play(G.player,'noelErikCopyStrength');play(G.ai,'noelDorianAlternation');
   if(score(G.player.cat,'Charisme')!==11)throw Error('Apparition');
   rememberChristmasDuel(G.ai,G.player);G.round++;G.player.cat=null;G.player.played.Catcheur=false;play(G.player,'noelRayenComeback');
   if(score(G.ai.cat,'Charisme')!==10||score(G.player.cat,'Technique')!==9)throw Error('Duel suivant');
   G.round++;
   if(score(G.ai.cat,'Charisme')!==9||score(G.player.cat,'Technique')!==6)throw Error('Effet persistant');
   testClock=Date.parse('2027-01-10T23:59:59+01:00');
   if(!christmasActive())throw Error('Fermeture prématurée');
   testClock+=1000;refreshChristmas();
   if(christmasActive()||document.querySelector('.candy-marquee')||!ownsCardSleeve('noel'))throw Error('Fin de Noël');
  });
  assert.deepEqual(errors,[]);
  await context.close();
 }
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
